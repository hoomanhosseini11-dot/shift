// ---------- بارگذاری داده ----------
function profileSignal(parent){
 const c=new AbortController();
 const timer=setTimeout(()=>c.abort(),8000);
 const stop=()=>{clearTimeout(timer);c.abort()};
 if(parent?.aborted)stop();else parent?.addEventListener('abort',stop,{once:true});
 c.signal.addEventListener('abort',()=>{clearTimeout(timer);parent?.removeEventListener('abort',stop)},{once:true});
 return c.signal;
}
function isTransportFailure(error){
 if(!error||expiredJWT(error)||['42501','PGRST301','PGRST302','401','403'].includes(String(error.code)))return false;
 if(['20','23'].includes(String(error.code))&&/AbortError|TimeoutError|fetch is aborted|timed out/i.test(error.message||error.name||''))return true;
 return ['PGRST000','PGRST001','PGRST002','PGRST003','57014','502','503','504'].includes(String(error.code))||(!error.code&&(!navigator.onLine||/fetch|load failed|network|timeout|timed out|abort|connection/i.test(error.message||'')));
}
async function boot(user,setupSignal,sessionSignal){
 const signal=setupSignal||sessionSignal;
 if(signal?.aborted)return;
 if(user.app_metadata?.ps_admin === true){await sb.auth.signOut({scope:"local"});return bootErr("برای ورود مدیریت، از صفحه اختصاصی ادمین استفاده کنید.");}
 const canUseOffline=()=>!setupSignal&&!sessionStorage.getItem(GOOGLE_INTENT)&&!window.__URLERR;
 const allowOfflineOnTermsFailure=canUseOffline();
 const policy=await googlePolicyReady;
 if(signal?.aborted)return;
 if(window.__URLERR){googleClear();const e=window.__URLERR;window.__URLERR=null;return bootErr(e);}
 const rawIntent=sessionStorage.getItem(GOOGLE_INTENT);
 const intent=policy.parseGoogleIntent(rawIntent);
 if(rawIntent){
  sessionStorage.removeItem(GOOGLE_INTENT);
  if(!intent){googleClear();await sb.auth.signOut();return bootErr('زمان اتصال گوگل گذشته است؛ دوباره وارد شوید.')}
  const verified=await sb.auth.getUser();
  if(signal?.aborted)return;
  const decision=policy.googleCallbackDecision(intent,verified.data?.user);
  if(verified.error||decision==='unverified'||decision==='different_account'||verified.data?.user?.id!==user.id){
   googleClear();await sb.auth.signOut();return bootErr('اتصال گوگل به حساب مورد انتظار تأیید نشد. با حساب اصلی وارد شوید.');
  }
  user=verified.data.user;
 }
 if(!await ensureSignupTerms(user,intent,signal,sessionSignal,allowOfflineOnTermsFailure))return;
 const readProfile=async()=>{
  try{return await readWithSession(()=>sb.from('profiles').select('*').eq('id',user.id).maybeSingle().abortSignal(profileSignal(signal)),user.id);}
  catch(error){return {error};}
 };
 let p=await readProfile();
 if(signal?.aborted)return;
 // Give a transient profile timeout one more chance before opening cached data.
 if(navigator.onLine&&!S.offlineOnly&&canUseOffline()&&isTransportFailure(p.error))p=await readProfile();
 if(signal?.aborted)return;
 if(setupSignal&&(p.error||!p.data?.setup_done))throw p.error||new Error('Profile setup was not saved');
 if(p.error){
  const transportFailure=isTransportFailure(p.error);
  if(canUseOffline()&&transportFailure&&openOfflinePrivateMode(user))return;
  if(S.offlineOnly){S.me=null;S.ms=[];S.cur=null;}
  S.offlineOnly=false;offlineBootUser=null;
  if(p.error.code==='42501'){
   clearOfflineHistory(user.id);
   return bootErr('دسترسی به پروفایل در این نشست برقرار نشد. از حساب خارج شوید و دوباره وارد شوید.');
  }
  if(expiredJWT(p.error)&&refreshLimited()){
   authBootUid=null;
   return bootErr('تمدید ورود موقتاً متوقف شده است. کمی صبر کنید تا برنامه دوباره تلاش کند.');
  }
  if(expiredJWT(p.error))return bootErr('اعتبار نشست پایان یافته است. دوباره وارد شوید.');
  if(transportFailure)return bootErr(navigator.onLine?'به سرور وصل نشدیم. دوباره تلاش کنید.':'اینترنت قطع است و اطلاعات کافی روی گوشی ذخیره نشده است. پس از اتصال دوباره تلاش کنید.');
  return bootErr(p.error.message);
 }
 if(!p.data||p.data.setup_done===false){
  if(!setupSignal&&signupDraft(user)){try{if(await completeSignupDraft(user,signal)){if(signal?.aborted)return;S.newAcc=1;return boot(user,signal||new AbortController().signal,sessionSignal)}}catch(_){if(signal?.aborted)return}}return setupView(user);}
 if(S.offlineOnly&&offlineFormDirty)return;
 if(S.offlineOnly)document.querySelectorAll('#offline_private_form input,#offline_private_form select,#offline_private_form textarea,#offline_private_form button').forEach(el=>el.disabled=true);
 S.offlineOnly=false;offlineBootUser=null;
 if(S.me?.id!==p.data.id){S.adminCenter=null;S.adminLoaded=null;S.at="overview";} S.me=p.data;S.email=user.email||'';S.prov=(user.app_metadata||{}).provider||'';S.identities=(user.identities||[]).map(i=>i.provider);S.googleEmail=(user.identities||[]).find(i=>i.provider==='google')?.identity_data?.email||'';
 if(S.me.setup_done===false)return setupView(user);
 sessionStorage.removeItem(GOOGLE_NEW);
 if(!S.me.username){
  if(!S.email.endsWith('@'+UDOM))return unView();
  const username=S.email.slice(0,-(UDOM.length+1));
  const result=await sb.rpc('set_username',{p_username:username});
  if(!result.error)S.me.username=username;else return unView();
 }
 if(setupSignal)finHide();
 void loadProfileAvatar(user.id);void adminActivity();
 const results=await Promise.all([loadDet(),loadMs(),loadSubPair(),loadPlanningPilot(user.id)]);
 if(signal?.aborted||S.me?.id!==user.id)return;
 if(offlineRetryBusy&&(!results[1]||S.offlineReadyPh!==S.cur)){restoreOfflineAppSnapshot(user);home();return;}
 await syncSubNames();
 if(signal?.aborted||S.me?.id!==user.id)return;
 S.notificationReady=user.id;
 if(results[1])connectionDataReady(user.id);
 void syncPrivateShifts();
 saveOfflineAppSnapshot(user.id);void prefetchOfflinePharmacies(user.id);
 if(S.newAcc){S.newAcc=0;return welcomeView()}
 home()
}
let workingRules;
const workingRulesReady=import('./src/domain/working-hours.mjs').then(r=>{workingRules=r}).catch(console.error);
async function loadMs(changesOnly=false){
 await workingRulesReady;
 const userId=S.me.id,request=S.msRequest=(S.msRequest||0)+1;
 const mq=x=>fetchAll(()=>sb.from('memberships')
  .select('id,user_id,role,ended_at,pharmacy_id,membership_rate_periods(effective_on,hourly_rate),pharmacies(id,name,owner_id,created_by,province,city,address,lat,lng,phone'+x+')')
  .eq('user_id',userId).order('started_at').order('id'));
 let r=await mq(',hourly_rate,base_hourly_rate,kind,pharmacy_hours(weekly),pharmacy_rate_periods(effective_on,hourly_rate)');
 if(r.error&&/PGRST20[045]|base_hourly_rate|pharmacy_hours|pharmacy_rate_periods/.test(r.error.code+' '+r.error.message))r=await mq(',hourly_rate,kind');
 if(r.error&&/hourly_rate|kind/.test(r.error.message||''))r=await mq('');
 if(S.me?.id!==userId||request!==S.msRequest)return false;
 if(r.error){if(r.error.code==='42501')clearOfflineHistory(userId);if(!changesOnly)fail(r.error);return false}
 const missing=r.data.some(m=>m.ended_at&&!m.pharmacies);
 if(missing){
  const archives=await fetchAll(()=>sb.rpc('my_archived_pharmacies'));
  if(S.me?.id!==userId||request!==S.msRequest)return false;
  if(archives.error&&!changesOnly&&archives.error.code!=='PGRST202')fail(archives.error);
  const byId=new Map((archives.data||[]).map(p=>[p.pharmacy_id,{id:p.pharmacy_id,name:p.name,owner_id:p.owner_id}]));
  r.data.forEach(m=>{if(m.ended_at&&!m.pharmacies)m.pharmacies=byId.get(m.pharmacy_id)});
 }
 const unique=new Map();
 r.data.filter(m=>m.pharmacies).sort((a,b)=>(a.ended_at?1:0)-(b.ended_at?1:0))
  .forEach(m=>{if(!unique.has(m.pharmacy_id))unique.set(m.pharmacy_id,m)});
 const memberships=[...unique.values()];
 if(changesOnly&&JSON.stringify(memberships)===JSON.stringify(S.ms))return false;
 S.ms=memberships;pruneOfflineHistory(userId,memberships.map(m=>m.pharmacy_id));
 if(S.me.role==='pharmacist')try{localStorage.setItem('ps_private_snapshot:'+userId,JSON.stringify({at:Date.now(),pharmacies:memberships.filter(m=>!m.ended_at&&!m.pharmacies.owner_id).map(m=>({pharmacy_id:m.pharmacy_id,name:m.pharmacies.name}))}));}catch(_){}
 const notes=await sb.from('pharmacy_private_notes').select('pharmacy_id,note').eq('user_id',userId);
 if(S.me?.id!==userId||request!==S.msRequest)return false;
 S.privateNotes=notes.error?null:Object.fromEntries(notes.data.map(n=>[n.pharmacy_id,n.note]));

 const key='archived-pharmacies-seen:'+userId;
 if(lsGet(key)===null)lsSet(key,JSON.stringify(S.ms.filter(m=>m.ended_at).map(m=>m.id)));
 if(!memberships.some(m=>m.pharmacy_id===S.cur&&!m.ended_at)){
  S.cur=memberships.find(m=>!m.ended_at)?.pharmacy_id||null;
  S.sf='all';S.pyf='all';
 }
 await loadShifts();
 return S.me?.id===userId&&request===S.msRequest;
}
// خواندن صفحه‌به‌صفحه (دور زدن سقف ۱۰۰۰ ردیف سرور)؛ هر پرس‌وجو باید ترتیب یکتا داشته باشد
async function fetchAll(mk){const out=[],N=500,uid=S.me?.id;for(let from=0;from<500000;from+=N){if(S.me?.id!==uid)return{data:null,error:{message:'Account changed'}};const r=await readWithSession(()=>mk().range(from,from+N-1),uid);if(S.me?.id!==uid)return{data:null,error:{message:'Account changed'}};if(r.error)return{data:null,error:r.error};out.push(...r.data);if(r.data.length<N)return{data:out,error:null}}return{data:null,error:{message:'Result exceeds safe pagination limit'}}}
async function loadShifts(){await loadShifts0();if(curM()&&!curM().ended_at)autoFut()}
async function selectActivePharmacy(pharmacyId){
 const account=S.me?.id;
 if(!account||!S.ms.some(m=>m.pharmacy_id===pharmacyId&&!m.ended_at))return;
 if(S.offlineOnly){if(!restoreOfflineAppSnapshot(offlineBootUser,pharmacyId))return msg('اطلاعات این داروخانه هنوز در دستگاه ذخیره نشده است.',1);return home();}
 S.cur=pharmacyId;
 const loading=loadShifts();
 home();
 await loading;
 if(S.me?.id===account&&S.cur===pharmacyId)home();
}
async function loadShifts0(){
 if(S.offlineOnly)return;S.offlineReadyPh=null;S.offlineProjectionData=null;const tk=S._lt=(S._lt||0)+1,pid=S.cur,uid=S.me?.id;
 if(S.loadedPh!==pid){
  S.loadedPh=pid;S.historyLedger=[];S.historyRequests=[];S.scheduleMatches=[];S.shifts=[];S.plan=[];S.ci=[];S.pay=[];S.bal={};S.voidRequests=null;
 }
 if(!pid){
  await Promise.all([loadNt(),loadInc(),loadCal(null),loadPc(),loadHrs()]);
  if(tk===S._lt){S.offlineReadyPh=pid;S.loadedPh=pid;S.upd=new Date();rtStart();}
  return;
 }
 const[r,b,p,requests]=await Promise.all([
  fetchAll(()=>sb.from('shifts').select('*').eq('pharmacy_id',pid).order('shift_gdate',{ascending:false}).order('start_time',{ascending:false}).order('id')),
  fetchAll(()=>sb.from('shift_balances').select('*').eq('pharmacy_id',pid).order('shift_id')),
  fetchAll(()=>sb.from('payments').select('*').eq('pharmacy_id',pid).order('created_at',{ascending:false}).order('id')),
  fetchAll(()=>sb.from('shift_void_requests').select('id,shift_id,requested_by,reason,status').eq('pharmacy_id',pid).order('created_at',{ascending:false}).order('id')),
  loadMb(),loadInc(),loadHrs(),loadCi(),loadNt(),loadPc(),loadCal(pid)]);
 if(tk!=S._lt||S.me?.id!==uid||S.cur!==pid)return;
 if(r.error)return fail(r.error);if(b.error)return fail(b.error);if(p.error)return fail(p.error);
 S.shifts=r.data.filter(x=>x.status!='planned');S.plan=r.data.filter(x=>x.status=='planned').sort((a,b)=>a.shift_gdate<b.shift_gdate?-1:1);
 S.voidRequests=requests.error?null:new Map();
 for(const request of requests.data||[]){
  if(!S.voidRequests.has(request.shift_id))S.voidRequests.set(request.shift_id,request);
 }
 S.upd=new Date();S.bal={};b.data.forEach(x=>S.bal[x.shift_id]=x);S.pay=p.data;saveOfflineHistory(uid,pid,r.data,p.data);
 const ledger=await sb.rpc('phase1_history_ledger',{p_pharmacy:pid});
 if(tk!==S._lt)return;S.historyLedger=ledger.error?null:ledger.data;
 if(curP()?.owner_id){const [requests,matches]=await Promise.all([sb.rpc('planning_history_import_cards',{p_shared:pid}),sb.rpc('planning_schedule_match_cards',{p_shared:pid})]);if(tk!==S._lt)return;S.historyRequests=requests.error?[]:requests.data;S.scheduleMatches=matches.error?[]:matches.data;}else {S.historyRequests=[];S.scheduleMatches=[];}
 S.offlineReadyPh=pid;saveOfflineAppSnapshot(uid);rtStart()}
