-- PharmaShift 2.8.123 | phase 1. Run as ONE batch only after separate release approval.
-- A locked copy is intentional. See README-fa.md before preparing an approved copy.
BEGIN;
SET LOCAL lock_timeout='4s';
SET LOCAL statement_timeout='30s';
DO $gate$
BEGIN
 IF NOT false /* BACKUP_AND_RATE_CUTOVER_APPROVED */ THEN RAISE EXCEPTION 'BACKUP_AND_RATE_CUTOVER_APPROVED'; END IF;
END
$gate$;

DO $baseline$
BEGIN
 IF to_regnamespace('pharmashift_invitation') IS NOT NULL
 OR to_regclass('pharmashift_internal.rate_proposals') IS NOT NULL
 OR to_regprocedure('public.notif_add(uuid,text,text,text,text,bigint,text)') IS NULL
 OR to_regprocedure('public.set_membership_dated_rate(uuid,date,bigint)') IS NULL
 OR to_regclass('public.membership_rate_periods') IS NULL
 OR to_regclass('pharmashift_planning.occurrences') IS NULL
 THEN RAISE EXCEPTION 'Unexpected baseline; stop and compare release state'; END IF;
END
$baseline$;
-- pharmashift_restore_own_contact_read
-- The existing SELECT policy limits authenticated reads to user_id = auth.uid().
-- Only the columns used by profile display and signup recovery need API grants.
LOCK TABLE public.user_contact IN SHARE ROW EXCLUSIVE MODE;
DO $guard$
BEGIN
 IF NOT (SELECT relrowsecurity FROM pg_class WHERE oid='public.user_contact'::regclass)
 OR EXISTS (SELECT FROM pg_roles WHERE rolname='authenticated' AND (rolbypassrls OR rolsuper))
 OR (SELECT count(*) FROM pg_policy WHERE polrelid='public.user_contact'::regclass AND polcmd IN ('*','r')) <> 1
 OR NOT EXISTS (
  SELECT FROM pg_policy WHERE polrelid='public.user_contact'::regclass AND polcmd='r'
   AND polpermissive AND pg_get_expr(polqual,polrelid)='(user_id = auth.uid())'
   AND (0::oid = ANY(polroles) OR 'authenticated'::regrole::oid = ANY(polroles))
 ) THEN RAISE EXCEPTION 'Review user_contact read policies before applying column privileges'; END IF;
END
$guard$;
GRANT SELECT (user_id, phone, province) ON public.user_contact TO authenticated;
-- pharmashift_rate_approval
-- Apply before 2.8.122. Earlier owners must upgrade before proposing new rates.
create table pharmashift_internal.rate_proposals (
 id uuid primary key default gen_random_uuid(),
 membership_id uuid not null references public.memberships(id),
 proposer uuid not null,
 effective_on date not null,
 hourly_rate bigint not null check(hourly_rate between 1 and 1000000000000),
 state text not null default 'pending' check(state in ('pending','approved','rejected','superseded')),
 created_at timestamptz not null default now(),
 decided_at timestamptz
);
alter table pharmashift_internal.rate_proposals enable row level security;
revoke all on pharmashift_internal.rate_proposals from public,anon,authenticated;
create unique index rate_proposals_current on pharmashift_internal.rate_proposals(membership_id,effective_on) where state='pending';

create or replace function public.set_membership_dated_rate(p_membership uuid,p_day date,p_rate bigint)
returns void language plpgsql security definer set search_path='' as $$
begin
 raise exception 'rate_approval_upgrade_required';
end $$;
revoke execute on function public.set_membership_dated_rate(uuid,date,bigint) from public,anon,authenticated;

