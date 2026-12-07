ALTER TABLE pharmashift_planning.series ALTER COLUMN ends_on DROP NOT NULL;
ALTER TABLE pharmashift_planning.series ADD COLUMN generated_through date, ADD COLUMN renewal_error text;
UPDATE pharmashift_planning.series SET generated_through=ends_on;
ALTER TABLE pharmashift_planning.series ALTER COLUMN generated_through SET NOT NULL;
CREATE OR REPLACE FUNCTION pharmashift_planning.create_series(p_pharmacy uuid, p_person uuid, p_from date, p_through date, p_rate bigint, p_rules jsonb, p_operation uuid)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE ph public.pharmacies; sid uuid; rid uuid; r jsonb; d date; horizon date; old_event pharmashift_planning.events;
BEGIN
 SELECT * INTO ph FROM public.pharmacies WHERE id=p_pharmacy;
 IF auth.uid() IS NULL OR ph.id IS NULL OR (auth.uid()=p_person OR auth.uid()=ph.owner_id) IS NOT TRUE THEN RAISE EXCEPTION 'unauthorized'; END IF;
 PERFORM pharmashift_planning.require_active(p_pharmacy,p_person);
 -- All creates for this person serialize, including retries of the same operation.
 PERFORM 1 FROM public.profiles WHERE id=p_person FOR UPDATE;
 IF p_operation IS NULL THEN RAISE EXCEPTION 'operation_required'; END IF;
 SELECT * INTO old_event FROM pharmashift_planning.events WHERE client_operation_id=p_operation;
 IF FOUND THEN
  IF old_event.actor_id<>auth.uid() OR old_event.details IS DISTINCT FROM jsonb_build_object('pharmacy',p_pharmacy,'person',p_person,'from',p_from,'through',p_through,'rate',p_rate,'rules',p_rules)
  THEN RAISE EXCEPTION 'operation_reused'; END IF;
  RETURN old_event.series_id;
 END IF;
 IF p_from IS NULL OR p_rate IS NULL OR p_rate<=0 OR jsonb_typeof(p_rules) IS DISTINCT FROM 'array' THEN RAISE EXCEPTION 'invalid_input'; END IF;
 IF jsonb_array_length(p_rules) NOT BETWEEN 1 AND 28 THEN RAISE EXCEPTION 'invalid_rules'; END IF;
 horizon:=coalesce(p_through,p_from+366);
 INSERT INTO pharmashift_planning.series(pharmacy_id,responsible_user_id,created_by,starts_on,ends_on,generated_through,state)
 VALUES(p_pharmacy,p_person,auth.uid(),p_from,p_through,horizon,CASE WHEN ph.owner_id IS NULL THEN 'accepted' ELSE 'proposed' END) RETURNING id INTO sid;
 FOR r IN SELECT value FROM jsonb_array_elements(p_rules) LOOP
  INSERT INTO pharmashift_planning.weekly_rules(series_id,weekday,start_time,end_time,end_day_offset,hourly_rate)
  VALUES(sid,(r->>'weekday')::smallint,(r->>'start')::time,(r->>'end')::time,coalesce((r->>'offset')::smallint,0),p_rate) RETURNING id INTO rid;
  FOR d IN SELECT x::date FROM generate_series(p_from::timestamp,horizon::timestamp,interval '1 day') x LOOP
   IF (extract(dow FROM d)::integer+1)%7=(r->>'weekday')::integer THEN
    INSERT INTO pharmashift_planning.occurrences(pharmacy_id,responsible_user_id,series_id,rule_id,origin_date,starts_at,ends_at,hourly_rate,plan_state)
    VALUES(p_pharmacy,p_person,sid,rid,d,(d+(r->>'start')::time) AT TIME ZONE 'Asia/Tehran',
     ((d+coalesce((r->>'offset')::integer,0))+(r->>'end')::time) AT TIME ZONE 'Asia/Tehran',p_rate,CASE WHEN ph.owner_id IS NULL THEN 'accepted' ELSE 'proposed' END);
   END IF;
  END LOOP;
 END LOOP;
 IF NOT EXISTS(SELECT 1 FROM pharmashift_planning.occurrences WHERE series_id=sid) THEN RAISE EXCEPTION 'empty_schedule'; END IF;
 IF EXISTS(SELECT 1 FROM pharmashift_planning.occurrences a JOIN pharmashift_planning.occurrences b ON a.series_id=b.series_id AND a.id<b.id AND a.starts_at<b.ends_at AND b.starts_at<a.ends_at WHERE a.series_id=sid) THEN RAISE EXCEPTION 'overlapping_rules'; END IF;
 IF ph.owner_id IS NOT NULL THEN
  INSERT INTO pharmashift_planning.requests(series_id,kind,requested_by,recipient_id,base_version)
  VALUES(sid,'accept_plan',auth.uid(),CASE WHEN auth.uid()=p_person THEN ph.owner_id ELSE p_person END,1);
 END IF;
 INSERT INTO pharmashift_planning.events(series_id,actor_id,event_kind,client_operation_id,details)
 VALUES(sid,auth.uid(),'series_created',p_operation,jsonb_build_object('pharmacy',p_pharmacy,'person',p_person,'from',p_from,'through',p_through,'rate',p_rate,'rules',p_rules));
 RETURN sid;