// Planning reads are display-only; never mutate S.shifts or S.plan.
const isoDay=a=>a.map((n,i)=>i?String(n).padStart(2,'0'):String(n)).join('-');
function planningMonthBounds(month=S.cm||tj('Asia/Tehran').slice(0,2)){
 const [y,m]=month;return {from:isoDay(j2g(y,m,1)),until:isoDay(j2g(m===12?y+1:y,m===12?1:m+1,1))};
}
async function loadPlanningDisplay(includeUpcoming=true){
 const uid=S.me?.id;if(!uid)return;
 const request=S.planningDisplayRequest=(S.planningDisplayRequest||0)+1,month=planningMonthBounds();
 if(includeUpcoming){S.planningMonthlyCache={};S.planningUpcomingBounds=null;}
 const query=async(from,until)=>fetchAll(()=>sb.rpc('phase1_calendar_planning',{p_from:from,p_until:until}).order('shift_gdate').order('id').order('incoming'));
 const today=tehranMinute().slice(0,10),until=shiftDateOffset(today,367);
 try{
  const [calendar,upcoming]=await Promise.all([query(month.from,month.until),includeUpcoming?query(shiftDateOffset(today,-1),until):Promise.resolve(null)]);
  if(S.me?.id!==uid||S.planningDisplayRequest!==request)return;
  S.planningCalendar=calendar.error?[]:calendar.data.map(r=>({...r,planning:true,amount:Number(r.amount),hours:Number(r.hours),calendar_key:r.incoming?'incoming-substitute':r.pharmacy_id}));
  S.planningCalendarError=!!calendar.error;
  if(!calendar.error)(S.planningMonthlyCache||(S.planningMonthlyCache={}))[month.from]=S.planningCalendar;
  if(upcoming){S.planningUpcoming=upcoming.error?[]:upcoming.data.map(r=>({...r,planning:true,amount:Number(r.amount),hours:Number(r.hours),calendar_key:r.incoming?'incoming-substitute':r.pharmacy_id}));S.planningUpcomingError=!!upcoming.error;if(!upcoming.error)S.planningUpcomingBounds={from:shiftDateOffset(today,-1),until};}
 }catch(_){if(S.me?.id===uid&&S.planningDisplayRequest===request){S.planningCalendar=[];S.planningCalendarError=true;if(includeUpcoming){S.planningUpcoming=[];S.planningUpcomingError=true;}}}
}
function planningLabel(row){return row.planning_state==='proposed'?'در انتظار پذیرش برنامه':row.completion_state==='submitted'?'در انتظار تأیید کارکرد':row.completion_state==='rejected'?'کارکرد نیازمند اصلاح':row.shift_gdate<tehranMinute().slice(0,10)?'نتیجه ثبت نشده':'برنامه‌ریزی‌شده';}
function upcomingPlanningRows(currentOnly=true){const now=tehranMinute();return (S.planningUpcoming||[]).filter(r=>(!currentOnly||r.incoming||r.pharmacy_id===S.cur)&&r.planning_state==='accepted'&&r.status==='planned'&&shiftMinute(r.end_time<=r.start_time?shiftDateOffset(r.shift_gdate,1):r.shift_gdate,r.end_time)>now);}
function planningDashboardCard(){
 const rows=upcomingPlanningRows().sort((a,b)=>(a.shift_gdate+a.start_time).localeCompare(b.shift_gdate+b.start_time));
 if(S.planningUpcomingError)return '<div class="card mu">برنامه‌های آینده قابل دریافت نیستند.</div>';
 if(!rows.length)return '';
 return `<div class="gt">نوبت‌های آینده برنامهٔ ثابت</div><div class="card">${rows.slice(0,4).map(r=>`<p><b>${esc(r.pharmacy_name)} · ${esc(jd(r.shift_date))}</b> · <bdi>${esc(r.start_time)}–${esc(r.end_time)}</bdi>${r.incoming?' · جایگزینی دریافتی':''}</p>`).join('')}<p class="mu">این نوبت‌ها کارکرد قطعی نیستند.</p><button class="p" onclick="goPg('pln')">مشاهده و مدیریت برنامه‌ها</button></div>`;
}
// شیفت‌های سایر داروخانه‌های من (فقط برای تقویم صفحهٔ خانه)
async function loadCal(pid){let a=null,bl={},failed=false;try{const cr=await sb.from('memberships').select('pharmacy_id,color').eq('user_id',S.me.id);if(!cr.error){const o={};cr.data.forEach(r=>{if(validPhColor(r.color))o[r.pharmacy_id]=r.color});S.pcol=o}}catch(e){}
 try{const ids=S.ms.map(m=>m.pharmacy_id);
 const others=ids.filter(id=>id!==pid);
 if(others.length){const[x,y]=await Promise.all([fetchAll(()=>sb.from('shifts').select('*').in('pharmacy_id',others).order('id')),fetchAll(()=>sb.from('shift_balances').select('*').in('pharmacy_id',others).order('shift_id'))]);
  if(!x.error){a=x.data;if(!y.error)y.data.forEach(r=>bl[r.shift_id]=r)}else failed=true}}catch(e){a=null;failed=true}
 if(S.cur!=pid)return;S.calAll=a;S.calBal=bl;S.calAllError=failed;await loadPlanningDisplay()}
