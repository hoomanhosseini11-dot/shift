// ---------- اعلان واقعی روی گوشی (Web Push) ----------
const VAPID_PUB=window.pharmaShiftStaging?.vapidPublicKey||'';
const isIos=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1);
const isStandalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
const pushOk=()=>('serviceWorker' in navigator)&&('PushManager' in window)&&('Notification' in window);
const pushKey=uid=>'push_on:'+uid;
const pushFlag=()=>{try{return !!S.me&&localStorage.getItem(pushKey(S.me.id))==='1'}catch(e){return false}};
const pushSet=v=>{try{if(S.me)localStorage.setItem(pushKey(S.me.id),v?'1':'0')}catch(e){}};
const pushIntent=uid=>'push_intent:'+uid;
const u8=b=>{const s=(b+'='.repeat((4-b.length%4)%4)).replace(/-/g,'+').replace(/_/g,'/'),r=atob(s);return Uint8Array.from(r,c=>c.charCodeAt(0))};
let pendingNotification=new URLSearchParams(location.search).get('nt');
if('serviceWorker' in navigator&&!window.pharmaShiftRecurringPreview){
 window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(e=>console.warn('sw',e)));
 navigator.serviceWorker.addEventListener('message',e=>{
  if(e.data?.type!=='nt')return;
  pendingNotification=e.data.id||'1';
  void openPendingNotification();
 });
}
async function pushState(){
 if(isIos&&!isStandalone())return 'install';
 if(!pushOk())return 'unsupported';
 if(Notification.permission=='denied')return 'denied';
 if(Notification.permission!='granted'||!pushFlag())return 'off';
 try{const r=await navigator.serviceWorker.getRegistration();const sub=r&&await r.pushManager.getSubscription();if(!sub)return 'off';const check=await withTO(sb.rpc('phase1_push_registered',{p_endpoint:sub.endpoint}),5000,'وضعیت سرور');return check.error?'unknown':check.data?'on':'off'}catch(e){return 'unknown'}}
