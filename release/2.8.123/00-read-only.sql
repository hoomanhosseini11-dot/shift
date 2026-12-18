begin read only;
set local statement_timeout='6s';
select
 (select count(*) from pg_proc where pronamespace='public'::regnamespace and proname in ('propose_membership_rate','my_pending_rates','decide_membership_rate') and has_function_privilege('authenticated',oid,'EXECUTE')) rate_methods,
 (select count(*) from pg_proc where pronamespace='public'::regnamespace and proname='set_membership_dated_rate' and has_function_privilege('authenticated',oid,'EXECUTE')) old_rate_callable,
 (select count(*) from pg_proc where pronamespace='public'::regnamespace and proname='phone_free' and has_function_privilege('anon',oid,'EXECUTE')) guest_phone,
 (select count(*) from pg_proc where pronamespace='public'::regnamespace and proname='pharmashift_before_user_created' and has_function_privilege('supabase_auth_admin',oid,'EXECUTE') and not has_function_privilege('anon',oid,'EXECUTE') and not has_function_privilege('authenticated',oid,'EXECUTE')) invite_function,
 (select count(*) from unnest(array['phone','province','user_id']) c where has_column_privilege('authenticated','public.user_contact',c,'SELECT')) contact_columns,
 (select count(*) from pg_policies where schemaname='public' and tablename='user_contact' and cmd='SELECT' and qual='(user_id = auth.uid())') contact_self,
 (select count(*) from pg_proc where pronamespace='public'::regnamespace and proname in ('_sub_entries_after_ins','_sub_entries_guard','_substitutes_guard','notify_push','trg_pay_notif','trg_shift_notif') and (has_function_privilege('anon',oid,'EXECUTE') or has_function_privilege('authenticated',oid,'EXECUTE'))) trigger_grants,
 (select count(*) from pg_class where relnamespace='public'::regnamespace and relname in ('payments','payment_items','shifts','memberships','member_details','profiles','user_contact','invites','pharmacies') and relrowsecurity) rls_tables;
rollback;
