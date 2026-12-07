import http from 'k6/http';
import { check, sleep, fail } from 'k6';
import { Counter } from 'k6/metrics';
import exec from 'k6/execution';

const BASE=(__ENV.PS_LOCAL_URL||'http://host.docker.internal:54321').replace(/\/$/,'');
if(!/^http:\/\/(host\.docker\.internal|localhost|127\.0\.0\.1)(:\d+)?$/.test(BASE))throw Error('Only an isolated local Supabase endpoint is allowed.');
const KEY=__ENV.PS_ANON_KEY;
const MODE=__ENV.PS_MODE||'read';
const fixtures=JSON.parse(__ENV.PS_TEST_USERS_JSON||'[]');
if(!KEY||!fixtures.length)throw Error('Set local anon key and synthetic test users.');
if(MODE==='write'&&(__ENV.PS_ALLOW_TEST_WRITES!=='YES'||fixtures.length<10||fixtures.some(f=>!f.pharmacyId)))throw Error('Write test requires explicit local-write flag and 10 independent personal-pharmacy fixtures.');
const vus=MODE==='write'?10:50;
export const options=MODE==='write'?{scenarios:{idempotency:{executor:'per-vu-iterations',vus,iterations:1,maxDuration:'2m'}},thresholds:{checks:['rate==1'],http_req_failed:['rate<0.01']}}:{stages:[{duration:'30s',target:5},{duration:'30s',target:20},{duration:'30s',target:50},{duration:'60s',target:50},{duration:'20s',target:0}],thresholds:{http_req_failed:['rate<0.01'],http_req_duration:['p(95)<1000'],checks:['rate>0.99']}};
const headers=token=>({apikey:KEY,Authorization:'Bearer '+token,'Content-Type':'application/json'});
function auth(f){const r=http.post(BASE+'/auth/v1/token?grant_type=password',JSON.stringify({email:f.email,password:f.password}),{headers:{apikey:KEY,'Content-Type':'application/json'},tags:{name:'local_login'}});if(r.status!==200)fail('Local test login failed, status '+r.status);const d=r.json();return {token:d.access_token,userId:d.user.id,pharmacyId:f.pharmacyId};}
export function setup(){return {accounts:fixtures.map(auth)};}
const iso=(d)=>d.toISOString().slice(0,10);
const now=new Date();const today=iso(now),until=iso(new Date(now.getTime()+32*86400000));
function rpc(account,name,args){return http.post(BASE+'/rest/v1/rpc/'+name,JSON.stringify(args),{headers:headers(account.token),tags:{name}});}
function operationId(){const n=String(exec.vu.idInTest).padStart(12,'0');return '10000000-0000-4000-8000-'+n;}
export default function(data){
 const a=data.accounts[(exec.vu.idInTest-1)%data.accounts.length];const h=headers(a.token);
 if(MODE==='write'){
   const args={p_pharmacy:a.pharmacyId,p_person:a.userId,p_from:iso(new Date(now.getTime()+86400000)),p_through:null,p_rate:4500000,p_rules:[{weekday:0,start:'03:11',end:'04:11',offset:0}],p_operation:operationId()};
   const batch=http.batch([['POST',BASE+'/rest/v1/rpc/planning_create_series',JSON.stringify(args),{headers:h,tags:{name:'create_series_retry'}}],['POST',BASE+'/rest/v1/rpc/planning_create_series',JSON.stringify(args),{headers:h,tags:{name:'create_series_retry'}}]]);
   check(batch,{'both requests succeed':r=>r.every(x=>x.status>=200&&x.status<300),'same idempotent result':r=>r[0].body===r[1].body});return;
 }
 const results=http.batch([['GET',BASE+'/rest/v1/profiles?id=eq.'+a.userId+'&select=id,role',{},{headers:h,tags:{name:'profile'}}],['GET',BASE+'/rest/v1/memberships?user_id=eq.'+a.userId+'&select=pharmacy_id,role,ended_at',{},{headers:h,tags:{name:'memberships'}}],['POST',BASE+'/rest/v1/rpc/phase1_calendar_planning',JSON.stringify({p_from:today,p_until:until}),{headers:h,tags:{name:'calendar'}}]]);
 check(results,{'all reads succeeded':r=>r.every(x=>x.status>=200&&x.status<300)});sleep(1);
}