async function pushRefresh(){const uid=S.me?.id,o=S.pushSt,next=await pushState();if(S.me?.id!==uid)return;S.pushSt=next;if(o!==S.pushSt&&S.me&&!uiBusy()&&((S.pg=='pf'&&(!S.pfp||S.pfp=='nt'))))home()}
// Diagnostics stay in this signed-in session; never include subscription keys or endpoints.
const pushStageNames={permission:'مجوز اعلان',worker:'آماده‌سازی سرویس‌ورکر',registration:'خواندن ثبت سرویس‌ورکر',register:'ثبت سرویس‌ورکر',ready:'انتظار فعال‌شدن سرویس‌ورکر',subscription:'اشتراک اعلان',lookup:'خواندن اشتراک موجود',subscribe:'ساخت اشتراک جدید',server:'ذخیره اشتراک در سرور',denied:'مجوز رد شد',default:'مجوز تأیید نشد',enabled:'فعال‌سازی کامل شد'};
const pushSafeText=value=>String(value||'').replace(/https?:\/\/[^\s<>"']+/gi,'[نشانی حذف شد]').replace(/(bearer\s+)[^\s]+/gi,'$1[حذف شد]').replace(/((?:endpoint|p256dh|auth|token|applicationServerKey)\s*[=:]\s*)[^\s,;]+/gi,'$1[حذف شد]').slice(0,500);
const withTO=(p,ms,tag)=>new Promise((resolve,reject)=>{
 const timer=setTimeout(()=>{const error=new Error('زمان‌بر شد ('+tag+')');error.name='TimeoutError';reject(error)},ms);
 Promise.resolve(p).then(value=>{clearTimeout(timer);resolve(value)},error=>{clearTimeout(timer);reject(error)});
});
function newPushAttempt(){
 const os=navigator.userAgent.match(/(?:CPU(?: iPhone)? OS|iPhone OS) ([\d_]+)/i);
 return {stage:'permission',at:new Date().toISOString(),version:APPV,os:isIos?'iOS '+(os?os[1].replace(/_/g,'.'):'نامشخص'):'غیر iOS',online:navigator.onLine,started:performance.now(),steps:[]};
}
function pushStage(attempt,stage){
 const now=performance.now(),previous=attempt.steps[attempt.steps.length-1];
 if(previous)previous.ms=Math.round(now-previous.started);
 attempt.stage=stage;attempt.steps.push({stage,started:now});
}
function finishPushAttempt(attempt,error){
 const now=performance.now(),last=attempt.steps[attempt.steps.length-1];
 if(last)last.ms=Math.round(now-last.started);
 attempt.ms=Math.round(now-attempt.started);
 if(error){attempt.name=pushSafeText(error.name||'Error');attempt.message=pushSafeText(error.message||error)}
 delete attempt.started;attempt.steps.forEach(step=>delete step.started);
 S.pushAttempt=attempt;S.pushAttempts=[attempt,...(S.pushAttempts||[])].slice(0,3);
}
async function swReady(onStage){
 onStage?.('registration');
 let reg=await withTO(navigator.serviceWorker.getRegistration(),8000,'خواندن ثبت سرویس‌ورکر');
 if(!reg){onStage?.('register');reg=await withTO(navigator.serviceWorker.register('sw.js'),8000,'ثبت سرویس‌ورکر')}
 if(!reg.active){onStage?.('ready');reg=await withTO(navigator.serviceWorker.ready,10000,'آماده‌شدن سرویس‌ورکر')}
 return reg;
}
async function pushSave(sub){const j=sub.toJSON(),r=await withTO(sb.rpc('save_push_sub',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth,p_ua:navigator.userAgent.slice(0,200)}),10000,'ذخیره در سرور');if(r.error)throw new Error('ذخیره در سرور: '+(r.error.message||r.error))}
const pushSteps={
 permission:'درخواست مجوز اعلان خطا داد',
 denied:'برای فعال‌کردن اعلان، مجوز را در تنظیمات گوشی یا مرورگر تغییر دهید.',
 default:'درخواست مجوز بدون تأیید پایان یافت',
 worker:'اعلان روی این دستگاه آماده نشد. برنامه را دوباره باز کنید.',
 subscription:'اعلان روی این دستگاه فعال نشد. دوباره تلاش کنید.',
 server:'فعال‌سازی اعلان کامل نشد. اینترنت را بررسی کنید و دوباره تلاش کنید.',
 enabled:'اشتراک اعلان روی سرور ثبت شد'
};
const pushStepMessage=stage=>pushSteps[stage]||(['registration','register','ready'].includes(stage)?pushSteps.worker:pushSteps.subscription);
async function pushSubscribe(onStage){
 const reg=await swReady(onStage);
 onStage?.('lookup');
 let sub=await withTO(reg.pushManager.getSubscription(),8000,'خواندن اشتراک');
 if(!sub){onStage?.('subscribe');sub=await withTO(reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(VAPID_PUB)}),15000,'اشتراک اعلان')}
 return sub;
}
async function pushOn(){
 if(!/^[A-Za-z0-9_-]{87}$/.test(VAPID_PUB))return msg('ارسال اعلان موقتاً در دسترس نیست.',1);
 const attempt=newPushAttempt(),uid=S.me?.id;
 if(!uid)return;localStorage.setItem(pushIntent(uid),'1');
 S.pushAttempt=attempt;pushStage(attempt,'permission');
 try{
  // On iOS the permission request must start from the user's tap.
  const perm=Notification.permission==='granted'?'granted':await Notification.requestPermission();
  if(perm!=='granted'){
   localStorage.removeItem(pushIntent(uid));pushStage(attempt,perm==='denied'?'denied':'default');finishPushAttempt(attempt);
   msg(pushStepMessage(attempt.stage)+'؛ جزئیات اعلان را ببینید',1);return;
  }
  msg('در حال فعال‌سازی…');
  const sub=await pushSubscribe(step=>pushStage(attempt,step));
  if(S.me?.id!==uid||localStorage.getItem(pushIntent(uid))!=='1')return;
  pushStage(attempt,'server');await pushSave(sub);
  if(S.me?.id!==uid||localStorage.getItem(pushIntent(uid))!=='1')return;
  pushSet(1);pushStage(attempt,'enabled');finishPushAttempt(attempt);
  msg('اعلان روی گوشی فعال شد ✓');
 }catch(e){
  finishPushAttempt(attempt,e);
  if(e.name==='TimeoutError'){
   S.pushSt='unknown';msg('نتیجهٔ فعال‌سازی هنوز مشخص نیست؛ وضعیت دوباره بررسی می‌شود.',1);
   setTimeout(()=>void recoverPushActivation(uid),4000);setTimeout(()=>void recoverPushActivation(uid),18000);
  }else msg(pushStepMessage(attempt.stage)+'؛ جزئیات اعلان را ببینید',1);
 }
}
async function pushOff(){
 if(S.me)localStorage.removeItem(pushIntent(S.me.id));pushSet(0);
 try{const reg=await navigator.serviceWorker.getRegistration(),sub=reg&&await reg.pushManager.getSubscription();
  if(sub){try{await sb.rpc('remove_push_sub',{p_endpoint:sub.endpoint})}catch(e){}await sub.unsubscribe()}}catch(e){}
 pushSet(0)}
