begin;
do $qa$
declare p uuid; u text; a text; b text; o pharmashift_planning.occurrences;
begin
 select id,username into strict p,u from profiles where username='demo_arman' and role='pharmacist' and setup_done;
 select md5(string_agg(row_to_json(x)::text,',' order by id)) into a from shifts x where pharmacist_id=p;
 select md5(string_agg(row_to_json(x)::text,',' order by id)) into b from payments x where pharmacist_id=p;
 assert a is not null and b is not null;
 select x.* into strict o from pharmashift_planning.occurrences x where responsible_user_id=p and starts_at>now() and plan_state='accepted' and completion_state='unreported' and financial_mode='paid_work' and not exists(select from pharmashift_planning.assignments where occurrence_id=x.id) order by starts_at limit 1;
 o.id:=gen_random_uuid();
 assert pharmashift_planning.has_performer_conflict(o,p);
 o.starts_at:=o.ends_at+interval '50 years';o.ends_at:=o.starts_at+interval '1 hour';
 assert not pharmashift_planning.has_performer_conflict(o,p);
 update profiles set setup_done=false where id=p;
 perform set_config('request.jwt.claim.sub',p::text,true);
 set local role authenticated;
 perform public.save_signup_info('0912'||lpad((random()*9999999)::int::text,7,'0'),'تهران');
 begin perform public.complete_profile('آزمون قدیمی','owner');raise exception 'role';
 exception when insufficient_privilege then if sqlerrm<>'role_change_not_allowed' then raise;end if;end;
 perform public.complete_profile('آزمون قدیمی','pharmacist');
 reset role;
 assert exists(select from profiles where id=p and setup_done and role='pharmacist' and username=u);
 assert a=(select md5(string_agg(row_to_json(x)::text,',' order by id)) from shifts x where pharmacist_id=p);
 assert b=(select md5(string_agg(row_to_json(x)::text,',' order by id)) from payments x where pharmacist_id=p);
end $qa$;
select current_setting('plpgsql.check_asserts') checks,'legacy and conflict' passed;
rollback;
