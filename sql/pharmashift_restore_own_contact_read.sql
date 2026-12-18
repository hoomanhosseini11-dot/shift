BEGIN;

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

COMMIT;
