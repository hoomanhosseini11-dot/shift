begin;
insert into pharmashift_invitation.pilot_emails values
(sha256(convert_to('qa@example.invalid','UTF8')),now()+interval '1 minute'),
(sha256(convert_to('expired@example.invalid','UTF8')),now()-interval '1 minute');
do $qa$
begin
 assert not has_function_privilege('anon','public.pharmashift_before_user_created(jsonb)','EXECUTE');
 assert not has_function_privilege('authenticated','public.pharmashift_before_user_created(jsonb)','EXECUTE');
 assert not has_table_privilege('authenticated','pharmashift_invitation.pilot_emails','SELECT');
 assert has_schema_privilege('supabase_auth_admin','pharmashift_invitation','USAGE');
 assert has_schema_privilege('supabase_auth_admin','public','USAGE');
 assert has_function_privilege('supabase_auth_admin','public.pharmashift_before_user_created(jsonb)','EXECUTE');
 assert has_table_privilege('supabase_auth_admin','pharmashift_invitation.pilot_emails','SELECT');
 assert public.pharmashift_before_user_created('{"user":{"email":" QA@example.invalid "}}')='{}'::jsonb;
 assert public.pharmashift_before_user_created('{"user":{"email":"qa@example.invalid","app_metadata":{"provider":"google"}}}')='{}'::jsonb;
 assert public.pharmashift_before_user_created('{"user":{"email":"expired@example.invalid"}}')#>>'{error,http_code}'='403';
 assert public.pharmashift_before_user_created('{"user":{"email":"other@example.invalid"}}')#>>'{error,http_code}'='403';
 assert public.pharmashift_before_user_created('{}')#>>'{error,http_code}'='403';

end $qa$;
select current_setting('plpgsql.check_asserts') checks,'pilot gate' passed;
rollback;
