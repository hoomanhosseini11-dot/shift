begin;
do $qa$
declare p uuid; before_state text; after_state text;
begin
 select id into strict p from profiles where username='demo_arman' and setup_done;
 assert not exists(select from member_details where user_id=p);
 select md5(string_agg(z,',' order by z)) into before_state from (
 select row_to_json(t)::text z from shifts t where pharmacist_id=p
 union all select row_to_json(t)::text from payments t where pharmacist_id=p
 union all select row_to_json(t)::text from memberships t where user_id=p
 union all select row_to_json(t)::text from profiles t where id=p
 union all select row_to_json(t)::text from user_contact t where user_id=p) x;
 assert before_state is not null;
 perform set_config('request.jwt.claim.sub',p::text,true);
 set local role authenticated;
 perform public.save_my_details('09000000000','','','','');
 assert exists(select from member_details where user_id=p and phone='09000000000');
 reset role;
 select md5(string_agg(z,',' order by z)) into after_state from (
 select row_to_json(t)::text z from shifts t where pharmacist_id=p
 union all select row_to_json(t)::text from payments t where pharmacist_id=p
 union all select row_to_json(t)::text from memberships t where user_id=p
 union all select row_to_json(t)::text from profiles t where id=p
 union all select row_to_json(t)::text from user_contact t where user_id=p) x;
 assert before_state=after_state;
end $qa$;
select current_setting('plpgsql.check_asserts') checks,'profile contact preserved history' passed;
rollback;