async function pushTog(){
 if(S.pushBusy)return;
 const st=isIos&&!isStandalone()?'install':!pushOk()?'unsupported':
  Notification.permission==='denied'?'denied':S.pushSt==='on'&&Notification.permission==='granted'?'on':'off';
 if(st=='install')return msg('ابتدا برنامه را با «Add to Home Screen» به صفحهٔ اصلی اضافه کنید و از همان آیکون باز کنید',1);
 if(st=='unsupported')return msg('این مرورگر از اعلان پشتیبانی نمی‌کند',1);
 if(st=='denied')return msg('اجازهٔ اعلان در تنظیمات مرورگر یا گوشی بسته است؛ از همان‌جا بازش کنید',1);
 S.pushBusy=1;
 try{
  if(st=='on'){await pushOff();S.pushAttempt=null}
  else if(S.pushSt==='unknown'&&localStorage.getItem(pushIntent(S.me.id))==='1'){await recoverPushActivation();if(!pushFlag())await pushOn();}
  else await pushOn();
  S.pushSt=await pushState();home();
 }finally{S.pushBusy=0}
}
async function recoverPushActivation(uid=S.me?.id){
 if(!uid||S.me?.id!==uid||localStorage.getItem(pushIntent(uid))!=='1'||!navigator.onLine||!pushOk()||Notification.permission!=='granted')return;
 try{const reg=await navigator.serviceWorker.getRegistration(),sub=reg&&await reg.pushManager.getSubscription();if(!sub)return;
  const check=await withTO(sb.rpc('phase1_push_registered',{p_endpoint:sub.endpoint}),5000,'وضعیت سرور');
  if(check.error)return;if(!check.data)await pushSave(sub);
  if(S.me?.id!==uid||localStorage.getItem(pushIntent(uid))!=='1')return;
  pushSet(1);await pushRefresh();
 }catch(_){/* Keep explicit opt-in; retry after reconnection. */}
}
async function pushSync(){await recoverPushActivation();}
window.addEventListener('online',()=>void recoverPushActivation());
const PUSHT={unknown:'نتیجهٔ فعال‌سازی مشخص نیست؛ دوباره بررسی کنید',on:'فعال است؛ حتی وقتی برنامه بسته است اعلان می‌رسد',off:'برای دریافت اعلان وقتی برنامه بسته است روشن کنید',denied:'برای فعال‌کردن اعلان، مجوز را در تنظیمات گوشی یا مرورگر تغییر دهید.',install:'ابتدا برنامه را به صفحهٔ اصلی گوشی اضافه کنید',unsupported:'این مرورگر از اعلان پشتیبانی نمی‌کند'};
function pushRow(){const st=S.pushSt||'off';
 return `<div class="mr" onclick="pushTog()"><div class="ic"><svg viewBox="0 0 24 24">${IC.bell}</svg></div><div class="tx"><b>اعلان روی گوشی</b><small>${PUSHT[st]}</small></div><span class="tg ${st=='on'?'on':''}"><i></i></span></div>`}
