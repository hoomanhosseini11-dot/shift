begin;
set local statement_timeout='10s';
do $qa$
declare m public.memberships; own uuid; d date; proposed bigint; proposal uuid; snap text; affected int; next_day date;
begin
 if current_setting('plpgsql.check_asserts')<>'on' then raise exception 'checks disabled';end if;
 select * into strict m from public.memberships where user_id=(select id from public.profiles where username='demo_arman') and ended_at is null and pharmacy_id in (select id from public.pharmacies where owner_id=(select id from public.profiles where username='demo_sara'));
 select owner_id into strict own from public.pharmacies where id=m.pharmacy_id;
 select (starts_at at time zone 'Asia/Tehran')::date,hourly_rate+10001 into strict d,proposed from pharmashift_planning.occurrences where pharmacy_id=m.pharmacy_id and responsible_user_id=m.user_id and legacy_shift_id is null and completion_state='unreported' and plan_state='accepted' and financial_mode='paid_work' and starts_at>now() order by starts_at limit 1;
 select min(effective_on) into next_day from public.membership_rate_periods where membership_id=m.id and effective_on>d;
 create temporary table candidates on commit drop as select id,version,hourly_rate from pharmashift_planning.occurrences where pharmacy_id=m.pharmacy_id and responsible_user_id=m.user_id and legacy_shift_id is null and completion_state='unreported' and plan_state='accepted' and financial_mode='paid_work' and starts_at>now() and (starts_at at time zone 'Asia/Tehran')::date>=d and (next_day is null or (starts_at at time zone 'Asia/Tehran')::date<next_day);
 assert exists(select from public.payment_items);
 snap:=(select md5(coalesce(string_agg(j,',' order by j),'')) from (
 select 'pay'||row_to_json(x)::text j from public.payments x
 union all select 'item'||row_to_json(x)::text from public.payment_items x
 union all select 'opening'||row_to_json(x)::text from pharmashift_planning.history_payment_items x
 union all select 'sub'||row_to_json(x)::text from public.substitute_entries x
 union all select 'shift'||row_to_json(x)::text from public.shifts x where exists(select from public.payment_items i where i.shift_id=x.id) or exists(select from public.substitute_entries s where s.shift_id=x.id) or exists(select from pharmashift_planning.history_payment_items h where h.source_shift_id=x.id)
 union all select 'assign'||row_to_json(x)::text from pharmashift_planning.assignments x
) z);
 perform set_config('request.jwt.claim.sub',own::text,true);
 proposal:=public.propose_membership_rate(m.id,d,proposed);
 perform set_config('request.jwt.claim.sub',m.user_id::text,true);
 perform public.decide_membership_rate(proposal,true);
 select count(*) into affected from candidates c join pharmashift_planning.occurrences o using(id) where o.hourly_rate=proposed and o.version=c.version+1 and o.legacy_shift_id is null;
 assert affected>0 and affected=(select count(*) from candidates);
 assert snap=(select md5(coalesce(string_agg(j,',' order by j),'')) from (
 select 'pay'||row_to_json(x)::text j from public.payments x
 union all select 'item'||row_to_json(x)::text from public.payment_items x
 union all select 'opening'||row_to_json(x)::text from pharmashift_planning.history_payment_items x
 union all select 'sub'||row_to_json(x)::text from public.substitute_entries x
 union all select 'shift'||row_to_json(x)::text from public.shifts x where exists(select from public.payment_items i where i.shift_id=x.id) or exists(select from public.substitute_entries s where s.shift_id=x.id) or exists(select from pharmashift_planning.history_payment_items h where h.source_shift_id=x.id)
 union all select 'assign'||row_to_json(x)::text from pharmashift_planning.assignments x
) z);
 perform set_config('qa.changed',affected::text,true);
end $qa$;
select current_setting('qa.changed') as eligible_updated,(select count(*) from public.payment_items) items,(select count(*) from pharmashift_planning.history_payment_items) history_items,(select count(*) from public.substitute_entries) sub_entries,'unchanged' allocation_snapshot;
rollback;
