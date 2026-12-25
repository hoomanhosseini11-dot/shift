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
let ticketHistoryRequest=0;
const PRIVACY_TICKET_SUBJECT='درخواست حریم خصوصی';
const BUG_AREAS=['ورود و حساب','خانه و تقویم','داروخانه و همکاری','شیفت و کارکرد','پرداخت و تسویه','گزارش‌ها','پشتیبانی و تنظیمات','سایر'];
const BUG_FIELDS=[['bug_steps','مراحل بازتولید'],['bug_expected','رفتار مورد انتظار'],['bug_observed','رفتار مشاهده‌شده']];
const BUG_FIELD_LIMIT=450;

function supportDeviceFamily(ua,touchPoints){
 if(/iPad|iPhone|iPod/i.test(ua)||(/Macintosh/i.test(ua)&&touchPoints>1))return 'iOS / iPadOS';
 if(/Android/i.test(ua))return 'Android';
 if(/Windows/i.test(ua))return 'Windows';
 if(/Macintosh/i.test(ua))return 'macOS';
 if(/CrOS/i.test(ua))return 'ChromeOS';
 if(/Linux/i.test(ua))return 'Linux';
 return 'نامشخص';
}
function supportTechnicalSummary(){
 return 'نسخهٔ برنامه: '+APPV+'\nدستگاه: '+supportDeviceFamily(navigator.userAgent||'',navigator.maxTouchPoints||0);
}
function looksSensitiveBugText(value){
 const text=value.normalize('NFKC').replace(/[\u200b-\u200f\u202a-\u202e\u2060-\u2069]/g,'')
  .replace(/[\u0660-\u0669]/g,d=>String(d.charCodeAt(0)-0x660))
  .replace(/[\u06f0-\u06f9]/g,d=>String(d.charCodeAt(0)-0x6f0));
 return /(?:https?:\/\/|[a-z0-9.+_-]+@[a-z0-9.-]+\.[a-z]{2,})/i.test(text)
  || /(?:\bIR[\s-]*(?:\d[\s-]*){24}|\b(?:\d[\s-]*){10,})/i.test(text)
  || /\b(?:eyJ[\w-]+\.[\w-]+\.[\w-]+|sb_secret_[\w-]+|(?:gh[pousr]_|github_pat_|re_)[\w-]{12,}|Bearer\s+[\w.-]+)\b/i.test(text)
  || /(?:password|secret|api[_ -]?key|otp|token|رمز(?:\s+عبور)?|کد\s*(?:ورود|تأیید))\s*[:=]\s*\S+/i.test(text);
}
function supportBugOpen(){
 if(!S.me?.id)return;
 ticketHistoryRequest++;
 const areas=BUG_AREAS.map((label,index)=>`<option value="${index}">${label}</option>`).join('');
 const fields=BUG_FIELDS.map(([id,label])=>`<label for="${id}">${label}<textarea id="${id}" maxlength="${BUG_FIELD_LIMIT}" rows="3" required></textarea></label>`).join('');
 openSheet('گزارش باگ',`<div class="support-ticket-form">
 <p class="mu support-intro">گزارش در تیکت‌های شما ثبت می‌شود و پاسخ را همان‌جا می‌بینید.</p>
 <p class="mu support-ticket-text">${esc(supportTechnicalSummary())}</p>
 <div class="card support-ticket-fields">
 <label for="bug_area">بخش وقوع خطا<select id="bug_area" required><option value="">انتخاب کنید</option>${areas}</select></label>
 ${fields}</div>
 <p class="mu support-privacy">از مثال ساختگی استفاده کنید. نام، نشانی شخصی، پیوند، رمز، کد ورود و اطلاعات مالی را وارد نکنید.</p>
 <button type="button" class="p support-submit" onclick="supportBugSend(this)">ثبت گزارش</button></div>`,3);
}
async function supportBugSend(button){
 if(button.disabled||!S.me?.id)return;
 const area=$('#bug_area')?.value;
 const areaLabel=typeof area==='string'&&/^[0-9]$/.test(area)?BUG_AREAS[Number(area)]:undefined;
 const values=BUG_FIELDS.map(([id])=>$('#'+id)?.value.trim()||'');
 if(!areaLabel||values.some(value=>!value))return msg('بخش خطا، مراحل و هر دو نتیجه را کامل کنید.',1);
 if(values.some(value=>value.length>BUG_FIELD_LIMIT))return msg('هر بخش توضیح حداکثر ۴۵۰ نویسه باشد.',1);
 if(values.some(looksSensitiveBugText))return msg('پیوند یا اطلاعات حساس احتمالی را حذف کنید و گزارش را با مثال ساختگی بنویسید.',1);
 const body=[supportTechnicalSummary(),'بخش وقوع خطا: '+areaLabel,
  ...BUG_FIELDS.map(([,label],index)=>label+':\n'+values[index])].join('\n\n');
 await submitSupportTicket(button,'گزارش باگ — '+areaLabel,body);
}
function supportTicketOpen(kind){
 if(!S.me?.id)return;
 ticketHistoryRequest++;
 const privacy=kind==='privacy';
 const title=privacy?PRIVACY_TICKET_SUBJECT:'ثبت تیکت پشتیبانی';
 const intent=privacy
  ?'درخواست دسترسی، اصلاح یا حذف را مشخص کنید و در صورت نیاز بنویسید به کدام اطلاعات مربوط است. نتیجه در همین تیکت اعلام می‌شود.'
  :'موضوع و شرح مشکل را وارد کنید تا پشتیبانی بتواند آن را بررسی کند.';
 const subject=privacy?`value="${PRIVACY_TICKET_SUBJECT}" readonly`:'placeholder="مثلاً مشکل ثبت شیفت"';
 const hint=privacy?'مثلاً اصلاح شمارهٔ تماس حساب':'چه اتفاقی افتاد؟';
 openSheet(title,`<div class="support-ticket-form"><p class="mu support-form-intro">${intent}</p><div class="card support-ticket-fields">
 <label for="ticket_subject">موضوع<input id="ticket_subject" maxlength="120" ${subject} required></label>
 <label for="ticket_body">${privacy?'شرح درخواست':'شرح مشکل'}<textarea id="ticket_body" maxlength="2000" rows="5" placeholder="${hint}" required></textarea></label>
 </div><p class="mu support-privacy">رمز عبور، کد ورود، تصویر مدرک هویتی یا اطلاعات بانکی را وارد نکنید.</p><button type="button" class="p support-submit" onclick="supportTicketSend(this)">${privacy?'ثبت درخواست':'ثبت تیکت'}</button></div>`,3)
}
async function supportTicketSend(b){
 if(b.disabled||!S.me?.id)return;
 const p_subject=$('#ticket_subject').value.trim(),p_body=$('#ticket_body').value.trim();
 if(!p_subject||!p_body)return msg('موضوع و توضیح را وارد کنید.',1);
 await submitSupportTicket(b,p_subject,p_body);
}
async function submitSupportTicket(b,p_subject,p_body){
 const state=S,uid=state.me?.id,request=ticketHistoryRequest;
 if(!uid)return;
 b.disabled=true;
 try{
  const {error}=await sb.rpc('ps_support_ticket',{p_subject,p_body});
  if(S!==state||S.me?.id!==uid)return;
  if(error)return error.message==='rate_limit'?msg('حداکثر تعداد تیکت امروز ثبت شده است. لطفاً بعداً دوباره تلاش کنید.',1):fail(error);
  if(request===ticketHistoryRequest&&b.isConnected)closeSheet(3,true);
  msg('تیکت ثبت شد. پاسخ در پیگیری تیکت‌ها نمایش داده می‌شود.');
 }catch(error){if(S===state&&S.me?.id===uid)fail(error)}finally{b.disabled=false}
}
function supportTicketMarkup(t){
 const closed=t.status==='closed',date=t.created_at?new Date(t.created_at):null;
 const time=date&&Number.isFinite(date.getTime())?date.toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran',year:'numeric',month:'long',day:'numeric'}):'';
 return `<article class="card support-history-item"><div class="support-history-head"><b>${esc(t.subject)}</b><span class="support-ticket-status ${closed?'closed':'pending'}">${closed?'پاسخ داده‌شده':'در انتظار بررسی'}</span></div>${time?'<small class="mu">'+esc(time)+'</small>':''}<p class="support-ticket-text">${esc(t.body)}</p>${t.response?'<div class="support-response"><b>پاسخ پشتیبانی</b><p>'+esc(t.response)+'</p></div>':''}</article>`;
}
async function supportTickets(){
 const state=S,uid=state.me?.id;if(!uid||state.pg!=='pf'||state.pfp!=='sup')return;
 const request=++ticketHistoryRequest;
 let data,error;
 try{({data,error}=await sb.rpc('ps_my_tickets'));}catch(failure){error=failure;}
 if(request!==ticketHistoryRequest||S!==state||S.me?.id!==uid||S.pg!=='pf'||S.pfp!=='sup')return;
 if(error)return fail(error);
 const rows=Array.isArray(data)?data:[];
 openSheet('تیکت‌های من',rows.length?'<div class="support-ticket-history">'+rows.map(supportTicketMarkup).join('')+'</div>':'<div class="card support-ticket-empty"><b>هنوز تیکتی ثبت نکرده‌اید.</b><p class="mu">پس از ثبت تیکت، وضعیت و پاسخ آن را اینجا می‌بینید.</p><button type="button" class="p support-submit" onclick="supportTicketOpen()">ثبت تیکت پشتیبانی</button></div>',3)
}
