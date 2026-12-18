// Local test only: npm install --no-save @electric-sql/pglite in an isolated copy.
import {PGlite} from '@electric-sql/pglite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const db=new PGlite(),read=name=>readFileSync('sql/pharmashift_'+name+'.sql','utf8');
try{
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
 for(const n of triggers)await db.exec('CREATE FUNCTION public.'+n+'() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RETURN NEW; END $$');
 await db.exec('CREATE TRIGGER smoke BEFORE INSERT ON user_contact FOR EACH ROW EXECUTE FUNCTION public.trg_pay_notif()');
 for(let i=0;i<2;i++)for(const n of ['restore_own_contact_read','signup_privileges','restrict_trigger_execution'])await db.exec(read(n));
 await db.exec("INSERT INTO user_contact VALUES ('00000000-0000-4000-8000-000000000003','c','test','hidden'); SET ROLE authenticated");
 assert.deepEqual((await db.query('SELECT phone FROM user_contact')).rows,[{phone:'a'}]);
 await assert.rejects(db.query('SELECT other FROM user_contact'));
 await db.query("SELECT phone_free('x')");
 for(const n of triggers)assert.equal((await db.query("SELECT has_function_privilege('"+n+"()','execute') AS ok")).rows[0].ok,false);
 await db.exec('RESET ROLE; SET ROLE anon');
 await assert.rejects(db.query('SELECT phone FROM user_contact'));
 await assert.rejects(db.query("SELECT phone_free('x')"));
 await db.exec('RESET ROLE; CREATE POLICY unexpected ON public.user_contact FOR SELECT USING (true)');
 await assert.rejects(db.exec(read('restore_own_contact_read')),/Review user_contact/);
 console.log('PASS synthetic database: migrations twice, row/column and role checks, trigger, policy drift');
}finally{await db.close()}
