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