create function public.propose_membership_rate(p_membership uuid,p_day date,p_rate bigint)
returns uuid language plpgsql security definer set search_path='' as $$
declare m public.memberships; ph public.pharmacies; proposal uuid;
begin
 select * into m from public.memberships where id=p_membership and role='pharmacist' and ended_at is null for update;
 select * into ph from public.pharmacies where id=m.pharmacy_id for share;
 if auth.uid() is null or m.id is null or ph.owner_id is distinct from auth.uid() or m.user_id=auth.uid() then raise exception 'unauthorized'; end if;
 if p_day is null or not isfinite(p_day) or p_day<(now() at time zone 'Asia/Tehran')::date or p_rate is null or p_rate not between 1 and 1000000000000 then raise exception 'invalid_effective_rate'; end if;
 select id into proposal from pharmashift_internal.rate_proposals where membership_id=m.id and effective_on=p_day and state='pending' and hourly_rate=p_rate and proposer=auth.uid();
 if found then return proposal; end if;
 update pharmashift_internal.rate_proposals set state='superseded',decided_at=now() where membership_id=m.id and effective_on=p_day and state='pending';
 insert into pharmashift_internal.rate_proposals(membership_id,proposer,effective_on,hourly_rate) values(m.id,auth.uid(),p_day,p_rate) returning id into proposal;
 perform public.notif_add(m.user_id,m.pharmacy_id::text,'rate_proposed','پیشنهاد نرخ ساعتی',ph.name||' · پیشنهاد را در خانه بررسی کنید',p_rate,proposal::text);
 return proposal;
end $$;

create function public.my_pending_rates()
returns table(id uuid,pharmacy_id uuid,pharmacy_name text,pharmacist_name text,effective_on date,hourly_rate bigint)
language sql stable security definer set search_path='' as $$
 select r.id,ph.id,ph.name::text,u.full_name::text,r.effective_on,r.hourly_rate
 from pharmashift_internal.rate_proposals r join public.memberships m on m.id=r.membership_id
 join public.pharmacies ph on ph.id=m.pharmacy_id and ph.owner_id=r.proposer
 join public.profiles u on u.id=m.user_id
 where r.state='pending' and m.ended_at is null and m.role='pharmacist'
 and auth.uid() in (m.user_id,r.proposer) and r.effective_on>=(now() at time zone 'Asia/Tehran')::date
 order by r.effective_on,r.id
$$;

create function public.decide_membership_rate(p_id uuid,p_accept boolean)
returns void language plpgsql security definer set search_path='' as $$
declare m public.memberships; ph public.pharmacies; r pharmashift_internal.rate_proposals; p_rate bigint; p_day date;
begin
 select * into m from public.memberships where id=(select membership_id from pharmashift_internal.rate_proposals where id=p_id) and user_id=auth.uid() and role='pharmacist' and ended_at is null for update;
 if m.id is null or p_accept is null then raise exception 'unauthorized'; end if;
 select * into ph from public.pharmacies where id=m.pharmacy_id for share;
 select * into r from pharmashift_internal.rate_proposals where id=p_id and membership_id=m.id and proposer=ph.owner_id and proposer<>auth.uid() and state='pending' for update;
 if r.id is null or r.effective_on<(now() at time zone 'Asia/Tehran')::date then raise exception 'rate_proposal_expired'; end if;
 p_rate:=r.hourly_rate;
 p_day:=r.effective_on;
 update pharmashift_internal.rate_proposals set state=case when p_accept then 'approved' else 'rejected' end,decided_at=now() where id=p_id;
 perform public.notif_add(r.proposer,m.pharmacy_id::text,'rate_decided',case when p_accept then 'نرخ پیشنهادی تأیید شد' else 'نرخ پیشنهادی رد شد' end,ph.name||' · '||to_char(p_day,'YYYY-MM-DD'),p_rate,p_id::text);
 if not p_accept then return; end if;
 insert into public.membership_rate_periods(membership_id,effective_on,hourly_rate)
 values(m.id,p_day,p_rate) on conflict(membership_id,effective_on) do update set hourly_rate=excluded.hourly_rate;
 update public.shifts s set rate=p_rate,amount=round(s.hours*p_rate),updated_at=now()
 where s.pharmacy_id=m.pharmacy_id and s.pharmacist_id=m.user_id and s.shift_gdate>=p_day
 and s.uses_pharmacy_rate and s.status='planned' and s.shift_gdate+s.start_time::time>(now() at time zone 'Asia/Tehran')
 and not exists(select from public.payment_items i join public.payments p on p.id=i.payment_id where i.shift_id=s.id and p.status in ('pending','confirmed'))
 and not exists(select from public.membership_rate_periods x where x.membership_id=m.id and x.effective_on>p_day and x.effective_on<=s.shift_gdate);
 update pharmashift_planning.occurrences o set hourly_rate=p_rate,version=version+1
 where o.pharmacy_id=m.pharmacy_id and o.responsible_user_id=m.user_id and o.financial_mode='paid_work'
 and o.legacy_shift_id is null and o.completion_state='unreported' and o.plan_state='accepted'
 and o.starts_at>now() and (o.starts_at at time zone 'Asia/Tehran')::date>=p_day
 and not exists(select from public.membership_rate_periods x where x.membership_id=m.id and x.effective_on>p_day and x.effective_on<=(o.starts_at at time zone 'Asia/Tehran')::date);
