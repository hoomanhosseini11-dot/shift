begin;
do $qa$
declare p uuid; own uuid; f uuid; m uuid; c text;
begin
 select id into strict p from profiles where username='demo_arman';
 select id into strict own from profiles where username='demo_sara';
 insert into pharmacies(name,created_by,owner_id,kind,hourly_rate,base_hourly_rate) values('آزمایش موقت',own,own,'daily',5000000,5000000) returning id into f;
 insert into memberships(pharmacy_id,user_id,role) values(f,own,'owner');
 perform set_config('request.jwt.claim.sub',own::text,true);
 c:=public.create_invite(f,'pharmacist');
 perform set_config('request.jwt.claim.sub',p::text,true);
 assert public.accept_invite(c)=f;
 begin perform public.accept_invite(c);raise exception 'reuse';
 exception when raise_exception then if sqlerrm<>'invalid_invite' then raise;end if;end;
 select id into strict m from memberships where user_id=p and pharmacy_id=f and ended_at is null;
 assert public.is_member(f);
 perform public.end_cooperation(m);
 assert not public.is_member(f);
 assert exists(select from memberships where id=m and ended_at is not null);
 perform set_config('request.jwt.claim.sub',own::text,true);
 assert public.is_member(f);
 set local role authenticated;
 assert exists(select from memberships where id=m and ended_at is not null);
 perform set_config('request.jwt.claim.sub',p::text,true);
 assert exists(select from memberships where id=m and ended_at is not null);
 reset role;
end $qa$;
select current_setting('plpgsql.check_asserts') checks,'invite-end' passed;
rollback;
