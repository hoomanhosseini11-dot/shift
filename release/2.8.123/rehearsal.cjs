// Local only. Creates a new in-memory PGlite; no connection strings or live DB.
const {PGlite}=require('@electric-sql/pglite'),assert=require('node:assert/strict');
const read=n=>require('node:fs').readFileSync(require('node:path').join(__dirname,n),'utf8');
const db=new PGlite('memory://');
const one=read('01-contact-rate-open-signup.sql'),two=read('02-after-compatibility-open-signup.sql');
const testCopy=s=>s.replace('IF NOT false /*','IF NOT true /*');
const run=s=>db.exec(s);
const fail=async(s,re)=>{await assert.rejects(run(s),re);await run('ROLLBACK;')};
const state=async(database=db)=>Object.values((await database.exec(read('00-read-only.sql'))).find(x=>x.rows.length).rows[0]).map(Number);
async function assertNoSignupGate() {
 const {rows:[row]} = await db.query("select to_regnamespace('pharmashift_invitation') is null as no_schema, to_regprocedure('public.pharmashift_before_user_created(jsonb)') is null as no_function");
 assert.deepEqual(row, {no_schema:true,no_function:true});
}
(async()=>{try{
 await db.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE SCHEMA auth;
 CREATE SCHEMA pharmashift_admin; CREATE FUNCTION pharmashift_admin.reject_operator_profile() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RETURN NEW; END $$;
 CREATE FUNCTION auth.uid() RETURNS uuid LANGUAGE sql AS $$ SELECT '00000000-0000-4000-8000-000000000001'::uuid $$;
 CREATE TABLE public.user_contact(user_id uuid PRIMARY KEY,phone text UNIQUE,province text,other text);
 INSERT INTO public.user_contact VALUES ('00000000-0000-4000-8000-000000000001','a','test','hidden'),('00000000-0000-4000-8000-000000000002','b','test','hidden');
 ALTER TABLE public.user_contact ENABLE ROW LEVEL SECURITY;
 CREATE POLICY own ON public.user_contact FOR SELECT TO authenticated USING(user_id=auth.uid());
 CREATE FUNCTION public.phone_free(text) RETURNS boolean LANGUAGE sql AS $$ SELECT true $$;
 CREATE FUNCTION public.save_signup_info(text,text) RETURNS boolean LANGUAGE sql AS $$ SELECT true $$;
 CREATE FUNCTION public.username_free(text) RETURNS boolean LANGUAGE sql AS $$ SELECT true $$;
 CREATE FUNCTION public.shares_pharmacy(uuid) RETURNS boolean LANGUAGE sql AS $$ SELECT true $$;`);
 const triggers=['_sub_entries_after_ins','_sub_entries_guard','_substitutes_guard','notify_push','trg_pay_notif','trg_shift_notif'];
 for(const n of triggers){
  const body=n==='trg_pay_notif'?"NEW.other := 'trigger-fired'; RETURN NEW;":'RETURN NEW;';
  await db.exec('CREATE FUNCTION public.'+n+'() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN '+body+' END $$');
 }
 await db.exec('CREATE TRIGGER smoke BEFORE INSERT ON user_contact FOR EACH ROW EXECUTE FUNCTION public.trg_pay_notif()');
 await run(`create role supabase_auth_admin; grant usage on schema public to supabase_auth_admin;
 create schema pharmashift_internal;create schema pharmashift_planning;
 create table profiles(id uuid primary key,full_name text);
 create table pharmacies(id uuid primary key,name text,owner_id uuid);
 create table memberships(id uuid primary key,pharmacy_id uuid,role text,user_id uuid,ended_at timestamptz);
 create table membership_rate_periods(membership_id uuid,effective_on date,hourly_rate bigint,unique(membership_id,effective_on));
 create table shifts(id uuid,pharmacy_id uuid,pharmacist_id uuid,rate bigint,hours numeric,amount bigint,updated_at timestamptz,shift_gdate date,uses_pharmacy_rate boolean,status text,start_time text);
 create table payments(id uuid,status text);
 create table payment_items(payment_id uuid,shift_id uuid);
 create table member_details(id uuid);create table invites(id uuid primary key, synthetic_label text not null);
 insert into invites values('00000000-0000-4000-8000-000000000030','existing collaboration invite');
 create table pharmashift_planning.occurrences(pharmacy_id uuid,responsible_user_id uuid,financial_mode text,legacy_shift_id uuid,completion_state text,plan_state text,starts_at timestamptz,hourly_rate bigint,version integer);
 create function public.notif_add(uuid,text,text,text,text,bigint,text) returns void language plpgsql as $$begin return;end$$;
 create function public.set_membership_dated_rate(p_membership uuid,p_day date,p_rate bigint) returns void language plpgsql as $$begin return;end$$;`);
 for(const n of ['profiles','pharmacies','memberships','shifts','payments','payment_items','member_details','invites'])await run('alter table '+n+' enable row level security');
 const inviteRows=async(database=db)=>(await database.query('select * from public.invites order by id')).rows;
 const invitesBefore=await inviteRows();
 const snapshot=await db.dumpDataDir();
 const baseline=[0,1,1,0,0,1,6,9],intermediate=[3,0,1,0,3,1,6,9],final=[3,0,0,0,3,1,0,9];
 assert.deepEqual(await state(),baseline);
 await fail(one,/BACKUP_AND_RATE/);await fail(two,/LEGACY_COMPATIBILITY/);
 await fail(testCopy(two),/does not exist/);
 await run('create policy unexpected on public.user_contact for select using(true)');
 await fail(testCopy(one),/Review user_contact/);
 await run('drop policy unexpected on public.user_contact');
 const inject=s=>testCopy(s).replace('COMMIT;', 'SELECT 1/0; COMMIT;');
 await fail(inject(one),/division by zero/);assert.deepEqual(await state(),baseline);
 await run(testCopy(one));assert.deepEqual(await state(),intermediate);
 assert.deepEqual(await inviteRows(),invitesBefore);
 await run('set role anon');
 await assert.rejects(db.query('select * from public.my_pending_rates()'),/permission denied/);
 await run('reset role');
 // Contract used by the cached 2.8.121 build must no longer change a rate.
 await run("grant usage on schema auth to authenticated;set role authenticated");
 await assert.rejects(db.query("select public.set_membership_dated_rate(gen_random_uuid(),current_date,5000000)"),/permission denied/);
 await run(`reset role;
 create or replace function auth.uid() returns uuid language sql as $$ select current_setting('qa.actor')::uuid $$;
 insert into profiles values('00000000-0000-4000-8000-000000000002','QA');
 insert into pharmacies values('00000000-0000-4000-8000-000000000003','QA','00000000-0000-4000-8000-000000000001');
 insert into memberships values('00000000-0000-4000-8000-000000000004','00000000-0000-4000-8000-000000000003','pharmacist','00000000-0000-4000-8000-000000000002',null);
 insert into membership_rate_periods values('00000000-0000-4000-8000-000000000004',current_date-2,4000000);
 insert into shifts(id,pharmacy_id,pharmacist_id,rate,hours,amount,shift_gdate,uses_pharmacy_rate,status,start_time)
 select id::uuid,'00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000002',4000000,2,8000000,current_date+3,true,'planned','12:00'
 from unnest(array['00000000-0000-4000-8000-000000000011','00000000-0000-4000-8000-000000000012']) id;
 insert into payments values('00000000-0000-4000-8000-000000000013','confirmed');
 insert into payment_items values('00000000-0000-4000-8000-000000000013','00000000-0000-4000-8000-000000000012');
 insert into pharmashift_planning.occurrences values
 ('00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000002','paid_work',null,'unreported','accepted',now()+interval '4 days',4000000,1),
 ('00000000-0000-4000-8000-000000000003','00000000-0000-4000-8000-000000000002','paid_work','00000000-0000-4000-8000-000000000012','unreported','accepted',now()+interval '4 days',4000000,1);
 set qa.actor='00000000-0000-4000-8000-000000000001';
 set role authenticated;`);
 const id=(await db.query("select public.propose_membership_rate('00000000-0000-4000-8000-000000000004',current_date+2,5000000) id")).rows[0].id;
 await run("set qa.actor='00000000-0000-4000-8000-000000000009'");
 assert.deepEqual((await db.query('select id from public.my_pending_rates()')).rows,[]);
 assert.deepEqual((await db.query('select phone from public.user_contact')).rows,[]);
 await assert.rejects(db.query('select public.decide_membership_rate($1,true)',[id]),/unauthorized/);
 await run("set qa.actor='00000000-0000-4000-8000-000000000001'");
 const decide=()=>db.query("select public.decide_membership_rate($1,true)",[id]);
 await assert.rejects(decide(),/unauthorized/);
 await run("set qa.actor='00000000-0000-4000-8000-000000000002'");
 assert.equal((await db.query('select id from my_pending_rates()')).rows[0].id,id);
 await decide();await assert.rejects(decide(),/rate_proposal_expired/);
 await run("set qa.actor='00000000-0000-4000-8000-000000000001'");
 const {rows:[rejected]}=await db.query("select public.propose_membership_rate('00000000-0000-4000-8000-000000000004',current_date+2,6000000) id");
 await run("set qa.actor='00000000-0000-4000-8000-000000000002'");
 await db.query('select public.decide_membership_rate($1,false)',[rejected.id]);
 await run('reset role');
 assert.equal((await db.query('select state from pharmashift_internal.rate_proposals where id=$1',[rejected.id])).rows[0].state,'rejected');
 assert.deepEqual((await db.query('select hourly_rate from membership_rate_periods order by effective_on')).rows,[{hourly_rate:4000000},{hourly_rate:5000000}]);
 assert.deepEqual((await db.query('select rate,amount from shifts order by id')).rows,[{rate:5000000,amount:10000000},{rate:4000000,amount:8000000}]);
 assert.deepEqual((await db.query('select hourly_rate,version from pharmashift_planning.occurrences order by legacy_shift_id nulls first')).rows,[{hourly_rate:5000000,version:2},{hourly_rate:4000000,version:1}]);
 assert.deepEqual((await db.query('select p.status,i.shift_id from payments p join payment_items i on p.id=i.payment_id')).rows,[{status:'confirmed',shift_id:'00000000-0000-4000-8000-000000000012'}]);
 await run("set qa.actor='00000000-0000-4000-8000-000000000001'");
 console.log('PASS old rate RPC disabled, proposal, owner blocked, pharmacist approval and rejection, replay blocked, paid shifts and allocations preserved');
 await fail(testCopy(one),/Unexpected baseline/);
 await run("set role authenticated");
 assert.deepEqual((await db.query('select phone from user_contact')).rows,[{phone:'a'}]);
 await assert.rejects(db.query('select other from user_contact'));
 await run('reset role');
 await assertNoSignupGate();
 await fail(inject(two),/division by zero/);assert.deepEqual(await state(),intermediate);
 await run(testCopy(two));assert.deepEqual(await state(),final);await assertNoSignupGate();
 await run(testCopy(two));assert.deepEqual(await state(),final);
 assert.deepEqual(await inviteRows(),invitesBefore);
 const restored=new PGlite('memory://',{loadDataDir:snapshot});
 try {
  assert.deepEqual(await state(restored),baseline);
  assert.deepEqual(await inviteRows(restored),invitesBefore);
  const {rows:[row]}=await restored.query("select to_regclass('pharmashift_internal.rate_proposals') is null as proposals_absent");
  assert.equal(row.proposals_absent,true);
 } finally { await restored.close(); }
 const {rows:[smoke]}=await db.query("insert into user_contact values(gen_random_uuid(),'c','test','hidden') returning other");
 assert.equal(smoke.other,'trigger-fired');
 await run('set role anon');
 await assert.rejects(db.query("select phone_free('x')"));await assert.rejects(db.query('select phone from user_contact'));
 await run('reset role;set role authenticated');await db.query("select phone_free('x')");
 console.log('PASS',JSON.stringify({baseline,intermediate,final}),'locks, order, drift, repeat phase 1 blocked, repeat phase 2 stable, rollback x2, snapshot restore, RLS, signup gate absent, invite preserved, trigger and phone');
}finally{await db.close()}})().catch(e=>{console.error(e.message,e.detail,e.where);process.exitCode=1});