end $$;
revoke execute on function public.propose_membership_rate(uuid,date,bigint),public.my_pending_rates(),public.decide_membership_rate(uuid,boolean) from public,anon;
grant execute on function public.propose_membership_rate(uuid,date,bigint),public.my_pending_rates(),public.decide_membership_rate(uuid,boolean) to authenticated;
-- pilot_email_gate
-- Deploy as one migration. Inactive until selected in Authentication > Hooks.
create schema pharmashift_invitation;
revoke all on schema pharmashift_invitation from public, anon, authenticated;
grant usage on schema pharmashift_invitation to supabase_auth_admin;
create table pharmashift_invitation.pilot_emails(
 email_digest bytea primary key check(octet_length(email_digest)=32),
 expires_at timestamptz not null
);
alter table pharmashift_invitation.pilot_emails enable row level security;
revoke all on pharmashift_invitation.pilot_emails from public,anon,authenticated;
grant select on pharmashift_invitation.pilot_emails to supabase_auth_admin;
create policy auth_read on pharmashift_invitation.pilot_emails for select to supabase_auth_admin using (expires_at>now());
create function public.pharmashift_before_user_created(event jsonb)
returns jsonb language plpgsql stable security invoker set search_path='' as $hook$
declare addr text:=lower(btrim(event #>> '{user,email}'));
begin
 if addr is not null and addr<>'' and exists(
  select from pharmashift_invitation.pilot_emails
  where email_digest=sha256(convert_to(addr,'UTF8')) and expires_at>now()
 ) then return '{}'::jsonb; end if;
 return jsonb_build_object('error',jsonb_build_object('http_code',403,'message','عضویت در دوره آزمایشی فقط با دعوت امکان‌پذیر است.'));
end $hook$;
revoke all on function public.pharmashift_before_user_created(jsonb) from public,anon,authenticated;
grant execute on function public.pharmashift_before_user_created(jsonb) to supabase_auth_admin;

DO $check$
DECLARE f text;
BEGIN
 FOREACH f IN ARRAY ARRAY['public.propose_membership_rate(uuid,date,bigint)','public.my_pending_rates()','public.decide_membership_rate(uuid,boolean)'] LOOP
  IF NOT has_function_privilege('authenticated',f,'EXECUTE') OR has_function_privilege('anon',f,'EXECUTE') THEN RAISE EXCEPTION 'Wrong grants on %',f; END IF;
 END LOOP;
 IF has_function_privilege('authenticated','public.set_membership_dated_rate(uuid,date,bigint)','EXECUTE')
 OR has_function_privilege('anon','public.set_membership_dated_rate(uuid,date,bigint)','EXECUTE')
 OR has_function_privilege('authenticated','public.pharmashift_before_user_created(jsonb)','EXECUTE')
 OR has_function_privilege('anon','public.pharmashift_before_user_created(jsonb)','EXECUTE')
 OR NOT has_function_privilege('supabase_auth_admin','public.pharmashift_before_user_created(jsonb)','EXECUTE')
 OR NOT has_schema_privilege('supabase_auth_admin','public','USAGE')
 OR NOT has_table_privilege('supabase_auth_admin','pharmashift_invitation.pilot_emails','SELECT')
 OR has_table_privilege('authenticated','pharmashift_invitation.pilot_emails','SELECT,INSERT,UPDATE,DELETE')
 OR has_table_privilege('anon','pharmashift_invitation.pilot_emails','SELECT,INSERT,UPDATE,DELETE')
 THEN RAISE EXCEPTION 'Check rate or invitation privileges'; END IF;
 FOREACH f IN ARRAY ARRAY['phone','province','user_id'] LOOP
  IF NOT has_column_privilege('authenticated','public.user_contact',f,'SELECT') OR has_column_privilege('anon','public.user_contact',f,'SELECT') THEN RAISE EXCEPTION 'Wrong contact grants'; END IF;
 END LOOP;
END
$check$;
NOTIFY pgrst, 'reload schema';
COMMIT;
