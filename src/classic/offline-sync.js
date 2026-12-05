function privateQueueCards(){
 let rows;try{rows=privateQueue()}catch(_){return '<div class="card mu">صف آفلاین قابل خواندن نیست.</div>';}
 if(!rows.length)return '';
 return '<div class="gt">شیفت‌های در صف همگام‌سازی</div>'+rows.map(r=>`<div class="card"><b>${esc(phNm(r.draft.p_pharmacy)||'داروخانهٔ شخصی')} · ${esc(r.draft.p_date)} · ${esc(r.draft.p_start)}–${esc(r.draft.p_end)}</b>
 <p>مبلغ محلی: ${fmt(Number(r.draft.value))} ریال · ${r.draft.mode==='hourly'?'ساعتی':'کل'}</p><p class="mu">${r.state==='conflict'?'تعارض؛ نیازمند تصمیم شما':r.state==='error'?'ثبت ناموفق؛ نیازمند بررسی':'در انتظار اینترنت / همگام‌سازی'}</p>
 ${r.server? `<p>شیفت موجود: ${esc(r.server.date)} · ${esc(r.server.start)} تا ${esc(r.server.end)}${r.server.amount==null?'':' · '+fmt(Number(r.server.amount))+' ریال'}</p>`:''}
 ${r.reason?`<p class="mu">${esc(r.reason==='membership_changed'?'وضعیت عضویت تغییر کرده است':['overlap','planning_overlap'].includes(r.reason)?'شیفت یا برنامهٔ موجود با درخواست هم‌پوشانی دارد':r.reason)}</p>`:''}
 <button type="button" onclick="retryPrivateShift('${esc(r.id)}')">تلاش مجدد</button>
 ${r.state==='conflict'||r.state==='error'?`<button type="button" onclick="discardPrivateShift('${esc(r.id)}')">کنارگذاشتن درخواست محلی</button>`:''}</div>`).join('');
}
const privateSyncing=new Set();
async function syncPrivateShifts(){
 const uid=S.me?.id;if(!uid||S.offlineOnly||!navigator.onLine)return;
 if(navigator.locks?.request)return navigator.locks.request('ps-private-sync:'+uid,{ifAvailable:true},lock=>lock&&S.me?.id===uid?runPrivateSync():undefined);
 return runPrivateSync();
}
async function runPrivateSync(){
 const uid=S.me?.id;if(!uid||S.offlineOnly||!navigator.onLine||privateSyncing.has(uid))return;
 privateSyncing.add(uid);let changed=false,saved=false;
 try{
  for(const row of privateQueue(uid)){
   if(S.me?.id!==uid||row.state!=='waiting'||!navigator.onLine)continue;
   if(!localStorage.getItem(row.key))continue;
   const {data,error}=await sb.rpc('phase1_sync_private_shift',{p_operation:row.id,p_draft:row.draft}).abortSignal(AbortSignal.timeout(15000));
   if(S.me?.id!==uid)return;
   if(!localStorage.getItem(row.key))continue;
   if(error){if(!navigator.onLine||!error.code||['57014','PGRST000','PGRST001','PGRST002','PGRST003','PGRST301','40001','40P01','53300','57P01'].includes(error.code))break;
    localStorage.setItem(row.key,JSON.stringify({...row,state:'error',reason:error.message}));changed=true;continue;}
   if(data?.status==='saved'){localStorage.removeItem(row.key);changed=saved=true;}
   else if(data?.status==='conflict'){localStorage.setItem(row.key,JSON.stringify({...row,state:'conflict',reason:data.reason,server:data.server_shift||null}));changed=true;}
  }
  if(saved&&S.me?.id===uid)await loadShifts();
 }catch(_){/* Uncertain transport outcome: keep operation for retry. */}
 finally{privateSyncing.delete(uid);if(changed&&S.me?.id===uid&&!uiBusy())home();}
}
function retryPrivateShift(id){if(privateSyncing.has(S.me?.id))return msg('همگام‌سازی در حال انجام است',1);const row=privateQueue().find(r=>r.id===id);if(!row)return;localStorage.setItem(row.key,JSON.stringify({...row,state:'waiting',reason:null,server:null}));home();void syncPrivateShifts();}
function discardPrivateShift(id){const row=privateQueue().find(r=>r.id===id);if(!row||!['conflict','error'].includes(row.state))return;askYes('کنارگذاشتن درخواست','نسخهٔ محلی کنار گذاشته شود؟ هیچ شیفتی در سرور تغییر نمی‌کند.','کنارگذاشتن',()=>{if(privateSyncing.has(S.me?.id))return msg('همگام‌سازی در حال انجام است',1);const current=privateQueue().find(r=>r.id===id);if(!current||!['conflict','error'].includes(current.state))return;localStorage.removeItem(row.key);home();});}
window.addEventListener('online',()=>{if(S.offlineOnly){location.reload();return;}void syncPrivateShifts();});
window.addEventListener('storage',event=>{if(S.me&&event.key?.startsWith(privateQueuePrefix(S.me.id))){if(!privateSyncing.has(S.me.id)&&!uiBusy())home();}});
function resumePrivateQueue(){void syncPrivateShifts()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')resumePrivateQueue()});
setInterval(()=>{if(document.visibilityState==='visible'&&navigator.onLine&&!S.offlineOnly)void syncPrivateShifts()},30000);
let SVBUSY=false;
