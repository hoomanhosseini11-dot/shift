-- PharmaShift 2.8.140 staging-only: explicit guarded edit, calendar net projection.
BEGIN;
CREATE OR REPLACE FUNCTION public.phase1_edit_legacy_shift(
 p_id uuid,p_expected_updated_at timestamptz,p_pharmacy uuid,p_date text,p_gdate date,
 p_start text,p_end text,p_mode text,p_value bigint,p_substitute text,p_note text
) RETURNS uuid LANGUAGE plpgsql SECURITY DEFINER SET search_path TO '' AS $$
DECLARE actor uuid:=auth.uid(); old_s public.shifts; source_ph public.pharmacies; target_ph public.pharmacies;
 st time; en time; a timestamp; b timestamp; h numeric; amount_new bigint; rate_new bigint;
 sub_name text:=nullif(btrim(coalesce(p_substitute,'')),''); status_new text; mode_new text:=p_mode; new_owner uuid;
BEGIN
 IF actor IS NULL OR p_id IS NULL OR p_pharmacy IS NULL THEN RAISE EXCEPTION 'unauthorized'; END IF;
 -- Same per-user lock used by the idempotent private queue.
 PERFORM 1 FROM public.profiles WHERE id=actor AND role='pharmacist' FOR UPDATE;
 IF NOT FOUND THEN RAISE EXCEPTION 'unauthorized'; END IF;
 SELECT * INTO old_s FROM public.shifts WHERE id=p_id AND pharmacist_id=actor FOR UPDATE;
 IF NOT FOUND OR old_s.updated_at IS DISTINCT FROM p_expected_updated_at THEN RAISE EXCEPTION 'shift_changed_refresh'; END IF;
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
 IF EXISTS(SELECT FROM pharmashift_planning.occurrences WHERE legacy_shift_id=old_s.id) THEN RAISE EXCEPTION 'use_planning_workflow'; END IF;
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
 h:=round(extract(epoch FROM b-a)/3600,2);
 IF target_ph.owner_id IS NOT NULL THEN
  rate_new:=CASE WHEN old_s.pharmacy_id=p_pharmacy AND old_s.shift_gdate=p_gdate AND old_s.uses_pharmacy_rate THEN old_s.rate ELSE pharmashift_internal.agreement_rate(p_pharmacy,actor,p_gdate) END;
  IF rate_new IS NULL OR rate_new<=0 THEN RAISE EXCEPTION 'agreement_rate_required'; END IF;
  amount_new:=round(h*rate_new);mode_new:='hourly';
 ELSE
  IF p_mode IS NULL OR p_mode NOT IN('total','hourly') OR p_value IS NULL OR p_value<=0 THEN RAISE EXCEPTION 'invalid_amount'; END IF;
  IF p_mode='total' THEN amount_new:=p_value;rate_new:=round(p_value/h); ELSE rate_new:=p_value;amount_new:=round(h*p_value); END IF;
 END IF;
 IF amount_new<=0 THEN RAISE EXCEPTION 'invalid_amount'; END IF;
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

CREATE OR REPLACE FUNCTION public.phase1_calendar_net_projection(p_from date,p_until date)
 RETURNS TABLE(calendar_key text,actual_net numeric,projected_net numeric,unreported bigint)
 LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