function pushDetailsRow(){
 return mrow('bell','جزئیات اعلان','بررسی مجوز و وضعیت دریافت اعلان',"openPushDetails()");
}
async function readPushDetails(){
 const permission=window.Notification?.permission;
 const permissions={granted:'داده شده',denied:'رد شده',default:'هنوز تصمیم ثبت نشده'};
 const details={
  mode:isStandalone()?'برنامهٔ نصب‌شده':'مرورگر',
  permission:permissions[permission]||'در این حالت در دسترس نیست',
  worker:'پشتیبانی نمی‌شود',
  subscription:'در دسترس نیست'
 };
 if(!('serviceWorker' in navigator))return details;
 let reg;
 try{
  reg=await withTO(navigator.serviceWorker.getRegistration(),4000,'خواندن وضعیت سرویس‌ورکر');
  details.worker=reg?.active?'فعال':reg?'ثبت شده، در انتظار فعال شدن':'ثبت نشده';
 }catch(e){details.worker='وضعیت خوانده نشد';return details}
 if(!reg?.pushManager)return details;
 try{
  const sub=await withTO(reg.pushManager.getSubscription(),4000,'خواندن وضعیت اشتراک');
  details.subscription=sub?'وجود دارد':'ایجاد نشده';
 }catch(e){details.subscription='وضعیت خوانده نشد'}
 return details;
}
function pushAttemptReport(attempt){
 return [attempt.version,'زمان: '+attempt.at,'دستگاه: '+attempt.os,'اتصال هنگام شروع: '+(attempt.online?'آنلاین':'آفلاین'),'مرحله: '+(pushStageNames[attempt.stage]||attempt.stage),'مدت کل: '+attempt.ms+' ms',attempt.name?'خطا: '+attempt.name+' — '+attempt.message:'',...attempt.steps.map(step=>(pushStageNames[step.stage]||step.stage)+': '+step.ms+' ms')].filter(Boolean).join('\n');
}
function copyPushDiagnostics(){cpv(null,(S.pushAttempts||[]).map(pushAttemptReport).join('\n\n-----\n\n'))}
async function openPushDetails(){
 const sheet=openSheet('جزئیات اعلان','<div class="card mu" role="status">در حال بررسی وضعیت اعلان…</div>');
 const details=await readPushDetails();
 if(!sheet.isConnected||sheet!==$('#sh1'))return;
 const row=(label,value)=>`<div class="srow"><span class="k">${label}</span><b class="v" style="overflow-wrap:anywhere">${esc(value)}</b></div>`;
 const attempt=S.pushAttempt;
 const report=attempt&&attempt.ms!=null?row('مرحلهٔ آخر',pushStageNames[attempt.stage]||attempt.stage)+
  row('زمان تلاش',new Date(attempt.at).toLocaleString('fa-IR'))+row('نسخهٔ برنامه',attempt.version)+row('سیستم‌عامل',attempt.os)+
  row('اتصال هنگام شروع',attempt.online?'آنلاین؛ نوع شبکه مشخص نیست':'آفلاین')+row('مدت کل',attempt.ms+' ms')+
  (attempt.name?row('نام خطا',attempt.name)+row('متن خطا',attempt.message):'')+
  attempt.steps.map(step=>row(pushStageNames[step.stage]||step.stage,step.ms+' ms')).join(''):'';
 sheet.querySelector('.shc').innerHTML='<div class="gc">'+
  row('حالت اجرا',details.mode)+row('مجوز اعلان',details.permission)+
  row('سرویس‌ورکر',details.worker)+row('اشتراک روی دستگاه',details.subscription)+
  row('آخرین تلاش',attempt?pushStepMessage(attempt.stage)+(attempt.ms==null?' — در حال اجرا':''):'در این نشست انجام نشده')+report+'</div>'+
  ((S.pushAttempts||[]).length?'<p class="mu">گزارش حداکثر سه تلاش اخیر در همین نشست نگه داشته می‌شود. هنگام ارسال بگویید تست با وای‌فای بوده یا اینترنت سیم‌کارت.</p><button class="p" onclick="copyPushDiagnostics()">کپی گزارش اعلان</button>':'');
}
function pushCard(){const st=S.pushSt||'off',label=({on:'فعال',off:'غیرفعال',denied:'مجوز ندارد',install:'نیازمند نصب',unsupported:'پشتیبانی نمی‌شود',unknown:'نیازمند بررسی'})[st]||'نیازمند بررسی';
 return `<details class="notification-device" ${S.ntSettingsOpen?'open':''} ontoggle="S.ntSettingsOpen=this.open"><summary><span class="notification-device-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${IC.bell}</svg></span><span class="notification-device-label"><b>اعلان روی گوشی</b><small>${st==='on'?'دریافت اعلان دستگاه فعال است':'تنظیمات و وضعیت دریافت اعلان'}</small></span><span class="notification-device-status ${st==='on'?'enabled':''}">${label}</span><span class="notification-chevron" aria-hidden="true">‹</span></summary><div class="notification-device-body"><div class="mg">${pushRow()}${pushDetailsRow()}</div>${st=='install'?'<p class="mu">در Safari برنامه را به صفحهٔ اصلی اضافه کنید و سپس اعلان را روشن کنید.</p>':''}</div></details>`}

