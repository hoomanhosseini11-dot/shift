begin;
do $qa$
declare p uuid; own uuid; m uuid; other uuid;
begin
 select id into strict p from profiles where username='demo_arman';
 select id into strict own from profiles where username='demo_sara';
 select id into strict other from profiles where username='demo_mahsa';
 select x.id into strict m from memberships x join pharmacies y on y.id=x.pharmacy_id where x.user_id=p and y.owner_id=own and x.ended_at is null;
 insert into member_details(user_id,bank_name) values(p,'آزمایش موقت'),(own,'آزمایش موقت');
 set local role authenticated;
 perform set_config('request.jwt.claim.sub',own::text,true);
 assert exists(select from member_details where user_id=p);
 perform set_config('request.jwt.claim.sub',other::text,true);
 assert not exists(select from member_details where user_id=p);
 perform set_config('request.jwt.claim.sub',p::text,true);
 assert exists(select from member_details where user_id=own);
 reset role;
 update memberships set ended_at=now() where id=m;
 set local role authenticated;
 assert not exists(select from member_details where user_id=own);
 assert exists(select from member_details where user_id=p);
 perform set_config('request.jwt.claim.sub',own::text,true);
 assert not exists(select from member_details where user_id=p);
 assert exists(select from member_details where user_id=own);
 reset role;
end $qa$;
select current_setting('plpgsql.check_asserts') checks,'member privacy' passed;
rollback;
