-- Deploy after clients have moved the phone check to authenticated setup.
BEGIN;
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
COMMIT;