{const _ntCard=ntCard;ntCard=function(){return pushCard()+_ntCard()}}
{const _openNt=openNt;openNt=function(){pushRefresh();return _openNt()}}
{const _boot=boot;boot=async function(u,setupSignal,sessionSignal){await _boot(u,setupSignal,sessionSignal);if(setupSignal?.aborted||sessionSignal?.aborted||S.notificationReady!==u.id)return;pushSync();pushRefresh();await openPendingNotification()}}
function selectNotification(id){pendingNotification=id;return openPendingNotification()}
async function openPendingNotification(){
 if(!S.me||!pendingNotification||S.notificationReady!==S.me.id)return;
 const id=pendingNotification,userId=S.me.id;
 pendingNotification=null;
 const url=new URL(location.href);
 if(url.searchParams.has('nt')){
  url.searchParams.delete('nt');
  history.replaceState(history.state,'',url.href);
 }
 if(!/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id))return openNt();
 const {data:n,error}=await sb.from('notifications').select('id,kind,pharmacy_id,ref_id')
  .eq('user_id',userId).eq('id',id).maybeSingle();
 if(S.me?.id!==userId)return;
 if(error||!n)return openNt();
 if(n.kind==='pharmacy_rate_changed'){await loadNt();return ntGo(n.kind,n.pharmacy_id,n.ref_id)}
 const cached=(S.nt||[]).find(item=>item.id===id);
 const readAt=new Date().toISOString();
 const marked=await sb.rpc('phase1_mark_notifications',{p_ids:[id]});
 if(!marked.error&&S.me?.id===userId&&cached&&!cached.read_at)cached.read_at=readAt;
 if(S.me?.id===userId)await ntGo(n.kind,n.pharmacy_id,n.ref_id);
}
pushState().then(s=>{S.pushSt=s});

