begin;
do $qa$
declare p uuid; own uuid; f uuid; result_id uuid; c text; w jsonb;
begin
 select id into strict p from profiles where username='demo_arman';
 select id into strict own from profiles where username='demo_sara';
 select h.weekly into strict w from pharmacy_hours h join pharmacies ph on ph.id=h.pharmacy_id where ph.owner_id=own and ph.kind='daily' limit 1;
 insert into pharmacies(name,created_by,kind,hourly_rate,base_hourly_rate) values('آزمایش موقت',p,'daily',5000000,5000000) returning id into f;
 insert into memberships(pharmacy_id,user_id,role) values(f,p,'pharmacist');
 insert into pharmacy_hours(pharmacy_id,weekly) values(f,w);
 perform set_config('request.jwt.claim.sub',p::text,true);
 c:=public.create_invite(f,'owner');
 perform set_config('request.jwt.claim.sub',own::text,true);
 result_id:=public.accept_owner_invite(c,5200000,'daily',w);
 assert result_id<>f;
 assert exists(select from pharmacies where id=result_id and owner_id=own and base_hourly_rate=5200000);
 assert exists(select from pharmacies where id=f and owner_id is null and base_hourly_rate=5000000);
 assert (select count(*) from memberships where pharmacy_id=result_id and user_id in (p,own) and ended_at is null)=2;
 begin perform public.accept_owner_invite(c,5200000,'daily',w); raise exception 'reuse';
 exception when raise_exception then if sqlerrm<>'invalid_invite' then raise;end if;end;
end $qa$;
select current_setting('plpgsql.check_asserts') checks,'owner invite' passed;
rollback;