DECLARE actor uuid:=auth.uid();
BEGIN
 IF actor IS NULL OR p_from IS NULL OR p_until IS NULL OR p_until<=p_from OR p_until-p_from>32 THEN RAISE EXCEPTION 'invalid_period'; END IF;
 RETURN QUERY WITH legacy AS (
 SELECT s.pharmacy_id::text AS k,s.status,
 greatest(0,s.amount::numeric-CASE WHEN nullif(btrim(coalesce(s.substitute_name,'')),'') IS NULL THEN 0 ELSE
 coalesce((SELECT sum(e.amount)::numeric FROM public.substitute_entries e WHERE e.shift_id=s.id AND e.pharmacist_id=actor AND e.kind='owed' AND coalesce(e.status,'confirmed') IN('pending','confirmed')),s.amount::numeric) END) AS net,
 (s.shift_gdate+s.end_time::time+CASE WHEN s.end_time::time<=s.start_time::time THEN interval '1 day' ELSE interval '0' END) AT TIME ZONE 'Asia/Tehran'>now() AS future
 FROM public.shifts s WHERE s.pharmacist_id=actor AND s.shift_gdate>=p_from AND s.shift_gdate<p_until AND s.status IN('confirmed','pending','planned')
 ), planned AS (
 SELECT CASE WHEN c.incoming THEN 'incoming-substitute' ELSE c.pharmacy_id::text END k,c.status,
 greatest(0,c.amount::numeric-CASE WHEN c.incoming THEN 0 ELSE coalesce((
  SELECT sum(round(extract(epoch FROM coalesce(a.actual_ends_at,o.ends_at)-coalesce(a.actual_starts_at,o.starts_at))*a.hourly_rate/3600)) FROM pharmashift_planning.assignments a JOIN pharmashift_planning.occurrences o ON o.id=a.occurrence_id WHERE a.occurrence_id=c.id AND a.pharmacist_id=actor AND a.state IN('accepted','declared')),0) END) net,
 (c.shift_gdate+c.end_time::time+CASE WHEN c.end_time::time<=c.start_time::time THEN interval '1 day' ELSE interval '0' END) AT TIME ZONE 'Asia/Tehran'>now() AS future
 FROM public.phase1_calendar_planning(p_from,p_until) c WHERE c.pharmacist_id=actor AND c.planning_state='accepted'
 ), incoming AS (
 SELECT 'incoming-substitute'::text k,e.status,e.amount::numeric net,false future
 FROM public.substitute_entries e JOIN public.substitutes sub ON sub.id=e.substitute_id JOIN public.shifts s ON s.id=e.shift_id
 WHERE sub.linked_user_id=actor AND sub.link_status IN('active','ended') AND e.kind='owed' AND e.status IN('confirmed','pending') AND s.status='confirmed' AND s.shift_gdate>=p_from AND s.shift_gdate<p_until
 ), all_rows AS (SELECT * FROM legacy UNION ALL SELECT * FROM planned UNION ALL SELECT * FROM incoming)
 SELECT k,coalesce(sum(net) FILTER(WHERE status IN('confirmed','pending')),0),
 coalesce(sum(net) FILTER(WHERE status IN('confirmed','pending') OR (status='planned' AND future)),0),
 count(*) FILTER(WHERE status='planned' AND NOT future)
 FROM all_rows GROUP BY k;
END $$;
REVOKE ALL ON FUNCTION public.phase1_calendar_net_projection(date,date) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.phase1_calendar_net_projection(date,date) TO authenticated;
CREATE OR REPLACE FUNCTION public.phase1_shift_conflicts(p_day date,p_start text,p_end text,p_exclude uuid DEFAULT NULL)
 RETURNS TABLE(id uuid,pharmacy_id uuid,pharmacy_name text,shift_gdate date,shift_date text,start_time text,end_time text,overlap_minutes integer)
 LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path TO '' AS $$
