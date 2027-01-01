let connectionState='',connectionTimer,offlineEventTimer;
function connectionBanner(state){
 connectionState=state;
 const el=document.getElementById?.('connection-status');if(!el)return;
 clearTimeout(connectionTimer);
 const labels={
  offline:navigator.onLine?'به سرور وصل نشدیم. اطلاعات ذخیره‌شده را می‌بینید.':'اینترنت قطع است. شیفت‌های شخصی روی گوشی ذخیره می‌شوند.',
  storage:'به شیفت‌های ذخیره‌شده روی گوشی دسترسی نداریم. تنظیمات ذخیره‌سازی مرورگر را بررسی کنید.',
  reload:'شیفت ثبت شد. فهرست شیفت‌ها هنوز به‌روز نشده است.',
  syncing:'در حال ارسال شیفت‌های ذخیره‌شده…',
  success:'اطلاعات به‌روز شدند',
  pending:'شیفت ثبت‌نشده دارید. جزئیات را در بخش شیفت‌ها ببینید.',
  waiting:'شیفت روی گوشی ذخیره شده و منتظر ارسال است.',
  draft:'ابتدا شیفتی را که در حال وارد کردن هستید ذخیره کنید.'
 };
 el.hidden=!labels[state];el.dataset.state=state;el.textContent=labels[state]||'';
 if(typeof updateProfileNoticeLayout==='function')updateProfileNoticeLayout();
 if(state==='success')connectionTimer=setTimeout(()=>connectionBanner(''),3000);
}
// The connection indicator is cleared only after a verified server data load.
function connectionDataReady(uid){
 if(S.me?.id!==uid||S.offlineOnly||!navigator.onLine||S.offlineReadyPh!==S.cur||S.loadedPh!==S.cur)return false;
 let rows;try{rows=privateQueue(uid)}catch{connectionBanner('storage');return false}
 if(rows.length)connectionBanner(privateSyncing.has(uid)?'syncing':privateQueueStatus(rows));
 else if(['offline','syncing','draft','waiting','pending','reload','storage'].includes(connectionState))connectionBanner('success');
 return true;
}
function resumeConnection(){
 if(!S.me||!navigator.onLine)return;
 if(S.offlineOnly){void retryOfflineConnection();return;}
 if(['offline','draft','reload'].includes(connectionState)){if(!uiBusy())void refreshAll(true);return;}
 void syncPrivateShifts();
}
const privateTransportAbort=value=>/\b(?:AbortError|TimeoutError)\b|fetch is aborted|failed to fetch|load failed|networkerror/i.test(String(value||''));
const privateNeedsReview=row=>row.state==='conflict'||(row.state==='error'&&!privateTransportAbort(row.reason));
const privateQueueStatus=rows=>rows.some(privateNeedsReview)?'pending':'waiting';
function updatePrivateQueueNotice(uid){
 if(S.me?.id!==uid||S.offlineOnly||!navigator.onLine||!['waiting','pending'].includes(connectionState))return;
 let rows;try{rows=privateQueue(uid)}catch{connectionBanner('storage');return false}
 connectionBanner(rows.length?privateQueueStatus(rows):'');
}
function queuedShiftDate(value){
 const date=String(value??'');
 if(/^\d{4}-\d{2}-\d{2}$/.test(date)){
  const day=new Date(date+'T12:00:00Z');
  if(Number.isFinite(day.getTime()))return day.toLocaleDateString('fa-IR-u-ca-persian',{day:'numeric',month:'long',timeZone:'UTC'});
 }
 return /^\d{4}\/\d{2}\/\d{2}$/.test(date)?jd(date):'';
}
function privateQueueCards(){
 let rows;try{rows=privateQueue()}catch(_){return '<div class="card mu">شیفت‌های ذخیره‌شده روی گوشی قابل نمایش نیستند.</div>';}
 if(!rows.length)return '';
 return '<div class="gt">شیفت‌های ثبت‌نشده</div>'+rows.map(r=>{
  const d=r.draft, minutes=t=>Number(t.slice(0,2))*60+Number(t.slice(3,5)), duration=(minutes(d.p_end)-minutes(d.p_start)+1440)%1440, hours=duration/60;
  const needsReview=privateNeedsReview(r);
  const overlap=['overlap','planning_overlap'].includes(r.reason);
  const state=needsReview?['x',overlap?'تداخل ساعت':'ثبت نشد']:['p','در انتظار ارسال'];
  const shift={id:r.id,shift_date:d.p_date,start_time:d.p_start,end_time:d.p_end,hours,amount:d.mode==='hourly'?Math.round(Number(d.value)*hours):Number(d.value)};
  const existingDate=queuedShiftDate(r.server?.date);
   const old=(S.calAll||[]).concat(S.shifts||[],S.plan||[],S.planningUpcoming||[],S.planningCalendar||[]).find(x=>x.id===r.server?.id);
   const conflictingName=r.server?.pharmacy_name||old?.pharmacy_name||phNm(r.server?.pharmacy_id||old?.pharmacy_id);
   const day=r.server?.date?.includes('/')?isoDay(j2g(...r.server.date.split('/').map(Number))):r.server?.date;
   let overlapMinutes=null;
   if(day&&r.server?.start&&r.server?.end){const a=shiftInterval({shift_gdate:d.p_gdate,start_time:d.p_start,end_time:d.p_end}),b=shiftInterval({shift_gdate:day,start_time:r.server.start,end_time:r.server.end});overlapMinutes=Math.max(0,Math.round((Math.min(a.end,b.end)-Math.max(a.start,b.start))/60000));}

  const existing=r.server?.start&&r.server?.end?'<small>شیفت یا برنامهٔ موجود · '+esc([
   conflictingName,existingDate,r.server.start+' تا '+r.server.end,overlapMinutes?'تداخل: '+pn(overlapMinutes)+' دقیقه':'',r.server.amount==null?'':fmt(Number(r.server.amount))+' '+RL()
  ].filter(Boolean).join(' · '))+'</small>':'';
  const detail=overlap?'در این بازه شیفت یا برنامهٔ دیگری دارید.':r.reason==='membership_changed'?'همکاری شما با این داروخانه تغییر کرده است.':'این شیفت ثبت نشد. دوباره تلاش کنید.';
  const info='<small class="mu">این شیفت روی گوشی ذخیره شده است.</small>'+(needsReview?'<small class="mu">'+detail+'</small>'+existing:'');
  const actions=(needsReview||r.state==='error')?`<button type="button" onclick="retryPrivateShift('${esc(r.id)}')">دوباره امتحان کنید</button>`+(needsReview?`<button type="button" onclick="discardPrivateShift('${esc(r.id)}')">حذف از صف</button>`:''):'';
  return shiftWorkCard(shift,phNm(d.p_pharmacy)||'داروخانهٔ شخصی',state,info,actions);
 }).join('');
}
const privateSyncing=new Set();
async function syncPrivateShifts(){
 const uid=S.me?.id;if(!uid||S.offlineOnly||!navigator.onLine)return;
 if(navigator.locks?.request)return navigator.locks.request('ps-private-sync:'+uid,{ifAvailable:true},lock=>lock&&S.me?.id===uid?runPrivateSync():undefined).catch(()=>{if(S.me?.id===uid)connectionBanner('storage')});
 return runPrivateSync();
}
function temporarySyncError(error,status){
 const code=String(error?.code||'');
 if([0,401,408,425,429].includes(status)||status>=500)return true;
 if(['20','23','57014','PGRST000','PGRST001','PGRST002','PGRST003','PGRST301','PGRST303','40001','40P01','53300','57P01'].includes(code))return true;
 if(error?.name==='AbortError'||error?.name==='TimeoutError')return true;
 return !code&&!status||privateTransportAbort(error?.message);
}
async function runPrivateSync(){
 const uid=S.me?.id;if(!uid||S.offlineOnly||!navigator.onLine||privateSyncing.has(uid))return;
 privateSyncing.add(uid);
 let changed=false,saved=false,pending=false,storageError=false,reloaded=false;
 const active=()=>S.me?.id===uid&&!S.offlineOnly&&navigator.onLine;
 try{
  const rows=privateQueue(uid).filter(r=>r.state==='waiting'||(r.state==='error'&&privateTransportAbort(r.reason)));
  pending=rows.length>0;
  if(pending)connectionBanner('syncing');
  for(const row of rows){
   if(!active())break;
   if(!localStorage.getItem(row.key))continue;
   if(row.state==='error'){localStorage.setItem(row.key,JSON.stringify({...row,state:'waiting',reason:null}));changed=true;}
   let result;
   try{
    result=await sb.rpc('phase1_sync_private_shift',{p_operation:row.id,p_draft:row.draft}).abortSignal(AbortSignal.timeout(15000));
   }catch{break} // Outcome uncertain. Keep the same operation ID for the next attempt.
   if(!active())break;
   if(!localStorage.getItem(row.key))continue;
   const {data,error,status}=result;
   if(error){
    if(temporarySyncError(error,status))break;
    localStorage.setItem(row.key,JSON.stringify({...row,state:'error',reason:error.code||'not_saved'}));changed=true;continue;
   }
   if(data?.status==='saved'){localStorage.removeItem(row.key);changed=saved=true;}
   else if(data?.status==='conflict'){localStorage.setItem(row.key,JSON.stringify({...row,state:'conflict',reason:data.reason,server:data.server_shift||null}));changed=true;}
   else break;
  }
  if(saved&&active()){
   try{await loadShifts();reloaded=S.offlineReadyPh===S.cur&&S.loadedPh===S.cur;}catch{/* Keep the saved confirmation separate from read-back. */}
  }
 }catch{storageError=true}
 finally{
  privateSyncing.delete(uid);
  if(S.me?.id===uid){
   if(!active()){if(S.offlineOnly||offlineEventTimer===undefined)connectionBanner('offline');}
   else if(storageError)connectionBanner('storage');
   else if(pending||connectionState==='storage'){
    try{const left=privateQueue(uid);connectionBanner(left.length?privateQueueStatus(left):saved?(reloaded?'success':'reload'):'');}
    catch{connectionBanner('storage')}
   }
   if(changed&&!uiBusy())home();
  }
 }
}
function retryPrivateShift(id){if(offlineFormDirty)return msg('ابتدا شیفت در حال ورود را ذخیره کنید.',1);if(privateSyncing.has(S.me?.id))return msg('همگام‌سازی در حال انجام است',1);const row=privateQueue().find(r=>r.id===id);if(!row)return;localStorage.setItem(row.key,JSON.stringify({...row,state:'waiting',reason:null,server:null}));home();void syncPrivateShifts();}
function discardPrivateShift(id){
 const uid=S.me?.id;
 if(!uid||!privateQueue(uid).some(row=>row.id===id&&privateNeedsReview(row)))return;
 askYes('حذف شیفت از صف','این شیفت از صف ثبت روی گوشی حذف شود؟ شیفت‌های قبلاً ثبت‌شده سر جایشان می‌مانند.','حذف از صف',()=>{
  if(S.me?.id!==uid)return;
  if(privateSyncing.has(uid))return msg('شیفت‌ها در حال ارسال‌اند.',1);
  const row=privateQueue(uid).find(item=>item.id===id);
  if(!row||!privateNeedsReview(row))return;
  localStorage.removeItem(row.key);
  updatePrivateQueueNotice(uid);
  home();
 });
}
window.addEventListener('offline',()=>{
 clearTimeout(offlineEventTimer);
 offlineEventTimer=setTimeout(()=>{
  offlineEventTimer=undefined;
  if(!navigator.onLine&&!enterOfflineIfSafe())connectionBanner('offline');
 },1200);
});
window.addEventListener('online',()=>{
 clearTimeout(offlineEventTimer);
 offlineEventTimer=undefined;
 resumeConnection();
});
window.addEventListener('storage',event=>{if(S.me&&event.key?.startsWith(privateQueuePrefix(S.me.id))){if(!privateSyncing.has(S.me.id)){updatePrivateQueueNotice(S.me.id);if(!uiBusy())home();}}});
function resumePrivateQueue(){resumeConnection()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){resumeConnection()}});
setInterval(()=>{if(document.visibilityState==='visible'&&navigator.onLine){resumeConnection()}},30000);
let SVBUSY=false;
