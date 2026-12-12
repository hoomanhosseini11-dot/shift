// پشتیبانی و پایش کاربران عادی
const admEmpty=t=>'<div class="card mu">'+esc(t||"موردی برای نمایش نیست.")+'</div>';
let adminActivityAt=0,adminErrorAt=0,adminActivityUid='';
async function adminActivity(error=false){if(!S.me?.id||S.offlineOnly||!navigator.onLine)return;const now=Date.now();if(adminActivityUid!==S.me.id){adminActivityUid=S.me.id;adminActivityAt=0;adminErrorAt=0}if(error?now-adminErrorAt<60000:now-adminActivityAt<900000)return;if(error)adminErrorAt=now;else adminActivityAt=now;const ua=navigator.userAgent||'',device=/iPad|Tablet/i.test(ua)||(/Macintosh/i.test(ua)&&navigator.maxTouchPoints>1)?'tablet':/iPhone|iPod/i.test(ua)?'ios':/Android/i.test(ua)?(/Mobile/i.test(ua)?'android':'tablet'):/Windows|Macintosh|Linux/i.test(ua)?'desktop':'other';try{await sb.rpc('ps_admin_activity',{p_device:device,p_version:APPV,p_error:error})}catch(_){}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)void adminActivity()});
window.addEventListener('error',()=>{void adminActivity(true)});
window.addEventListener('unhandledrejection',()=>{void adminActivity(true)});
const productSamples=new Set();
async function productSample(event,ms){
 const uid=S.me?.id,allowed=['home','shifts','finance','reports','planning','settings','refresh','refresh_error'];
 if(!uid||S.offlineOnly||!navigator.onLine||!allowed.includes(event))return;
 const day=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Tehran'}),key=uid+':'+day+':'+event;
 if(productSamples.has(key))return;
 if(productSamples.size>256)productSamples.clear();
 let bucket=null;
 if(event==='refresh'){if(!Number.isFinite(ms)||ms<0)return;bucket=ms<=1000?0:ms<=3000?1:ms<=10000?2:3}
 productSamples.add(key);
 try{await sb.rpc('ps_product_sample',{p_event:event,p_bucket:bucket})}catch(_){}
}
function supportTicketOpen(){
 openSheet('ثبت تیکت پشتیبانی',`<div class="support-ticket-form"><p class="mu support-form-intro">موضوع و شرح مشکل را وارد کنید تا پشتیبانی بتواند آن را بررسی کند.</p><div class="card support-ticket-fields">
 <label for="ticket_subject">موضوع<input id="ticket_subject" maxlength="120" placeholder="مثلاً مشکل ثبت شیفت" required></label>
 <label for="ticket_body">شرح مشکل<textarea id="ticket_body" maxlength="2000" rows="5" placeholder="چه اتفاقی افتاد؟" required></textarea></label>
 </div><p class="mu support-privacy">رمز عبور، شماره کارت یا اطلاعات بانکی را وارد نکنید.</p><button type="button" class="p support-submit" onclick="supportTicketSend(this)">ثبت تیکت</button></div>`,3)
}
async function supportTicketSend(b){
 if(b.disabled)return;
 const uid=S.me?.id,sheet=$('#sh3'),p_subject=$('#ticket_subject').value.trim(),p_body=$('#ticket_body').value.trim();
 if(!p_subject||!p_body)return msg('موضوع و توضیح را وارد کنید.',1);
 if(!uid)return;
 b.disabled=true;
 try{
  const {error}=await sb.rpc('ps_support_ticket',{p_subject,p_body});
  if(S.me?.id!==uid)return;
  if(error)return error.message==='rate_limit'?msg('حداکثر تعداد تیکت امروز ثبت شده است. لطفاً بعداً دوباره تلاش کنید.',1):fail(error);
  if(sheet===$('#sh3'))closeSheet(3,true);msg('تیکت ثبت شد. پاسخ در پیگیری تیکت‌ها نمایش داده می‌شود.');
 }catch(error){if(S.me?.id===uid)fail(error)}finally{b.disabled=false}
}
function supportTicketMarkup(t){
 const closed=t.status==='closed',date=t.created_at?new Date(t.created_at):null;
 const time=date&&Number.isFinite(date.getTime())?date.toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran',year:'numeric',month:'long',day:'numeric'}):'';
 return `<article class="card support-history-item"><div class="support-history-head"><b>${esc(t.subject)}</b><span class="support-ticket-status ${closed?'closed':'pending'}">${closed?'پاسخ داده‌شده':'در انتظار بررسی'}</span></div>${time?'<small class="mu">'+esc(time)+'</small>':''}<p class="support-ticket-text">${esc(t.body)}</p>${t.response?'<div class="support-response"><b>پاسخ پشتیبانی</b><p>'+esc(t.response)+'</p></div>':''}</article>`;
}
async function supportTickets(){
 const uid=S.me?.id;if(!uid)return;
 const {data,error}=await sb.rpc('ps_my_tickets');
 if(S.me?.id!==uid||S.pg!=='pf'||S.pfp!=='sup')return;
 if(error)return fail(error);
 const rows=Array.isArray(data)?data:[];
 openSheet('تیکت‌های من',rows.length?'<div class="support-ticket-history">'+rows.map(supportTicketMarkup).join('')+'</div>':'<div class="card support-ticket-empty"><b>هنوز تیکتی ثبت نکرده‌اید.</b><p class="mu">پس از ثبت تیکت، وضعیت و پاسخ آن را اینجا می‌بینید.</p><button type="button" class="p support-submit" onclick="supportTicketOpen()">ثبت تیکت پشتیبانی</button></div>',3)
}