// تعداد موارد منتظر اقدام من در هر داروخانه (برای عدد روی انتخاب داروخانه)
async function loadPc(){const ids=S.ms.filter(m=>!m.ended_at).map(m=>m.pharmacy_id),pc={};
 if(ids.length){const ow=S.me.role!='pharmacist',
  [a,b]=await Promise.all([sb.from('payments').select('pharmacy_id,created_by').eq('status','pending').in('pharmacy_id',ids).limit(1000),ow?sb.from('shifts').select('pharmacy_id').eq('status','pending').in('pharmacy_id',ids).limit(1000):Promise.resolve({data:[]})]);
  (a.data||[]).forEach(p=>{if(p.created_by!=S.me.id)pc[p.pharmacy_id]=(pc[p.pharmacy_id]||0)+1});
  (b.data||[]).forEach(x=>{pc[x.pharmacy_id]=(pc[x.pharmacy_id]||0)+1})}
 S.pc=pc}
const pcOther=()=>Object.entries(S.pc||{}).reduce((a,[k,v])=>k==S.cur?a:a+v,0);
// نتیجه را فوری روی صفحه نشان بده و داده را پشت صحنه تازه کن
function quick(m,fn){try{fn&&fn()}catch(e){}home();msg(m);setTimeout(softRefresh,450)}
const setSt=(L,id,st,k,v)=>{const x=L.find(y=>y.id==id);if(x){x.status=st;if(k)x[k]=v}};
const curM=()=>S.ms.find(m=>m.pharmacy_id==S.cur),curP=()=>curM()?.pharmacies;