DECLARE actor uuid:=auth.uid(); a timestamp; b timestamp;
BEGIN
 IF actor IS NULL OR p_day IS NULL OR p_start IS NULL OR p_end IS NULL OR p_start !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' OR p_end !~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' THEN RAISE EXCEPTION 'invalid_interval'; END IF;
 a:=p_day+p_start::time;b:=p_day+p_end::time+CASE WHEN p_end::time<=p_start::time THEN interval '1 day' ELSE interval '0' END;
 RETURN QUERY WITH candidates AS (
 SELECT s.id,s.pharmacy_id,p.name,s.shift_gdate,s.shift_date,s.start_time,s.end_time,
 s.shift_gdate+s.start_time::time AS lo,s.shift_gdate+s.end_time::time+CASE WHEN s.end_time::time<=s.start_time::time THEN interval '1 day' ELSE interval '0' END AS hi
 FROM public.shifts s JOIN public.pharmacies p ON p.id=s.pharmacy_id
 WHERE s.pharmacist_id=actor AND s.id IS DISTINCT FROM p_exclude AND s.status IN('planned','pending','confirmed') AND s.shift_gdate BETWEEN p_day-1 AND p_day+1
 UNION ALL
 SELECT o.id,o.pharmacy_id,p.name,(o.starts_at AT TIME ZONE 'Asia/Tehran')::date,pharmashift_planning.jalali_ledger_date((o.starts_at AT TIME ZONE 'Asia/Tehran')::date),
 to_char(o.starts_at AT TIME ZONE 'Asia/Tehran','HH24:MI'),to_char(o.ends_at AT TIME ZONE 'Asia/Tehran','HH24:MI'),
 o.starts_at AT TIME ZONE 'Asia/Tehran',o.ends_at AT TIME ZONE 'Asia/Tehran'
 FROM pharmashift_planning.occurrences o JOIN public.pharmacies p ON p.id=o.pharmacy_id
 LEFT JOIN pharmashift_planning.assignments ass ON ass.occurrence_id=o.id AND ass.state IN('accepted','declared')
 WHERE o.legacy_shift_id IS NULL AND o.id IS DISTINCT FROM p_exclude AND o.plan_state='accepted' AND o.financial_mode='paid_work' AND o.completion_state<>'not_performed'
 AND (CASE ass.state WHEN 'accepted' THEN ass.linked_user_id WHEN 'declared' THEN NULL ELSE o.responsible_user_id END)=actor
 AND EXISTS(SELECT FROM public.memberships m WHERE m.pharmacy_id=o.pharmacy_id AND m.user_id=o.responsible_user_id AND m.ended_at IS NULL)
 ) SELECT c.id,c.pharmacy_id,c.name,c.shift_gdate,c.shift_date,c.start_time,c.end_time,round(extract(epoch FROM least(c.hi,b)-greatest(c.lo,a))/60)::integer
 FROM candidates c WHERE c.lo<b AND c.hi>a ORDER BY c.lo,c.id;
