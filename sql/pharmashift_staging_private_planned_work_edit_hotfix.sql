-- Staging-only hotfix after 2.8.141: correct independent completed planning work atomically.
BEGIN;
CREATE OR REPLACE FUNCTION public.phase1_edit_legacy_shift(
 p_id uuid,p_expected_updated_at timestamptz,p_pharmacy uuid,p_date text,p_gdate date,
 p_start text,p_end text,p_mode text,p_value bigint,p_substitute text,p_note text
) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE actor uuid:=auth.uid(); old_s public.shifts; source_ph public.pharmacies; target_ph public.pharmacies;
 linked_occ pharmashift_planning.occurrences; linked_work boolean:=false;
 st time; en time; a timestamp; b timestamp; h numeric; exact_h numeric; amount_new bigint; rate_new bigint;
 sub_name text:=nullif(btrim(coalesce(p_substitute,'')),''); status_new text; mode_new text:=p_mode; new_owner uuid;
BEGIN
 IF actor IS NULL OR p_id IS NULL OR p_pharmacy IS NULL THEN RAISE EXCEPTION 'unauthorized'; END IF;
 -- Same per-user lock used by the idempotent private queue.
 PERFORM 1 FROM public.profiles WHERE id=actor AND role='pharmacist' FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'unauthorized'; END IF;
 -- Lock an existing occurrence before its ledger row, matching planning cancellation.
 SELECT * INTO linked_occ FROM pharmashift_planning.occurrences WHERE legacy_shift_id=p_id AND responsible_user_id=actor FOR UPDATE;
 linked_work:=FOUND;
 SELECT * INTO old_s FROM public.shifts WHERE id=p_id AND pharmacist_id=actor FOR UPDATE;
 IF NOT FOUND OR old_s.updated_at IS DISTINCT FROM p_expected_updated_at THEN RAISE EXCEPTION 'shift_changed_refresh'; END IF;
 IF linked_work THEN PERFORM 1 FROM public.pharmacies WHERE id=old_s.pharmacy_id FOR SHARE; END IF;
 SELECT * INTO source_ph FROM public.pharmacies WHERE id=old_s.pharmacy_id;
 SELECT * INTO target_ph FROM public.pharmacies WHERE id=p_pharmacy;
 IF source_ph.id IS NULL OR target_ph.id IS NULL OR NOT public.is_pharmacist_member(old_s.pharmacy_id)
 OR NOT public.is_pharmacist_member(p_pharmacy) OR (target_ph.owner_id IS NULL AND target_ph.created_by<>actor)
 THEN RAISE EXCEPTION 'unauthorized'; END IF;
 -- Prevent ending either membership during the edit.
 PERFORM 1 FROM public.memberships WHERE user_id=actor AND role='pharmacist' AND ended_at IS NULL
 AND pharmacy_id IN(old_s.pharmacy_id,p_pharmacy) ORDER BY pharmacy_id FOR SHARE;
 IF NOT public.is_pharmacist_member(old_s.pharmacy_id) OR NOT public.is_pharmacist_member(p_pharmacy) THEN RAISE EXCEPTION 'unauthorized'; END IF;
 IF old_s.status NOT IN('planned','pending','rejected','confirmed') OR (old_s.status='confirmed' AND source_ph.owner_id IS NOT NULL) THEN RAISE EXCEPTION 'shift_not_editable'; END IF;
 -- A completed private occurrence has an existing ledger record; edit both, without regenerating the series.
 IF linked_work THEN
  IF source_ph.owner_id IS NOT NULL OR source_ph.created_by IS DISTINCT FROM actor
     OR old_s.status<>'confirmed' OR linked_occ.pharmacy_id IS DISTINCT FROM old_s.pharmacy_id
     OR linked_occ.plan_state<>'accepted' OR linked_occ.completion_state<>'submitted'
     OR linked_occ.financial_mode<>'paid_work' OR NOT linked_occ.reviewed_by_temporary
  THEN RAISE EXCEPTION 'shift_not_editable'; END IF;
  IF p_pharmacy<>old_s.pharmacy_id THEN RAISE EXCEPTION 'تغییر داروخانه برای کارکرد ثبت‌شده از برنامه مجاز نیست.'; END IF;
  IF sub_name IS NOT NULL OR nullif(btrim(coalesce(old_s.substitute_name,'')),'') IS NOT NULL
     OR EXISTS(SELECT FROM pharmashift_planning.assignments WHERE occurrence_id=linked_occ.id)
  THEN RAISE EXCEPTION 'resolve_substitute_financial_commitment'; END IF;
  IF EXISTS(SELECT FROM pharmashift_planning.requests WHERE occurrence_id=linked_occ.id AND status='pending')
  THEN RAISE EXCEPTION 'cancellation_pending'; END IF;
 ELSIF EXISTS(SELECT FROM pharmashift_planning.occurrences WHERE legacy_shift_id=old_s.id) THEN
  RAISE EXCEPTION 'use_planning_workflow';
 END IF;
 IF EXISTS(SELECT FROM pharmashift_planning.history_opening_items WHERE source_shift_id=old_s.id) THEN RAISE EXCEPTION 'history_transferred'; END IF;
 IF EXISTS(SELECT FROM public.shift_void_requests WHERE shift_id=old_s.id AND status='pending') THEN RAISE EXCEPTION 'cancellation_pending'; END IF;
 IF EXISTS(SELECT FROM public.payment_items i JOIN public.payments p ON p.id=i.payment_id WHERE i.shift_id=old_s.id AND p.status IN('pending','confirmed')) THEN RAISE EXCEPTION 'payment_locked'; END IF;
 -- Preserve any existing live substitute ledger, including older records with NULL status.
 IF EXISTS(SELECT FROM public.substitute_entries e WHERE e.shift_id=old_s.id AND coalesce(e.status,'confirmed') IN('pending','confirmed')) THEN RAISE EXCEPTION 'resolve_substitute_financial_commitment'; END IF;
 IF sub_name IS NOT NULL AND (length(sub_name)>80 OR EXISTS(SELECT FROM public.substitutes s WHERE s.pharmacist_id=actor AND s.link_status IN('active','pending','ended') AND pharmashift_internal.substitute_name_key(s.name)=pharmashift_internal.substitute_name_key(sub_name))) THEN RAISE EXCEPTION 'use_substitute_assignment_workflow'; END IF;
 IF p_gdate IS NULL OR p_gdate<current_date-3650 OR p_gdate>current_date+366 OR p_date IS DISTINCT FROM pharmashift_planning.jalali_ledger_date(p_gdate)
 OR p_start IS NULL OR p_end IS NULL OR p_start !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' OR p_end !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' THEN RAISE EXCEPTION 'invalid_shift_date_or_time'; END IF;
 st:=p_start::time; en:=p_end::time; a:=p_gdate+st; b:=p_gdate+en+CASE WHEN en<=st THEN interval '1 day' ELSE interval '0' END;
 IF old_s.status<>'planned' AND a>(now() AT TIME ZONE 'Asia/Tehran') THEN RAISE EXCEPTION 'shift_not_started'; END IF;
 IF linked_work AND b>(now() AT TIME ZONE 'Asia/Tehran') THEN RAISE EXCEPTION 'زمان پایان کارکرد نمی‌تواند در آینده باشد.'; END IF;
 exact_h:=extract(epoch FROM b-a)/3600;
 h:=round(exact_h,2);
 IF target_ph.owner_id IS NOT NULL THEN
  rate_new:=CASE WHEN old_s.pharmacy_id=p_pharmacy AND old_s.shift_gdate=p_gdate AND old_s.uses_pharmacy_rate THEN old_s.rate ELSE pharmashift_internal.agreement_rate(p_pharmacy,actor,p_gdate) END;
  IF rate_new IS NULL OR rate_new<=0 THEN RAISE EXCEPTION 'agreement_rate_required'; END IF;
  amount_new:=round(h*rate_new);mode_new:='hourly';
 ELSE
  IF p_mode IS NULL OR p_mode NOT IN('total','hourly') OR p_value IS NULL OR p_value<=0 THEN RAISE EXCEPTION 'invalid_amount'; END IF;
  IF p_mode='total' THEN amount_new:=p_value;rate_new:=round(p_value/(CASE WHEN linked_work THEN exact_h ELSE h END)); ELSE rate_new:=p_value;amount_new:=round((CASE WHEN linked_work THEN exact_h ELSE h END)*p_value); END IF;
 END IF;
 IF amount_new<=0 OR rate_new<=0 THEN RAISE EXCEPTION 'invalid_amount'; END IF;
 IF ROW(old_s.pharmacy_id,old_s.shift_gdate,old_s.start_time,old_s.end_time) IS DISTINCT FROM ROW(p_pharmacy,p_gdate,p_start,p_end) THEN
  IF target_ph.owner_id IS NULL AND EXISTS(SELECT FROM public.shifts s WHERE s.pharmacist_id=actor AND s.id<>p_id AND s.status IN('planned','pending','confirmed') AND s.shift_gdate+s.start_time::time<b AND s.shift_gdate+s.end_time::time+CASE WHEN s.end_time::time<=s.start_time::time THEN interval '1 day' ELSE interval '0' END>a) THEN RAISE EXCEPTION 'shift_overlap'; END IF;
  IF EXISTS(SELECT FROM pharmashift_planning.occurrences o LEFT JOIN pharmashift_planning.assignments ass ON ass.occurrence_id=o.id AND ass.state IN('accepted','declared')
    WHERE o.legacy_shift_id IS NULL AND o.plan_state='accepted' AND o.financial_mode='paid_work' AND o.completion_state<>'not_performed'
    AND o.starts_at<(b AT TIME ZONE 'Asia/Tehran') AND o.ends_at>(a AT TIME ZONE 'Asia/Tehran')
    AND ((o.pharmacy_id=p_pharmacy AND target_ph.owner_id IS NOT NULL) OR (target_ph.owner_id IS NULL AND (CASE ass.state WHEN 'accepted' THEN ass.linked_user_id WHEN 'declared' THEN NULL ELSE o.responsible_user_id END)=actor))
    AND EXISTS(SELECT FROM public.memberships m WHERE m.pharmacy_id=o.pharmacy_id AND m.user_id=o.responsible_user_id AND m.ended_at IS NULL)) THEN RAISE EXCEPTION 'planning_overlap'; END IF;
 END IF;
 status_new:=CASE WHEN old_s.status='planned' THEN 'planned' WHEN target_ph.owner_id IS NULL THEN 'confirmed' ELSE 'pending' END;
 UPDATE public.shifts SET pharmacy_id=p_pharmacy,shift_date=p_date,shift_gdate=p_gdate,start_time=p_start,end_time=p_end,hours=h,rate_mode=mode_new,rate=rate_new,amount=amount_new,substitute_name=sub_name,note=left(coalesce(p_note,''),500),status=status_new,uses_pharmacy_rate=(target_ph.owner_id IS NOT NULL),reject_reason=NULL,decided_by=CASE WHEN status_new='confirmed' THEN actor END,decided_at=CASE WHEN status_new='confirmed' THEN now() END,updated_at=clock_timestamp() WHERE id=p_id;
 IF linked_work THEN
  UPDATE pharmashift_planning.occurrences SET
   starts_at=a AT TIME ZONE 'Asia/Tehran', ends_at=b AT TIME ZONE 'Asia/Tehran',
   hourly_rate=rate_new,version=version+1
  WHERE id=linked_occ.id AND legacy_shift_id=p_id;
  IF NOT FOUND THEN RAISE EXCEPTION 'shift_changed_refresh'; END IF;
  INSERT INTO pharmashift_planning.events(occurrence_id,series_id,actor_id,event_kind,client_operation_id,details)
  VALUES(linked_occ.id,linked_occ.series_id,actor,'private_work_corrected',gen_random_uuid(),jsonb_build_object(
   'shift_id',p_id,'old_start',linked_occ.starts_at,'old_end',linked_occ.ends_at,'old_rate',linked_occ.hourly_rate,
   'old_amount',old_s.amount,'new_start',a AT TIME ZONE 'Asia/Tehran',
   'new_end',b AT TIME ZONE 'Asia/Tehran','new_rate',rate_new,'new_amount',amount_new,'rate_mode',mode_new));
 END IF;
 -- Existing notification trigger handles rejected->pending and dates becoming visible. For a move of a pending row, send a new-owner notification even if date/status stay unchanged.
 IF old_s.pharmacy_id<>p_pharmacy THEN
  IF old_s.status='pending' AND status_new='pending' THEN
   SELECT m.user_id INTO new_owner FROM public.memberships m WHERE m.pharmacy_id=p_pharmacy AND m.user_id=target_ph.owner_id AND m.role='owner' AND m.ended_at IS NULL AND p_gdate>=(m.history_visible_from AT TIME ZONE 'UTC')::date AND (old_s.shift_gdate=p_gdate OR old_s.shift_gdate>=(m.history_visible_from AT TIME ZONE 'UTC')::date);
   IF new_owner IS NOT NULL THEN PERFORM public.notif_add(new_owner,p_pharmacy::text,'shift_new','شیفت منتقل‌شده منتظر تأیید است',old_s.pharmacist_name||' · '||p_date,NULL,p_id::text); END IF;
  END IF;
 END IF;
 RETURN p_id;
END $$;
REVOKE ALL ON FUNCTION public.phase1_edit_legacy_shift(uuid,timestamptz,uuid,text,date,text,text,text,bigint,text,text) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.phase1_edit_legacy_shift(uuid,timestamptz,uuid,text,date,text,text,text,bigint,text,text) TO authenticated;

COMMIT;