async function ntGo(k,ph,ref){if(k==='admin_announcement')return;const own=S.me.role!='pharmacist';
 if(k==='pharmacy_rate_changed'){S.pfp=null;return goPg('home')}
 if(/^cr_/.test(k)){S.pfp=null;await loadCr();return goPg('fin','cr')}
 if(/^sb_/.test(k)){S.pfp=null;await loadSub();return goPg('fin','sub')}
 if(k==='plan_work_due'&&!own&&ref){
  S.pfp=null;
  const uid=S.me.id;
  if(ph&&S.ms.some(m=>m.pharmacy_id===ph&&!m.ended_at)&&S.cur!==ph)await selectActivePharmacy(ph);
  if(S.me?.id!==uid)return;
  if(!ph||S.cur!==ph||!S.ms.some(m=>m.pharmacy_id===ph&&!m.ended_at)){S.openIncomingOccurrence=ref;return goPg('pln')}
  goPg('home');
  const config=planningPilotConfig();
  if(!config)return goPg('sh');
  const sheet=openSheet('شیفت نیازمند ثبت کارکرد','<div id="notification-due-work" role="status">در حال دریافت اطلاعات…</div>');
  try{
   const {mountHomeDueWork}=await import('./src/features/recurring-plans.mjs');
   const root=sheet.querySelector('#notification-due-work');
   if(!root?.isConnected||S.me?.id!==uid)return;
   await mountHomeDueWork(root,{...config,occurrenceId:ref,openForm:planningOpenForm,closeForm:planningCloseForm,pick:planningPick,pickOccurrence:planningPickOccurrence,feedback:msg,confirmNotPerformed:confirmPlanningNotPerformed,manageDue:slot=>openPlanningDay(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'}).format(new Date(slot.starts_at)),slot.occurrence_id),onComplete:async message=>{closeSheet(1,true);home();msg(message);}});
  }catch(_){if(sheet.isConnected)sheet.querySelector('#notification-due-work').textContent='جزئیات نوبت قابل دریافت نیست.';}
  return;
 }
 if(ph&&k==='co_ended')await loadMs(true);
 if(ph&&S.ms.some(m=>m.pharmacy_id===ph&&m.ended_at)){
  S.pg='pf';S.pfp='ph';setPhTab('arch');home();
  return openPhHistory(ph);
 }
 const isShift=k.startsWith('shift');
 if(ph&&S.ms.some(m=>m.pharmacy_id===ph&&!m.ended_at)&&(ph!==S.cur||(isShift&&ref))){
  S.cur=ph;
  if(isShift)await loadShifts0();else await loadShifts();
 }
 S.pfp=null;
 if(k.startsWith('plan_')||k==='legacy_work_due')return goPg(own?'q':'sh');
 if(isShift){
  const shift=ph===S.cur&&ref?S.shifts.find(s=>s.id===ref):null;
  S.sf='all';
  if(!own)S.shiftKind='mine';
  if(shift)(S.shO||={})[shift.shift_date.slice(0,7)]=true;
  goPg(own?'q':'sh');
  if(shift&&k==='shift_void_request'&&S.voidRequests?.get(ref)?.status==='pending'&&S.voidRequests?.get(ref)?.requested_by!==S.me.id)return reviewShiftVoid(ref);
  if(!shift)return;
  let card=document.querySelector(`[data-notification-shift="${CSS.escape(ref)}"]`);
  if(own&&shift.status==='pending'&&card&&!card.getClientRects().length){const sheet=openApprovalQueue();card=sheet.querySelector(`[data-notification-shift="${CSS.escape(ref)}"]`);}
  if(card&&k!=='shift_ok'){
   card.focus({preventScroll:true});
   card.scrollIntoView({block:'center'});
  }else{
   const notes=[shift.note,shift.reject_reason,shift.void_reason].filter(Boolean).map(note=>`<small>${esc(note)}</small>`).join('');
   openSheet('جزئیات شیفت',shiftWorkCard(shift,shift.pharmacist_name,stL(shift),notes));
  }
 }else goPg(own?'pay':'fin','rec')}
const NK={co_ended:['users','x'],shift_new:['clock','wn'],shift_ok:['check','ok'],shift_rej:['bell','x'],shift_void:['bell','x'],shift_void_request:['bell','wn'],shift_void_rejected:['bell','x'],pay_new:['wallet','wn'],pay_ok:['check','ok'],pay_rej:['bell','x'],pay_void:['bell','x'],cr_link:['users','wn'],cr_new:['wallet','wn'],cr_void:['bell','x'],sb_link:['users',''],sb_ok:['check','ok'],sb_rej:['bell','x'],pharmacy_rate_changed:['wallet','wn'],legacy_work_due:['clock','wn'],plan_work_due:['clock','wn'],plan_time_change:['clock','wn']};
function notificationCategory(kind){
 if(/^shift/.test(kind)||kind==='legacy_work_due')return ['شیفت و کارکرد','clock'];
 if(/^plan_/.test(kind))return ['برنامه کاری','clock'];
 if(/^pay_/.test(kind))return ['امور مالی','wallet'];
 if(/^co_/.test(kind)||kind==='pharmacy_rate_changed')return ['همکاری‌ها','users'];
 if(/^(cr|sb)_/.test(kind))return ['جایگزین‌ها','swap'];
 if(kind==='admin_announcement')return ['فارماشیفت','bell'];
 return ['اعلان','bell'];
}
const notificationDayFormatter=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'});
const notificationTimeFormatter=new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
const notificationDateFormatter=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{timeZone:'Asia/Tehran',month:'long',day:'numeric'});
function notificationDay(value){
 const d=new Date(value);if(value==null||!Number.isFinite(d.getTime()))return null;
 return notificationDayFormatter.format(d);
}
function notificationTime(value){
 const d=new Date(value);if(!Number.isFinite(d.getTime()))return '—';
 return notificationTimeFormatter.format(d);
}
function notificationCardRow(n,nw){
 const [category,icon]=notificationCategory(n.kind||''),[glyph,tone]=NK[n.kind]||[icon,''];
 const fresh=!n.read_at||nw.has(n.id),time=notificationTime(n.created_at);
 const validDate=notificationDay(n.created_at),date=validDate?notificationDateFormatter.format(new Date(n.created_at)):'';
 return `<button type="button" class="notification-item ${fresh?'notification-new':''}" data-nt-id="${esc(n.id)}" onclick="selectNotification(this.dataset.ntId)"><span class="notification-item-icon ${tone}" aria-hidden="true"><svg viewBox="0 0 24 24">${IC[glyph]||IC.bell}</svg></span><span class="notification-item-text"><span class="notification-item-meta"><span>${category}</span>${fresh?'<span class="notification-new-label">جدید</span>':''}</span><b>${esc(n.title||'اعلان')}</b>${n.body?'<span class="notification-body">'+esc(n.body)+'</span>':''}${n.amt!=null?'<span class="notification-amount">'+esc(fmt(n.amt))+' '+esc(RL())+'</span>':''}<small class="notification-time">${validDate?date+' · ':''}${time}</small></span><span class="notification-chevron" aria-hidden="true">‹</span></button>`;
}
function ntCard(){
 const L=[...(S.nt||[])].sort((a,b)=>(Date.parse(b.created_at)||0)-(Date.parse(a.created_at)||0)),nw=S.ntNew||new Set();
 if(!L.length)return '<div class="card notification-empty"><span class="notification-empty-icon" aria-hidden="true"><svg viewBox="0 0 24 24">'+IC.bell+'</svg></span><b>هنوز اعلانی دریافت نکرده‌اید.</b><p class="mu">درخواست‌ها و نتیجهٔ بررسی شیفت‌ها و پرداخت‌ها اینجا نمایش داده می‌شوند.</p></div>';
 const today=notificationDay(Date.now()),groups=[['امروز',L.filter(n=>notificationDay(n.created_at)===today)],['اعلان‌های قبلی',L.filter(n=>notificationDay(n.created_at)!==today)]];
 return '<div class="notification-center">'+groups.filter(([,rows])=>rows.length).map(([label,rows])=>'<section class="notification-group"><h3>'+label+'</h3><div class="notification-list">'+rows.map(n=>notificationCardRow(n,nw)).join('')+'</div></section>').join('')+'</div>';
}

document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('.srow');if(!r||e.target.closest('input,textarea,select,button,a,.dbtn'))return;const i=r.querySelector('input:not([type=hidden]):not([type=checkbox]):not([disabled]),textarea');if(i)i.focus()});