END $function$
;
CREATE OR REPLACE FUNCTION pharmashift_planning.request_series_end(p_series uuid, p_version integer, p_last_attendance date, p_reason text DEFAULT NULL::text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE
 ser pharmashift_planning.series;
 owner_id uuid;
 actor uuid:=auth.uid();
 request_id uuid;
 clean_reason text:=btrim(coalesce(p_reason,''));
BEGIN
 SELECT * INTO ser FROM pharmashift_planning.series WHERE id=p_series FOR UPDATE;
 SELECT p.owner_id INTO owner_id FROM public.pharmacies p WHERE p.id=ser.pharmacy_id;
 IF actor IS NULL OR ser.id IS NULL OR (actor=ser.responsible_user_id OR actor=owner_id) IS NOT TRUE
 THEN RAISE EXCEPTION 'unauthorized'; END IF;
 PERFORM pharmashift_planning.require_active(ser.pharmacy_id,ser.responsible_user_id);
 IF ser.state<>'accepted' OR ser.version IS DISTINCT FROM p_version THEN RAISE EXCEPTION 'stale_or_closed'; END IF;
 IF p_last_attendance IS NULL OR p_last_attendance NOT BETWEEN ser.starts_on-1 AND coalesce(ser.ends_on,ser.generated_through)
 THEN RAISE EXCEPTION 'تاریخ آخرین حضور معتبر نیست.'; END IF;
 IF p_last_attendance=ser.starts_on-1 AND EXISTS(
  SELECT 1 FROM pharmashift_planning.occurrences o WHERE o.series_id=ser.id AND o.plan_state='accepted'
   AND (o.starts_at<=now() OR o.completion_state<>'unreported' OR o.legacy_shift_id IS NOT NULL
    OR EXISTS(SELECT 1 FROM pharmashift_planning.assignments a WHERE a.occurrence_id=o.id AND a.completion_state<>'unreported')))
 THEN RAISE EXCEPTION 'لغو کامل فقط پیش از شروع اولین نوبت و بدون کارکرد ثبت‌شده ممکن است.'; END IF;

 IF owner_id IS NULL THEN
  PERFORM pharmashift_planning.apply_series_end(ser.id,p_last_attendance);
  RETURN NULL;
 END IF;
 IF char_length(clean_reason) NOT BETWEEN 1 AND 300 THEN RAISE EXCEPTION 'reason_required'; END IF;
 INSERT INTO pharmashift_planning.requests(series_id,kind,requested_by,recipient_id,base_version,payload,reason)
 VALUES(ser.id,'end_series',actor,CASE WHEN actor=owner_id THEN ser.responsible_user_id ELSE owner_id END,
  ser.version,jsonb_build_object('last_attendance_on',p_last_attendance),clean_reason)
 ON CONFLICT (series_id) WHERE kind='end_series' AND status='pending' DO NOTHING
 RETURNING id INTO request_id;
 IF request_id IS NULL THEN RAISE EXCEPTION 'series_end_pending'; END IF;
 RETURN request_id;
END $function$
;

CREATE OR REPLACE FUNCTION pharmashift_planning.extend_open_series(p_series uuid, p_target date)
RETURNS integer LANGUAGE plpgsql SET search_path TO '' AS $$
DECLARE ser pharmashift_planning.series; inserted integer; first_day date;
BEGIN
 SELECT * INTO ser FROM pharmashift_planning.series WHERE id=p_series;
 IF NOT FOUND THEN RETURN 0; END IF;
 PERFORM 1 FROM public.pharmacies WHERE id=ser.pharmacy_id FOR UPDATE;
 PERFORM 1 FROM public.profiles WHERE id=ser.responsible_user_id FOR UPDATE;
 SELECT * INTO ser FROM pharmashift_planning.series WHERE id=p_series FOR UPDATE;
 IF ser.ends_on IS NOT NULL OR ser.state NOT IN ('accepted','proposed') OR p_target<=ser.generated_through THEN RETURN 0; END IF;
 IF NOT EXISTS (SELECT 1 FROM public.memberships m WHERE m.pharmacy_id=ser.pharmacy_id AND m.user_id=ser.responsible_user_id AND m.role='pharmacist' AND m.ended_at IS NULL AND m.started_at<=ser.created_at) THEN RETURN 0; END IF;
 IF p_target>(now() AT TIME ZONE 'Asia/Tehran')::date+366 THEN RAISE EXCEPTION 'invalid_extension_target'; END IF;
 first_day:=ser.generated_through+1;
 INSERT INTO pharmashift_planning.occurrences(pharmacy_id,responsible_user_id,series_id,rule_id,origin_date,starts_at,ends_at,hourly_rate,plan_state)
 SELECT ser.pharmacy_id,ser.responsible_user_id,ser.id,w.id,d::date,
 (d::date+w.start_time) AT TIME ZONE 'Asia/Tehran',
 ((d::date+w.end_day_offset::integer)+w.end_time) AT TIME ZONE 'Asia/Tehran',w.hourly_rate,ser.state
 FROM pharmashift_planning.weekly_rules w CROSS JOIN generate_series(first_day::timestamp,p_target::timestamp,interval '1 day') d
 WHERE w.series_id=ser.id AND (extract(dow FROM d)::integer+1)%7=w.weekday
 ON CONFLICT (series_id,rule_id,origin_date) DO NOTHING;
 GET DIAGNOSTICS inserted=ROW_COUNT;
 IF ser.state='accepted' AND EXISTS (
 SELECT FROM pharmashift_planning.occurrences a WHERE a.series_id=ser.id AND a.origin_date>=first_day AND
 (pharmashift_planning.has_performer_conflict(a,ser.responsible_user_id) OR EXISTS (
 SELECT FROM pharmashift_planning.occurrences b WHERE b.id<>a.id AND b.pharmacy_id=a.pharmacy_id AND b.plan_state='accepted' AND b.financial_mode='paid_work' AND b.completion_state<>'not_performed' AND b.starts_at<a.ends_at AND a.starts_at<b.ends_at
 ) OR EXISTS(SELECT FROM public.shifts s WHERE s.pharmacy_id=a.pharmacy_id AND s.status IN ('planned','pending','confirmed') AND ((s.shift_gdate+s.start_time::time) AT TIME ZONE 'Asia/Tehran')<a.ends_at AND ((s.shift_gdate+s.end_time::time+CASE WHEN s.end_time::time<=s.start_time::time THEN interval '1 day' ELSE interval '0' END) AT TIME ZONE 'Asia/Tehran')>a.starts_at))
 ) THEN RAISE EXCEPTION 'resolve_schedule_conflict'; END IF;
 UPDATE pharmashift_planning.series SET generated_through=p_target,renewal_error=NULL WHERE id=ser.id;
 RETURN inserted;
END $$;
REVOKE ALL ON FUNCTION pharmashift_planning.extend_open_series(uuid,date) FROM PUBLIC,anon,authenticated;
CREATE OR REPLACE FUNCTION pharmashift_planning.renew_open_series()
RETURNS void LANGUAGE plpgsql SET search_path TO '' AS $$
DECLARE sid uuid; target date:=(now() AT TIME ZONE 'Asia/Tehran')::date+366;
BEGIN
 FOR sid IN SELECT id FROM pharmashift_planning.series WHERE ends_on IS NULL AND state='accepted' AND generated_through<target ORDER BY id LOOP
 BEGIN
  PERFORM pharmashift_planning.extend_open_series(sid,target);
 EXCEPTION WHEN OTHERS THEN
  UPDATE pharmashift_planning.series SET renewal_error=SQLSTATE||':'||SQLERRM WHERE id=sid;
  RAISE WARNING 'Open series renewal failed: % %',sid,SQLSTATE;
 END;
 END LOOP;
END $$;
REVOKE ALL ON FUNCTION pharmashift_planning.renew_open_series() FROM PUBLIC,anon,authenticated;

CREATE OR REPLACE FUNCTION public.planning_respond_plan(p_request uuid, p_version integer, p_accept boolean, p_reason text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
DECLARE ser pharmashift_planning.series; actor uuid:=auth.uid();
BEGIN
 SELECT s.* INTO ser FROM pharmashift_planning.requests r JOIN pharmashift_planning.series s ON s.id=r.series_id
 WHERE r.id=p_request AND r.recipient_id=actor AND r.kind='accept_plan';
 IF ser.id IS NULL THEN RAISE EXCEPTION 'unauthorized'; END IF;
 PERFORM pharmashift_planning.require_pilot_pharmacy(ser.pharmacy_id);
 IF p_accept THEN
  PERFORM 1 FROM public.pharmacies WHERE id=ser.pharmacy_id FOR UPDATE;
  PERFORM 1 FROM public.profiles WHERE id=ser.responsible_user_id FOR UPDATE;
  IF ser.ends_on IS NULL THEN PERFORM pharmashift_planning.extend_open_series(ser.id,(now() AT TIME ZONE 'Asia/Tehran')::date+366); END IF;
  IF EXISTS(SELECT FROM pharmashift_planning.occurrences a JOIN pharmashift_planning.occurrences b
    ON b.series_id IS DISTINCT FROM a.series_id AND b.plan_state='accepted' AND b.completion_state<>'not_performed'
    AND b.financial_mode='paid_work' AND b.starts_at<a.ends_at AND a.starts_at<b.ends_at
    WHERE a.series_id=ser.id AND (b.pharmacy_id=a.pharmacy_id OR pharmashift_planning.has_performer_conflict(a,ser.responsible_user_id)))
  OR EXISTS(SELECT FROM pharmashift_planning.occurrences a JOIN public.shifts s
    ON s.status IN ('planned','pending','confirmed') AND (s.pharmacy_id=a.pharmacy_id OR s.pharmacist_id=a.responsible_user_id)
    AND ((s.shift_gdate+s.start_time::time) AT TIME ZONE 'Asia/Tehran')<a.ends_at
    AND ((s.shift_gdate+s.end_time::time+CASE WHEN s.end_time::time<=s.start_time::time THEN interval '1 day' ELSE interval '0' END) AT TIME ZONE 'Asia/Tehran')>a.starts_at
    WHERE a.series_id=ser.id) THEN RAISE EXCEPTION 'resolve_schedule_conflict'; END IF;
 END IF;
 PERFORM pharmashift_planning.respond_plan(p_request,p_version,p_accept,p_reason);
END $function$
;
SELECT cron.schedule('pharmashift-renew-open-series','15 1 * * *','SELECT pharmashift_planning.renew_open_series()');