-- Synthetic regression, no retained rows. Run in a transaction and roll back.
BEGIN;
DO $test$
DECLARE actor uuid:=gen_random_uuid(); ownr uuid:=gen_random_uuid(); other uuid:=gen_random_uuid();
 p1 uuid:=gen_random_uuid(); p2 uuid:=gen_random_uuid(); pc uuid:=gen_random_uuid();
 ser uuid:=gen_random_uuid(); rule uuid:=gen_random_uuid(); occ uuid:=gen_random_uuid(); occ2 uuid:=gen_random_uuid(); occ3 uuid:=gen_random_uuid();
 sh uuid; sh3 uuid; pmt uuid:=gen_random_uuid(); d date:=(now() AT TIME ZONE 'Asia/Tehran')::date-2;
 sd text; ts timestamptz; ver int; got uuid; n numeric; m3 uuid:=gen_random_uuid();
BEGIN
 sd:=pharmashift_planning.jalali_ledger_date(d);
 INSERT INTO auth.users(id,email) VALUES(actor,actor||'@example.invalid'),(ownr,ownr||'@example.invalid'),(other,other||'@example.invalid');
 INSERT INTO public.profiles(id,full_name,role,setup_done) VALUES(actor,'QA Pharmacist','pharmacist',false),(ownr,'QA Owner','owner',false),(other,'QA Other','pharmacist',false);
 INSERT INTO public.pharmacies(id,name,created_by,owner_id,hourly_rate,base_hourly_rate) VALUES(p1,'QA P1',actor,NULL,5000000,5000000),(p2,'QA P2',actor,NULL,5000000,5000000),(pc,'QA PC',ownr,ownr,5000000,5000000);
 INSERT INTO public.memberships(id,pharmacy_id,user_id,role,history_visible_from) VALUES(gen_random_uuid(),p1,actor,'pharmacist',now()-interval '30 days'),(gen_random_uuid(),p2,actor,'pharmacist',now()-interval '30 days'),(m3,pc,actor,'pharmacist',now()-interval '30 days'),(gen_random_uuid(),pc,ownr,'owner',now()-interval '30 days');
 INSERT INTO public.membership_rate_periods(membership_id,effective_on,hourly_rate) VALUES(m3,d-10,5000000);
 PERFORM set_config('request.jwt.claim.sub',actor::text,true);
 PERFORM set_config('request.jwt.claim.role','authenticated',true);
 INSERT INTO pharmashift_planning.series(id,pharmacy_id,responsible_user_id,created_by,starts_on,state,generated_through) VALUES(ser,p1,actor,actor,d,'accepted',d+7);
 INSERT INTO pharmashift_planning.weekly_rules(id,series_id,weekday,start_time,end_time,hourly_rate) VALUES(rule,ser,extract(isodow from d)::int%7,'16:00','22:00',5000000);
 INSERT INTO pharmashift_planning.occurrences(id,pharmacy_id,responsible_user_id,series_id,rule_id,origin_date,starts_at,ends_at,hourly_rate,plan_state)
 VALUES(occ,p1,actor,ser,rule,d,(d+time '16:00') AT TIME ZONE 'Asia/Tehran',(d+time '22:00') AT TIME ZONE 'Asia/Tehran',5000000,'accepted'),
 (occ2,p1,actor,ser,rule,d+7,(d+7+time '16:00') AT TIME ZONE 'Asia/Tehran',(d+7+time '22:00') AT TIME ZONE 'Asia/Tehran',5000000,'accepted');
 PERFORM pharmashift_planning.report_work(occ,1,(d+time '16:00') AT TIME ZONE 'Asia/Tehran',(d+time '22:00') AT TIME ZONE 'Asia/Tehran');
 SELECT legacy_shift_id,version INTO sh,ver FROM pharmashift_planning.occurrences WHERE id=occ;
 SELECT updated_at INTO ts FROM public.shifts WHERE id=sh;
 -- Exact screenshot path: completed private recurring shift, new time and manual hourly rate.
 got:=public.phase1_edit_legacy_shift(sh,ts,p1,sd,d,'16:00','21:30','hourly',5000000,'','QA corrected');
 IF got IS DISTINCT FROM sh OR NOT EXISTS(SELECT FROM public.shifts WHERE id=sh AND status='confirmed' AND amount=27500000 AND hours=5.5 AND note='QA corrected') THEN RAISE EXCEPTION 'FAIL ledger edit';END IF;
 IF NOT EXISTS(SELECT FROM pharmashift_planning.occurrences WHERE id=occ AND legacy_shift_id=sh AND version=ver+1 AND hourly_rate=5000000 AND ends_at=(d+time '21:30') AT TIME ZONE 'Asia/Tehran' AND series_id=ser AND rule_id=rule AND origin_date=d) THEN RAISE EXCEPTION 'FAIL occurrence sync';END IF;
 IF NOT EXISTS(SELECT FROM pharmashift_planning.weekly_rules WHERE id=rule AND end_time='22:00') OR NOT EXISTS(SELECT FROM pharmashift_planning.occurrences WHERE id=occ2 AND version=1 AND ends_at=(d+7+time '22:00') AT TIME ZONE 'Asia/Tehran') THEN RAISE EXCEPTION 'FAIL recurrence changed';END IF;
 IF (SELECT count(*) FROM pharmashift_planning.events WHERE occurrence_id=occ AND event_kind='private_work_corrected')<>1 THEN RAISE EXCEPTION 'FAIL audit';END IF;
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh,ts,p1,sd,d,'16:00','21:30','hourly',5000000,'','');RAISE EXCEPTION 'FAIL stale';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'shift_changed_refresh' THEN RAISE;END IF;END;
 SELECT updated_at INTO ts FROM public.shifts WHERE id=sh;
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh,ts,p2,sd,d,'16:00','21:30','hourly',5000000,'','');RAISE EXCEPTION 'FAIL pharmacy move';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'تغییر داروخانه برای کارکرد ثبت‌شده از برنامه مجاز نیست.' THEN RAISE;END IF;END;
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh,ts,p1,sd,d,'16:00','21:30','hourly',5000000,'QA substitute','');RAISE EXCEPTION 'FAIL substitute';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'resolve_substitute_financial_commitment' THEN RAISE;END IF;END;
 PERFORM set_config('request.jwt.claim.sub',other::text,true);
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh,ts,p1,sd,d,'16:00','21:30','hourly',5000000,'','');RAISE EXCEPTION 'FAIL foreign actor';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'shift_changed_refresh' THEN RAISE;END IF;END;
 PERFORM set_config('request.jwt.claim.sub',actor::text,true);
 -- Exact minutes: not rounded display hours for the financial calculation.
 PERFORM public.phase1_edit_legacy_shift(sh,ts,p1,sd,d,'16:00','16:01','hourly',5000000,'','');
 IF NOT EXISTS(SELECT FROM public.shifts WHERE id=sh AND amount=83333 AND hours=0.02) THEN RAISE EXCEPTION 'FAIL minute arithmetic';END IF;
 SELECT updated_at INTO ts FROM public.shifts WHERE id=sh;
 PERFORM public.phase1_edit_legacy_shift(sh,ts,p1,sd,d,'16:00','21:30','total',27500001,'','');
 IF NOT EXISTS(SELECT FROM public.shifts WHERE id=sh AND amount=27500001 AND rate=5000000 AND rate_mode='total') THEN RAISE EXCEPTION 'FAIL total mode';END IF;
 SELECT sum(actual_net) INTO n FROM public.phase1_calendar_net_projection(d,d+1);
 IF n<>27500001 THEN RAISE EXCEPTION 'FAIL projection amount %',n;END IF;
 INSERT INTO public.payments(id,pharmacy_id,pharmacist_id,created_by,amount,status,paid_date,paid_gdate) VALUES(pmt,p1,actor,actor,1000000,'confirmed',sd,d);
 INSERT INTO public.payment_items(payment_id,shift_id,amount) VALUES(pmt,sh,1000000);
 SELECT updated_at INTO ts FROM public.shifts WHERE id=sh;
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh,ts,p1,sd,d,'16:00','21:30','hourly',5000000,'','');RAISE EXCEPTION 'FAIL paid';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'payment_locked' THEN RAISE;END IF;END;
 -- Connected work still requires owner review and is immutable after confirmation.
 INSERT INTO pharmashift_planning.occurrences(id,pharmacy_id,responsible_user_id,starts_at,ends_at,hourly_rate,plan_state) VALUES(occ3,pc,actor,(d+time '08:00') AT TIME ZONE 'Asia/Tehran',(d+time '10:00') AT TIME ZONE 'Asia/Tehran',5000000,'accepted');
 PERFORM pharmashift_planning.report_work(occ3,1,(d+time '08:00') AT TIME ZONE 'Asia/Tehran',(d+time '10:00') AT TIME ZONE 'Asia/Tehran');
 PERFORM pharmashift_planning.report_work(occ3,2,(d+time '08:00') AT TIME ZONE 'Asia/Tehran',(d+time '11:00') AT TIME ZONE 'Asia/Tehran');
 PERFORM set_config('request.jwt.claim.sub',ownr::text,true);
 sh3:=pharmashift_planning.confirm_work(occ3,3);
 SELECT updated_at INTO ts FROM public.shifts WHERE id=sh3;
 PERFORM set_config('request.jwt.claim.sub',actor::text,true);
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh3,ts,pc,sd,d,'08:00','12:00','hourly',5000000,'','');RAISE EXCEPTION 'FAIL confirmed shared';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'shift_not_editable' THEN RAISE;END IF;END;
END $test$;
ROLLBACK;