END $$;
REVOKE ALL ON FUNCTION public.phase1_shift_conflicts(date,text,text,uuid) FROM PUBLIC,anon;
GRANT EXECUTE ON FUNCTION public.phase1_shift_conflicts(date,text,text,uuid) TO authenticated;
CREATE OR REPLACE FUNCTION public.phase1_sync_private_shift(p_operation uuid, p_draft jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE actor uuid:=auth.uid(); pid uuid; d date; st time; en time; prior pharmashift_internal.offline_shift_operations; conflict public.shifts; sid uuid; a timestamp; b timestamp; modern record;
BEGIN
 IF actor IS NULL OR p_operation IS NULL OR jsonb_typeof(p_draft) IS DISTINCT FROM 'object' THEN RAISE EXCEPTION 'invalid_operation'; END IF;
 SELECT * INTO prior FROM pharmashift_internal.offline_shift_operations WHERE actor_id=actor AND operation_id=p_operation;
 IF FOUND THEN
  IF prior.request IS DISTINCT FROM p_draft THEN RAISE EXCEPTION 'operation_reused'; END IF;
  RETURN jsonb_build_object('status','saved','shift_id',prior.shift_id);
 END IF;
 pid:=(p_draft->>'p_pharmacy')::uuid; d:=(p_draft->>'p_gdate')::date;
 st:=(p_draft->>'p_start')::time; en:=(p_draft->>'p_end')::time;
 PERFORM 1 FROM public.profiles WHERE id=actor FOR UPDATE;
 SELECT * INTO prior FROM pharmashift_internal.offline_shift_operations WHERE actor_id=actor AND operation_id=p_operation;
 IF FOUND THEN
  IF prior.request IS DISTINCT FROM p_draft THEN RAISE EXCEPTION 'operation_reused'; END IF;
  RETURN jsonb_build_object('status','saved','shift_id',prior.shift_id);
 END IF;
 PERFORM 1 FROM public.pharmacies WHERE id=pid AND owner_id IS NULL AND created_by=actor FOR UPDATE;
 IF NOT FOUND OR NOT public.is_pharmacist_member(pid) THEN RETURN jsonb_build_object('status','conflict','reason','membership_changed'); END IF;
 IF d IS NULL OR st IS NULL OR en IS NULL OR coalesce(p_draft->>'p_substitute','')<>'' THEN RAISE EXCEPTION 'invalid_private_draft'; END IF;
 a:=d+st;b:=d+en+CASE WHEN en<=st THEN interval '1 day' ELSE interval '0' END;
 SELECT * INTO conflict FROM public.shifts s WHERE s.pharmacist_id=actor AND s.status IN ('planned','pending','confirmed')
 AND (s.shift_gdate+s.start_time::time)<b
 AND (s.shift_gdate+s.end_time::time+CASE WHEN s.end_time::time<=s.start_time::time THEN interval '1 day' ELSE interval '0' END)>a
 ORDER BY s.id LIMIT 1;
 IF FOUND THEN RETURN jsonb_build_object('status','conflict','reason','overlap','server_shift',jsonb_build_object('id',conflict.id,'date',conflict.shift_date,'start',conflict.start_time,'end',conflict.end_time,'amount',conflict.amount,'pharmacy_id',conflict.pharmacy_id,'pharmacy_name',(SELECT p.name FROM public.pharmacies p WHERE p.id=conflict.pharmacy_id))); END IF;
 SELECT o.id,o.pharmacy_id,o.starts_at,o.ends_at INTO modern
 FROM pharmashift_planning.occurrences o
 LEFT JOIN pharmashift_planning.assignments ass ON ass.occurrence_id=o.id AND ass.state IN ('accepted','declared')
 WHERE o.plan_state='accepted' AND o.financial_mode='paid_work' AND o.completion_state<>'not_performed'
 AND o.starts_at<(b AT TIME ZONE 'Asia/Tehran') AND o.ends_at>(a AT TIME ZONE 'Asia/Tehran')
 AND CASE ass.state WHEN 'accepted' THEN ass.linked_user_id WHEN 'declared' THEN NULL ELSE o.responsible_user_id END=actor
 AND EXISTS(SELECT 1 FROM public.memberships m WHERE m.pharmacy_id=o.pharmacy_id AND m.user_id=o.responsible_user_id AND m.ended_at IS NULL)
 ORDER BY o.starts_at,o.id LIMIT 1;
 IF FOUND THEN RETURN jsonb_build_object('status','conflict','reason','planning_overlap','server_shift',jsonb_build_object('id',modern.id,'date',to_char(modern.starts_at AT TIME ZONE 'Asia/Tehran','YYYY-MM-DD'),'start',to_char(modern.starts_at AT TIME ZONE 'Asia/Tehran','HH24:MI'),'end',to_char(modern.ends_at AT TIME ZONE 'Asia/Tehran','HH24:MI'),'pharmacy_id',modern.pharmacy_id,'pharmacy_name',(SELECT p.name FROM public.pharmacies p WHERE p.id=modern.pharmacy_id))); END IF;
 IF (p_draft->>'planned')::boolean OR a>(now() AT TIME ZONE 'Asia/Tehran') THEN
  sid:=public.plan_shift(pid,p_draft->>'p_date',d,p_draft->>'p_start',p_draft->>'p_end',p_draft->>'mode',(p_draft->>'value')::bigint,'',p_draft->>'p_note');
 ELSE
  sid:=public.save_shift(NULL,pid,p_draft->>'p_date',d,p_draft->>'p_start',p_draft->>'p_end',p_draft->>'mode',(p_draft->>'value')::bigint,'',p_draft->>'p_note');
 END IF;
 INSERT INTO pharmashift_internal.offline_shift_operations VALUES(actor,p_operation,p_draft,sid);
 RETURN jsonb_build_object('status','saved','shift_id',sid);
END $function$
;
COMMIT;
