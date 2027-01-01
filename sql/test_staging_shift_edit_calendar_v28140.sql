-- Synthetic acceptance; run as database administrator on staging only. No records are retained.
BEGIN;
DO $test$
DECLARE actor uuid:=gen_random_uuid(); ownr uuid:=gen_random_uuid(); other uuid:=gen_random_uuid(); p1 uuid:=gen_random_uuid(); p2 uuid:=gen_random_uuid(); p3 uuid:=gen_random_uuid(); m3 uuid:=gen_random_uuid(); sh uuid:=gen_random_uuid(); sh2 uuid:=gen_random_uuid(); sh3 uuid:=gen_random_uuid(); pd uuid:=gen_random_uuid(); d date:=(now() AT TIME ZONE 'Asia/Tehran')::date-1; sd text; ts timestamptz; got uuid; n numeric;
BEGIN
 sd:=pharmashift_planning.jalali_ledger_date(d);
 INSERT INTO auth.users(id,email) VALUES(actor,actor||'@example.invalid'),(ownr,ownr||'@example.invalid'),(other,other||'@example.invalid');
 INSERT INTO public.profiles(id,full_name,role,setup_done) VALUES(actor,'QA Pharmacist','pharmacist',false),(ownr,'QA Owner','owner',false),(other,'QA Other','pharmacist',false);
 INSERT INTO public.pharmacies(id,name,created_by,owner_id,hourly_rate,base_hourly_rate) VALUES(p1,'QA P1',actor,NULL,1000000,1000000),(p2,'QA P2',actor,NULL,1000000,1000000),(p3,'QA P3',ownr,ownr,1000000,1000000);
 INSERT INTO public.memberships(id,pharmacy_id,user_id,role,history_visible_from) VALUES(gen_random_uuid(),p1,actor,'pharmacist',now()-interval '10 days'),(gen_random_uuid(),p2,actor,'pharmacist',now()-interval '10 days'),(m3,p3,actor,'pharmacist',now()-interval '10 days'),(gen_random_uuid(),p3,ownr,'owner',now()-interval '10 days');
 INSERT INTO public.membership_rate_periods(membership_id,effective_on,hourly_rate) VALUES(m3,d-10,1000000);
 PERFORM set_config('request.jwt.claim.sub',actor::text,true);
 PERFORM set_config('request.jwt.claim.role','authenticated',true);
 INSERT INTO public.shifts(id,pharmacy_id,pharmacist_id,pharmacist_name,shift_date,shift_gdate,start_time,end_time,hours,rate_mode,rate,amount,status)
 VALUES(sh,p1,actor,'QA Pharmacist',sd,d,'08:00','10:00',2,'hourly',1000000,2000000,'confirmed'),(sh2,p2,actor,'QA Pharmacist',sd,d,'15:00','18:00',3,'hourly',1000000,3000000,'confirmed'),(sh3,p1,actor,'QA Pharmacist',pharmashift_planning.jalali_ledger_date(d+2),d+2,'08:00','10:00',2,'hourly',1000000,2000000,'planned');
 SELECT updated_at INTO ts FROM public.shifts WHERE id=sh;
 got:=public.phase1_edit_legacy_shift(sh,ts,p2,sd,d,'08:00','11:00','hourly',1200000,'','edited');
 IF got<>sh OR NOT EXISTS(SELECT FROM public.shifts WHERE id=sh AND pharmacy_id=p2 AND amount=3600000 AND status='confirmed' AND note='edited') THEN RAISE EXCEPTION 'FAIL private edit/move'; END IF;
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh,ts,p2,sd,d,'08:00','11:00','hourly',1200000,'','');RAISE EXCEPTION 'FAIL stale accepted';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'shift_changed_refresh' THEN RAISE; END IF;END;
 SELECT sum(overlap_minutes) INTO n FROM public.phase1_shift_conflicts(d,'16:00','19:00',sh);
 IF n<>120 THEN RAISE EXCEPTION 'FAIL conflict minutes %',n;END IF;
 SELECT updated_at INTO ts FROM public.shifts WHERE id=sh;
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh,ts,p1,sd,d,'16:00','19:00','hourly',1000000,'','');RAISE EXCEPTION 'FAIL overlap accepted';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'shift_overlap' THEN RAISE; END IF;END;
 -- Private payment lock.
 INSERT INTO public.payments(id,pharmacy_id,pharmacist_id,created_by,amount,status,paid_date,paid_gdate) VALUES(pd,p2,actor,actor,1000000,'confirmed',sd,d);
 INSERT INTO public.payment_items(payment_id,shift_id,amount) VALUES(pd,sh2,1000000);
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh2,(SELECT updated_at FROM public.shifts WHERE id=sh2),p1,sd,d,'15:00','18:00','hourly',1000000,'','');RAISE EXCEPTION 'FAIL paid accepted';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'payment_locked' THEN RAISE;END IF;END;
 -- Move to connected pharmacy; agreement overrides manual amount.
 got:=public.phase1_edit_legacy_shift(sh,ts,p3,sd,d,'08:00','11:00','total',123,'','linked');
 IF got<>sh OR NOT EXISTS(SELECT FROM public.shifts WHERE id=sh AND pharmacy_id=p3 AND amount=3000000 AND status='pending' AND uses_pharmacy_rate) THEN RAISE EXCEPTION 'FAIL connected move/rate';END IF;
 SELECT updated_at INTO ts FROM public.shifts WHERE id=sh;
 got:=public.phase1_edit_legacy_shift(sh,ts,p3,sd,d,'08:00','12:00','hourly',987,'','linked edit');
 IF NOT EXISTS(SELECT FROM public.shifts WHERE id=sh AND status='pending' AND amount=4000000) THEN RAISE EXCEPTION 'FAIL pending edit';END IF;
 UPDATE public.shifts SET status='confirmed' WHERE id=sh;
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh,(SELECT updated_at FROM public.shifts WHERE id=sh),p1,sd,d,'08:00','12:00','hourly',1000000,'','');RAISE EXCEPTION 'FAIL confirmed linked accepted';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'shift_not_editable' THEN RAISE;END IF;END;
 SELECT sum(projected_net) INTO n FROM public.phase1_calendar_net_projection(d,d+3);
 IF n<>9000000 THEN RAISE EXCEPTION 'FAIL net projection %',n;END IF;
 SELECT sum(actual_net) INTO n FROM public.phase1_calendar_net_projection(d,d+3);
 IF n<>7000000 THEN RAISE EXCEPTION 'FAIL actual net %',n;END IF;
 PERFORM set_config('request.jwt.claim.sub',other::text,true);
 IF EXISTS(SELECT FROM public.phase1_shift_conflicts(d,'08:00','18:00',NULL)) OR EXISTS(SELECT FROM public.phase1_calendar_net_projection(d,d+3)) THEN RAISE EXCEPTION 'FAIL cross-user data leak';END IF;
 BEGIN PERFORM public.phase1_edit_legacy_shift(sh,ts,p3,sd,d,'08:00','12:00','hourly',1000000,'','');RAISE EXCEPTION 'FAIL foreign edit accepted';EXCEPTION WHEN OTHERS THEN IF SQLERRM<>'shift_changed_refresh' THEN RAISE;END IF;END;
END $test$;
ROLLBACK;
