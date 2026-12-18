-- PharmaShift 2.8.123 | phase 2. Run as ONE batch only after separate release approval.
-- A locked copy is intentional. See README-fa.md before preparing an approved copy.
BEGIN;
SET LOCAL lock_timeout='4s';
SET LOCAL statement_timeout='30s';
DO $gate$
BEGIN
 IF NOT false /* LEGACY_COMPATIBILITY_CONFIRMED */ THEN RAISE EXCEPTION 'LEGACY_COMPATIBILITY_CONFIRMED'; END IF;
END
$gate$;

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
-- pharmashift_signup_privileges
-- Deploy after clients have moved the phone check to authenticated setup.

DO $guard$
BEGIN
 IF NOT EXISTS (
   SELECT FROM pg_index i JOIN pg_attribute a ON a.attrelid=i.indrelid AND a.attnum=i.indkey[0]
   WHERE i.indrelid='public.user_contact'::regclass AND a.attname='phone'
     AND i.indisunique AND i.indisvalid AND i.indnkeyatts=1 AND i.indpred IS NULL
 ) THEN RAISE EXCEPTION 'Missing unique phone index'; END IF;
END
$guard$;
REVOKE EXECUTE ON FUNCTION public.phone_free(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.phone_free(text) TO authenticated;
-- Bodies use fully qualified table and auth references.
ALTER FUNCTION public.phone_free(text) SET search_path = '';
ALTER FUNCTION public.save_signup_info(text,text) SET search_path = '';
ALTER FUNCTION public.username_free(text) SET search_path = '';
ALTER FUNCTION public.shares_pharmacy(uuid) SET search_path = '';
DO $guard$
BEGIN
 IF has_function_privilege('anon','public.phone_free(text)','EXECUTE') THEN
  RAISE EXCEPTION 'Unexpected inherited permission';
 END IF;
END
$guard$;
-- pharmashift_restrict_trigger_execution
-- These functions are used as database triggers or are legacy trigger helpers.
-- Their execution privilege is not needed by either browser API role.
REVOKE EXECUTE ON FUNCTION
  public._sub_entries_after_ins(),
  public._sub_entries_guard(),
  public._substitutes_guard(),
  public.notify_push(),
  public.trg_pay_notif(),
  public.trg_shift_notif()
FROM PUBLIC, anon, authenticated;

-- Internal schema already denies browser USAGE. Remove redundant direct privileges too.
REVOKE EXECUTE ON FUNCTION pharmashift_admin.reject_operator_profile() FROM PUBLIC, anon, authenticated;

DO $post$
DECLARE f text;
BEGIN
 FOREACH f IN ARRAY ARRAY['public._sub_entries_after_ins()','public._sub_entries_guard()','public._substitutes_guard()','public.notify_push()','public.trg_pay_notif()','public.trg_shift_notif()','pharmashift_admin.reject_operator_profile()'] LOOP
  IF has_function_privilege('authenticated',f,'EXECUTE') OR has_function_privilege('anon',f,'EXECUTE') THEN RAISE EXCEPTION 'Unexpected browser trigger permission %',f; END IF;
 END LOOP;
 IF NOT has_function_privilege('authenticated','public.phone_free(text)','EXECUTE') THEN RAISE EXCEPTION 'Lost signed-in phone check'; END IF;
END
$post$;
NOTIFY pgrst, 'reload schema';
COMMIT;
