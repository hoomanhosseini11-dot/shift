const lsGet=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lsSet=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const BGP='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(20 24) rotate(-35 20 9)"><rect width="40" height="18" rx="9"/><path d="M20 0v18"/></g><path d="M120 20v16M112 28h16"/><rect x="178" y="26" width="26" height="30" rx="5"/><rect x="181" y="16" width="20" height="10" rx="2"/><path d="M191 34v14M184 41h14"/><path d="M70 108c-14-9-16-18-9-23 4-3 8-1 9 3 1-4 5-6 9-3 7 5 5 14-9 23z"/><g transform="rotate(-40 150 100)"><rect x="128" y="92" width="34" height="14" rx="3"/><path d="M162 99h14M128 99h-10M118 92v14M140 92v5M148 92v5M156 92v5"/></g><path d="M208 92v34a8 8 0 0 0 16 0V92M205 92h22M208 108h16"/><path d="M22 140c0-16 10-26 26-28 0 16-10 28-26 28zM22 140l16-16"/><circle cx="95" cy="165" r="4"/><circle cx="118" cy="160" r="4"/><circle cx="128" cy="182" r="4"/><path d="M99 164l15-3M120 164l6 14"/><rect x="14" y="180" width="38" height="28" rx="5"/><circle cx="25" cy="190" r="3.5"/><circle cx="41" cy="190" r="3.5"/><circle cx="25" cy="200" r="3.5"/><circle cx="41" cy="200" r="3.5"/><circle cx="190" cy="190" r="7"/><path d="M190 178v5M190 197v5M178 190h5M197 190h5M182 182l3 3M195 195l3 3M198 182l-3 3M185 195l-3 3"/><circle cx="150" cy="222" r="9"/><path d="M143 222h14"/><circle cx="80" cy="40" r="1.5"/><circle cx="60" cy="150" r="1.5"/><circle cx="215" cy="150" r="1.5"/><circle cx="105" cy="215" r="1.5"/><circle cx="165" cy="150" r="1.5"/><circle cx="40" cy="80" r="1.5"/><circle cx="225" cy="215" r="1.5"/></svg>')+'")';
const ACC={teal:['سبز فارماشیفت','#0b6e66','#2bb5a8'],rose:['سرخابی','#b3125f','#f06aa6'],blue:['آبی','#1f6fe5','#6aa3f0'],violet:['بنفش','#6d4ad9','#a58cf5'],orange:['نارنجی','#cc5a0a','#f59a5b'],green:['سبز','#1f8f4e','#5cc98a'],aqua:['فیروزه‌ای','#2eaab4','#2eaab4']};
const isDark=()=>{const th=lsGet('theme')||'auto';return th=='dark'||th=='navy'||(th=='auto'&&matchMedia('(prefers-color-scheme: dark)').matches)};
function applyLook(){const th=lsGet('theme')||'auto',ac=ACC[lsGet('accent')]||ACC.teal,d=document.documentElement,dk=isDark();
 if(th=='auto')delete d.dataset.theme;else d.dataset.theme=th=='navy'?'dark':th;
 if(th=='navy')d.dataset.nv='1';else delete d.dataset.nv;
 if(lsGet('bgp')=='0')d.dataset.bg='off';else delete d.dataset.bg;
 d.style.setProperty('--p',BGP);
 d.style.setProperty('--pr',dk?ac[2]:ac[1]);
 const tc=dk?(th=='navy'?'#0e1621':'#14171a'):'#f3f3f4';
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=tc;
 try{window.PharmaShiftAndroid?.setSystemBars(tc,dk)}catch(e){}
 try{const cs=th=='light'?'only light':(dk?'dark':'light dark'),sc=th=='light'?'light':(dk?'dark':'light dark');const a=document.querySelector('meta[name=color-scheme]'),b=document.querySelector('meta[name=supported-color-schemes]');if(a)a.content=cs;if(b)b.content=sc}catch(e){}}
applyLook();try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',applyLook)}catch(e){}
function swPaint(){const dk=isDark(),a=lsGet('accent')||'teal';document.querySelectorAll('.swb').forEach(b=>{const x=ACC[b.dataset.id];b.style.background=dk?x[2]:x[1];b.classList.toggle('on',b.dataset.id==a);b.textContent=b.dataset.id==a?'✓':''})}
function setTheme(v){lsSet('theme',v);applyLook();const s=document.getElementById('seg_th');if(!s)return home();segSet(s,['auto','light','dark','navy'].indexOf(v));swPaint()}
function bgTog(el){lsSet('bgp',lsGet('bgp')=='0'?'1':'0');applyLook();el.querySelector('.tg').classList.toggle('on',lsGet('bgp')!='0')}
function setAcc(v){lsSet('accent',v);applyLook();swPaint()}

const APP='فارماشیفت';
const LOGO='<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="40" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-dasharray="190 62" transform="rotate(-60 60 60)"/><g transform="rotate(45 60 60)"><rect x="50" y="36" width="20" height="48" rx="10" fill="currentColor" opacity=".5"/><path d="M50 60V46a10 10 0 0 1 20 0V60Z" fill="currentColor"/></g></svg>';
const SB_URL=window.pharmaShiftStaging?.url,SB_KEY=window.pharmaShiftStaging?.key;
if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(SB_URL||'')||
   SB_URL!=='https://zsdtraulvzawcsosqgci.supabase.co'||location.origin!=='https://pharmashift-staging-28102.hooman-sarrasid.workers.dev'||!SB_KEY?.startsWith('sb_publishable_')){
 document.querySelector('#app').textContent='این نسخه فقط روی دامنهٔ آزمایشی فارماشیفت قابل اجراست.';
 throw new Error('Staging origin and configuration required');
}
const UDOM='users.shiftapp.app'; // ایمیل ساختگی برای حساب‌های «فقط نام کاربری»
let offlineTransportBlocked=false;
const SESSION_REFRESH_COOLDOWN_MS = 60_000;
// Only retain a digest for the current refresh credential, never the token itself.
const refreshCooldowns = new Map();
function refreshLimited(){
 return [...refreshCooldowns.values()].some(until=>until>Date.now());
}
async function refreshKey(input, options){
 const body=options?.body ?? (input instanceof Request ? await input.clone().text() : '');
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(body));
 return Array.from(new Uint8Array(digest)).join('.');
}
async function sessionTransport(input, options){
 if (!navigator.onLine || offlineTransportBlocked) throw new DOMException('Offline', 'AbortError');
 const url = new URL(input instanceof Request ? input.url : input);
 const isRefresh = url.origin === SB_URL && url.pathname === '/auth/v1/token'
  && url.searchParams.get('grant_type') === 'refresh_token';
 if (!isRefresh) return fetch(input, options);
 const key=await refreshKey(input,options);
 for(const [id,until] of refreshCooldowns)if(until<=Date.now())refreshCooldowns.delete(id);
 if(refreshCooldowns.has(key))return new Response(null,{status:429});

 const response = await fetch(input, options);
 if (response.status === 429) {
  const retryAfter = response.headers.get('Retry-After');
  const delay = /^\d+$/.test(retryAfter || '') ? Number(retryAfter) * 1000 : Date.parse(retryAfter) - Date.now();
  refreshCooldowns.set(key,Date.now()+Math.max(SESSION_REFRESH_COOLDOWN_MS,delay||0));
 }
 return response;
}
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{autoRefreshToken:true,persistSession:true},global:{fetch:sessionTransport}});
const expiredJWT=e=>/jwt expired|token has expired|token is expired/i.test(e?.message||'');
let sessionRefresh = null;
let failedSessionRefresh = null;
async function renewSession(expectedUid){
 if (failedSessionRefresh?.uid === expectedUid && Date.now() < failedSessionRefresh.retryAt) return false;
 if (sessionRefresh) return sessionRefresh.uid === expectedUid && await sessionRefresh.result;

 const attempt = {uid: expectedUid, result: null};
 sessionRefresh = attempt;
 attempt.result = (async () => {
  try {
   const {data, error} = await sb.auth.refreshSession();
   if (!error && data?.session?.user?.id === expectedUid) return true;
  } catch {
   // Leave the original data-read error available to the caller.
  }
  if (sessionRefresh === attempt) {
   failedSessionRefresh = {uid: expectedUid, retryAt: Date.now() + SESSION_REFRESH_COOLDOWN_MS};
  }
  return false;
 })();
 try {
  return await attempt.result;
 } finally {
  if (sessionRefresh === attempt) sessionRefresh = null;
 }
}
async function readWithSession(factory,uid){
 let r=await factory();
 if(expiredJWT(r.error)&&uid&&await renewSession(uid))r=await factory();
 return r;
}
const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,'0');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fa=s=>String(s).replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const num=v=>Math.round(Number(fa(v).replace(/[,٬\s]/g,''))||0),fmtN=n=>Math.round(n).toLocaleString('fa-IR'),fmt=n=>fmtN(REPU=='t'?n/10:n); // fmt: مبلغ دیتابیس (ریال) را به واحد انتخابی نشان می‌دهد؛ fmtN: عدد خام
const K=()=>REPU=='t'?10:1,nI=v=>num(v)*K(),dvr=v=>Math.round(v/K()); // nI: ورودی کاربر -> ریال دیتابیس
const MN=['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور','مهر','آبان','آذر','دی','بهمن','اسفند'];
const ST={pending:'در انتظار تأیید',confirmed:'تأییدشده',rejected:'ردشده',voided:'ابطال‌شده'};
function j2g(jy,jm,jd){jy+=1595;let d=-355668+365*jy+Math.floor(jy/33)*8+Math.floor(((jy%33)+3)/4)+jd+(jm<7?(jm-1)*31:(jm-7)*30+186),gy=400*Math.floor(d/146097);d%=146097;if(d>36524){gy+=100*Math.floor(--d/36524);d%=36524;if(d>=365)d++}gy+=4*Math.floor(d/1461);d%=1461;if(d>365){gy+=Math.floor((d-1)/365);d=(d-1)%365}let gd=d+1;const s=[0,31,((gy%4==0&&gy%100!=0)||gy%400==0)?29:28,31,30,31,30,31,31,30,31,30,31];let gm=0;for(;gm<13;gm++){if(gd<=s[gm])break;gd-=s[gm]}return[gy,gm,gd]}
const tj=(timeZone)=>{const p=new Intl.DateTimeFormat('en-u-ca-persian',{timeZone,year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()),g=t=>+p.find(x=>x.type==t).value;return[g('year'),g('month'),g('day')]};
const opt=(a,v)=>a.map(o=>`<option value="${o[0]}" ${String(o[0])==String(v)?'selected':''}>${esc(o[1])}</option>`).join('');
let AEERR=null;
function syncToastViewport(){const host=$('#msg');if(host)host.style.setProperty('--toast-vv-top',Math.max(0,window.visualViewport?.offsetTop||0)+'px')}
function clearToast(){clearTimeout(msg.t);const host=$('#msg');if(host)host.replaceChildren()}
function msg(t,err){
 if(AEERR&&!err){t='ثبت شد، ولی بستانکاری جایگزین ساخته نشد: '+AEERR;err=1;AEERR=null}
 const host=$('#msg');if(!host)return;clearToast();syncToastViewport();
 const card=document.createElement('div');card.className='ps-toast'+(err?' e':'');
 const text=document.createElement('span');text.className='ps-toast-text';text.setAttribute('role',err?'alert':'status');text.setAttribute('aria-atomic','true');text.textContent=String(t??'');
 const close=document.createElement('button');close.type='button';close.className='ps-toast-close';close.setAttribute('aria-label','بستن پیام');close.textContent='×';close.onclick=clearToast;
 card.append(text,close);host.append(card);msg.t=setTimeout(clearToast,err?8000:5000);
}
window.visualViewport?.addEventListener('scroll',syncToastViewport,{passive:true});
window.visualViewport?.addEventListener('resize',syncToastViewport,{passive:true});
const fail=e=>msg(e?.message==='agreement_rate_required'?'ابتدا مؤسس باید نرخ توافقی همکاری را تعیین کند.':e?.message==='owner_setup_required'?'مؤسس باید نرخ پایه و ساعات کاری را تکمیل کند.':e?.message==='shared_pharmacy_overlap'?'این بازه با شیفت داروساز دیگری در همین داروخانه هم‌پوشانی دارد.':e?.message==='unsettled_or_open_work'||e?.message==='opening_balance_unsettled'?'برای پایان همکاری، ابتدا مانده بدهی و شیفت‌های تعیین‌تکلیف‌نشده را بررسی کنید.':expiredJWT(e)&&refreshLimited()?'تمدید ورود موقتاً متوقف شده است. کمی بعد دوباره تلاش کنید.':expiredJWT(e)?'اعتبار نشست پایان یافته است. دوباره وارد شوید و وضعیت عملیات را بررسی کنید.':'عملیات انجام نشد. لطفاً دوباره تلاش کنید.',1);

let S={me:null,ms:[],cur:null,shifts:[],pay:[],bal:{},sub:[],ent:[],cr:[],tab:'login',wel:1};


const SUPPORT_EMAIL='support@pharmashift.ir';
const TERMS_VERSION='pilot-2.8.124-r1';
const EMAIL_TERMS_KEY='ps_signup_terms';
const TERMS_INTENT_MS=30*60*1000;

const legalLinks=()=>`<nav class="legal-links" aria-label="اسناد حقوقی">
 <a href="terms.html" target="_blank" rel="noopener">شرایط استفاده<span class="legal-sr"> (در زبانهٔ جدید)</span></a>
 <span class="legal-separator" aria-hidden="true">·</span>
 <a href="privacy.html" target="_blank" rel="noopener">حریم خصوصی<span class="legal-sr"> (در زبانهٔ جدید)</span></a>
</nav>`;
const supportEmailLink=()=>`<a class="support-email-link" href="mailto:${SUPPORT_EMAIL}">تماس با پشتیبانی</a>`;
const publicSupportLink=()=>`<p class="public-support">مشکلی در ورود دارید؟ ${supportEmailLink()}</p>`;
const publicLegalFooter=()=>`<footer class="public-legal-footer">${legalLinks()}${publicSupportLink()}</footer>`;
const termsCheckbox=()=>`<label class="legal-accept" for="terms_accept">
 <input id="terms_accept" type="checkbox" required>
 <span>شرایط استفادهٔ فارماشیفت را می‌پذیرم.</span>
</label>`;
const googleSignupButton=()=>`<button type="button" class="gbtn" onclick="googleGo(true)">${GSVG}<span>ثبت‌نام با گوگل</span></button>`;

function checkTerms(){
 const input=$('#terms_accept');
 if(input?.checked)return true;
 input?.focus();
 msg('برای ادامه، شرایط استفاده را مطالعه و پذیرش کنید.',1);
 return false;
}

function rememberEmailTerms(email){
 try{sessionStorage.setItem(EMAIL_TERMS_KEY,JSON.stringify({email,version:TERMS_VERSION,at:Date.now()}));}catch(_){}
}
function forgetEmailTerms(){
 try{sessionStorage.removeItem(EMAIL_TERMS_KEY);}catch(_){}
}
function hasEmailTerms(user){
 if(user.app_metadata?.provider!=='email'||!user.email_confirmed_at)return false;
 try{
  const draft=JSON.parse(sessionStorage.getItem(EMAIL_TERMS_KEY)||'null');
  const age=Date.now()-draft?.at;
  return draft?.version===TERMS_VERSION&&draft.email===user.email?.toLowerCase()&&age>=0&&age<=TERMS_INTENT_MS;
 }catch(_){return false}
}

function termsRequest(name,user,signal){
 return sb.rpc(name,{p_user_id:user.id,p_version:TERMS_VERSION}).abortSignal(profileSignal(signal));
}

async function recordTermsAcceptance(user,signal){
 const {data,error}=await termsRequest('ps_accept_terms',user,signal);
 if(error||!data)throw error||new Error('Missing acceptance timestamp');
}

async function ensureSignupTerms(user,intent,signal,sessionSignal,allowOffline=false){
 let data,error;
 try{
  ({data,error}=await termsRequest('ps_terms_status',user,signal));
 }catch(failure){error=failure;}
 if(signal?.aborted)return false;
 if(error||!['legacy','accepted','required'].includes(data)){
  if(allowOffline&&isTransportFailure(error)&&openOfflinePrivateMode(user))return false;
  showTermsUnavailable(user,sessionSignal||signal);
  return false;
 }
 if(data==='required'){
  clearOfflineHistory(user.id);
  S.termsAccess=null;
  if(S.me?.id===user.id){
   rtStop();
   clearProfileAvatar();
   offlineBootUser=null;
   offlineFormDirty=false;
   offlineTransportBlocked=false;
   connectionBanner('');
   S={me:null,ms:[],cur:null,shifts:[],pay:[],bal:{},sub:[],ent:[],cr:[],tab:'login',wel:0};
  }
  if((intent?.kind==='signup'&&intent.termsVersion===TERMS_VERSION)||hasEmailTerms(user)){
   try{await recordTermsAcceptance(user,signal);}catch(_){
    if(!signal?.aborted)showTermsOnboarding(user,sessionSignal||signal,'ثبت پذیرش انجام نشد. دوباره تلاش کنید.');
    return false;
   }
   if(signal?.aborted)return false;
  }else{
   showTermsOnboarding(user,sessionSignal||signal);
   return false;
  }
 }
 forgetEmailTerms();
 S.termsAccess={uid:user.id,version:TERMS_VERSION};
 return true;
}

function showTermsUnavailable(user,signal){
 finHide();
 $('#app').innerHTML=`<main class="ob"><h1>بررسی دسترسی حساب</h1>
  <p role="status">وضعیت دسترسی حساب بررسی نشد. اتصال را بررسی کنید و دوباره تلاش کنید.</p>
  ${publicLegalFooter()}<button type="button" class="p bigp" id="terms_retry">تلاش دوباره</button>
  <button type="button" class="bigp" onclick="logout()">خروج از حساب</button></main>`;
 const button=$('#terms_retry');
 button.onclick=async()=>{
  if(button.disabled||signal?.aborted)return;
  button.disabled=true;
  try{await boot(user,undefined,signal);}finally{button.disabled=false;}
 };
}

function showTermsOnboarding(user,signal,error=''){
 finHide();
 $('#app').innerHTML=`<main class="ob"><h1>شرایط استفاده</h1>
  <p>پیش از تکمیل حساب، شرایط استفاده و حریم خصوصی را مطالعه کنید.</p>
  ${publicLegalFooter()}${termsCheckbox()}
  <p id="terms_status" role="status">${error}</p>
  <button type="button" class="p bigp" id="terms_save">ثبت پذیرش و ادامه</button>
  <button type="button" class="bigp" onclick="logout()">خروج از حساب</button></main>`;
 const button=$('#terms_save');
 button.onclick=async()=>{
  if(button.disabled||signal?.aborted||!checkTerms())return;
  button.disabled=true;
  try{
   await recordTermsAcceptance(user,signal);
   if(signal?.aborted)return;
   forgetEmailTerms();
   await boot(user,undefined,signal);
  }catch(_){
   if(!signal?.aborted&&$('#terms_save')===button)$('#terms_status').textContent='ثبت یا بررسی پذیرش انجام نشد. دوباره تلاش کنید.';
  }finally{button.disabled=false;}
 };
}
let signupEmail='',signupBusy=false,signupSent=0,signupAttempts=0,signupTimer;
function signupConfirmation(email){
 SU.p='';S.newAcc=0;signupEmail=email;signupSent=Date.now();signupAttempts=0;signupCodeView();
}
function signupCodeView(){
 clearInterval(signupTimer);
 $('#app').innerHTML=`<div class="ob recovery-view"><div class="logo br">${LOGO}</div><h1>تأیید ایمیل</h1><p class="mu recovery-intro">اگر ثبت‌نام با این ایمیل امکان‌پذیر باشد، کد تأیید ارسال می‌شود.</p><div class="recovery-address" dir="ltr">${esc(signupEmail)}</div><div class="gc recovery-field"><label for="signup_code">کد تأیید هشت‌رقمی</label><input id="signup_code" dir="ltr" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="۰۰۰۰۰۰۰۰"></div><button class="p bigp" id="signup_verify" onclick="verifySignupCode()">تأیید و ادامه</button><div class="recovery-actions"><button id="signup_resend" onclick="resendSignupCode()">ارسال مجدد</button><button onclick="clearInterval(signupTimer);signupEmail='';recoveryBack('')">بازگشت به ورود</button></div><p class="mu recovery-note">اگر قبلاً حساب ساخته‌اید، از بخش ورود اقدام کنید. پوشهٔ هرزنامه را نیز بررسی کنید.</p></div>`;
 signupCountdown();signupTimer=setInterval(signupCountdown,1000);
}
function signupCountdown(){const b=$('#signup_resend');if(!b){clearInterval(signupTimer);return}const left=Math.max(0,Math.ceil((signupSent+60000-Date.now())/1000));b.disabled=signupBusy||left>0;b.textContent=left?'ارسال مجدد ('+pn(left)+')':'ارسال مجدد';}
async function verifySignupCode(){
 if(signupBusy)return;const token=fa($('#signup_code').value).trim();
 if(!/^\d{8}$/.test(token))return msg('کد هشت‌رقمی را وارد کنید.',1);
 if(Date.now()-signupSent>=300000||signupAttempts>=5)return msg('کد جدید درخواست کنید.',1);
 signupBusy=true;loginPending=true;$('#signup_verify').disabled=true;
 try{const {data,error}=await sb.auth.verifyOtp({email:signupEmail,token,type:'signup'});
 if(error||!data?.session){signupAttempts++;return msg(signupAttempts>=5?'تعداد تلاش‌ها به پایان رسید. کد جدید درخواست کنید.':'کد نامعتبر است یا اعتبار آن پایان یافته است.',1)}
 clearInterval(signupTimer);signupEmail='';
 }catch(_){msg('ارتباط با سرور برقرار نشد.',1)}finally{signupBusy=false;if($('#signup_verify')){loginPending=false;$('#signup_verify').disabled=false;signupCountdown()}}
}
async function resendSignupCode(){if(signupBusy||Date.now()-signupSent<60000)return;signupBusy=true;signupCountdown();try{const {error}=await sb.auth.resend({type:'signup',email:signupEmail});if(error)return msg('ارسال مجدد انجام نشد. کمی بعد تلاش کنید.',1);signupSent=Date.now();signupAttempts=0;$('#signup_code').value='';msg('در صورت امکان، کد جدید ارسال شد.')}catch(_){msg('ارتباط با سرور برقرار نشد.',1)}finally{signupBusy=false;signupCountdown()}}
function recoveryBack(email){if(securityRecovery){securityRecovery=false;REC=false;recoveryEmail='';home();return}REC=false;recoveryEmail='';S.wel=0;S.tab='login';authView();$('#a_u').value=email||'';}

// ---------- ورود و ثبت‌نام ----------
const validSignupEmail=v=>/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(v);
const signupError=e=>/already|registered/i.test(e.message||'')?'این ایمیل یا نام کاربری قبلاً ثبت شده':/invalid.*email|email.*invalid/i.test(e.message||'')?'ایمیل معتبر وارد کنید':/rate.limit|too many|over_email_send_rate_limit/i.test((e.message||'')+(e.code||''))?'تعداد درخواست‌ها زیاد است. کمی بعد دوباره امتحان کنید.':'ساخت حساب کامل نشد. دوباره تلاش کنید.';
const toEmail=v=>{v=fa(v).trim().toLowerCase();return v.includes('@')?v:v+'@'+UDOM};
function authView(){if(S.wel)return welView();const su=S.tab=='signup';
 $('#app').innerHTML=`<div class="ob"><div class="logo br">${LOGO}</div><h1>${APP}</h1><p class="mu">از برنامه‌ریزی شیفت تا تسویه‌حساب</p>
 ${segHtml('seg_au',[['login','ورود'],['signup','ثبت‌نام']],su?'signup':'login','auGo')}
 <select id="a_r" hidden><option value="pharmacist">مسئول فنی</option><option value="owner">مؤسس</option></select>
 <div class="cw au-r ${su?'open':''}" id="au_r"><div>${segHtml('seg_ar',[['pharmacist','مسئول فنی'],['owner','مؤسس']],'pharmacist','arGo')}</div></div>
 <div class="gc"><div class="cw ${su?'open':''}" id="au_n"><div><div class="srow"><label class="k" for="a_n">نام و نام خانوادگی</label><input id="a_n"></div></div></div>
  <div class="srow"><label class="k" for="a_u">${su?'ایمیل':'ایمیل یا نام کاربری'}</label><input id="a_u" dir="ltr" autocapitalize="none" autocomplete="username"></div>
  <div class="srow"><label class="k" for="a_p">رمز عبور</label><input id="a_p" type="password" dir="ltr" autocomplete="${su?'new-password':'current-password'}" onkeydown="if(event.key=='Enter')authGo()"><button type="button" class="eye" onclick="tp(this)" aria-label="نمایش رمز"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>
 <div class="cw ${su?'open':''}" id="au_h"><div><p class="mu hint">ایمیل معتبر برای تأیید و بازیابی حساب لازم است.<br>رمز عبور: حداقل ۸ کاراکتر<br>نام کاربری را پس از تأیید ایمیل تعیین کنید.</p></div></div>
 ${su?publicLegalFooter()+termsCheckbox():''}
 <button class="p bigp" id="au_b"${su?'':' data-nobusy="1"'} onclick="authGo()">${su?'ساخت حساب':'ورود'}</button>
 <div class="au-or"><span>یا</span></div><button type="button" class="gbtn" onclick="googleGo()"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg><span>ادامه با گوگل</span></button>
 <div class="cw ${su?'':'open'}" id="au_f"><div><p style="text-align:center;margin-top:14px"><a href="#" onclick="forgot();return false">رمز را فراموش کرده‌اید؟</a></p></div></div>${su?'':publicLegalFooter()}</div>`;syncLoginButton()}
const authGo=()=>S.tab=='signup'?doSignup():doLogin();
function authApply(){const su=S.tab=='signup';['au_r','au_n','au_h'].forEach(id=>{const e=$('#'+id);if(e)e.classList.toggle('open',su)});const f=$('#au_f');if(f)f.classList.toggle('open',!su);const b=$('#au_b');if(b)b.textContent=su?'ساخت حساب':'ورود';const p=$('#a_p');if(p)p.autocomplete=su?'new-password':'current-password'}
const tp=b=>{const i=b.previousElementSibling,show=i.type==='password';i.type=show?'text':'password';b.setAttribute('aria-label',show?'مخفی کردن رمز':'نمایش رمز');b.setAttribute('aria-pressed',String(show));const svg=b.querySelector('svg');if(svg){svg.querySelector('.eye-slash')?.remove();if(show){const slash=document.createElementNS('http://www.w3.org/2000/svg','path');slash.setAttribute('d','M3 3L21 21');slash.setAttribute('class','eye-slash');svg.appendChild(slash)}};};
let recoveryEmail='',recoveryBusy=false,securityRecovery=false;
async function forgot(){
 if(recoveryBusy)return;
 const v=fa($('#a_u').value).trim().toLowerCase();
 if(!validSignupEmail(v))return msg('لطفاً ایمیل معتبر خود را وارد کنید.',1);
 await requestRecovery(v);
}
async function requestRecovery(email){
 if(recoveryBusy)return;recoveryBusy=true;
 try{
  const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});
  if(error)return msg('ارسال درخواست انجام نشد. لطفاً کمی بعد دوباره تلاش کنید.',1);
  recoveryEmail=email;recoveryCodeView();
 }catch(_){msg('ارتباط با سرور برقرار نشد. دوباره تلاش کنید.',1)}finally{recoveryBusy=false}
}
function recoveryCodeView(){
 $('#app').innerHTML=`<div class="ob recovery-view"><div class="logo br">${LOGO}</div><h1>بازیابی رمز عبور</h1>
 <p class="mu recovery-intro">در صورت ثبت بودن ایمیل، کد بازیابی ارسال خواهد شد.</p>
 <div class="recovery-address" dir="ltr">${esc(recoveryEmail)}</div>
 <div class="gc recovery-field"><label for="recovery_code">کد تأیید هشت‌رقمی</label><input id="recovery_code" dir="ltr" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="۰۰۰۰۰۰۰۰"></div>
 <button class="p bigp" id="recovery_verify" onclick="verifyRecoveryCode()">تأیید کد</button>
 <div class="recovery-actions"><button type="button" onclick="requestRecovery(recoveryEmail)">ارسال مجدد</button><button type="button" onclick="recoveryBack(recoveryEmail)">${securityRecovery?'بازگشت به امنیت':'بازگشت به ورود'}</button></div>
 <p class="mu recovery-note">ایمیل را دریافت نکرده‌اید؟ پوشهٔ هرزنامه را نیز بررسی کنید.</p></div>`;
}
async function verifyRecoveryCode(){
 if(recoveryBusy)return;
 const token=fa($('#recovery_code').value).trim(),email=recoveryEmail;
 if(!/^\d{8}$/.test(token))return msg('لطفاً کد هشت‌رقمی را وارد کنید.',1);
 recoveryBusy=true;$('#recovery_verify').disabled=true;
 try{
  const {data,error}=await sb.auth.verifyOtp({email,token,type:'recovery'});
  if(error||!data?.session)return msg('این کد نامعتبر است یا اعتبار آن پایان یافته است.',1);
  REC=true;recoveryEmail='';recView();
 }catch(_){msg('ارتباط با سرور برقرار نشد. دوباره تلاش کنید.',1)}finally{recoveryBusy=false;const button=$('#recovery_verify');if(button)button.disabled=false}
}
let REC=/type=recovery/.test(location.hash);
function recView(){$('#app').innerHTML=`<div class="ob"><div class="logo br">${LOGO}</div><h1>رمز جدید</h1><p class="mu">یک رمز جدید برای حساب خود انتخاب کنید.</p>
 <div class="gc"><div class="srow"><label class="k" for="n_p">رمز جدید</label><input id="n_p" type="password" dir="ltr" autocomplete="new-password"><button type="button" class="eye" onclick="tp(this)" aria-label="نمایش رمز"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button></div></div>
 <button class="p bigp" onclick="setPw()">ذخیره رمز</button></div>`}
async function setPw(){const v=$('#n_p').value;if(v.length<8)return msg('رمز حداقل ۸ کاراکتر باشد',1);
 const{data,error}=await sb.auth.updateUser({password:v});if(error)return fail(error);
 REC=false;securityRecovery=false;history.replaceState(null,'',location.pathname);msg('رمز عوض شد');boot(data.user)}
let loginPending=false;
function syncLoginButton(){
 const button=$('#au_b');
 if(!button||S.tab!=='login')return;
 button.disabled=loginPending;
 button.textContent='ورود';button.classList.toggle('ps-loading',loginPending);
 if(loginPending)button.setAttribute('aria-busy','true');else button.removeAttribute('aria-busy')
}
function finishLogin(){loginPending=false;syncLoginButton()}
async function doLogin(){
 if(loginPending)return;
 loginPending=true;syncLoginButton();
 let signedIn=false;
 try{
  const raw=fa($('#a_u').value).trim().toLowerCase(),password=$('#a_p').value;
  let response;
  if(!raw.includes('@')&&window.pharmaShiftStaging?.usernameGateway===true){
   if(!/^[a-z0-9_]{3,30}$/.test(raw))return msg('نام کاربری معتبر نیست',1);
   const result=await fetch(SB_URL+'/functions/v1/username-login',{method:'POST',headers:{'Content-Type':'application/json',apikey:SB_KEY},body:JSON.stringify({username:raw,password}),cache:'no-store',signal:AbortSignal.timeout(25000)});
   if(result.status===429)return msg('تعداد تلاش‌ها زیاد است؛ کمی بعد دوباره امتحان کنید',1);
   if(result.status===503)return msg('ورود با نام کاربری فعلاً در دسترس نیست؛ با ایمیل وارد شوید',1);
   if(!result.ok)return msg('ایمیل/نام کاربری یا رمز اشتباه است',1);
   const tokens=await result.json();
   response=await sb.auth.setSession({access_token:tokens.access_token,refresh_token:tokens.refresh_token});
  }else response=await sb.auth.signInWithPassword({email:toEmail(raw),password});
  const {data,error}=response;
  if(error){msg(error.status===429?'تعداد تلاش‌ها زیاد است. کمی بعد دوباره امتحان کنید.':(!error.status||error.status>=500)?'ارتباط با سرور برقرار نشد. دوباره تلاش کنید.':'ایمیل/نام کاربری یا رمز اشتباه است',1);return}
  signedIn=!!data?.session;
  if(!signedIn)msg('ورود کامل نشد. دوباره تلاش کنید.',1)
 }catch(_){msg('ارتباط با سرور برقرار نشد. دوباره تلاش کنید.',1)}
 finally{if(!signedIn)finishLogin()}
}
function signupAcquisition(){
 const params=new URLSearchParams(location.search),source=(params.get('utm_source')||'').trim().toLowerCase(),allowed=['instagram','telegram','google','direct','referral','other'];
 let value=source?(allowed.includes(source)?source:'other'):'direct';
 if(!source&&document.referrer){try{const h=new URL(document.referrer).hostname.toLowerCase();const on=d=>h===d||h.endsWith('.'+d);value=on('instagram.com')?'instagram':on('t.me')||on('telegram.me')?'telegram':on('google.com')?'google':h==='app.pharmashift.ir'?'direct':'referral'}catch(_){value='other'}}
 const campaign=(params.get('utm_campaign')||'').trim().toLowerCase(),data={ps_acquisition_source:value};
 if(/^ps-[a-z][a-z0-9_-]{0,20}$/.test(campaign))data.ps_acquisition_campaign=campaign;
 return data;
}

async function doSignup(){const raw=fa($('#a_u').value).trim().toLowerCase(),name=$('#a_n').value.trim(),pw=$('#a_p').value,isE=raw.includes('@');
 if(!name)return msg('نام را وارد کنید',1);if(pw.length<8)return msg('رمز حداقل ۸ کاراکتر باشد',1);
 if(!validSignupEmail(raw))return msg('برای ساخت حساب فعلاً ایمیل معتبر لازم است؛ نام کاربری پس از تأیید تعیین می‌شود.',1);
 if(!checkTerms())return;
 rememberEmailTerms(raw);
 S.newAcc=1;const{data,error}=await sb.auth.signUp({email:raw,password:pw,options:{data:{full_name:name,role:$('#a_r').value,username:isE?'':raw,...signupAcquisition()}}});
 if(error){forgetEmailTerms();S.newAcc=0;return msg(signupError(error),1)}if(!data.session){S.newAcc=0;return signupConfirmation(raw)}}

// ---------- خوش‌آمد و ثبت‌نام مرحله‌ای ----------
const GSVG='<svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
function welView(){$('#app').innerHTML=`<div class="wl"><div class="wl-m"><div class="logo br">${LOGO}</div><h1>${APP}</h1><p class="wl-tagline">همراه هر شیفت</p><p class="wl-description">فضای کاری دیجیتال مسئولین فنی و مؤسسان داروخانه</p></div><div class="wl-b"><div class="wl-r"><button class="p bigp" onclick="startSU()">ثبت‌نام</button><button class="bigp wl-s" onclick="S.wel=0;S.tab='login';authView()">ورود</button></div><button type="button" class="gbtn" onclick="googleGo()">${GSVG}<span>ادامه با گوگل</span></button>${publicLegalFooter()}</div></div>`}
let SU={st:0,role:'pharmacist',name:'',first:'',last:'',prov:'',phone:'',u:'',p:''};const SUN=3;
const nPh=v=>{v=fa(v).replace(/\D/g,'');if(v.startsWith('0098'))v=v.slice(4);else if(v.startsWith('98'))v=v.slice(2);if(v[0]!='0')v='0'+v;return/^09\d{9}$/.test(v)?v:''};
function startSU(){S.wel=0;SU={st:0,role:'pharmacist',name:'',first:'',last:'',prov:'',phone:'',u:'',p:''};suView()}
function suSave(){[['first','su_first'],['last','su_last'],['phone','su_phone'],['u','su_u'],['p','su_p']].forEach(k=>{const e=$('#'+k[1]);if(e)SU[k[0]]=e.value})}
function suProv(){suSave();srchSheet('انتخاب استان',Object.keys(IRC),v=>{SU.prov=v;$('#su_pv').textContent=v})}
const PROVROW=()=>`<div class="srow tap" onclick="suProv()"><label class="k" for="su_phone">استان</span><b class="v" id="su_pv" style="direction:rtl">${esc(SU.prov||'انتخاب')}</b></div><div class="srow"><span class="k">شماره همراه</label><input id="su_phone" dir="ltr" inputmode="tel" placeholder="09123456789" value="${esc(SU.phone)}"></div>`;
function suView(){const i=SU.st;let t,s,h;
 if(i==0){t='نقش خود را انتخاب کنید.';s='فارماشیفت را متناسب با فعالیت حرفه‌ای خود تجربه کنید.';h=[['pharmacist','مسئول فنی','شیفت‌هایم را ثبت و پیگیری می‌کنم'],['owner','مؤسس','داروخانه دارم و شیفت‌ها را تأیید می‌کنم']].map(o=>`<div class="opt ${SU.role==o[0]?'on':''}" onclick="SU.role='${o[0]}';suView()"><div><b>${o[1]}</b><span>${o[2]}</span></div><i></i></div>`).join('')}
 else if(i==1){t='مشخصات شما';s='برای ورود و اطلاع‌رسانی استفاده می‌شود و برای دیگران نمایش داده نمی‌شود.';h=`<div class="gc"><div class="srow"><label class="k" for="su_first">نام</label><input id="su_first" autocomplete="given-name" value="${esc(SU.first)}"></div><div class="srow"><label class="k" for="su_last">نام خانوادگی</label><input id="su_last" autocomplete="family-name" value="${esc(SU.last)}"></div>${PROVROW()}</div>`}
 else{t='اطلاعات ورود';s='با اینها وارد برنامه می‌شوید.';h=`<div class="gc"><div class="srow"><label class="k" for="su_u">ایمیل</label><input id="su_u" type="email" dir="ltr" autocapitalize="none" autocomplete="email" value="${esc(SU.u)}"></div><div class="srow"><label class="k" for="su_p">رمز عبور</label><input id="su_p" type="password" dir="ltr" autocomplete="new-password" onkeydown="if(event.key=='Enter')suNext()">${EYE}</div></div><p class="mu hint">ایمیل معتبر برای تأیید و بازیابی حساب لازم است.<br>رمز عبور: حداقل ۸ کاراکتر<br>نام کاربری را پس از تأیید ایمیل تعیین کنید.</p>`}
 $('#app').innerHTML=`<div class="ob su"><div class="su-t"><button type="button" class="su-bk" onclick="suBack()" aria-label="برگشت"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></button><div class="su-bar"><b style="width:${(i+1)/SUN*100}%"></b></div><span class="su-n">${i+1}/${SUN}</span></div><h1>${t}</h1><p class="mu">${s}</p>${h}${i===SUN-1?publicLegalFooter()+termsCheckbox():''}<button class="p bigp" style="margin-top:6px" onclick="suNext()">${i==SUN-1?'ساخت حساب':'ادامه'}</button>${i===SUN-1?googleSignupButton():publicLegalFooter()}</div>`;if(i===SUN-1&&SU.p)$('#su_p').value=SU.p;}
function suBack(){suSave();if(SU.st==0){S.wel=1;return authView()}SU.st--;suView()}
const pfa=s=>String(s).replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\s+/g,' ').trim();
const persianNamePart=s=>s.split(' ').every(word=>/^[\u0621-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]+(?:\u200c[\u0621-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC]+)*$/.test(word));
const pOk=s=>/^[\u0621-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC\u200c]+( [\u0621-\u063A\u0641-\u064A\u067E\u0686\u0698\u06A9\u06AF\u06CC\u200c]+)+$/.test(s),PNM='نام و نام خانوادگی را فارسی و کامل بنویسید';
async function suNext(){suSave();const i=SU.st;
 if(i==1){SU.first=pfa(SU.first);SU.last=pfa(SU.last);SU.name=SU.first+" "+SU.last;if(!persianNamePart(SU.first)||!persianNamePart(SU.last)||!pOk(SU.name))return msg(PNM,1);if(!SU.prov)return msg('استان را انتخاب کنید',1);const ph=nPh(SU.phone);if(!ph)return msg('شماره همراه معتبر نیست (مثل ۰۹۱۲۳۴۵۶۷۸۹)',1);SU.phone=ph}
 if(i<SUN-1){SU.st++;return suView()}
 const raw=fa(SU.u).trim().toLowerCase(),isE=raw.includes('@');
 if(!validSignupEmail(raw))return msg('برای ساخت حساب فعلاً ایمیل معتبر لازم است؛ نام کاربری پس از تأیید تعیین می‌شود.',1);if(SU.p.length<8)return msg('رمز حداقل ۸ کاراکتر باشد',1);
 if(!checkTerms())return;
 rememberEmailTerms(raw);
 finShow();S.newAcc=1;const{data,error}=await sb.auth.signUp({email:raw,password:SU.p,options:{data:{full_name:SU.name.trim(),role:SU.role,username:isE?'':raw,signup_details:{first:SU.first,last:SU.last,province:SU.prov,phone:SU.phone,role:SU.role},...signupAcquisition()}}});
 if(error){forgetEmailTerms();S.newAcc=0;finHide();return msg(signupError(error),1)}
 if(!data.session){S.newAcc=0;finHide();return signupConfirmation(raw)}
 SU.p='';}
function finShow(){
 S.finT=Date.now();
 const previous=$('#fin');
 if(previous&&!previous.classList.contains('off'))return;
 previous?.remove();
 const panel=document.createElement('div');
 panel.id='fin';
 panel.setAttribute('role','status');
 panel.innerHTML='<div class="qr"><i></i><i></i></div><div class="bar"><b></b></div><p>در حال ساخت حساب شما…</p>';
 document.body.appendChild(panel);
 setTimeout(()=>{if(panel.isConnected&&!panel.classList.contains('off'))panel.querySelector('p').textContent='در حال آماده‌سازی برنامه…'},1300)
}
function finHide(){
 const panel=$('#fin');
 if(!panel||panel.classList.contains('off'))return;
 panel.classList.add('off');
 panel.style.pointerEvents='none';
 setTimeout(()=>panel.remove(),350)
}
function confetti(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const c=['var(--pr)','#6bd6c9','#f2c14e','#7aa7f2','#f08a8a'],w=document.createElement('div');w.className='cf';
 for(let i=0;i<26;i++){const s=document.createElement('i');s.style.cssText=`--x:${((Math.random()-.5)*280)|0}px;--y:${-(90+Math.random()*130)|0}px;--r:${(Math.random()*720-360)|0}deg;--d:${(1.1+Math.random()*.7).toFixed(2)}s;background:${c[i%5]};width:${(6+Math.random()*5)|0}px;height:${(9+Math.random()*6)|0}px`;w.appendChild(s)}
 document.body.appendChild(w);setTimeout(()=>w.remove(),2300)}
function bootErr(m){if(/email link is invalid|otp.expired|one.time token/i.test(String(m)))m='این لینک نامعتبر است یا اعتبار آن پایان یافته است.';$('#app').innerHTML=`<div class="ob"><div class="logo">⚠️</div><h1>ورود کامل نشد</h1><p class="mu" dir="auto" style="text-align:center;word-break:break-word">${esc(m)}</p><button class="p bigp" onclick="location.href=location.pathname">تلاش دوباره</button><p style="text-align:center;margin-top:14px"><a href="#" onclick="logout();return false">خروج</a></p></div>`}
(function(){const q=new URLSearchParams((location.search||'')+'&'+(location.hash||'').replace(/^#/,'')),d=q.get('error_description')||q.get('error');if(d){history.replaceState(null,'',location.pathname);window.__URLERR=d.replace(/\+/g,' ')}})();
(function(){try{const u=new URLSearchParams(location.search),c=u.get('sub');if(c&&/^[A-Za-z0-9]{6,24}$/.test(c)){localStorage.setItem('ps_sub_inv',c.toUpperCase());u.delete('sub');const s=u.toString();history.replaceState(null,'',location.pathname+(s?'?'+s:'')+location.hash)}}catch(e){}})();
const googlePolicyReady=import('./src/domain/google-account.mjs');
const GOOGLE_INTENT='ps_google_intent',GOOGLE_NEW='ps_google_new_uid';
let googleBusy=false;
function googleClear(){try{sessionStorage.removeItem(GOOGLE_INTENT);sessionStorage.removeItem(GOOGLE_NEW)}catch(_){}}
const isCapNative=()=>!!(window.Capacitor?.isNativePlatform?.());
const oauthRedirect=()=>isCapNative()?'ir.pharmashift.app://auth-callback':(location.origin+location.pathname);
async function openOAuthResult(r){
 if(r.error)return r;
 if(isCapNative()&&r.data?.url&&window.Capacitor?.Plugins?.Browser?.open){
  await window.Capacitor.Plugins.Browser.open({url:r.data.url});
 }
 return r;
}
if(isCapNative()&&window.Capacitor?.Plugins?.App?.addListener){
 window.Capacitor.Plugins.App.addListener('appUrlOpen',async({url})=>{
  if(!url||!url.startsWith('ir.pharmashift.app://auth-callback'))return;
  try{await window.Capacitor.Plugins.Browser?.close?.()}catch(_){}
  try{
   const u=new URL(url),code=u.searchParams.get('code');
   if(code){await sb.auth.exchangeCodeForSession(code);return;}
   const h=new URLSearchParams((u.hash||'').replace(/^#/,'')),at=h.get('access_token'),rt=h.get('refresh_token');
   if(at&&rt)await sb.auth.setSession({access_token:at,refresh_token:rt});
  }catch(e){fail(e)}
 });
}
async function googleGo(signup=false){
 if(window.pharmaShiftStaging?.googleAuthVerified!==true)return msg('ورود گوگل موقتاً در دسترس نیست. لطفاً با ایمیل وارد شوید.',1);
 signup=signup||S.tab==='signup';
 if(signup&&!checkTerms())return;
 if(loginPending||googleBusy)return;loginPending=true;googleBusy=true;syncLoginButton();
 try{googleClear();sessionStorage.setItem(GOOGLE_INTENT,JSON.stringify({kind:signup?'signup':'login',at:Date.now(),...(signup?{termsVersion:TERMS_VERSION}:{})}));
 const r=await openOAuthResult(await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:oauthRedirect(),skipBrowserRedirect:isCapNative()}}));if(r.error){googleClear();fail(r.error);}}catch(e){googleClear();fail(e)}finally{googleBusy=false;finishLogin()}
}
async function linkGoogleAccount(){
 if(window.pharmaShiftStaging?.googleAuthVerified!==true)return msg('اتصال حساب گوگل موقتاً در دسترس نیست.',1);
 if(googleBusy)return;googleBusy=true;
 try{
  const {data,error}=await sb.auth.getUser();if(error||!data?.user||data.user.id!==S.me?.id)return msg('ابتدا وارد حساب اصلی خود شوید',1);
  if(data.user.identities?.some(i=>i.provider==='google'))return msg('حساب گوگل قبلاً متصل شده است');
  if(typeof sb.auth.linkIdentity!=='function')return msg('نسخهٔ احراز هویت از اتصال حساب پشتیبانی نمی‌کند',1);
  googleClear();sessionStorage.setItem(GOOGLE_INTENT,JSON.stringify({kind:'link',uid:data.user.id,at:Date.now()}));
  const r=await openOAuthResult(await sb.auth.linkIdentity({provider:'google',options:{redirectTo:oauthRedirect(),skipBrowserRedirect:isCapNative()}}));
  if(r.error){googleClear();return fail(r.error)}
 }catch(e){googleClear();fail(e)}finally{googleBusy=false}
}
function googleAccountCard(){const linked=(S.identities||[]).includes('google');return `<div class="card security-card"><div class="security-head"><span class="security-icon google-icon"><svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.2 5.5-4.7 7.2l7.6 5.9c4.4-4.1 6.9-10.1 6.9-17.6z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg></span><b>حساب گوگل</b><span class="security-status ${linked?'connected':''}">${linked?'متصل':'متصل نیست'}</span></div>${linked&&S.googleEmail?`<div class="security-email" dir="ltr">${esc(S.googleEmail)}</div>`:''}<p class="mu">${linked?'ورود با حساب گوگل فعال است.':'برای ورود با گوگل، آن را به همین حساب متصل کنید تا سوابق شما حفظ شوند.'}</p>${linked?'':'<button class="p security-action" onclick="linkGoogleAccount()">اتصال حساب گوگل</button>'}</div>`;}
function askLogout(){openSheet('خروج از حساب کاربری',`<p class="mu security-confirm-text">آیا می‌خواهید از حساب کاربری خود خارج شوید؟</p><div class="security-confirm-actions"><button type="button" onclick="closeSheet(3)">انصراف</button><button type="button" class="security-danger" id="logout_confirm">خروج از حساب</button></div>`,3);$('#logout_confirm').onclick=async()=>{const b=$('#logout_confirm');if(!b||b.disabled)return;b.disabled=true;try{const r=await logout();if(r?.error){fail(r.error);return}closeSheet(3,true)}catch(e){fail(e)}finally{b.disabled=false}};}


let SR='pharmacist';
function srGo(v){SR=v;segSet($('#seg_sr'),v=='pharmacist'?0:1)}
function signupDraft(user){const d=user?.user_metadata?.signup_details;if(user?.app_metadata?.provider!=='email'||!d||typeof d.first!=='string'||typeof d.last!=='string'||typeof d.phone!=='string'||!persianNamePart(pfa(d.first))||!persianNamePart(pfa(d.last))||!pOk(pfa(d.first)+' '+pfa(d.last))||!Object.hasOwn(IRC,d.province)||!nPh(d.phone)||!['owner','pharmacist'].includes(d.role))return null;return {first:pfa(d.first),last:pfa(d.last),phone:nPh(d.phone),province:d.province,role:d.role};}
async function completeSignupDraft(user,signal){const d=signupDraft(user);if(!d)return false;const read=async r=>{if(signal)r=r.abortSignal(signal);const x=await r;if(x.error)throw x.error;return x.data};const available=await read(sb.rpc('phone_free',{p_phone:d.phone}));if(available===false){const own=await read(sb.from('user_contact').select('user_id').eq('user_id',user.id).eq('phone',d.phone).maybeSingle());if(!own)return false}await read(sb.rpc('save_signup_info',{p_phone:d.phone,p_province:d.province}));await read(sb.rpc('complete_profile',{p_name:d.first+' '+d.last,p_role:d.role}));return true;}
function setupView(user){const d=signupDraft(user);S.setupUser=user;SR=d?.role||'pharmacist';SU.prov=d?.province||'';SU.phone=d?.phone||'';
 $('#app').innerHTML=`<div class="ob"><div class="logo br">${LOGO}</div><h1>تکمیل حساب</h1><p class="mu">برای شروع، نقش، نام، استان و شماره همراه خود را مشخص کنید.</p>
 <div class="au-r">${segHtml('seg_sr',[['pharmacist','مسئول فنی'],['owner','مؤسس']],SR,'srGo')}</div>
 <div class="gc"><div class="srow"><label class="k" for="s_first">نام</label><input id="s_first" dir="rtl" autocomplete="given-name" value="${esc(d?.first||'')}"></div><div class="srow"><label class="k" for="s_last">نام خانوادگی</label><input id="s_last" dir="rtl" autocomplete="family-name" value="${esc(d?.last||'')}"></div>${PROVROW()}</div>
 <button class="p bigp" onclick="setupGo()">ادامه</button>${(user.identities||[]).some(i=>i.provider==='google')?`<p class="mu" style="text-align:center;margin-top:14px">اگر قبلاً با ایمیل دیگری حساب ساخته‌اید، <a href="#" onclick="logout();return false">با حساب قبلی وارد شوید</a> و گوگل را از بخش امنیت متصل کنید.</p>`:''}<p style="text-align:center;margin-top:14px"><a href="#" onclick="logout();return false">خروج</a></p></div>`}
async function setupGo(){
 suSave();
 const first=pfa($('#s_first').value),last=pfa($('#s_last').value);
 if(!persianNamePart(first))return msg('نام را فارسی وارد کنید',1);
 if(!persianNamePart(last))return msg('نام خانوادگی را فارسی وارد کنید',1);
 const {prov}=SU,phone=nPh(SU.phone),user=S.setupUser,role=SR;
 if(!prov)return msg('استان را انتخاب کنید',1);
 if(!phone)return msg('شماره همراه معتبر نیست (مثل ۰۹۱۲۳۴۵۶۷۸۹)',1);
 const controller=new AbortController(),signal=controller.signal;
 const timer=setTimeout(()=>controller.abort(),15000);
 async function read(request){
  const {data,error}=await request.abortSignal(signal);
  if(error)throw error;
  return data
 }
 finShow();
 try{
  const available=await read(sb.rpc('phone_free',{p_phone:phone}));
  if(available===false){
   const own=await read(sb.from('user_contact').select('user_id').eq('user_id',user.id).eq('phone',phone).maybeSingle());
   if(!own)return msg('این شماره قبلاً ثبت شده است',1)
  }
  await read(sb.rpc('save_signup_info',{p_phone:phone,p_province:prov}));
  await read(sb.rpc('complete_profile',{p_name:first+' '+last,p_role:role}));
  if(user.app_metadata?.provider!=='google')S.newAcc=1;
  await boot(user,signal)
 }catch(error){
  console.error(error);
  msg(error?.code==='23505'?'این شماره قبلاً ثبت شده است.':'تکمیل حساب انجام نشد. دوباره تلاش کنید.',1);
 }finally{
  clearTimeout(timer);
  finHide()
 }
}
function welcomeView(){const m=S.me,fn=(m.full_name||'').trim().split(/\s+/)[0]||'';
 const go=()=>{$('#app').innerHTML=`<div class="ob" style="text-align:center"><div class="logo br">${LOGO}</div><h1>خوش آمدید${fn?'، '+esc(fn):''}!</h1><p class="mu">حساب شما به‌عنوان ${m.role=='owner'?'مؤسس':'مسئول فنی'} ساخته شد.</p><button class="p bigp" onclick="home()">شروع</button></div>`;finHide();confetti()};
 setTimeout(go,S.finT?Math.max(0,2200-(Date.now()-S.finT)):0);S.finT=0}
function unView(){finHide();const ok=pOk(pfa(S.me.full_name||''));$('#app').innerHTML=`<div class="ob"><div class="logo br">${LOGO}</div><h1>نام کاربری بساز</h1><p class="mu">این نام به‌جای ایمیل شما نمایش داده می‌شود.</p><div class="gc">${ok?'':'<div class="srow"><span class="k">نام و نام خانوادگی (فارسی)</span><input id="un_n" value="'+esc(S.me.full_name||'')+'"></div>'}<div class="srow"><span class="k">نام کاربری</span><input id="un_u" dir="ltr" autocapitalize="none" autocomplete="off"></div></div><p class="mu hint">حروف کوچک انگلیسی، عدد و _ (حداقل ۳ حرف)</p><button class="p bigp" onclick="unGo()">ادامه</button><p style="text-align:center;margin-top:14px"><a href="#" onclick="logout();return false">خروج</a></p></div>`}
async function unGo(){const u=fa($('#un_u').value).trim().toLowerCase(),e=$('#un_n'),n=e?pfa(e.value):null;if(!/^[a-z0-9_]{3,30}$/.test(u))return msg('نام کاربری معتبر نیست (حروف کوچک انگلیسی، عدد و _، حداقل ۳ حرف)',1);if(e&&!pOk(n))return msg(PNM,1);const f=await sb.rpc('username_free',{p_username:u});if(!f.error&&f.data===false)return msg('این نام کاربری قبلاً گرفته شده',1);const r=await sb.rpc('set_username',{p_username:u,p_name:n});if(r.error)return fail(r.error);const us=(await sb.auth.getUser()).data.user;if(us)boot(us)}
const logout=async()=>{googleClear();forgetEmailTerms();if(S.me)clearOfflineHistory(S.me.id);try{await pushOff()}catch(e){}return sb.auth.signOut()};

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

// ---------- درآمد، پروفایل، کپی کد، به‌روزرسانی ----------
const mkM=(y,m)=>`${y}/${pad(m)}`;
async function loadInc(){S.inc=[];S.incS=[];if(S.me.role!='pharmacist')return;
 const mine=new Set(S.ms.map(m=>String(m.pharmacy_id)));if(!mine.size)return;
 const r=await fetchAll(()=>sb.from('payments').select('id,pharmacy_id,pharmacist_id,paid_date,amount').in('pharmacy_id',[...mine]).eq('pharmacist_id',S.me.id).eq('status','confirmed').order('id'));if(r.error)return fail(r.error);
 S.inc=r.data.filter(p=>mine.has(String(p.pharmacy_id))&&(p.pharmacist_id===undefined||p.pharmacist_id==S.me.id)).map(p=>({ph:p.pharmacy_id,d:p.paid_date,a:p.amount}));
 const per=S.ms.filter(m=>!m.pharmacies.owner_id).map(m=>m.pharmacy_id);
 if(per.length){const q=await fetchAll(()=>sb.from('shifts').select('pharmacy_id,shift_date,amount,status,pharmacist_id').in('pharmacy_id',per).eq('status','confirmed').eq('pharmacist_id',S.me.id).order('id'));
  if(!q.error)q.data.forEach(s=>S.inc.push({ph:s.pharmacy_id,d:s.shift_date,a:s.amount}))}
 // درآمد بر اساس ماهِ شیفت: مبلغ تأییدشده‌ی پرداخت‌شده برای هر شیفت (از تخصیص واریزی‌ها)
 try{const ids=[...mine];if(!ids.length)return;
  const[x,y]=await Promise.all([fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,hours,amount,start_time,end_time,substitute_name').in('pharmacy_id',ids).eq('pharmacist_id',S.me.id).eq('status','confirmed').order('id')),fetchAll(()=>sb.from('shift_balances').select('shift_id,paid_confirmed').in('pharmacy_id',ids).order('shift_id'))]);
  if(x.error||y.error)return;
  const bl={},ps=new Set(per.map(String));y.data.forEach(b=>bl[b.shift_id]=+b.paid_confirmed||0);
  S.incS=x.data.map(s=>({id:s.id,ph:String(s.pharmacy_id),d:s.shift_date,h:s.hours,t:s.amount,sub:String(s.substitute_name||'').trim(),st:s.start_time,en:s.end_time,a:ps.has(String(s.pharmacy_id))?s.amount:Math.min(bl[s.id]||0,s.amount)})).filter(s=>s.a>0)}catch(e){}}
let manualRefreshBusy=false;
function paintRefreshBusy(){document.querySelectorAll('button[onclick="refreshAll()"]').forEach(b=>{b.disabled=manualRefreshBusy;b.setAttribute('aria-busy',String(manualRefreshBusy));b.innerHTML=manualRefreshBusy?'<span class="refresh-dots" aria-hidden="true"><i></i><i></i><i></i></span>':'↻';});}
async function refreshAll(silent=false){
 if(S.offlineOnly)return retryOfflineConnection(!silent);
 if(manualRefreshBusy||RT.run||offlineRetryBusy||!S.me)return;
 if(!navigator.onLine)return msg('اتصال اینترنت برقرار نیست.',1);
 const uid=S.me.id,started=performance.now();let refreshed=false;manualRefreshBusy=true;paintRefreshBusy();
 try{if(!await loadMs()||S.me?.id!==uid||S.offlineReadyPh!==S.cur||S.loadedPh!==S.cur||!navigator.onLine)return;await Promise.all([loadSubPair(),loadPlanningPilot(uid)]);if(S.me?.id!==uid)return;await syncSubNames();if(S.me?.id!==uid)return;const y=window.scrollY;home();window.scrollTo(0,y);paintRefreshBusy();if(S.pg==='pln')await $('#recurring-plans')?.planningRefresh?.();if(!connectionDataReady(uid))return;void syncPrivateShifts();if(!silent)msg('اطلاعات به‌روز شد');refreshed=true}
 catch(e){if(S.me?.id===uid)fail(e)}
 finally{manualRefreshBusy=false;paintRefreshBusy();if(S.me?.id===uid)void productSample(refreshed?'refresh':'refresh_error',performance.now()-started);}
}
function incTile(){const t=tj(),c=mkM(t[0],t[1]),pm=t[1]==1?mkM(t[0]-1,12):mkM(t[0],t[1]-1),I=incL(),
 sum=(k,cap)=>I.filter(x=>String(x.d).startsWith(k+'/')&&(!cap||+String(x.d).split('/')[2]<=cap)).reduce((a,x)=>a+x.a,0),a=sum(c),b=sum(pm,t[2]),d=b?Math.round((a-b)/b*100):null;
 return tile('درآمد خالص این ماه',ru(a),`${RL()} — بر اساس ماه شیفت${d==null?'':` — <span dir="ltr" style="unicode-bidi:isolate">${d>=0?'▲':'▼'} ${pn(Math.abs(d))}٪</span> نسبت به ماه قبل تا همین روز`}`)}
const last6=()=>{const t=tj(),ms=[];for(let i=5;i>=0;i--){let m=t[1]-i,y=t[0];while(m<1){m+=12;y--}ms.push([y,m])}return ms};
const CHD={};
const cpS=v=>{const u=ux(v);return u>=1e6?fdg((u/1e6).toFixed(1).replace(/\.0$/,''))+' میلیون':u>=1e3?fdg(Math.round(u/1e3))+' هزار':fdg(u)};
function chartBlock(ms,ser){const mx=Math.max(1,...ms.flatMap(m=>ser.map(s=>s.v[mkM(m[0],m[1])]||0))),CL=['var(--pr)','#d9a21f','#a678d9','#4fb28a','#d9728a'],
 cp=v=>{const u=ux(v);return u>=1e6?fdg((u/1e6).toFixed(1).replace(/\.0$/,''))+' میلیون':u>=1e3?fdg(Math.round(u/1e3))+' هزار':fdg(u)},
 k=(window._ck=(window._ck||0)+1);CHD[k]={ms,ser};delete CHD[k-8];
 return `${ser.length>1?`<div class="lg">${ser.map((s,i)=>`<span><i style="background:${CL[i%5]}"></i>${esc(s.n)}</span>`).join('')}</div>`:''}
 <div class="ch">${ms.map(m=>`<div class="cm"><div class="cb">${ser.map((s,i)=>{const v=s.v[mkM(m[0],m[1])]||0;return `<div style="height:${Math.round(v/mx*100)}%;background:${CL[i%5]};${v?'':'opacity:.25'}" title="${esc(s.n)}: ${ru(v)} ${RL()}">${ser.length<=2&&v?`<span>${cp(v)}</span>`:''}</div>`}).join('')}</div><span class="cl">${MN[m[1]-1]}</span></div>`).join('')}</div>
 <div class="gc np" style="margin:14px 0 0"><div class="srow tap" onclick="chDet(${k})"><span class="k">جزئیات ماه‌ها</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></div></div>`}
function hmx(v){const m=Math.round((+v||0)*60);return[Math.floor(m/60),m%60]}
function fh(v){const[h,n]=hmx(v);return h&&n?`${pn(h)} ساعت و ${pn(n)} دقیقه`:n?`${pn(n)} دقیقه`:`${pn(h)} ساعت`}
function fhT(v){const[h,n]=hmx(v);return n?(h?`${pn(h)}<i class="hu"> ساعت و </i>${pn(n)}<i class="hu"> دقیقه</i>`:`${pn(n)}<i class="hu"> دقیقه</i>`):`${pn(h)}<i class="hu"> ساعت</i>`}
function incChart(ms,ser){const key=m=>mkM(m[0],m[1]),tot=m=>ser.reduce((a,s)=>a+(s.v[key(m)]||0),0),mx=Math.max(1,...ms.map(tot)),k=(window._ck=(window._ck||0)+1);CHD[k]={ms,ser};delete CHD[k-8];
 return `<div class="lg">${ser.map(s=>`<span><i style="background:${phCol(s.id)}"></i>${esc(s.n)}</span>`).join('')}</div>
 <div class="ch ich${S.icm?' has':''}" id="icch">${ms.map(m=>{const kk=key(m),t=tot(m);return `<div class="cm${t?' ict':''}${S.icm==kk?' on':''}" data-m="${kk}" ${t?`onclick="icPick('${kk}')"`:''}><div class="ib">${t?`<div class="icw" style="height:${Math.max(4,Math.round(t/mx*100))}%"><span>${cpS(t)}</span><div class="sk">${ser.map(s=>{const v=s.v[kk]||0;return v?`<i style="height:${v/t*100}%;background:${phCol(s.id)}"></i>`:''}).join('')}</div></div>`:''}</div><span class="cl">${MN[m[1]-1]}</span></div>`}).join('')}</div>
 <div id="icd">${S.icm?icDet(S.icm):''}</div>
 <div class="gc np" style="margin:14px 0 0"><div class="srow tap" onclick="chDet(${k})"><span class="k">جزئیات ماه‌ها</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></div></div>`}
function icPick(k){S.icm=S.icm==k?null:k;const ch=$('#icch');if(!ch)return;ch.classList.toggle('has',!!S.icm);ch.querySelectorAll('.cm').forEach(e=>e.classList.toggle('on',e.dataset.m==S.icm));const d=$('#icd');if(d)d.innerHTML=S.icm?icDet(S.icm):''}
function icDet(k){const L=incL().filter(x=>String(x.d).startsWith(k+'/')),p=k.split('/');if(!L.length)return'';
 const g={};L.forEach(x=>(g[x.ph]=g[x.ph]||[]).push(x));
 const ids=Object.keys(g),tot=L.reduce((a,x)=>a+x.a,0),CV='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
 return `<div class="dls"><div class="dh ich-h"><span>${MN[+p[1]-1]} ${fdg(p[0])} · جمع ${ru(tot)} ${RL()}</span><button type="button" class="icx" onclick="icPick('${k}')" aria-label="بستن">✕</button></div>${ids.map(i=>{const A=g[i],sum=A.reduce((a,x)=>a+x.a,0),hs=A.reduce((a,x)=>a+(+x.h||0),0);
  return `<div class="dr tap" onclick="icAll('${k}','${i}')"><div class="dm"><b class="dn"><i class="pdt" style="background:${phCol(i)}"></i>${esc(i==='incoming-substitute'?'شیفت‌های جایگزینی':phNm(i))}</b><small class="mu">${pn(A.length)} شیفت · ${fh(hs)}</small></div><div class="dv"><b>${ru(sum)}</b></div>${CV}</div>`}).join('')}<div class="gc np" style="margin:10px 0 0"><div class="srow tap" onclick="icAll('${k}')"><span class="k">لیست همهٔ شیفت‌ها (${pn(L.length)})</span>${CV}</div></div></div>`}
function icAll(k,pid){const p=k.split('/'),tm=x=>x?String(x).slice(0,5):'',L=incL().filter(x=>String(x.d).startsWith(k+'/')&&(!pid||x.ph==String(pid))),g={};L.forEach(x=>(g[x.ph]=g[x.ph]||[]).push(x));
 const ids=Object.keys(g);
 openSheet(`${MN[+p[1]-1]} ${fdg(p[0])}`,ids.length?ids.map(i=>{const A=g[i].slice().sort((a,b)=>String(a.d)<String(b.d)?-1:String(a.d)>String(b.d)?1:0),hs=A.reduce((a,x)=>a+(+x.h||0),0);
  return `<div class="gt"><i class="pdt" style="background:${phCol(i)}"></i>${esc(i==='incoming-substitute'?'شیفت‌های جایگزینی':phNm(i))} · ${pn(A.length)} شیفت · ${fh(hs)}</div><div class="gc" style="padding:0 16px">${A.map(x=>{const t1=tm(x.st),t2=tm(x.en);return `<div class="lr"><div class="lt"><b>${pn(+String(x.d).split('/')[2])} ${MN[+p[1]-1]}</b><span><b>${ru(x.a)}</b> ${RL()}</span></div><small class="mu">${t1&&t2?`<bdi dir="ltr">${t1}–${t2}</bdi> · `:''}${fh(x.h)}${x.a<x.t?` · از ${ru(x.t)}`:''}</small></div>`}).join('')}</div>`}).join(''):'<p class="mu">موردی در این ماه ثبت نشده است.</p>')}
function incCard(){const I=incL(),nm={},by={},ms=last6(),ks=new Set(ms.map(m=>mkM(m[0],m[1])));S.ms.forEach(x=>nm[String(x.pharmacy_id)]=x.pharmacies.name);nm['incoming-substitute']='شیفت‌های جایگزینی';
 I.forEach(x=>{const k=String(x.d).slice(0,7);if(!ks.has(k)||!nm[x.ph]||!(x.a>0))return;const o=by[x.ph]||(by[x.ph]={id:x.ph,n:nm[x.ph],v:{}});o.v[k]=(o.v[k]||0)+x.a});
 const ord=[...S.ms.map(m=>String(m.pharmacy_id)),'incoming-substitute'],ser=Object.values(by).sort((a,b)=>ord.indexOf(a.id)-ord.indexOf(b.id)),per=S.ms.some(m=>!m.pharmacies.owner_id);
 return `<div class="card"><h2>درآمد ماهانه پس از کسر سهم جایگزین <span class="mu" style="font-weight:400">(بر اساس ماه شیفت)</span></h2>
 ${ser.length?incChart(ms,ser)+`<p class="mu" style="margin:8px 0 0;font-size:12px">دریافتی‌های تأییدشده برای شیفت‌های هر ماه، پس از کسر سهم جایگزین.${per?' برای داروخانهٔ شخصی، مبلغ کارکرد تأییدشده مبناست.':''} برای دیدن جزئیات، ماه را انتخاب کنید.</p>`:'<p class="mu">هنوز درآمدی برای این دوره نمایش داده نمی‌شود.</p>'}</div>`}
function subDash(){const by={};S.sub.forEach(x=>by[x.id]={n:x.name,v:{}});let any=false;
 S.ent.filter(e=>e.kind=='owed'&&entOK(e)).forEach(e=>{const o=by[e.substitute_id];if(o){const k=String(e.entry_date).slice(0,7);o.v[k]=(o.v[k]||0)+e.amount;any=true}});
 const ms0=last6(),f0=ms0.findIndex(m=>Object.values(by).some(o=>o.v[mkM(m[0],m[1])])),ms=f0<0?ms0:ms0.slice(f0);
 return `<div class="card"><h2>مبالغ ثبت‌شده برای جایگزین‌ها</h2>
 ${any?chartBlock(ms,Object.values(by).filter(o=>Object.keys(o.v).length))+`<p class="mu" style="margin:8px 0 0;font-size:12px">بر اساس تاریخ ثبت بستانکاری در حساب خصوصی (${RL()}).</p>`:'<p class="mu">هنوز بستانکاریِ ثبت‌شده‌ای برای جایگزین‌ها نیست.</p>'}</div>`}
function recCard(){const me=S.me,live=curM()&&!curM().ended_at,conf=S.shifts.filter(s=>s.pharmacist_id==me.id&&s.status=='confirmed'),
 tot=conf.reduce((a,s)=>a+s.amount,0),got=conf.reduce((a,s)=>a+bal(s).paid_confirmed,0),
 mine=S.pay.filter(p=>p.status=='pending'&&p.created_by!=me.id),wait=S.pay.filter(p=>p.status=='pending'&&p.created_by==me.id);
 return `<div class="ph-receipts"><div class="kps ph-receipt-kpis">${tile('مانده مطالبات',fmt(historyClaim(conf)),RL()+' — شامل مانده انتقالی')}${tile('دریافتی تأییدشده',fmt(got+historyPaid()),RL())}${tile('در انتظار تأیید شما',mine.length,wait.length?`${wait.length} ثبت‌شدهٔ شما منتظر مؤسس`:'',null,mine.length?'warn':'')}</div>
 ${live&&mine.length?`<div class="card" style="border:2px solid var(--wa)"><h2>در انتظار تأیید شما (${mine.length})</h2>${mine.map(p=>`<div class="pv fb" style="justify-content:space-between"><div><b>${fmt(p.amount)} ${RL()}</b><div class="mu">${p.paid_date} — ثبت‌شده توسط مؤسس</div></div><div class="fb"><button class="p" onclick="okP('${p.id}')">تأیید دریافت وجه</button><button class="d" onclick="noP('${p.id}')">رد</button></div></div>`).join('')}</div>`:''}
 ${live?`<div class="gc np ph-receipt-register"><div class="srow tap add" role="button" tabindex="0" onclick="openPay()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPay()}"><span class="plus">+</span><b>ثبت دریافتی جدید</b></div></div>`:''}
 <div class="ph-receipt-history"><div class="gt">تاریخچهٔ دریافتی‌ها</div><p class="mu" style="margin:-4px 6px 10px;font-size:12px">دریافتی پس از تأیید طرف مقابل از ماندهٔ طلب شما کم می‌شود.</p>${payList()}</div></div>`}
function finTabs(){const hasRec=!!curP()?.owner_id,hasCr=(S.cr||[]).length>0,T=[];
 if(hasRec)T.push(['rec',(hasCr?'از مؤسس':'دریافتی از مؤسس')+bdg(pendMe())]);
 T.push(['sub',hasCr?'جایگزین‌های من':'تسویه با جایگزین‌ها']);
 if(hasCr)T.push(['cr','طلب من'+bdg(crPendN())]);return T}
function finBody(){return S.ft=='sub'?subView():S.ft=='cr'?crView():recCard()}
function finPage(){if(!curP()&&!S.ms.length&&!(S.sub||[]).length&&!(S.ent||[]).length&&!(S.cr||[]).length)return '<div class="card mu">هنوز گردش مالی ثبت نشده است. پس از ثبت کارکرد یا دریافت شیفت جایگزینی، اطلاعات مالی اینجا نمایش داده می‌شود.</div><div class="gc"><button type="button" class="clean-row" onclick="openNewPh()">افزودن داروخانه</button></div><div class="gc"><button type="button" class="clean-row" onclick="openJoin()">اتصال با کد دعوت</button></div><div class="gc"><button type="button" class="clean-row" onclick="openSub()">افزودن جایگزین</button></div>';if(curM()?.ended_at&&!(S.cr||[]).length)return recCard();const T=finTabs(),ids=T.map(x=>x[0]);if(!ids.includes(S.ft))S.ft=ids.includes('rec')?'rec':'sub';
 const tabs=T.length>1?segHtml('seg_ft',T,S.ft,'ftGo'):'';
 return tabs+`<div id="ft_c">${finBody()}</div>`}
async function loadHrs(){S.hrs=[];if(S.me.role!='pharmacist')return;
 const r=await fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,start_time,end_time,hours,amount,substitute_name,status,pharmacist_id').eq('pharmacist_id',S.me.id).in('status',['confirmed','pending']).order('id'));if(!r.error)S.hrs=r.data.map(s=>({...s,hours:Number(s.hours),amount:Number(s.amount)}))}
function hrsCard(){const H=workedShiftRows(),nm={};S.ms.forEach(x=>nm[x.pharmacy_id]=x.pharmacies);
 const r2=v=>Math.round(v*100)/100,sm=l=>r2(l.reduce((a,s)=>a+(+s.hours||0),0)),C=H.filter(s=>s.status=='confirmed'),P=H.filter(s=>s.status=='pending'),t=tj(),cm=mkM(t[0],t[1])+'/';
 if(!H.length)return '<div class="card mu">هنوز شیفتی ثبت نشده است.</div>';
 const first=C.reduce((a,s)=>!a||s.shift_date<a?s.shift_date:a,''),mm=ms=>sm(C.filter(s=>s.shift_date.startsWith(mkM(ms[0],ms[1])+'/'))),m6=last6(),mv=m6.map(mm),mx=Math.max(1,...mv),
 by={},gm={};C.forEach(s=>{const o=by[s.pharmacy_id]||(by[s.pharmacy_id]={h:0,n:0});o.h+=+s.hours||0;o.n++;const k=s.shift_date.slice(0,7),g=gm[k]||(gm[k]={});const q=g[s.pharmacy_id]||(g[s.pharmacy_id]={h:0,n:0});q.h+=+s.hours||0;q.n++});
 const pname=id=>esc(id==='incoming-substitute'?'شیفت‌های جایگزینی':nm[id]?.name||'داروخانه'),ptype=id=>id==='incoming-substitute'?'جایگزینی':nm[id]?.owner_id?'با مؤسس':'شخصی';
 const months=Object.keys(gm).sort().reverse().map(k=>{const q=k.split('/'),g=gm[k],tot=r2(Object.values(g).reduce((a,x)=>a+x.h,0));
  return `<section class="hours-month"><div class="mh"><span>${MN[+q[1]-1]} ${pn(q[0])}</span><span>${fh(tot)}</span></div><div class="hours-month-cards">`+Object.entries(g).map(([id,x])=>`<div class="sr"><div><b>${pname(id)}</b><small>${ptype(id)} · ${pn(x.n)} شیفت</small></div><div class="am"><b>${fh(r2(x.h))}</b></div></div>`).join('')+'</div></section>'}).join('');
 return `<div class="hours-layout"><div class="kps hours-kpis">${tile('جمع کل ساعت',fhT(r2(sm(C))),`${pn(C.length)} شیفت تأییدشده${first?' — از '+first:''}`)}${tile('ساعت '+MN[t[1]-1],fhT(mm(t)),'ماه جاری')}${P.length?tile('در انتظار تأیید',fhT(sm(P)),`${pn(P.length)} شیفت — هنوز حساب نشده`,null,'warn'):''}</div>
 <div class="card hours-chart"><div class="ml">ساعت کارکرد ۶ ماه اخیر · فقط تأییدشده‌ها</div><div class="bars">${m6.map((m,i)=>`<div class="c ${i==5?'now':''}"><small>${mv[i]?pn(mv[i]):''}</small><i style="height:${Math.round(mv[i]/mx*82)}%"></i><small>${MN[m[1]-1]}</small></div>`).join('')}</div></div>
 ${C.length?`<section class="hours-breakdown"><div class="gt">به تفکیک داروخانه</div><div class="gc" style="padding:0 16px">${Object.entries(by).sort((a,b)=>b[1].h-a[1].h).map(([id,o])=>`<div class="srow"><span class="k"><b style="color:var(--tx)">${pname(id)}</b><small style="display:block;font-size:12px">${ptype(id)} · ${pn(o.n)} شیفت</small></span><b class="v" style="direction:rtl">${fh(r2(o.h))}</b></div>`).join('')}</div>
 </section><section class="hours-history"><div class="gt">ماه به ماه</div>${months}</section>`:'<div class="card mu">هنوز شیفت تأییدشده‌ای نیست.</div>'}</div>`}
function debtCard(all=false){const g=new Map();S.shifts.filter(s=>s.status=='confirmed').forEach(s=>{const x=g.get(s.pharmacist_id)||{id:s.pharmacist_id,n:s.pharmacist_name,t:0,p:0,c:0};x.t+=Number(s.amount);x.p+=Number(bal(s).paid_confirmed);x.c++;g.set(s.pharmacist_id,x)});historyIncoming().forEach(r=>{const x=g.get(r.pharmacist_id)||{id:r.pharmacist_id,n:r.pharmacist_name,t:0,p:0,c:0};x.t+=Number(r.opening);x.p+=Number(r.paid_confirmed);g.set(r.pharmacist_id,x)});const rows=[...g.values()];const render=x=>`<div class="pc owner-debt-row"><div><b>${esc(x.n)}</b><small>${pn(x.c)} شیفت تأییدشده · جمع ${fmt(x.t)} ${RL()}</small>${payBtns(x.id)}</div><div class="owner-debt-value"><b>${fmt(x.t-x.p)} <small>${RL()}</small></b><small class="${x.t-x.p>0?'':'owner-settled' }">${x.t-x.p>0?'مانده قابل پرداخت':'تسویه‌شده'}</small></div></div>`;if(all)return rows.map(render).join('');return `<div class="card owner-debt"><h2>مانده قابل پرداخت به هر مسئول فنی</h2><div class="owner-debt-grid">${homeSummaryList(rows,render,'openOwnerDebtList()','مشاهده همه مسئولین فنی')||'<p class="mu">هنوز شیفت تأییدشده‌ای نیست.</p>'}</div></div>`}
function openOwnerDebtList(){openSheet('مانده قابل پرداخت به هر مسئول فنی','<div class="card owner-debt">'+debtCard(true)+'</div>')}
function accEdit(on,keep){const p=$('#d_ph');if(!p)return;if(!on&&!keep)p.value=p.dataset.o||'';if(!on&&keep){const v=fa(p.value).replace(/[\s-]/g,'');if(v&&!/^09\d{9}$/.test(v))return;p.dataset.o=v;$('#ac_ph').innerHTML='<bdi dir="ltr" class="latin">'+(v||'—')+'</bdi>'}$('#ac_v').hidden=!!on;$('#ac_f').hidden=!on;if(on)p.focus()}
const bkG=s=>fa(s||'').replace(/(.{4})/g,'$1 ').trim(),cpx=v=>{try{navigator.clipboard.writeText(v).then(()=>msg('کپی شد'))}catch(e){msg('کپی نشد',1)}};
function bkTxt(d){return ['نام بانک: '+(d.bank_name||'-'),'صاحب حساب: '+(d.account_holder||'-'),'شماره کارت: '+fa(d.card_number||'-'),'شماره شبا: '+fa(d.sheba||'-')].join('\n')}
function bkShare(){const x=bkTxt(S.det||{});if(navigator.share)navigator.share({text:x}).catch(()=>{});else cpx(x)}
function bkEdit(on){$('#bk_v').hidden=!!on;$('#bk_f').hidden=!on}
function bkCard(dt){const has=dt.bank_name||dt.account_holder||dt.card_number||dt.sheba,row=(k,v)=>`<div class="srow"><span class="k">${k}</span><b class="v" dir="auto" style="text-align:left">${v||'—'}</b></div>`;
 return `<div id="bk_v" ${has?'':'hidden'}><div class="gc">${row('نام بانک',esc(dt.bank_name))}${row('دارنده حساب',esc(dt.account_holder))}${row('شماره کارت',dt.card_number?`<bdi dir="ltr" class="latin">${bkG(dt.card_number)}</bdi>`:'')}${row('شماره شبا',dt.sheba?`<bdi dir="ltr" class="latin">${bkG(dt.sheba)}</bdi>`:'')}</div><div class="wl-r" style="margin-top:10px"><button class="bigp wl-s" onclick="bkShare()">ارسال</button><button class="p bigp" onclick="bkEdit(1)">ویرایش</button></div></div>
 <div id="bk_f" ${has?'hidden':''}><p class="mu" style="margin:0 4px 10px">این اطلاعات زیر گزارش PDF شما چاپ می‌شود تا مؤسس برای پرداخت از آن استفاده کند. فقط خودتان آن را ویرایش می‌کنید.</p><div class="fm"><label>نام بانک<input id="d_bk" value="${esc(dt.bank_name||'')}"></label><label>نام صاحب حساب<input id="d_ho" value="${esc(dt.account_holder||'')}"></label><label>شماره کارت (۱۶ رقم)<input id="d_cd" type="tel" inputmode="numeric" dir="ltr" maxlength="25" value="${esc(fa(dt.card_number||''))}"></label><label>شماره شبا (IR و ۲۴ رقم)<input id="d_sh" dir="ltr" maxlength="30" placeholder="IR..." value="${esc(fa(dt.sheba||''))}"></label></div><div class="wl-r" style="margin-top:10px"><button class="p bigp" onclick="saveDet()">ذخیره</button>${has?'<button class="bigp wl-s" onclick="bkEdit(0)">انصراف</button>':''}</div></div>`}
function pwOpen(){S._pwc='';openSheet('تغییر رمز عبور',`<div class="gc">${pwRow('pf_c','رمز فعلی','current-password')}</div><button class="p bigp" onclick="pwVerify()">ادامه</button><p style="text-align:center;margin-top:14px"><a href="#" onclick="msg('بازیابی رمز با پیامک به‌زودی فعال می‌شود');return false">رمز را فراموش کرده‌اید؟</a></p>`,2)}
async function pwVerify(){const c=$('#pf_c').value;if(!c)return msg('رمز فعلی را وارد کنید',1);const a=await sb.auth.signInWithPassword({email:S.email,password:c});if(a.error)return msg('رمز فعلی اشتباه است',1);S._pwc=c;
 $('#sh2 .shc').innerHTML=`<div class="gc">${pwRow('pf_p','رمز جدید','new-password')}${pwRow('pf_p2','تکرار رمز جدید','new-password')}</div><p class="mu hint" style="margin:8px 4px">رمز جدید حداقل ۸ کاراکتر باشد.</p><button class="p bigp" onclick="pwSave()">ذخیره رمز</button>`}
async function pwSave(){const v=$('#pf_p').value,w=$('#pf_p2').value;if(v.length<8)return msg('رمز جدید حداقل ۸ کاراکتر باشد',1);if(v!==w)return msg('تکرار رمز جدید با رمز جدید یکی نیست',1);
 const a=await sb.auth.signInWithPassword({email:S.email,password:S._pwc});if(a.error)return msg('رمز فعلی اشتباه است',1);const r=await sb.auth.updateUser({password:v});if(r.error)return fail(r.error);S._pwc='';closeSheet(2);msg('رمز عبور تغییر کرد')}
async function chPw(){const c=$('#pf_c').value,v=$('#pf_p').value,w=$('#pf_p2').value;if(!c)return msg('رمز فعلی را وارد کنید',1);if(v.length<8)return msg('رمز جدید حداقل ۸ کاراکتر باشد',1);if(v!==w)return msg('تکرار رمز جدید با رمز جدید یکی نیست',1);
 const a=await sb.auth.signInWithPassword({email:S.email,password:c});if(a.error)return msg('رمز فعلی اشتباه است',1);
 const r=await sb.auth.updateUser({password:v});if(r.error)return fail(r.error);['pf_c','pf_p','pf_p2'].forEach(i=>$('#'+i).value='');msg('رمز عبور تغییر کرد')}
const EYE='<button type="button" class="eye" onclick="tp(this)" aria-label="نمایش رمز"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button>';
const pwRow=(id,k,ac)=>`<div class="srow"><span class="k">${k}</span><input id="${id}" type="password" dir="ltr" autocomplete="${ac}">${EYE}</div>`;
const PT={acc:'اطلاعات شخصی',bank:'اطلاعات پرداخت',ph:'داروخانه‌های من',hrs:'ساعت کارکرد',sec:'امنیت',co:'همکاری‌ها',dsp:'نمایش',upd:'به‌روزرسانی',nt:'اعلان‌ها',hlp:'راهنمای برنامه',faq:'سؤالات متداول',sup:'پشتیبانی'},APPV='2.8.141';
const ciOn=()=>{try{return localStorage.getItem('ci_on')=='1'}catch(e){return false}};
function ciTog(){try{localStorage.setItem('ci_on',ciOn()?'0':'1')}catch(e){}home()}
function pfHead(){const me=S.me,isPh=me.role=='pharmacist',em=S.email||'',un=S.me.username||(em.endsWith('@'+UDOM)?em.slice(0,-(UDOM.length+1)):em);
 return `<div class="pfx" id="pfx"><div class="pfx-bg"></div><div class="pfx-tx" id="pftx"><b>${esc(me.full_name)}</b><small>${un?`<bdi dir="ltr" class="latin">@${esc(un)}</bdi> · `:''}${isPh?'مسئول فنی':'مؤسس'}</small></div><div class="pfx-bar" id="pfbar"><button type="button" class="pfx-b" onclick="pfBack()" aria-label="بازگشت">→</button><span class="pfx-t" id="pftt">پروفایل</span><button type="button" class="pfx-b" onclick="refreshAll()" aria-label="به‌روزرسانی">↻</button></div><button type="button" class="pfx-av" id="pfav" onclick="openProfileAvatar()" aria-label="تغییر عکس پروفایل">${avatarMarkup()}<span class="avatar-edit-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14 5 5 5M4 20l4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20z"/></svg></span></button></div>`}
const pfSheet=b=>`<div class="pfs-sp"></div><div class="pfs" id="pfs"><div class="pfs-hd"><i class="pfs-h"></i></div>${b}</div>`;
let _pfF=null,profileNoticeObserver=null;
function updateProfileNoticeLayout(){
 const root=document.documentElement,staging=document.getElementById('staging-status'),notice=document.getElementById('connection-status');
 const height=el=>el&&!el.hidden?el.getBoundingClientRect().height:0;
 root.style.setProperty('--profile-staging-height',height(staging)+'px');
 root.style.setProperty('--profile-notice-offset',(height(staging)+height(notice))+'px');
 if(!profileNoticeObserver&&typeof ResizeObserver!=='undefined'){
  profileNoticeObserver=new ResizeObserver(updateProfileNoticeLayout);
  for(const el of [staging,notice])if(el)profileNoticeObserver.observe(el);
 }
}
function pfFx(){
 updateProfileNoticeLayout();
 if(_pfF){removeEventListener('scroll',_pfF);removeEventListener('resize',_pfF);_pfF=null}
 const av=$('#pfav'),tx=$('#pftx'),tt=$('#pftt'),root=document.documentElement,mq=matchMedia('(min-width:900px)');
 if(!av||!tx||!tt){if(window._pfm){window._pfm=0;applyLook()}return}
 const cs=getComputedStyle(root).getPropertyValue('--pr').trim(),m=/^#([0-9a-f]{6})$/i.exec(cs);
 let c=m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)):[11,110,102];
 if(isDark())c=c.map((v,i)=>Math.round(v*.82+[11,18,19][i]*.18));
 const lm=q=>{const l=q.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*l[0]+.7152*l[1]+.0722*l[2]};for(let n=0;n<14&&1.05/(lm(c)+.05)<4;n++)c=c.map(v=>Math.round(v*.92));
 const L=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}),lum=.2126*L[0]+.7152*L[1]+.0722*L[2],
  hx='#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
 root.style.setProperty('--pfx-bg',hx);root.style.setProperty('--pfx-fg','#fff');
 const mt=document.querySelector('meta[name=theme-color]');if(mt&&!mq.matches){mt.content=hx;window._pfm=1}
 if(CSS.supports('animation-timeline','scroll()'))return;
 const D=216,A0=100,f=()=>{
  if(mq.matches){av.style.transform=tx.style.opacity=tx.style.transform=tt.style.opacity='';return}
  const s=Math.max(0,window.scrollY||0),vw=root.clientWidth,e=Math.min(1,Math.max(0,(s-A0)/(D-A0))),k=1-(1-40/84)*e;
  av.style.transform=`translate(${(vw/2-86)*e}px,${-78*e}px) scale(${k})`;
  tx.style.opacity=Math.max(0,1-s/50);tx.style.transform=`translateY(${-s*.3}px)`;tt.style.opacity=Math.max(0,1-s/50)};
 _pfF=f;addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
function pfBack(){if(S.pfp=='nt'){S.pfp=null;S.pg='home'}else if(S.pfp)S.pfp=null;else S.pg='home';home();window.scrollTo(0,0)}
function pfGo(k){S.pfp=k;home();window.scrollTo(0,0)}
function reloadApp(){location.href=location.pathname+'?v='+Date.now()}
const menuRowContent=(ic,t,s)=>`<div class="ic"><svg viewBox="0 0 24 24">${IC[ic]}</svg></div><div class="tx"><b>${t}</b>${s?`<small>${s}</small>`:''}</div><span class="chv"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></span>`;
const mrow=(ic,t,s,on,cls)=>`<div class="mr ${cls||''}" onclick="${on}">${menuRowContent(ic,t,s)}</div>`;

async function loadDet(){
 const state=S,uid=state.me.id,request=state.detailRequest=(state.detailRequest||0)+1;
 const read=f=>readWithSession(f,uid).catch(error=>({error}));
 const [r,c]=await Promise.all([
  read(()=>sb.from('member_details').select('*')),
  read(()=>sb.from('user_contact').select('phone,province').eq('user_id',uid).maybeSingle())
 ]);
 if(state!==S||S.me?.id!==uid||request!==S.detailRequest)return false;
 const same=S.detailsUid===uid;
 S.detailsUid=uid;
 S.detailFailed=!!r.error||!Array.isArray(r.data);
 S.contactFailed=!!c.error;
 // Keep only this account's own last known data on a failed read.
 if(S.detailFailed){S.det=same?S.det||{}:{};S.dets={[uid]:S.det};}
 else{S.dets=Object.fromEntries(r.data.map(row=>[row.user_id,row]));S.det=S.dets[uid]||{};}
 S.contact=c.error?(same?S.contact||{}:{}):c.data||{};
 return !S.detailFailed&&!S.contactFailed;
}
async function reloadDetails(){
 const state=S,k=S.pfp;
 await loadDet();
 if(S===state&&S.pfp===k)home();
}
function slide(el,show){if(!el)return;clearTimeout(el._st);const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,T='.3s cubic-bezier(.2,.9,.25,1)',P=['marginTop','marginBottom','paddingTop','paddingBottom'],pc=getComputedStyle(el.parentNode),gp=(/flex/.test(pc.display)&&/^column/.test(pc.flexDirection))?(parseFloat(pc.rowGap)||0):0;
 if(show){if(!el.hidden&&!el._cl)return;el._cl=0;el.style.cssText='';el.hidden=false;if(rm)return;const cs=getComputedStyle(el),tg={};P.forEach(k=>tg[k]=cs[k]);const h=el.scrollHeight;
  el.style.overflow='hidden';el.style.height='0px';el.style.opacity='0';P.forEach(k=>el.style[k]=(k=='marginTop'?-gp:0)+'px');el.offsetHeight;
  el.style.transition=`height ${T},opacity .25s,margin ${T},padding ${T}`;el.style.height=h+'px';el.style.opacity='1';P.forEach(k=>el.style[k]=tg[k]);
  el._st=setTimeout(()=>{el.style.cssText=''},340)}
 else{if(el.hidden)return;if(rm){el.hidden=true;return}el._cl=1;
  el.style.overflow='hidden';el.style.height=el.offsetHeight+'px';el.offsetHeight;
  el.style.transition=`height ${T},opacity .25s,margin ${T},padding ${T}`;el.style.height='0px';el.style.opacity='0';P.forEach(k=>el.style[k]=(k=='marginTop'?-gp:0)+'px');
  el._st=setTimeout(()=>{el.hidden=true;el._cl=0;el.style.cssText=''},340)}}
function segSet(el,i){if(!el)return;el.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k==i));segPlace(el)}
const segHtml=(id,o,cur,fn,cls)=>`<div class="${cls||'pl'} seg np" id="${id}" style="--n:${o.length}"><i class="ind"></i>${o.map(x=>`<button class="${x[0]==cur?'on':''}" onclick="${fn}('${x[0]}')">${x[1]}</button>`).join('')}</div>`;
function auGo(v){if(v=='signup')return startSU();if(S.tab==v)return;segSet($('#seg_au'),v=='login'?0:1);S.tab=v;authApply()}
function ftGo(v){S.ft=v;segSet($('#seg_ft'),finTabs().findIndex(x=>x[0]==v));$('#ft_c').innerHTML=finBody()}
function shFil(v){S.sf=v;S.shO={};const label=$('#shift-filter-value');if(label){label.textContent=sfl.find(f=>f[0]===v)?.[1]||'همه';label.dataset.status=v;}$('#sl_rows').innerHTML=shRows()}
function cpv(b,v){const t=b?.textContent,ok=()=>{if(!b)return msg('کپی شد ✓');b.textContent='کپی شد ✓';setTimeout(()=>{b.textContent=t},1500)},fb=()=>{const x=document.createElement('textarea');x.value=v;document.body.appendChild(x);x.select();try{if(document.execCommand('copy'))ok();else msg('کپی نشد',1)}catch(e){msg('کپی نشد',1)}x.remove()};try{navigator.clipboard.writeText(v).then(ok,fb)}catch(e){fb()}}
function payBtns(uid){const m=(S.dets||{})[uid];if(!m||uid==S.me.id)return'';const b=[];if(m.card_number)b.push(`<button onclick="cpv(this,'${fa(m.card_number)}')">کپی کارت</button>`);if(m.sheba)b.push(`<button onclick="cpv(this,'${fa(m.sheba)}')">کپی شبا</button>`);if(m.phone)b.push(`<button onclick="cpv(this,'${fa(m.phone)}')">کپی موبایل</button>`);
 const who=[m.bank_name,m.account_holder].filter(Boolean).map(esc).join(' · ');return b.length||who?`${who?`<small>${who}</small>`:''}${b.length?`<div class="pb">${b.join('')}</div>`:''}`:''}
function payMeta(uid){const m=(S.dets||{})[uid||S.me.id]||{},o=[];if(m.phone)o.push(['شماره موبایل',m.phone,'l']);if(m.bank_name||m.account_holder)o.push(['بانک / صاحب حساب',[m.bank_name,m.account_holder].filter(Boolean).join(' — ')]);if(m.card_number)o.push(['شماره کارت',m.card_number,'w']);if(m.sheba)o.push(['شماره شبا',m.sheba,'w']);return o}
async function saveDet(){
 const state=S,uid=S.me.id;
 if(S.detailFailed||S.contactFailed||S.detailsUid!==uid)return msg('ابتدا اطلاعات حساب را دوباره دریافت کنید.',1);
 const g=(id,k)=>$(id)?$(id).value:((S.det||{})[k]||''),cl=s=>fa(String(s||'')).replace(/[\s-]/g,''),tx=s=>String(s||'').trim().replace(/[<>&"']/g,''),
 ph=cl($('#d_ph')?$('#d_ph').value:((S.det||{}).phone||S.contact?.phone||'')),cd=cl(g('#d_cd','card_number')),sh=cl(g('#d_sh','sheba')).toUpperCase(),bk=tx(g('#d_bk','bank_name')),ho=tx(g('#d_ho','account_holder'));
 if(ph&&!/^09\d{9}$/.test(ph))return msg('شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود',1);
 if(cd&&!/^\d{16}$/.test(cd))return msg('شماره کارت باید ۱۶ رقم باشد',1);
 if(sh&&!/^IR\d{24}$/.test(sh))return msg('شماره شبا باید با IR شروع شود و ۲۴ رقم داشته باشد',1);
 if(state.savingDetails)return;
 state.savingDetails=true;
 try{
  const r=await sb.rpc('save_my_details',{p_phone:ph,p_bank:bk,p_holder:ho,p_card:cd,p_sheba:sh});
  if(state!==S||uid!==S.me?.id)return;
  if(r.error)return fail(r.error);
  const loaded=await loadDet();
  if(state!==S||uid!==S.me?.id)return;
  const d=S.det||{};
  if(!loaded||Object.entries({card_number:cd,sheba:sh,phone:ph,bank_name:bk,account_holder:ho}).some(([key,v])=>(d[key]||'')!==v)){
   home();return msg('درخواست ارسال شد. برای اطمینان از ذخیره، اطلاعات حساب را دوباره بررسی کنید.',1);
  }
  S.pfp=null;home();msg('ذخیره شد ✓');
 }catch{if(S===state)msg('نتیجهٔ ذخیره مشخص نیست. اطلاعات حساب را دوباره بررسی کنید.',1)}
 finally{state.savingDetails=false}
}
function pharmacyList(){
 const tab=S.phTab||'active',key='archived-pharmacies-seen:'+S.me.id;
 let seen=[];
 try{seen=JSON.parse(lsGet(key)||'[]')}catch(e){}
 const ended=S.ms.filter(m=>m.ended_at),unread=ended.filter(m=>!seen.includes(m.id)).length;
 const tabs=segHtml('seg_ph_list',[['active','فعال'],['arch','غیرفعال'+bdg(unread)]],tab,'setPhTab');
 return tabs+`<div id="ph_list_rows" class="gc ph-list">${pharmacyRows(tab)}</div>`;
}
function pharmacyRows(tab){
 const rows=S.ms.filter(m=>Boolean(m.ended_at)===(tab==='arch')).map(m=>{
  const p=m.pharmacies,id=esc(m.pharmacy_id);
  const detail=[p.owner_id?'با مؤسس':'شخصی',p.city,p.hourly_rate?'نرخ ساعتی '+fmt(p.hourly_rate):'']
   .filter(Boolean).map(esc);
  if(m.ended_at)detail.push((p.owner_id?'پایان‌یافته':'بایگانی')+' '+fd(m.ended_at));
  const label=`<span class="ph-row-text"><span class="ph-row-title"><b>${esc(p.name)}</b>${m.ended_at?'':'<span class="b confirmed">فعال</span>'}</span><small class="mu">${detail.join(' · ')}</small></span>`;
  const color=`style="background:${phCol(id)}"`;
  if(m.ended_at)return `<div class="srow"><button type="button" class="ph-row-main tap" onclick="openPhHistory('${id}')" aria-label="مشاهدهٔ سوابق ${esc(p.name)}"><span class="ph-row-info"><i class="ph-row-dot" ${color}></i>${label}</span>${CHV}</button></div>`;
  const note=`<button type="button" class="chipb" onclick="openPrivateNote('${id}')">یادداشت</button>`;
  const edit=canEditPh(p)?`<button type="button" class="chipb ph-row-edit" onclick="editPh('${id}')">ویرایش</button>`:'';
  return `<div class="srow ph-active-card"><button type="button" class="pcd ph-color" onclick="openPhColor('${id}')" aria-label="رنگ ${esc(p.name)}"><i ${color}></i></button><div class="ph-row-main">${label}</div><div class="ph-card-actions">${note}${edit}</div></div>`;
 }).join('');
 return rows||`<p class="mu" style="padding:14px 0;margin:0">داروخانهٔ ${tab==='arch'?'غیرفعال':'فعالی'} برای نمایش نیست.</p>`;
}
function setPhTab(tab){
 S.phTab=tab;
 const control=$('#seg_ph_list'),rows=$('#ph_list_rows');
 if(tab==='arch'){
  lsSet('archived-pharmacies-seen:'+S.me.id,JSON.stringify(S.ms.filter(m=>m.ended_at).map(m=>m.id)));
  control?.querySelector('.bdg')?.remove();
 }
 segSet(control,tab==='arch'?1:0);
 if(rows)rows.innerHTML=pharmacyRows(tab);
}
const historyTabs=[['summary','خلاصه'],['shifts','شیفت‌ها'],['payments','دریافتی‌ها']];
async function openPhHistory(id){
 const membership=S.ms.find(m=>m.pharmacy_id===id&&m.ended_at);
 if(!membership)return;
 const userId=S.me.id;
 const sheet=openSheet('سوابق '+esc(membership.pharmacies.name),
  '<div class="card mu" id="ph_history">در حال بارگذاری سوابق…</div>');
 sheet.classList.add('ph-history-sheet');
 try{
  const [shifts,balances,payments]=await Promise.all([
   fetchAll(()=>sb.from('shifts').select('*').eq('pharmacy_id',id).order('shift_gdate',{ascending:false}).order('start_time',{ascending:false}).order('id')),
   fetchAll(()=>sb.from('shift_balances').select('*').eq('pharmacy_id',id).order('shift_id')),
   fetchAll(()=>sb.from('payments').select('*').eq('pharmacy_id',id).order('paid_date',{ascending:false}).order('created_at',{ascending:false}).order('id'))
  ]);
  if(!sheet.isConnected||S.me?.id!==userId)return;
  if(shifts.error||balances.error||payments.error)throw new Error('history');
  const panel=sheet.querySelector('#ph_history');
  panel.className='';
  panel.history={
   pharmacy:membership.pharmacies,
   shifts:shifts.data.filter(s=>s.pharmacist_id===userId&&s.status!=='planned'),
   balances:new Map(balances.data.map(b=>[b.shift_id,+b.paid_confirmed||0])),
   payments:payments.data.filter(p=>p.pharmacist_id===userId)
  };
  panel.innerHTML='<div class="card mu">سوابق داروخانه · فقط برای مشاهده</div>'+
   segHtml('seg_ph_history',historyTabs,'summary','setPhHistoryTab')+
   '<div id="ph_history_rows"></div>';
  setPhHistoryTab('summary');
 }catch(e){
  if(sheet.isConnected&&S.me?.id===userId)sheet.querySelector('#ph_history').textContent='بارگذاری سوابق انجام نشد. دوباره تلاش کنید.';
 }
}
const monthChevron='<svg class="chv" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
function monthHeader(key,count,label,total,open,action,extra=''){
 const [year,month]=key.split('/');
 return `<button type="button" class="mh mt month-toggle" aria-expanded="${open}" onclick="${action}"><span class="mn">${monthChevron}<span>${MN[+month-1]} ${pn(year)}</span><small class="mc">${pn(count)} ${label}</small>${extra}</span><span class="month-total">${total}</span></button>`;
}
function historyMonths(rows,date,render,empty,label,included){
 const months=new Map();
 for(const row of rows){
  const key=date(row).slice(0,7);
  if(!months.has(key))months.set(key,[]);
  months.get(key).push(row);
 }
 return [...months.entries()].sort(([a],[b])=>b.localeCompare(a)).map(([key,group])=>{
  const amount=group.filter(included).reduce((sum,row)=>sum+(+row.amount||0),0);
  const head=monthHeader(key,group.length,label,`جمع: ${fmt(amount)} ${RL()}`,false,'toggleMonth(this)');
  return `<div class="smo">${head}<div class="cw" inert><div class="mb">${group.map(render).join('')}</div></div></div>`;
 }).join('')||`<div class="card mu">${empty}</div>`;
}
function toggleMonth(button){
 const open=button.parentElement.classList.toggle('open');
 button.setAttribute('aria-expanded',String(open));
 const rows=button.nextElementSibling;
 rows.inert=!open;
 rows.classList.toggle('open',open);
 return open;
}
function setPhHistoryTab(tab){
 const panel=$('#ph_history');
 if(!panel?.history)return;
 const h=panel.history;
 segSet($('#seg_ph_history'),historyTabs.findIndex(t=>t[0]===tab));
 const confirmed=h.shifts.filter(s=>s.status==='confirmed');
 const received=h.payments.filter(p=>p.status==='confirmed').reduce((sum,p)=>sum+(+p.amount||0),0);
 const content=$('#ph_history_rows');
 if(tab==='summary'){
  content.innerHTML=`<div class="kps">${tile('کارکرد تأییدشده',fhT(confirmed.reduce((sum,s)=>sum+(+s.hours||0),0)),pn(confirmed.length)+' شیفت')}${tile('دریافتی تأییدشده',fmt(received),RL())}</div>`;
 }else if(tab==='shifts'){
  content.innerHTML=historyMonths(h.shifts,s=>s.shift_date,s=>{
   const paid=h.balances.get(s.id)||0;
   const settled=s.status==='confirmed'&&paid>=s.amount;
   const state=settled?'s':s.status==='confirmed'?'c':s.status==='pending'?'p':'x';
   return `<div class="sr swr"><div><b>${jd(s.shift_date)}</b><small><bdi dir="ltr">${esc(s.start_time)}–${esc(s.end_time)}</bdi> · ${fh(s.hours)}</small>${s.substitute_name?`<small>جایگزین: ${esc(s.substitute_name)}</small>`:''}${h.pharmacy.owner_id&&s.status==='confirmed'?`<small>پرداخت تأییدشده: <bdi>${fmt(paid)} ${RL()}</bdi></small>`:''}${[s.note,s.reject_reason,s.void_reason].filter(Boolean).map(n=>`<small>${esc(n)}</small>`).join('')}</div><div class="am"><b>${fmt(s.amount)}</b><span class="un">${RL()}</span><span class="st ${state}" style="display:block">${settled?'تسویه‌شده':ST[s.status]||'—'}</span></div></div>`;
  },'شیفتی برای نمایش نیست.','شیفت',s=>s.status!=='rejected'&&s.status!=='voided');
 }else{
  const label=h.pharmacy.owner_id===S.me.id?'پرداخت':'دریافتی';
  content.innerHTML=historyMonths(h.payments,p=>p.paid_date,p=>payRow(p,1,h.pharmacy,true),label+' برای نمایش نیست.',label,p=>p.status==='confirmed');
 }
}
function securityView(){const googleOrigin=S.prov==='google';const validEmail=validSignupEmail(S.email||'')&&!S.email.endsWith('@'+UDOM);return `<div class="security-view"><div class="sec">روش‌های ورود به حساب</div>${googleAccountCard()}<div class="card security-card"><div class="security-head"><span class="security-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/></svg></span><b>رمز عبور</b><span class="security-status">${googleOrigin?'از طریق ایمیل':'ورود با رمز'}</span></div><p class="mu">${googleOrigin?'برای تعیین یا تغییر رمز عبور، ابتدا ایمیل حساب را تأیید کنید.':'برای تغییر رمز عبور، رمز فعلی خود را وارد کنید.'}</p>${googleOrigin?(validEmail?'<button class="security-action" onclick="securityPasswordRecovery()">تعیین یا تغییر رمز عبور</button>':''):'<button class="security-action" onclick="pwOpen()">تغییر رمز عبور</button>'}</div><div class="sec">مدیریت حساب</div><div class="mg">${mrow('logout','خروج از حساب کاربری','','askLogout()','red')}</div></div>`;}
function securityPasswordRecovery(){const email=S.email||'';if(!validSignupEmail(email)||email.endsWith('@'+UDOM))return;openSheet('تأیید ایمیل',`<p class="mu security-confirm-text">برای تعیین رمز عبور، کد تأیید به ایمیل حساب شما ارسال می‌شود.</p><div class="security-email latin" dir="ltr">${esc(email)}</div><div class="security-confirm-actions"><button type="button" onclick="closeSheet(3)">انصراف</button><button type="button" class="p" id="security_send_code">ارسال کد</button></div>`,3);$('#security_send_code').onclick=async()=>{const b=$('#security_send_code');if(b.disabled)return;b.disabled=true;try{securityRecovery=true;await requestRecovery(email);if(recoveryEmail===email)closeSheet(3,true);else securityRecovery=false}finally{b.disabled=false}};}
function pfCard(){const me=S.me,dt=S.det||{},k=S.pfp,isPh=me.role=='pharmacist',em=S.email||'',un=S.me.username||(em.endsWith('@'+UDOM)?em.slice(0,-(UDOM.length+1)):em),np=S.ms.length;
 if(['acc','bank'].includes(k)&&(S.detailFailed||S.contactFailed)){
  return '<div class="gc"><p>اطلاعات حساب کامل دریافت نشد. برای جلوگیری از تغییر ناخواسته، ویرایش موقتاً بسته است.</p><button class="p wide" onclick="reloadDetails()">دریافت دوباره</button></div>';
 }
 if(k=='acc'){const ph=dt.phone||S.contact?.phone||'',row=(k,v)=>`<div class="srow"><span class="k">${k}</span><b class="v" dir="auto" style="text-align:left">${v||'—'}</b></div>`;return `<div id="ac_v"><div class="gc">${row('نام',esc(me.full_name))}${row('نام کاربری',`<bdi dir="ltr" class="latin">${esc(un)}</bdi>`)}${row('ایمیل',(S.email&&!S.email.endsWith('@'+UDOM))?`<bdi dir="ltr" class="latin">${esc(S.email)}</bdi>`:'')}${row('استان',esc(S.contact?.province||''))}${row('نقش',(isPh?'مسئول فنی':'مؤسس'))}<div class="srow"><span class="k">شماره موبایل</span><b class="v" id="ac_ph" style="text-align:left"><bdi dir="ltr" class="latin">${esc(ph)||'—'}</bdi></b></div></div><div class="wl-r" style="margin-top:10px"><button class="p bigp" onclick="accEdit(1)">ویرایش</button></div></div><div id="ac_f" hidden><p class="mu" style="margin:0 4px 10px">فقط شمارهٔ موبایل قابل ویرایش است.</p><div class="fm"><label>شماره موبایل<input id="d_ph" type="tel" inputmode="numeric" dir="ltr" placeholder="09123456789" value="${esc(ph)}" data-o="${esc(ph)}"></label></div><div class="wl-r" style="margin-top:10px"><button class="p bigp" onclick="saveDet()">ذخیره</button><button class="bigp wl-s" onclick="accEdit(0)">انصراف</button></div></div>`}
 if(k=='bank')return bkCard(dt);
 if(k=='ph')return `<div class="settings-pharmacies"><div class="gc np settings-pharmacy-actions"><div class="srow tap add" onclick="openNewPh()"><span class="plus">+</span><b>افزودن داروخانه</b></div><div class="srow tap add" onclick="openJoin()"><span class="plus">+</span><b>پیوستن با کد دعوت</b></div></div>
 ${pharmacyList()}</div>`;
 if(k=='co')return curP()?coopCard():'<div class="card mu">همکاری فعالی برای نمایش نیست.</div>';if(k=='nt')return ntCard();if(k=='faq')return faqCard();if(k=='sup')return supCard();if(k=='hlp')return hlpCard();
 if(k=='hrs')return hrsCard();
 if(k=='sec')return securityView();
 if(k=='dsp'){const th=lsGet('theme')||'auto',ac=lsGet('accent')||'teal',dk=isDark();return `<div class="settings-display"><div class="card"><div class="ml">حالت نمایش</div>${segHtml('seg_th',[['auto','خودکار'],['light','روز'],['dark','شب'],['navy','دارک بلو']],th,'setTheme')}<p class="mu" style="margin:8px 0 0;font-size:12px">«خودکار» از تنظیم گوشی پیروی می‌کند.</p></div><div class="card"><div class="fb" style="justify-content:space-between;flex-wrap:nowrap;cursor:pointer" onclick="bgTog(this)"><div><b>پس‌زمینه طرح‌دار</b><div class="mu" style="font-size:12px">طرح‌های دارویی هم‌رنگ تم برنامه</div></div><span class="tg ${lsGet('bgp')!='0'?'on':''}"><i></i></span></div></div><div class="card"><div class="ml">رنگ برنامه</div><div class="sw">${Object.entries(ACC).map(([id,a])=>`<button class="swb ${ac==id?'on':''}" data-id="${id}" style="background:${dk?a[2]:a[1]}" onclick="setAcc('${id}')" aria-label="${a[0]}">${ac==id?'✓':''}</button>`).join('')}</div></div><div class="card"><div class="fb"><div class="mu">واحد نمایش و ورود مبالغ ${unitSel()}</div></div></div></div>`}
 if(k=='upd')return `<div class="card settings-update"><div class="ml">نسخه‌ی برنامه</div><p class="latin" dir="ltr" style="font-size:18px;font-weight:800;margin:6px 0 4px;text-align:right">${APPV}</p>${S.upd?`<p class="mu" style="margin:0 0 12px">آخرین به‌روزرسانی داده‌ها: ${S.upd.toLocaleTimeString('fa-IR',{hour12:false})}</p>`:''}<button class="p" onclick="reloadApp()">بارگذاری مجدد برنامه</button></div>`;
 const sec=t=>`<div class="sec">${t}</div>`,ci=np?`<div class="mr" onclick="ciTog()"><div class="ic"><svg viewBox="0 0 24 24">${IC.clock}</svg></div><div class="tx"><b>ورود و خروج جایگزین</b><small>نمایش کارت «الان در داروخانه» در خانه</small></div><span class="tg ${ciOn()?'on':''}"><i></i></span></div>`:'';
 return `${sec('حساب')}<div class="mg">${mrow('user','اطلاعات شخصی','نام، نام کاربری و شماره تلفن',"pfGo('acc')")}${isPh?mrow('bank','اطلاعات پرداخت','کارت و شبا برای چاپ روی گزارش',"pfGo('bank')"):''}${mrow('store','داروخانه‌های من',`${pn(np)} داروخانه`,"pfGo('ph')")}${curP()?mrow('users','همکاری‌ها','دعوت، ویرایش و فهرست همکاران',"pfGo('co')"):''}${isPh?mrow('clock','ساعت کارکرد','جمع ساعت‌های تأییدشده',"pfGo('hrs')"):''}${mrow('shield','امنیت','رمز عبور و خروج از حساب',"pfGo('sec')")}</div>${sec('تنظیمات')}<div class="mg">${mrow('sun','نمایش','حالت روز و شب، رنگ برنامه و واحد مبلغ',"pfGo('dsp')")}${ci}${pushRow()}${pushDetailsRow()}</div>${sec('راهنما و پشتیبانی')}<div class="mg">${mrow('book','راهنمای برنامه','توضیح هر بخش',"pfGo('hlp')")}${mrow('help','سؤالات متداول','پاسخ پرسش‌های رایج',"pfGo('faq')")}${mrow('chat','پشتیبانی','ارتباط و گزارش مشکل',"pfGo('sup')")}${mrow('rocket','به‌روزرسانی',`<bdi class="latin" dir="ltr">${APPV}</bdi>`,"pfGo('upd')")}</div>${legalLinks()}<p class="mu" style="text-align:center;margin:18px 0 4px;font-size:12px">فارماشیفت · <bdi class="latin" dir="ltr">${APPV}</bdi></p>`}
function cpCode(b,c){const t=b.textContent,ok=()=>{msg('کد دعوت کپی شد ✓');b.textContent='کپی شد ✓';setTimeout(()=>{b.textContent=t},1600)},
 fb=()=>{const x=document.createElement('textarea');x.value=c;document.body.appendChild(x);x.select();try{if(document.execCommand('copy'))ok();else msg('کپی نشد؛ کد را دستی انتخاب کنید',1)}catch(e){msg('کپی نشد؛ کد را دستی انتخاب کنید',1)}x.remove()};
 try{navigator.clipboard.writeText(c).then(ok,fb)}catch(e){fb()}}

// ---------- صفحهٔ اصلی + منوی پایین ----------
const IC={plus:'<path d="M12 5v14M5 12h14"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/>',doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .8 3.5 2.7 3.5 5.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>'};
Object.assign(IC,{shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',bank:'<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',store:'<path d="M4 9l1.5-5h13L20 9v11H4z"/><path d="M4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/><path d="M10 20v-5h4v5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',rocket:'<path d="M12 3c4 2 6 6 5 11l-5 5-5-5c-1-5 1-9 5-11z"/><circle cx="12" cy="10" r="1.6"/><path d="M9 19l-2 3M15 19l2 3"/>',logout:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>'});
IC.calendar='<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>';
function navPages(isPh){return isPh?[['home','خانه','home'],['sh','شیفت‌ها','clock'],['fin','مالی','wallet'],['rep','گزارش‌ها','doc']]
 :[['home','خانه','home'],['q','تأیید شیفت‌ها','check'],['pay','پرداخت‌ها','wallet'],['rep','گزارش‌ها','doc']]}
function goPg(p,t){if(!S.offlineOnly)enterOfflineIfSafe();const event=({home:'home',sh:'shifts',q:'shifts',fin:'finance',pay:'finance',rep:'reports',pln:'planning',pf:'settings'})[p];if(event)void productSample(event);if(p==='rep')S.repKind='pharmacy';S.pg=p;if(p=='fin'&&!t)t='rec';if(t)S.ft=t;home();window.scrollTo(0,0);const a=$('#app');a.classList.remove('fd');void a.offsetWidth;a.classList.add('fd');
 // Navigation renders existing state; Realtime and the fallback own synchronization.
}
const tile=(l,v,sub,go,cls)=>`<div class="kp ${cls||''}" ${go?`onclick="goPg('${go.split(':')[0]}','${go.split(':')[1]||''}')"`:'style="cursor:default"'}><span>${l}</span><b>${v}</b>${sub?`<small>${sub}</small>`:''}</div>`;
function monthProjectionMarkup(data,pharmacyId){const {confirmed,pending,planned,unaccepted}=data;return `<span>برآورد درآمد تا پایان ماه</span><b>${fmt(confirmed+pending+planned)}</b><small>${RL()} · ${esc(phNm(pharmacyId)||curP()?.name||'داروخانه انتخاب‌شده')} · غیرقطعی</small><details><summary>جزئیات</summary><span>تأییدشده: ${fmt(confirmed)}</span><br><span>در انتظار تأیید: ${fmt(pending)}</span><br><span>برنامه آینده: ${fmt(planned)}</span><br><span>در انتظار پذیرش (خارج از جمع): ${fmt(unaccepted)}</span></details>`;}
let monthProjectionRequest=null;
async function loadMonthProjection(target,userId){
 target.textContent='در حال محاسبهٔ پیش‌بینی ماه…';
 const [y,m]=tj('Asia/Tehran'),iso=a=>a.map((n,i)=>i?String(n).padStart(2,'0'):String(n)).join('-');
 const from=iso(j2g(y,m,1)),until=iso(j2g(m===12?y+1:y,m===12?1:m+1,1));
 const pharmacyId=S.cur,revision=S._lt,key=JSON.stringify([userId,pharmacyId,from,until,revision]);
 let entry=monthProjectionRequest;
 if(!entry||entry.key!==key||entry.state!==S){
  entry={key,state:S,promise:Promise.resolve(sb.rpc('phase1_month_projection_for_pharmacy',{p_from:from,p_until:until,p_pharmacy:pharmacyId})).then(({data,error})=>{
   if(error)throw error;const v=data[0];return {confirmed:Number(v.confirmed),pending:Number(v.pending),planned:Number(v.planned),unaccepted:Number(v.unaccepted)};
  })};monthProjectionRequest=entry;
 }
 try{const data=await entry.promise;
 if(!target.isConnected||entry.state!==S||S.me?.id!==userId||S.cur!==pharmacyId||S._lt!==revision||S.offlineOnly)return;
 const changed=S.offlineProjectionData!==data;S.offlineProjectionData=data;
 target.innerHTML=monthProjectionMarkup(data,pharmacyId);if(changed)saveOfflineAppSnapshot(userId);
 }catch(e){if(monthProjectionRequest===entry)monthProjectionRequest=null;if(target.isConnected&&S.me?.id===userId&&S.cur===pharmacyId&&S._lt===revision)target.textContent='برآورد این داروخانه در دسترس نیست.';}
}
const monP=()=>{const t=tj();return `${t[0]}/${pad(t[1])}/`};
// Dashboard previews are deliberately limited on wide screens; full lists use the existing sheet.
function homeSummaryList(rows,render,action,label,mobileLimit=Infinity){
 return rows.slice(0,Math.max(3,mobileLimit)).map((row,i)=>`<div class="home-preview-item ${i>=3?'home-preview-extra':''}">${render(row)}</div>`).join('')+(rows.length>3?`<div class="gc home-preview-more"><button type="button" class="clean-row" onclick="${action}"><span>${label} (${pn(rows.length)})</span><span class="row-chevron">${uiChevron()}</span></button></div>`:'');
}
function openHomePayments(){openSheet('آخرین پرداخت‌ها',S.pay.map(p=>payRow(p,1,curP(),true)).join('')||'<div class="card mu">هنوز پرداختی ثبت نشده است.</div>')}
function homeSection(name,html){return html?`<section class="home-section home-${name}">${html}</section>`:'';}
function homeOw(){const me=S.me,A=S.shifts.filter(s=>s.status=='confirmed'),pendS=S.shifts.filter(s=>s.status=='pending').length,g=new Map();
 A.forEach(s=>{const x=g.get(s.pharmacist_id)||{id:s.pharmacist_id,n:s.pharmacist_name,t:0,p:0,c:0};x.t+=Number(s.amount);x.p+=Number(bal(s).paid_confirmed);x.c++;g.set(s.pharmacist_id,x)});
 const rows=[...g.values()],rem=rows.reduce((a,x)=>a+x.t-x.p,0),pd=rows.reduce((a,x)=>a+x.p,0),pendP=S.pay.filter(p=>p.status=='pending'&&p.created_by!=me.id).length,
 ban=pendS||pendP?`<div class="bn" onclick="goPg('${pendS?'q':'pay'}')"><div><small>در انتظار تأیید شما</small><b>${[pendS?pn(pendS)+' شیفت':'',pendP?pn(pendP)+' پرداخت':''].filter(Boolean).join(' و ')}</b></div><span>بررسی ←</span></div>`:'';
 return ban+nextCard(S.shifts.concat(S.plan))+`<div class="kps">${tile('پرداخت‌شده (تأییدشده)',fmt(pd+historyPaid()),RL(),'pay')}${tile('مانده قابل پرداخت',fmt(rem+historyOutstanding()),RL()+(S.historyLedger===null?' — مانده انتقالی در دسترس نیست':' — شامل مانده انتقالی'),'pay',rem?'warn':'')}</div>`+`<div class="home-layout home-owner">${homeSection('calendar',calCard(S.shifts.concat(S.plan)))}${homeSection('upcoming',planCard(false))}${homeSection('checkin',ciOn()?ciCard(false):'')}${homeSection('analysis',anCard(S.shifts))}${homeSection('payments','<div class="gt">آخرین پرداخت‌ها</div>'+(homeSummaryList(S.pay,p=>payRow(p,0),'openHomePayments()','مشاهده همه پرداخت‌ها',5)||'<div class="card mu">هنوز پرداختی ثبت نشده است.</div>'))}</div>`}

function previewHomeDueWork(root){
 const cards=[...root.querySelectorAll(':scope > .planning-due-card')];
 if(cards.length<=HOME_SHIFT_PREVIEW_LIMIT)return;
 const extra=document.createElement('div');
 extra.hidden=true;
 extra.append(...cards.slice(HOME_SHIFT_PREVIEW_LIMIT));
 root.append(extra);
 root.insertAdjacentHTML('beforeend',upcomingMoreRow(`نمایش بیشتر (${pn(cards.length)})`));
 root.lastElementChild.querySelector('button').onclick=()=>planningCategory('شیفت‌های نیازمند ثبت کارکرد',cards);
}

function homePh(){const me=S.me,ph=curP(),A=S.shifts.filter(s=>s.pharmacist_id==me.id&&s.status!='voided'&&s.status!='rejected'),M=A.filter(s=>s.shift_date.startsWith(monP())),
 subAmt=M.filter(isSubSh).reduce((a,s)=>a+s.amount,0),
 mt=M.reduce((a,s)=>a+s.amount,0),pendS=A.filter(s=>s.status=='pending').length,
 claim=historyClaim(A.filter(s=>s.status=='confirmed')),
 pp=S.pay.filter(p=>p.status=='pending'),mine=pp.filter(p=>p.created_by!=me.id).length,wait=pp.length-mine;
 const worked=workedShiftRows().filter(s=>s.status==='confirmed'&&s.shift_date.startsWith(monP())),
  incoming=worked.filter(s=>s.incoming),workedHours=worked.reduce((total,s)=>total+s.hours,0);
 return nextCard(A.concat(S.plan.filter(s=>s.pharmacist_id==S.me.id)))+`<div class="kps pharmacist-home-kpis">${incTile()}${tile('ساعت کارکرد '+MN[tj()[1]-1],fhT(workedHours),`${pn(worked.length)} شیفت تأییدشده${incoming.length?` · ${pn(incoming.length)} جایگزینی`:''}`,'sh')}${tile('کارکرد ناخالص این ماه',fmt(mt),`${RL()}${pendS?` — ${pendS} شیفت در انتظار تأیید`:''}${subAmt?` — شامل ${fmt(subAmt)} برای جایگزین`:''}`,'sh')}
 ${ph.owner_id?tile('مانده مطالبات',fmt(claim),RL()+' — شامل مانده انتقالی','fin:rec'):''}<section class="kp projection-card" id="phase1_projection"></section>${ph.owner_id?tile('پرداخت در انتظار تأیید شما',mine,wait?`${wait} ثبت‌شدهٔ شما منتظر مؤسس`:'','fin:rec',mine?'warn':''):''}</div><div class="home-layout home-pharmacist"><div id="home-due-work" class="home-due" hidden></div>${homeSection('calendar',calCard(A.concat(S.plan.filter(s=>s.pharmacist_id==S.me.id)),1))}${homeSection('upcoming',planCard(true))}${homeSection('checkin',!curM()?.ended_at&&ciOn()?ciCard(true):'')}${homeSection('analysis',incCard())}</div>`}
const firstPharmacyCard=()=>`<section class="first-pharmacy" aria-labelledby="first-pharmacy-title">
 <div class="first-pharmacy-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${IC.store}</svg></div>
 <h2 id="first-pharmacy-title">هنوز داروخانه‌ای ثبت نکرده‌اید</h2>
 <p class="mu">برای ثبت و پیگیری شیفت‌ها، داروخانه‌ای اضافه کنید یا با کد دعوت به داروخانه متصل شوید.</p>
 <button type="button" class="p bigp" onclick="openNewPh()">افزودن داروخانه</button>
 <div class="first-pharmacy-invite">کد دعوت دارید؟ <button type="button" onclick="openJoin()">اتصال با کد دعوت</button></div>
 <div class="first-pharmacy-invite"><button type="button" onclick="S.pg='pf';pfGo('hlp')">راهنمای شروع سریع</button></div>
 </section>`;
async function loadPlanningPilot(userId){
 try{
  const {data}=await sb.rpc('planning_pilot_pharmacy').abortSignal(AbortSignal.timeout(3000));
  if(S.me?.id===userId)S.planningPilotPharmacy=typeof data==='string'?data:null;
 }catch(_){if(S.me?.id===userId)S.planningPilotPharmacy=null}
}
function myPlanningConflicts(slot){
 const uid=S.me?.id;if(!uid||!slot?.recipient||!slot.time_conflict)return [];
 const start=Date.parse(tehranMinute(new Date(slot.starts_at))+'Z'),end=Date.parse(tehranMinute(new Date(slot.ends_at))+'Z');
 const rows=[...(S.plan||[]),...(S.shifts||[]),...(S.calAll||[]),...(S.planningCalendar||[]),...(S.planningUpcoming||[])],seen=new Set(),out=[];
 for(const r of rows){
  if(r.pharmacist_id!==uid||r.id===slot.occurrence_id||!['planned','pending','confirmed'].includes(r.status)||(r.planning&&r.planning_state!=='accepted')||!r.shift_gdate||!r.start_time||!r.end_time)continue;
  const key=[r.pharmacy_id,r.shift_gdate,r.start_time,r.end_time].join('|');if(seen.has(key))continue;seen.add(key);
  const interval=shiftInterval(r);if(!intervalsOverlap({start,end},interval))continue;
  out.push({date:r.shift_date?jd(r.shift_date):new Intl.DateTimeFormat('fa-IR-u-ca-persian',{timeZone:'UTC',dateStyle:'medium'}).format(new Date(r.shift_gdate+'T12:00Z')),time:String(r.start_time).slice(0,5)+' تا '+String(r.end_time).slice(0,5),name:r.incoming?'جایگزینی دریافتی':phNm(r.pharmacy_id)||'داروخانهٔ خودتان'});
 }
 return out;
}
function recurringDraftConflicts(pharmacy,person,occurrences){
 if(!occurrences.length)return false;
 const existing=[...S.shifts,...S.plan,...(S.calAll||[]),...(S.planningUpcoming||[]),...(S.planningCalendar||[])]
  .filter(s=>s.pharmacy_id===pharmacy&&s.pharmacist_id===person&&['planned','pending','confirmed'].includes(s.status)&&!s.financial_voided&&s.shift_gdate&&s.start_time&&s.end_time)
  .map(shiftInterval);
 return occurrences.some(o=>{
  const interval=shiftInterval({shift_gdate:o.date,start_time:o.start,end_time:o.end});
  return existing.some(shift=>intervalsOverlap(interval,shift));
 });
}
function planningPilotConfig(){
 const member=curM();
 if(!member||member.ended_at)return null;
 const pharmacist=S.me.role==='pharmacist',personal=!member.pharmacies.owner_id;
 const sharedId=personal?null:S.cur;
 const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'}).format(new Date());
 const end=new Date(day+'T00:00:00Z');
 end.setUTCDate(end.getUTCDate()+30);
 return {
  from:day,through:end.toISOString().slice(0,10),pharmacyId:S.cur,sharedId,reconciliationEnabled:false,timeChanges:true,
  pharmacyName:member.pharmacies.name,
  creationPharmacies:pharmacist?S.ms.filter(m=>!m.ended_at&&m.pharmacies).map(m=>({
   id:m.pharmacy_id,
   name:m.pharmacies.name,
   mode:m.pharmacies.owner_id?'pharmacist':'personal',
   agreementRate:m.pharmacies.owner_id?(_person,date)=>workingRules?.rateEffectiveOn(m.membership_rate_periods,date,0)||0:null,
   outsideHours:(date,start,end)=>shiftOutsideHours(m.pharmacy_id,date,start,end),
  })):null,
  draftConflicts:recurringDraftConflicts,
  outsideHours:(date,start,end)=>shiftOutsideHours(S.cur,date,start,end),
  mode:personal?'personal':pharmacist?'pharmacist':'founder',
  pharmacistId:pharmacist?S.me.id:null,
  sharedPharmacistId:pharmacist?S.me.id:MB.find(m=>m.role==='pharmacist'&&!m.ended_at)?.user_id,
  founderMembers:pharmacist?[]:MB.filter(m=>m.role==='pharmacist'&&!m.ended_at).map(m=>({id:m.user_id,name:m.name||m.user_id})),
  agreementRate:personal?null:(person,date)=>workingRules?.rateEffectiveOn(pharmacist?member.membership_rate_periods:MB.find(m=>m.user_id===person&&!m.ended_at)?.membership_rate_periods,date,0)||0,
  batchOffers:true,separateIncoming:true,
  async rpc(name,params){
   const {data,error}=await sb.rpc('planning_'+name,params);
   if(error)throw error;
   if(/^(create_|respond_|report_|confirm_|reject_|request_|decide_|mark_|assign_|declare_|offer_|change_|take_|withdraw_|record_)/.test(name)){
    await loadPlanningDisplay();
    if(/^(confirm_work|decide_work_cancellation|create_work_payment|decide_work_payment|review_substitute_work|report_work_tehran|incoming_substitute_report)$/.test(name)){
     await Promise.all([loadShifts(),loadSubPair()]);
    }
   }
   return data;
  }
 };
}
function selOpts(){return S.ms.filter(m=>!m.ended_at).map(m=>`<option value="${esc(m.pharmacy_id)}" ${m.pharmacy_id===S.cur?'selected':''}>${esc(m.pharmacies.name)}${m.pharmacies.owner_id?' (با مؤسس)':' (شخصی)'}</option>`).join('')}
function home(){const menu=document.querySelector('.desktop-status-popover');if(menu)menu.hidePopover?.();if(!S.offlineOnly&&enterOfflineIfSafe())return;$('#app').classList.remove('fd');const me=S.me,m=curM(),ph=curP(),isPh=me.role=='pharmacist',live=m&&!m.ended_at,pgs=navPages(isPh);
 if(!pgs.some(p=>p[0]==S.pg)&&S.pg!='pf'&&S.pg!='pln')S.pg='home';const pg=S.pg;let body;const PFM=pg=='pf'&&!S.pfp;
 if(pg=='pf')body=pfCard();
 else if(pg==='pln')body=live||isPh?'':'<div class="card mu">برای برنامه‌ریزی، ابتدا یک داروخانه فعال انتخاب کنید.</div>';
 else if(pg=='sh'&&!ph)body=pharmacistShiftPage(false);
 else if(!ph&&pg=='fin')body=finPage();
 else if(!ph&&pg=='rep')body=isPh?repPage():'<div class="card mu">بعد از ساخت یا پیوستن به داروخانه، گزارش‌ها اینجا در دسترس‌اند.</div>';
 else if(!ph&&pg=='q')body='<div class="card mu">پس از ثبت شیفت در داروخانه، شیفت‌های در انتظار تأیید اینجا نمایش داده می‌شوند.</div>';
 else if(!ph&&pg=='pay')body='<div class="card mu">پرداخت‌های ثبت‌شدهٔ داروخانه اینجا نمایش داده می‌شوند.</div>';
 else if(!ph&&S.ms.length)body=`<div class="card"><button type="button" class="p" onclick="S.pfp='ph';S.pg='pf';setPhTab('arch');home()">مشاهدهٔ سوابق داروخانه‌ها</button></div>`+
  (isPh?calCard([],1)+incCard():'');
 else if(!ph)body=firstPharmacyCard()+(isPh&&pg==='home'?((S.planningCalendar||[]).some(r=>r.incoming)||(S.planningUpcoming||[]).some(r=>r.incoming)||incomingShiftRows().length?'<div class="no-pharmacy-calendar">'+calCard([],true)+'</div>':''):'');
 else if(pg=='home')body=pendingRateCards()+(isPh?rateNoticeCards()+homePh():homeOw());
 else if(pg=='q')body=(live?'<div class="approval-actions">'+planningLinks(true)+'</div>'+queue():'')+shiftList();
 else if(pg=='sh')body=isPh?pharmacistShiftPage(live):(live?addRows():'')+shiftList();
 else if(pg=='pay')body=payCard();
 else if(pg=='rep')body=isPh?repPage():repCard();
 else if(pg=='fin')body=finPage();
 else body='';
 if(isPh&&(pg==='home'||pg==='sh'))body=privateQueueCards()+body;
 if(ph&&isPh&&['home','sh'].includes(pg))body=historySettlementCards('active')+body;
 if(ph&&isPh&&pg==='fin')body=historySettlementCards()+body+pharmacistTransferHistory();
 if(ph&&!isPh&&pg==='q')body=historySettlementCards('pending')+body;
 if(isPh&&pg==='sh'&&live&&ph?.owner_id&&S.ms.some(x=>!x.ended_at&&!x.pharmacies.owner_id))body='<div class="gc recon-entry"><button type="button" class="clean-row manage-shifts" onclick="openReconciliationPreview()"><span>تطبیق سوابق شخصی و مشترک</span><span class="row-chevron">'+uiChevron()+'</span></button></div>'+body;
 const recurringPreview=window.pharmaShiftRecurringPreview||planningPilotConfig();
 const showRecurring=pg==='pln'&&live&&recurringPreview?.pharmacyId===S.cur;
 const recurringKey=showRecurring?JSON.stringify([me.id,S.cur,recurringPreview.mode,recurringPreview.personalId,recurringPreview.sharedPharmacistId,recurringPreview.founderMembers,RL()]):null;
 const previousPanel=showRecurring?$('#recurring-plans'):null;
 if(showRecurring)body='<div class="recurring-plans" id="recurring-plans"></div>'+body;
 if(isPh&&pg==='pln'&&!window.pharmaShiftRecurringPreview)body='<div class="recurring-plans" id="incoming-substitutes"></div>'+body;
 if(m?.ended_at&&pg!='pf')body='<div class="card mu np">سوابق داروخانه · فقط برای مشاهده</div>'+body;
 const pendP=ph?S.pay.filter(p=>p.status=='pending'&&p.created_by!=me.id).length:0,pendS=ph?S.shifts.filter(s=>s.status=='pending').length:0,bd={q:pendS,pay:pendP,fin:pendP+(isPh?crPendN():0)};
 const TT={home:'خانه',q:'تأیید شیفت‌ها',sh:'شیفت‌ها',pay:'پرداخت‌ها',fin:'مالی',rep:'گزارش‌ها',pln:'مدیریت شیفت‌های ثابت',co:'همکاری‌ها',pf:'پروفایل'};
 $('#app').innerHTML=`${PFM?pfHead():`<div class="hd"><div class="hl">${pg==='pln'?`<button class="c rb ui-back" onclick="goPg('${isPh?'sh':'q'}')" aria-label="بازگشت به شیفت‌ها">${uiChevron(true)}</button>`:pg=='pf'?`<button class="c rb ui-back" onclick="pfBack()" aria-label="بازگشت">${uiChevron(true)}</button>`:`<button class="c av" onclick="${(pgs.length||S.ms.length)?"S.pfp=null;goPg('pf')":"askYes('خروج از حساب','از حساب خارج می‌شوید؟','خروج',logout)"}" aria-label="پروفایل">${avatarMarkup()}</button>`}${pg!='pf'&&(ph||S.ms.length)?bellBtn():''}</div><div class="t"><b>${pg==='pf'?(PT[S.pfp]||TT.pf):pgs.length?TT[pg]||'':'فارماشیفت'}</b><small>${esc(me.full_name)} · ${isPh?'مسئول فنی':'مؤسس'}${pg!='pf'&&ph&&S.ms.length>1?` <span class="phn">· ${esc(ph.name)}</span>`:''}</small></div><div class="hr">${ph&&pg!='pf'?helpBtn(pg):''}<button class="c rb" onclick="refreshAll()" aria-label="به‌روزرسانی">↻</button></div></div>`}
 ${ph&&pg!='pf'?`<div class="ph-sel"><select id="ph_s" hidden onchange="selectActivePharmacy(this.value)">${selOpts()}</select><button type="button" class="chip" onclick="pickOpt('ph_s','انتخاب داروخانه')"><span>${phTxt()}</span>${bdg(pcOther())}<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>${unitSel()}${S.upd?`<span class="mu upd">آخرین: ${S.upd.toLocaleTimeString('fa-IR',{hour12:false})}</span>`:''}</div>`:''}
 ${PFM?pfSheet(body):body}${pgs.length&&(pg!='pf'||matchMedia('(min-width:900px)').matches)?`<nav class="nav np"><div class="nv-logo"><i>${LOGO}</i>${APP}</div>${pgs.map(p=>`<button class="${p[0]==pg?'on':''}" onclick="goPg('${p[0]}')"><svg viewBox="0 0 24 24">${IC[p[2]]}</svg>${p[1]}${bd[p[0]]?`<i>${bd[p[0]]}</i>`:''}</button>`).join('')}<div class="nv-sp"></div>${ph&&pg!='pf'?`<div class="nv-ctl"><button type="button" class="chip" onclick="pickOpt('ph_s','انتخاب داروخانه')"><span>${phTxt()}</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>${unitSel()}${S.upd?`<span class="mu upd">آخرین: ${S.upd.toLocaleTimeString('fa-IR',{hour12:false})}</span>`:''}</div>`:''}<div class="nv-u"><button type="button" class="nv-p ${pg=='pf'?'on':''}" onclick="S.pfp=null;goPg('pf')"><span class="nv-av">${avatarMarkup()}</span><span class="nv-t"><b>${esc(me.full_name)}</b><small>${isPh?'مسئول فنی':'مؤسس'}</small></span></button><button type="button" class="nv-out" onclick="askYes('خروج از حساب','از حساب خارج می‌شوید؟','خروج',logout)" aria-label="خروج از حساب"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC.logout}</svg></button></div></nav>`:''}`;
 if(showRecurring&&!S.offlineOnly){
  const panel=$('#recurring-plans');
  if(previousPanel?.dataset.recurringKey===recurringKey&&!S.openPlanDay&&!S.openFixed)panel.replaceWith(previousPanel);
  else{
   panel.dataset.recurringKey=recurringKey;
   import('./src/features/recurring-plans.mjs').then(({mountRecurringPlans})=>{
    if(panel.isConnected){mountRecurringPlans(panel,{...recurringPreview,selectedDay:S.openPlanDay,selectedOccurrence:S.openPlanOccurrence,confirmNotPerformed:confirmPlanningNotPerformed,manageDue:slot=>openPlanningDay(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'}).format(new Date(slot.starts_at)),slot.occurrence_id),compactSections:true,openCategory:planningCategory,closeCategory:()=>{if($('#sh1')?.dataset.planningCategory)closeSheet(1,true)},pick:planningPick,pickPharmacy:pickShiftPharmacy,pickOccurrence:planningPickOccurrence,openForm:planningOpenForm,closeForm:planningCloseForm,feedback:msg,calendarFrame,calendarDayGrid,actionContent:menuRowContent,openReconciliationHistory:!isPh?openOwnerReconciliationHistory:null,formatMoney:amount=>fmt(amount)+' '+RL(),moneyUnit:()=>RL(),toRials:value=>rateI(value,'hourly'),fromMoney:amount=>dvr(amount),conflictsFor:myPlanningConflicts,personName:id=>id===S.me?.id?S.me.full_name:MB.find(m=>m.user_id===id)?.name||''});S.openPlanDay=null;S.openPlanOccurrence=null;if(S.openFixed){S.openFixed=false;panel.querySelector('[data-new-plan]:not([hidden])')?.click();}}
   }).catch(()=>{
    if(panel.isConnected){delete panel.dataset.recurringKey;panel.textContent='برنامهٔ شیفت ثابت بارگذاری نشد.'}
   });
  }
 }
 if(isPh&&pg==='home'&&live&&!S.offlineOnly){
  const due=$('#home-due-work'),config=planningPilotConfig();
  if(due&&config)import('./src/features/recurring-plans.mjs').then(({mountHomeDueWork})=>{
   if(!due.isConnected)return;
   mountHomeDueWork(due,{...config,compactPreview:previewHomeDueWork,openForm:planningOpenForm,closeForm:planningCloseForm,pick:planningPick,pickOccurrence:planningPickOccurrence,feedback:msg,confirmNotPerformed:confirmPlanningNotPerformed,manageDue:slot=>openUpcomingPlanning(slot.occurrence_id,new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'}).format(new Date(slot.starts_at)),S.cur,slot.recipient),onComplete:async message=>{home();msg(message);}});
  });
 }
 if(isPh&&pg==='home')void refreshCalendarNet();
 if(isPh&&pg==='home'&&ph){const target=$('#phase1_projection');if(target){if(S.offlineOnly){target.innerHTML=S.offlineProjectionData?monthProjectionMarkup(S.offlineProjectionData,S.cur):'<span>برآورد درآمد تا پایان ماه</span><small>آخرین برآورد در دسترس نیست.</small>';}else loadMonthProjection(target,me.id);}}
 const incoming=$('#incoming-substitutes');
 if(incoming&&!S.offlineOnly)import('./src/features/recurring-plans.mjs').then(({mountIncomingSubstitutes})=>{
  if(incoming.isConnected)mountIncomingSubstitutes(incoming,async(name,params)=>{
   const {data,error}=await sb.rpc('planning_'+name,params);
   if(error)throw error;
   if(/^(create_|respond_|report_|confirm_|reject_|request_|decide_|mark_|assign_|declare_|offer_|change_|take_|withdraw_|record_)/.test(name)){
    await loadPlanningDisplay();
    if(/^(confirm_work|decide_work_cancellation|create_work_payment|decide_work_payment|review_substitute_work|report_work_tehran|incoming_substitute_report)$/.test(name)){
     await Promise.all([loadShifts(),loadSubPair()]);
    }
   }
   return data;
  },planningPick,{selectedOccurrence:S.openIncomingOccurrence,onOpened:()=>{S.openIncomingOccurrence=null;},openForm:planningOpenForm,closeForm:planningCloseForm,feedback:msg,actionContent:menuRowContent,openReconciliationHistory:!isPh?openOwnerReconciliationHistory:null,formatMoney:amount=>fmt(amount)+' '+RL(),moneyUnit:()=>RL(),toRials:value=>rateI(value,'hourly'),fromMoney:amount=>dvr(amount),conflictsFor:myPlanningConflicts,personName:id=>id===S.me?.id?S.me.full_name:MB.find(m=>m.user_id===id)?.name||''});
 }).catch(()=>{if(incoming.isConnected)incoming.textContent='پیشنهادهای جایگزینی بارگذاری نشدند.'});
 if(!S.offlineOnly)saveOfflineAppSnapshot(me.id);else markOfflineControls();if(manualRefreshBusy)paintRefreshBusy();if($('#f_s'))prev();split();try{pfFx()}catch(e){console.error(e)}try{hSched()}catch(e){}if(!S.offlineOnly)try{subInvCheck()}catch(e){}}

const KROW=(c,f)=>`<div class="srow"><span class="k">نوع داروخانه</span></div>${segHtml('seg_pk',[['daily','روزانه'],['24h','شبانه‌روزی']],c,f)}`;
const npx=()=>{S.npk='';return KROW('','npKind')+locRows('np')+rateRow('np',0)};
function npKind(v){S.npk=v;segSet($('#seg_pk'),v=='daily'?0:1);togglePhase1Hours(v)}
function epKind(v){S.epk=v;segSet($('#seg_pk'),v=='daily'?0:1);togglePhase1Hours(v)}
function pharmacyNoteField(id,value=''){return `<div class="gt">یادداشت شخصی</div><div class="gc ph-note"><label for="${id}" class="mu">توضیحات (اختیاری)</label><textarea id="${id}" maxlength="2000" rows="3" placeholder="یادداشت خود را وارد کنید…">${esc(value)}</textarea></div>`;}
const hoursDays=[6,0,1,2,3,4,5],hoursLetters=['ش','ی','د','س','چ','پ','ج'];
function hoursTimeField(key,label,value=''){
 const v=value==='24:00'?'00:00':value;
 return `<div class="hours-time-field"><span class="hours-time-label">${label}</span><div class="hours-time-control"><input type="hidden" data-${key} value="${esc(v)}"><button type="button" class="hours-time-pick" aria-label="${label}" onclick="hoursPickTime(this)"><span dir="ltr">${esc(v||'--:--')}</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></button></div></div>`;
}
function hoursSetTime(input,value){input.value=value;input.nextElementSibling.querySelector('span').textContent=value||'--:--';}
function hoursPickTime(button){
 const input=button.previousElementSibling,[h,m]=(input.value||'09:00').split(':');
 const options=n=>Array.from({length:n},(_,i)=>{const v=String(i).padStart(2,'0');return [v,v]});
 wheel(button.getAttribute('aria-label'),[{it:options(24),v:h},{it:options(60),v:m}],v=>{if(input.isConnected)hoursSetTime(input,v.join(':'));},true,true);
}
function hoursFields(weekly={},kind='daily',required=S.me?.role==='owner'){
 const week=Object.fromEntries(hoursDays.map(d=>[d,weekly?.[d]||[]]));
 return `<div id="phase1_hours" data-week="${esc(JSON.stringify(week))}" ${kind==='24h'?'hidden':''}>
 <div class="gt">ساعات کاری داروخانه ${required?"*":"(اختیاری)"}</div><div class="gc hours-picker">
 <div class="hours-heading"><b>روزهای کاری</b><button type="button" class="hours-link" onclick="hoursSelectAll(this)">انتخاب همه</button></div>
 <div class="hours-days" role="group" aria-label="روزهای کاری">${hoursDays.map((d,i)=>`<button type="button" data-pick-day="${d}" aria-label="${workingDayNames[d]}" aria-pressed="false" onclick="hoursToggle(this)">${hoursLetters[i]}</button>`).join('')}</div>
 <p class="mu hours-count" data-hours-count aria-live="polite">۰ روز انتخاب شده</p>
 <div class="hours-time">${hoursTimeField('bulk-start','ساعت شروع')}${hoursTimeField('bulk-end','ساعت پایان')}</div>
 <p class="mu hours-hint">پایان قبل از شروع، یعنی روز بعد.</p>
 <button type="button" class="p wide" onclick="hoursApply(this)">اعمال به روزهای انتخاب‌شده</button></div>
 <div class="gt">خلاصه ساعات کاری هفته</div><div class="gc hours-summary" data-hours-summary>${hoursSummary(week)}</div></div>`;
}
function hoursSummary(week){return hoursDays.map(d=>`<div class="hours-summary-row" data-summary-day="${d}"><b>${workingDayNames[d]}</b><span class="${week[d]?.length?'hours-value':'mu'}">${week[d]?.length?week[d].map(([a,b])=>`<span dir="ltr">${esc(a)} – ${esc(b)}</span>`).join(''):'تعطیل'}</span><button type="button" class="hours-pencil" aria-label="ویرایش ${workingDayNames[d]}" onclick="hoursEdit(this,${d})"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5 4 4M4 20l4.5-1 12-12-3.5-3.5-12 12z"/></svg></button></div>`).join('');}
function hoursState(panel){return JSON.parse(panel.dataset.week);}
function hoursRefresh(panel,week){panel.dataset.week=JSON.stringify(week);panel.querySelector('[data-hours-summary]').innerHTML=hoursSummary(week);}
function hoursSelection(panel){return [...panel.querySelectorAll('[data-pick-day][aria-pressed="true"]')].map(b=>Number(b.dataset.pickDay));}
function hoursCount(panel){const n=hoursSelection(panel).length;panel.querySelector('[data-hours-count]').textContent=pn(n)+' روز انتخاب شده';panel.querySelector('.hours-link').textContent=n===7?'لغو انتخاب همه':'انتخاب همه';}
function hoursToggle(button){button.setAttribute('aria-pressed',button.getAttribute('aria-pressed')!=='true');hoursCount(button.closest('#phase1_hours'));}
function hoursSelectAll(button){const panel=button.closest('#phase1_hours'),select=hoursSelection(panel).length!==7;panel.querySelectorAll('[data-pick-day]').forEach(b=>b.setAttribute('aria-pressed',select));hoursCount(panel);}
function hoursRange(a,b){return /^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(a)&&/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(b)&&a!==b?[a,b==='00:00'?'24:00':b]:null;}
function hoursApply(button){const panel=button.closest('#phase1_hours');if(panel.querySelector('[data-hours-edit]'))return msg('ابتدا ویرایش روز را اعمال یا لغو کنید',1);const days=hoursSelection(panel),start=panel.querySelector('[data-bulk-start]'),end=panel.querySelector('[data-bulk-end]'),range=hoursRange(start.value,end.value);if(!days.length)return msg('حداقل یک روز را انتخاب کنید',1);if(!range)return msg('ساعت شروع و پایان معتبر و متفاوت وارد کنید',1);const week=hoursState(panel);if(days.some(d=>week[d]?.length>1)&&!confirm('بازه‌های قبلی روزهای انتخاب‌شده با یک بازه جایگزین شوند؟'))return;days.forEach(d=>week[d]=[range.slice()]);hoursRefresh(panel,week);hoursSetTime(start,'');hoursSetTime(end,'');panel.querySelectorAll('[data-pick-day]').forEach(b=>b.setAttribute('aria-pressed','false'));hoursCount(panel);msg('ساعات کاری اعمال شد');}
function hoursEdit(button,day){const panel=button.closest('#phase1_hours'),week=hoursState(panel),row=button.closest('[data-summary-day]');if(panel.querySelector('[data-hours-edit]'))return msg('ابتدا ویرایش روز قبلی را اعمال یا لغو کنید',1);const [a,b]=week[day]?.[0]||['',''];row.insertAdjacentHTML('afterend',`<div class="hours-edit" data-hours-edit><b>ویرایش ${workingDayNames[day]}</b>${week[day]?.length>1?'<p class="mu">با ذخیره، بازه‌های قبلی این روز با یک بازه جایگزین می‌شوند.</p>':''}<div class="hours-time">${hoursTimeField('edit-start','ساعت شروع',a)}${hoursTimeField('edit-end','ساعت پایان',b)}</div><div class="hours-actions"><button type="button" class="p" onclick="hoursSaveDay(this,${day},false)">اعمال</button><button type="button" onclick="hoursSaveDay(this,${day},true)">تعطیل</button><button type="button" class="hours-link" onclick="this.closest('[data-hours-edit]').remove()">انصراف</button></div></div>`);}
function hoursSaveDay(button,day,closed){const panel=button.closest('#phase1_hours'),edit=button.closest('[data-hours-edit]'),week=hoursState(panel),range=closed?null:hoursRange(edit.querySelector('[data-edit-start]').value,edit.querySelector('[data-edit-end]').value);if(!closed&&!range)return msg('ساعت شروع و پایان معتبر و متفاوت وارد کنید',1);week[day]=closed?[]:[range];hoursRefresh(panel,week);}
function getPhase1Hours(kind){if(kind==='24h')return {};const panel=$('#phase1_hours');if(!panel)return undefined;if(panel.querySelector('[data-hours-edit]')||panel.querySelector('[data-bulk-start]').value||panel.querySelector('[data-bulk-end]').value)return undefined;const week=hoursState(panel);return Object.values(week).some(r=>r.length)?week:null;}
function togglePhase1Hours(kind){const panel=$('#phase1_hours');if(panel)panel.hidden=kind==='24h';}
async function phase1SavePh(prefix,id=null){
 const n=$(prefix==='np'?'#np':'#ep_n').value.trim(),kind=prefix==='np'?S.npk:S.epk,raw=$('#'+prefix+'_hr').value.trim(),rate=raw?hourlyRateField($('#'+prefix+'_hr')):null,v=locVals(prefix),required=id?!!membershipPh(id)?.owner_id:S.me.role==='owner';
 if(!n||!kind||!v)return msg('نام و نوع داروخانه را وارد کنید',1);
 if((required&&rate===null)||(rate!==null&&(!Number.isSafeInteger(rate)||rate<1||rate>1000000000000)))return msg('نرخ پایه معتبر را وارد کنید',1);
 const hours=getPhase1Hours(kind);if(hours===undefined||(required&&hours===null))return msg('ساعات فعالیت را تکمیل و تغییرات را اعمال کنید',1);
 if(id&&S.privateNotes===null)return msg('یادداشت‌های شخصی بارگذاری نشده‌اند؛ دوباره تلاش کنید',1);
 const button=$('#phase1_save');if(!button||button.disabled)return;button.disabled=true;
 try{const r=await sb.rpc('phase1_save_pharmacy',{p_pharmacy:id,p_name:n,p_kind:kind,p_weekly:hours,p_rate:rate,p_note:$('#phase1_note').value,p_color:id?phCol(id):(S.npc||phDef()),...v});if(r.error)return fail(r.error);
 if(!id)S.cur=r.data;closeSheet(1);await loadMs();home();msg('اطلاعات داروخانه ذخیره شد');
 }catch(e){fail(e)}finally{button.disabled=false;}
}
async function newPh(){return phase1SavePh('np');}
function openPrivateNote(id){
 if(S.privateNotes===null)return msg('یادداشت بارگذاری نشده است؛ دوباره تلاش کنید',1);
 openSheet('یادداشت شخصی',pharmacyNoteField('private_note',S.privateNotes?.[id]||'')+`<button class="p wide" onclick="savePrivateNote('${id}',this)">ذخیره</button>`);
}
async function savePrivateNote(id,button){button.disabled=true;try{let r=await sb.rpc('set_my_pharmacy_note',{p_pharmacy:id,p_note:$('#private_note').value});if(r.error)return fail(r.error);S.privateNotes=S.privateNotes||{};S.privateNotes[id]=$('#private_note').value;closeSheet(1);msg('یادداشت ذخیره شد');}finally{button.disabled=false}}
function normalizeInviteCode(value){return String(value??'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s\-–—\u200e\u200f]/g,'').toUpperCase()}
function validInviteCode(value){return /^(?:[2-9A-HJ-NP-Z]{16}|[0-9A-F]{32})$/.test(value)}
function inviteGroups(value){return value.match(/.{1,4}/g)||[]}
async function joinPh(){const c=normalizeInviteCode($('#ic').value);if(!c)return msg('کد را وارد کنید',1);if(!validInviteCode(c))return msg('کد دعوت معتبر را وارد کنید.',1);
 let r;if(S.me.role==='owner'){const rate=hourlyRateField($('#join_hr')),kind=S.npk,hours=getPhase1Hours(kind);if(!kind||!Number.isSafeInteger(rate)||rate<1||rate>1000000000000||!hours)return msg('نوع، نرخ پایه و ساعات کاری را تکمیل کنید',1);r=await sb.rpc('accept_owner_invite',{p_code:c,p_rate:rate,p_kind:kind,p_weekly:hours});}else r=await sb.rpc('accept_invite',{p_code:c});if(r.error)return r.error.message==='invalid_invite'?msg('کد دعوت معتبر نیست، منقضی شده یا قبلاً استفاده شده است.',1):fail(r.error);S.cur=r.data;closeSheet(1);await loadMs();home();window.scrollTo(0,0);msg(S.me.role==='owner'?'به داروخانه پیوستید؛ نرخ توافقی همکاری را تنظیم کنید':'به داروخانه پیوستید')}
function mkInv(){const role=$('#ir').value;if(role==='owner')return askYes('دعوت مؤسس','با پذیرش دعوت، دفتر مشترک جداگانه ساخته می‌شود؛ سوابق دفتر شخصی بدون انتخاب و توافق منتقل نمی‌شوند.','ساخت دعوت',()=>mkInv2(role));return mkInv2(role)}
async function mkInv2(role){
 const panel=$('#invo'),uid=S.me?.id,pharmacy=S.cur;
 if(!panel||panel.dataset.busy||!uid||!pharmacy)return;
 panel.dataset.busy='1';
 try{
  const r=await sb.rpc('create_invite',{p_pharmacy:pharmacy,p_role:role});
  if(!panel.isConnected||S.me?.id!==uid||S.cur!==pharmacy||$('#ir')?.value!==role)return;
  if(r.error)return fail(r.error);
  const code=normalizeInviteCode(r.data);
  if(!validInviteCode(code))return msg('کد دعوت قابل نمایش نیست. دوباره تلاش کنید.',1);
  panel.innerHTML='<div class="invite-result"><div class="invite-result-title">کد دعوت آماده است</div><div class="invite-code latin" dir="ltr" aria-label="'+esc(code)+'">'+inviteGroups(code).map(group=>'<span>'+esc(group)+'</span>').join('')+'</div><button type="button" class="p wide invite-copy">کپی کد دعوت</button><div class="invite-meta mu"><span>۷ روز اعتبار</span><span aria-hidden="true">·</span><span>یک‌بار مصرف</span></div></div>';
  panel.querySelector('.invite-copy').onclick=function(){cpCode(this,code)};
 }finally{delete panel.dataset.busy}
}
// ---------- ثبت شیفت ----------
function shiftFormOld(){const[y,mo,d]=tj(),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,i]);
 return `<div class="card"><h2>ثبت شیفت</h2><div class="fm">
 <label>نوع ثبت<select id="f_k"><option value="done">شیفت انجام‌شده</option><option value="plan">برنامه‌ی شیفت آینده</option></select></label>
 <label>تاریخ شمسی<div class="dt" id="f_d"><select>${opt(ys,y)}</select><select>${opt(MN.map((n,i)=>[i+1,n]),mo)}</select><select>${opt([...Array(31)].map((_,i)=>[i+1,i+1]),d)}</select></div></label>
 <label>ساعت شروع<input type="time" id="f_s" value="16:00" oninput="prev()"></label>
 <label>ساعت پایان<input type="time" id="f_e" value="00:00" oninput="prev()"></label>
 <label>مبلغ (${RL()})<div class="dt"><select id="f_m" onchange="prev()" style="flex:0 0 42%"><option value="total">مبلغ کل شیفت</option><option value="hourly">نرخ هر ساعت</option></select><input id="f_r" inputmode="numeric" oninput="this.value=this.value?fmtN(num(this.value)):'';prev()" style="flex:1;min-width:0"></div></label>
 <label>جایگزین (فقط اگر خودتان نرفتید)<input id="f_o" placeholder="نام فردی که به‌جای شما رفته"><small class="mu" style="font-size:12px">با ذخیره، نامش به «تسویه با جایگزین‌ها» در مالی اضافه می‌شود و مبلغ شیفت به‌عنوان بستانکاری او ثبت می‌شود (فقط خودتان می‌بینید).</small></label>
 <label>توضیحات<input id="f_n"></label></div>
 <div class="pv" id="pv"></div><button class="p" onclick="saveShift(this)">ذخیره شیفت</button></div>`}
const hrs=(s,e)=>{if(!s||!e)return 0;const[a,b]=s.split(':').map(Number),[c,d]=e.split(':').map(Number);let x=a*60+b,y=c*60+d;if(y<=x)y+=1440;return Math.round((y-x)/60*100)/100};
// قانون مبلغ: نرخ ساعتی کمتر از ۱۰۰۰ و مبلغ کل کمتر از ۱۰۰٬۰۰۰ یعنی «هزار تومان» (۴۵۰ ساعتی = ۴۵۰ هزار تومان؛ ۴۶۰۰ کل = ۴٬۶۰۰٬۰۰۰ تومان)؛ عدد بزرگ‌تر دست‌نخورده می‌ماند
function rateI(raw,mode){const n=num(raw),lim=mode=='hourly'?1000:100000;return n>0&&n<lim?n*10000:n*K()}
function shiftManualRate(raw,mode,editing){
 if(editing&&mode===editing.rate_mode){const original=Number(mode==="total"?editing.amount:editing.rate);if(num(raw)===num(dvr(original)))return original;}
 return rateI(raw,mode);
}
function shiftFormDate(){
 const [y,m,d]=[...document.querySelectorAll('#f_d select')].map(e=>Number(e.value));
 const [gy,gm,gd]=j2g(y,m,d);
 return {jalali:`${y}/${pad(m)}/${pad(d)}`,gregorian:`${gy}-${pad(gm)}-${pad(gd)}`};
}
function shiftFormPharmacy(){return $('#f_pharmacy')?.value||null}
function shiftPharmacyChanged(){
 const rate=phRate(shiftFormPharmacy(),shiftFormDate().gregorian);
 $('#f_r').value=rate?fmtN(dvr(rate)):'';
 fmGo(rate?'hourly':'total');
}
function prev(){
 const start=$('#f_s').value,end=$('#f_e').value,date=shiftFormDate().gregorian;
 const editing=ownEditableShift($('#f_edit_id')?.value);
 const pharmacy=shiftFormPharmacy(),locked=phLock(pharmacy,date),rate=locked?editShiftRate(editing,pharmacy,date):0;
 $('#f_locked').hidden=!locked;
 $('#f_manual').hidden=locked;
 $('#f_hourly_rate').textContent=rate?fmt(rate)+' '+RL():(locked?'منتظر تعیین نرخ توافقی توسط مؤسس':'');
 $('#f_hours_warning').hidden=!shiftOutsideHours(pharmacy,date,start,end);
 if(locked&&!rate){$('#pv').textContent='برای این تاریخ نرخ توافقی ثبت نشده است.';return;}
 const h=hrs(start,end),mode=rate?'hourly':$('#f_m').value,r=rate||shiftManualRate($('#f_r').value,mode,editing),t=mode==='total';
 $('#pv').innerHTML=`مدت: <b>${fh(h)}</b> — ${t?'':`نرخ ساعتی: <b>${fmt(r)} ${RL()}</b> — `}مبلغ شیفت: <b>${fmt(t?r:h*r)} ${RL()}</b>`;
}
const TEHRAN='Asia/Tehran';
const shiftClock=new Intl.DateTimeFormat('en-CA',{timeZone:TEHRAN,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function tehranMinute(now=new Date()){
 const parts=Object.fromEntries(shiftClock.formatToParts(now).map(({type,value})=>[type,value]));
 return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}
const shiftMinute=(date,start)=>`${date}T${String(start).slice(0,5)}`;
const SHIFT_DAY_MS=86400000;
function shiftInterval(shift){
 const start=Date.parse(shiftMinute(shift.shift_gdate,shift.start_time)+'Z');
 const end=Date.parse(shiftMinute(shift.shift_gdate,shift.end_time)+'Z');
 return {start,end:end+(end<=start?SHIFT_DAY_MS:0)};
}
const intervalsOverlap=(a,b)=>a.start<b.end&&b.start<a.end;
const shiftDateOffset=(date,days)=>new Date(Date.parse(date+'T00:00Z')+days*SHIFT_DAY_MS).toISOString().slice(0,10);
async function existingShiftIntervals(drafts){
 const days=drafts.map(s=>s.shift_gdate).sort();
 const result=await fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,shift_gdate,start_time,end_time')
  .eq('pharmacist_id',S.me.id).in('status',['planned','pending','confirmed'])
  .gte('shift_gdate',shiftDateOffset(days[0],-1)).lte('shift_gdate',shiftDateOffset(days.at(-1),1)).order('id'));
 if(result.error)throw result.error;
 return result.data.map(s=>({...s,...shiftInterval(s)}));
}
function confirmShiftWarning(message,title='هم‌پوشانی شیفت‌ها',label='ثبت با وجود هم‌پوشانی'){
 return new Promise(resolve=>{
  const sheet=openSheet(title,`<p class="mu" style="margin:0 6px 14px;line-height:1.9">${message}</p><button type="button" class="p wide">${label}</button>`,3);
  sheet.onSheetClose=()=>resolve(false);
  sheet.querySelector('.shc button').onclick=()=>{
   resolve(true);
   closeSheet(3);
  };
 });
}


// Read-only, bounded account-scoped history; no tokens, notes, bank details or other personal identifiers.
const offlineHistoryKey=uid=>'ps_offline_history_v1:'+uid;
const offlineHistoryTTL=24*60*60*1000;
function readOfflineHistory(uid){
 try{const v=JSON.parse(localStorage.getItem(offlineHistoryKey(uid))||'null');
 if(!v||v.uid!==uid||!Array.isArray(v.pharmacies))return [];
 const now=Date.now();return v.pharmacies.filter(p=>Number.isFinite(p.at)&&p.at<=now&&now-p.at<=offlineHistoryTTL&&Array.isArray(p.shifts)&&Array.isArray(p.payments));}catch(_){return []}
}
function clearOfflineHistory(uid){if(uid)try{localStorage.removeItem(offlineHistoryKey(uid));localStorage.removeItem('ps_private_snapshot:'+uid);localStorage.removeItem('ps_offline_app_v2:'+uid)}catch(_){}}
function pruneOfflineHistory(uid,ids){
 try{localStorage.setItem(offlineHistoryKey(uid),JSON.stringify({uid,pharmacies:readOfflineHistory(uid).filter(p=>ids.includes(p.id))}));}catch(_){}
}
function saveOfflineHistory(uid,pid,shifts,payments){
 if(S.me?.id!==uid||S.cur!==pid||S.offlineOnly)return;
 const member=S.ms.find(m=>m.pharmacy_id===pid);if(!member)return;
 const fields=(r,keys)=>Object.fromEntries(keys.map(k=>[k,r[k]]));
 const row={id:pid,name:member.pharmacies.name,at:Date.now(),shifts:shifts.slice(0,200).map(r=>fields(r,['shift_date','start_time','end_time','amount','status'])),payments:payments.slice(0,200).map(r=>fields(r,['paid_date','amount','status']))};
 try{localStorage.setItem(offlineHistoryKey(uid),JSON.stringify({uid,pharmacies:[row,...readOfflineHistory(uid).filter(p=>p.id!==pid)].slice(0,12)}))}catch(_){}
}
function offlineHistoryMarkup(uid){
 const rows=readOfflineHistory(uid),status=v=>({confirmed:'تأییدشده',pending:'در انتظار تأیید',planned:'برنامه‌ریزی‌شده',voided:'ابطال‌شده',rejected:'ردشده'})[v]||'نامشخص';
 if(!rows.length)return '<div class="card mu">سوابق محلی در دسترس نیست.</div>';
 return '<div class="gt">آخرین سوابق ذخیره‌شده</div>'+rows.map(p=>`<div class="card"><b>${esc(p.name)}</b><p class="mu">آخرین دریافت: ${esc(new Date(p.at).toLocaleString('fa-IR'))} · فقط مشاهده</p><details><summary>شیفت‌ها (${pn(p.shifts.length)})</summary>${p.shifts.map(r=>`<p>${esc(r.shift_date)} · ${esc(String(r.start_time||'').slice(0,5))} تا ${esc(String(r.end_time||'').slice(0,5))} · ${esc(status(r.status))} · ${r.amount==null?'—':fmt(Number(r.amount))+' '+RL()}</p>`).join('')||'<p class="mu">بدون سابقه ذخیره‌شده</p>'}</details><details><summary>پرداخت‌ها (${pn(p.payments.length)})</summary>${p.payments.map(r=>`<p>${esc(r.paid_date)} · ${esc(status(r.status))} · ${r.amount==null?'—':fmt(Number(r.amount))+' '+RL()}</p>`).join('')||'<p class="mu">بدون سابقه ذخیره‌شده</p>'}</details></div>`).join('');
}
// Private, local-first create queue. Never stores authentication tokens.
const privateQueuePrefix=uid=>'ps_private_shift_v1:'+uid+':';
function privateQueue(uid=S.me?.id){
 if(!uid)return [];
 const prefix=privateQueuePrefix(uid),out=[];
 for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(!key?.startsWith(prefix))continue;try{const row=JSON.parse(localStorage.getItem(key));if(row?.id&&row.draft)out.push({...row,key});}catch(_){}}
 return out.sort((a,b)=>a.created-b.created);
}
let offlineBootUser=null,offlineRetryBusy=false,offlineFormDirty=false,activeOfflineSessionUser=null;
function enterOfflineIfSafe(){const user=activeOfflineSessionUser;if(!navigator.onLine&&offlineEventTimer===undefined&&user&&S.me?.id===user.id&&['pharmacist','owner'].includes(S.me.role)&&!S.offlineOnly&&!uiBusy())return openOfflinePrivateMode(user);return false;}
function openOfflinePrivateMode(user){
 if(S.offlineOnly&&S.me?.id===user.id){offlineBootUser=user;connectionBanner('offline');return true;}
 if(!restoreOfflineAppSnapshot(user))return false;
 connectionBanner('offline');home();return true;
}
async function retryOfflineConnection(manual=false){
 if(!S.offlineOnly||!offlineBootUser||offlineRetryBusy)return;
 if(offlineFormDirty||document.querySelector?.('#f_edit_id')){if(navigator.onLine)connectionBanner('draft');if(manual)msg('ابتدا شیفت در حال ورود را ذخیره کنید.',1);return;}
 if(!navigator.onLine){if(manual)msg('اتصال اینترنت برقرار نیست.',1);return;}
 const user=offlineBootUser,uid=user.id,signal=authBootController?.signal;
 if(S.me?.id!==uid||signal?.aborted)return;
 offlineRetryBusy=true;if(typeof offlineTransportBlocked!=='undefined')offlineTransportBlocked=false;
 try{await boot(user,undefined,signal);if(manual&&S.offlineOnly&&S.me?.id===uid)msg('هنوز دسترسی به سرور برقرار نیست. اطلاعات محلی محفوظ است.',1);}
 catch(error){if(S.me?.id===uid&&!signal?.aborted){restoreOfflineAppSnapshot(user);home();if(manual)msg('هنوز دسترسی به سرور برقرار نیست.',1);}}
 finally{offlineRetryBusy=false;if(typeof offlineTransportBlocked!=='undefined')offlineTransportBlocked=!!S.offlineOnly;if(S.offlineOnly)connectionBanner('offline');}
}
// Cache only rendering data, never credentials, bank/contact data, free-text notes or avatar tokens.
const offlineAppKey=uid=>'ps_offline_app_v2:'+uid;
const offlineFields=new Set(('id user_id pharmacy_id owner_id created_by pharmacist_id pharmacist_name name full_name username role setup_done ended_at started_at kind hourly_rate base_hourly_rate rate effective_on membership_rate_periods pharmacy_rate_periods pharmacy_hours weekly day start end open close from until shift_id shift_date shift_gdate start_time end_time hours amount status rate_mode uses_pharmacy_rate substitute_name paid_date paid_confirmed paid_pending paid_amount financial_voided incoming planning planning_state completion_state financial_mode calendar_key pharmacy_name occurrence_id responsible_user_id starts_at ends_at source_pharmacy_id source_shift_id shared_pharmacy_id opening can_decide state requested_by ph d a h t st en sub n count year month date color pharmacies read_at ref_id amt confirmed pending planned unaccepted membership_id payment_id linked_user_id substitute_id substitute_user_id financial_status payment_status history_visible_from linked pharmacist_name owner_name accepted_at confirmed_at created_at updated_at').split(' '));
function offlineSafe(value,depth=0){
 if(value==null||typeof value==='boolean'||typeof value==='number'||typeof value==='string')return value;
 if(depth>8)return null;
 if(Array.isArray(value)){if(value.length>5000)throw Error('Offline cache limit');return value.map(v=>offlineSafe(v,depth+1));}
 if(typeof value!=='object')return null;
 const result={};for(const [k,v] of Object.entries(value))if(offlineFields.has(k)||/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(k)||/^[0-6]$/.test(k))result[k]=offlineSafe(v,depth+1);
 return result;
}
const offlineCommonArrays=['ms','inc','incS','hrs','sub','ent','cr','subShiftHistory','subCorrections','planningCalendar','planningUpcoming','calAll','nt'];
const offlinePharmacyArrays=['shifts','plan','pay','ci','historyRequests','scheduleMatches'];
function readOfflineAppSnapshot(uid){
 try{const v=JSON.parse(localStorage.getItem(offlineAppKey(uid))||'null');if(!v||v.uid!==uid||v.common?.me?.id!==uid||!['owner','pharmacist'].includes(v.common.me.role)||!Number.isFinite(v.at)||v.at>Date.now()||Date.now()-v.at>offlineHistoryTTL||!Array.isArray(v.common.ms))return null;return v;}catch(_){return null;}
}
function saveOfflineAppSnapshot(uid){
 if(!uid||S.me?.id!==uid||S.termsAccess?.uid!==uid||S.termsAccess.version!==TERMS_VERSION||S.offlineOnly||!navigator.onLine||S.offlineReadyPh!==S.cur||S.loadedPh!==S.cur||!S.upd)return false;
 try{
  const old=readOfflineAppSnapshot(uid),common={me:offlineSafe(S.me),cur:S.cur,pg:['home','sh','fin','rep','q','pay'].includes(S.pg)?S.pg:'home'};
  for(const k of offlineCommonArrays)common[k]=offlineSafe(S[k]||[]);
  for(const k of ['calBal','pcol','pc'])common[k]=offlineSafe(S[k]||{});
  const current={at:S.upd.getTime(),bal:offlineSafe(S.bal||{}),historyLedger:S.historyLedger===null?null:offlineSafe(S.historyLedger||[]),projection:offlineSafe(S.offlineProjectionData||null),mb:offlineSafe(MB||[])};
  for(const k of offlinePharmacyArrays)current[k]=offlineSafe(S[k]||[]);
  const allowed=new Set(common.ms.map(m=>m.pharmacy_id)),pharmacies={};for(const [id,v] of Object.entries(old?.pharmacies||{}))if(allowed.has(id)&&Date.now()-v.at<=offlineHistoryTTL)pharmacies[id]=v;
  if(S.cur)pharmacies[S.cur]=current;
  const value=JSON.stringify({uid,termsVersion:TERMS_VERSION,at:S.upd.getTime(),common,current,pharmacies});
  if(value.length>3500000)return false;localStorage.setItem(offlineAppKey(uid),value);return true;
 }catch(_){return false;}
}
let offlinePrefetchUid=null,offlinePrefetchAt=0;
async function prefetchOfflinePharmacies(uid){
 if(!uid||S.me?.id!==uid||S.offlineOnly||!navigator.onLine||offlinePrefetchUid===uid&&Date.now()-offlinePrefetchAt<300000)return;
 offlinePrefetchUid=uid;offlinePrefetchAt=Date.now();
 const members=S.ms.filter(m=>!m.ended_at&&m.pharmacy_id!==S.cur).slice(0,12);
 for(const member of members){
  if(S.me?.id!==uid||S.offlineOnly||!navigator.onLine)return;
  const pid=member.pharmacy_id;
  try{
   const cached=readOfflineAppSnapshot(uid);if(!cached)return;
   if(cached.pharmacies?.[pid]&&Date.now()-cached.pharmacies[pid].at<300000)continue;
   const [r,b,p,ci,ledger,memberships]=await Promise.all([
    fetchAll(()=>sb.from('shifts').select('*').eq('pharmacy_id',pid).order('shift_gdate',{ascending:false}).order('start_time',{ascending:false}).order('id')),
    fetchAll(()=>sb.from('shift_balances').select('*').eq('pharmacy_id',pid).order('shift_id')),
    fetchAll(()=>sb.from('payments').select('*').eq('pharmacy_id',pid).order('created_at',{ascending:false}).order('id')),
    sb.from('shift_checkins').select('*').eq('pharmacy_id',pid).order('at',{ascending:false}).limit(60),
    sb.rpc('phase1_history_ledger',{p_pharmacy:pid}),
    sb.from('memberships').select('id,user_id,role,started_at,ended_at,history_visible_from,membership_rate_periods(effective_on,hourly_rate)').eq('pharmacy_id',pid).order('started_at')
   ]);
   if([r,b,p,ci,ledger,memberships].some(x=>x.error)||S.me?.id!==uid||S.offlineOnly||!navigator.onLine)continue;
   let requests=[],matches=[];
   if(member.pharmacies.owner_id){const [a,z]=await Promise.all([sb.rpc('planning_history_import_cards',{p_shared:pid}),sb.rpc('planning_schedule_match_cards',{p_shared:pid})]);if(a.error||z.error)continue;requests=a.data;matches=z.data;}
   const names=memberships.data.length?await sb.from('profiles').select('id,full_name').in('id',memberships.data.map(m=>m.user_id)):{data:[]};
   if(names.error||S.me?.id!==uid||S.offlineOnly||!navigator.onLine||!S.ms.some(x=>x.pharmacy_id===pid&&!x.ended_at))continue;
   const latest=readOfflineAppSnapshot(uid);if(!latest||!latest.common.ms.some(x=>x.pharmacy_id===pid))continue;
   if(latest.common.cur===pid||latest.pharmacies?.[pid]?.at>Date.now()-300000)continue;
   const nameMap=new Map(names.data.map(x=>[x.id,x.full_name])),balance=Object.fromEntries(b.data.map(x=>[x.shift_id,x]));
   latest.pharmacies[pid]={at:Date.now(),shifts:offlineSafe(r.data.filter(x=>x.status!=='planned')),plan:offlineSafe(r.data.filter(x=>x.status==='planned')),pay:offlineSafe(p.data),ci:offlineSafe(ci.data),bal:offlineSafe(balance),historyLedger:offlineSafe(ledger.data),historyRequests:offlineSafe(requests),scheduleMatches:offlineSafe(matches),mb:offlineSafe(memberships.data.map(x=>({...x,name:nameMap.get(x.user_id)||'—'})))};
   const value=JSON.stringify(latest);if(value.length<=3500000)localStorage.setItem(offlineAppKey(uid),value);
  }catch(_){/* Keep last complete view; no partial pharmacy data enters the snapshot. */}
 }
}
function restoreOfflineAppSnapshot(user,pid){
 const cache=readOfflineAppSnapshot(user.id);if(cache?.termsVersion!==TERMS_VERSION)return false;
 const c=cache.common,chosen=pid||c.cur,ph=cache.pharmacies?.[chosen]||(chosen===c.cur?cache.current:null);
 if(chosen&&(!c.ms.some(m=>m.pharmacy_id===chosen)||!ph||Date.now()-ph.at>offlineHistoryTTL))return false;
 const state={...c,termsAccess:{uid:user.id,version:TERMS_VERSION},cur:chosen,loadedPh:chosen,offlineReadyPh:null,offlineOnly:true,me:c.me,pg:S.pg&&['home','sh','fin','rep','q','pay'].includes(S.pg)?S.pg:c.pg,det:{},contact:{},dets:{},voidRequests:null,notifReady:false};
 for(const k of offlinePharmacyArrays)state[k]=ph?.[k]||[];
 state.offlineProjectionData=ph?.projection||null;state.bal=ph?.bal||{};state.historyLedger=ph?.historyLedger??null;state.upd=ph?.at?new Date(ph.at):null;
 // A saved cross-pharmacy calendar must not double-count the selected pharmacy.
 state.calAll=[...(c.calAll||[]),...(cache.current?.shifts||[]),...(cache.current?.plan||[])].filter((r,i,a)=>r.pharmacy_id!==chosen&&a.findIndex(x=>x.id===r.id)===i);
 state.calBal={...c.calBal,...cache.current?.bal};state.email=user.email||'';MB=ph?.mb||[];S=state;offlineBootUser=user;if(typeof offlineTransportBlocked!=='undefined')offlineTransportBlocked=true;return true;
}
function offlineActionAllowed(action){
 const a=String(action||'').trim();
 return /^(?:goPg\(['"](?:home|sh|fin|rep|q|pay|pf)['"](?:,['"]\w*['"])?\)|S\.pfp=null;goPg\('pf'\)|calMove\(-?1\)|calPick\(\d+\)|calTog\('[^']+'\)|calShowAll\(\)|setU\('[rt]'\)|shiftKindGo\('[^']+'\)|ftGo\('[^']+'\)|repKindGo\('[^']+'\)|repUpd\(\)|pickD\('r_[ft]'\)|pickOpt\('(?:ph_s|r_p)'[^)]*\)|selectActivePharmacy\(this\.value\)|openShift\(\)|saveShift\(this\)|retryPrivateShift\('[^']+'\)|refreshAll\(\)|openShiftFilter\(this\)|pfBack\(\))$/.test(a);
}
function markOfflineControls(){
 if(!S.offlineOnly&&!navigator.onLine)return;
 if(!S.offlineOnly)return;
 for(const el of document.querySelectorAll('#app [onclick]')){
  const action=el.getAttribute('onclick')||'';
  if(!offlineActionAllowed(action)||(/^openShift|^saveShift/.test(action)&&!offlinePrivateAuthoring())){el.setAttribute('aria-disabled','true');el.dataset.offlineUnavailable='1';}
 }
}
function offlinePrivateAuthoring(){return !!(S.me?.role==='pharmacist'&&curM()&&!curM().ended_at&&!curP()?.owner_id&&S.cur);}
function offlineGuardEvent(event){
 if(!S.me||(!S.offlineOnly&&navigator.onLine&&!offlineRetryBusy))return;
 const target=event.target;if(!target?.closest)return;
 if(event.type==='change'&&target.matches?.('#ph_s,#r_p,#r_f select,#r_t select'))return;
 const actionEl=target.closest('[onclick],[onchange],button,a[href],input,select,textarea,[role=button]');
 if(!actionEl)return;
 const action=actionEl.getAttribute(event.type==='change'?'onchange':'onclick')||'';
 // Original single-shift sheet and its local date/time pickers; no other sheet may write.
 const sheet=target.closest('.shw'),localSheet=!!document.querySelector('#f_edit_id')&&!!document.querySelector('#f_s')&&offlinePrivateAuthoring()&&['sh1','sh2'].includes(sheet?.id);
 if(localSheet&&sheet&&!/subTg|openSub|logout|confirm|payment/i.test(action)&&!target.closest('#x_sub,#t_sub'))return;
 if(offlineActionAllowed(action)&&(!/^openShift|^saveShift/.test(action)||offlinePrivateAuthoring()))return;
 if(target.closest('.shx,.shb')||target.closest('[data-offline-local-sheet]')||target.closest('[data-filter-option]')||target.closest('details,summary')&&!action)return;
 event.preventDefault();event.stopImmediatePropagation();if(event.type==='click')msg('برای این عملیات به اینترنت متصل شوید.',1);
}
function enqueuePrivateShift(draft){
 const uid=S.me.id,id=crypto.randomUUID(),key=privateQueuePrefix(uid)+id;
 if(!uid||!S.ms.some(m=>m.pharmacy_id===draft.p_pharmacy&&!m.ended_at&&!m.pharmacies.owner_id))throw Error('private membership required');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(draft.p_gdate)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.p_start)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.p_end)||!['hourly','total'].includes(draft.mode)||!Number.isSafeInteger(draft.value)||draft.value<=0)throw Error('invalid draft');
 const row={id,draft,created:Date.now(),state:'waiting'};
 localStorage.setItem(key,JSON.stringify(row));return row;
}
function pickReconciliationSource(){
 const select=$('#recon_source');if(!select)return;
 const sheet=openSheet('دفتر شخصی','<div class="gc">'+[...select.options].map(o=>orow(o,select)).join('')+'</div>',2);
 sheet.querySelectorAll('[data-v]').forEach(r=>r.onclick=()=>{select.value=r.dataset.v;select.dispatchEvent(new Event('change'));closeSheet(2);});
}
function openReconciliationPreview(){
 const shared=S.cur,personal=S.ms.filter(m=>!m.ended_at&&!m.pharmacies.owner_id);
 if(!personal.length)return msg('دفتر شخصی فعالی وجود ندارد',1);
 const box=openSheet('پیش‌نمایش تطبیق سوابق',`<div class="recon-preview"><div class="gc"><div class="srow"><span>دفتر شخصی</span><select id="recon_source" hidden>${personal.map(m=>`<option value="${esc(m.pharmacy_id)}">${esc(m.pharmacies.name)}</option>`).join('')}</select><button class="clean-row recon-select" type="button" onclick="pickReconciliationSource()"><span id="recon_name">${esc(personal[0].pharmacies.name)}</span><span class="row-chevron">${uiChevron()}</span></button></div></div><p class="mu">فقط ماندهٔ مورد توافق پس از تأیید مؤسس منتقل می‌شود. کارکرد و پرداخت‌های قبلی حفظ می‌شوند.</p><button class="p wide" id="recon_load">مقایسه</button><div id="recon_result"></div></div>`);
 box.querySelector('#recon_source').onchange=function(){box.querySelector('#recon_name').textContent=this.selectedOptions[0]?.textContent||'';};
 box.querySelector('#recon_load').onclick=async function(){
  const uid=S.me.id,source=box.querySelector('#recon_source').value,target=box.querySelector('#recon_result');this.disabled=true;target.textContent='در حال مقایسه…';
  try{const [history,matches]=await Promise.all([sb.rpc('planning_history_import_candidates',{p_source:source,p_shared:shared}),sb.rpc('planning_preview_schedule_matches',{p_source:source,p_shared:shared})]);
  if(history.error||matches.error)throw history.error||matches.error;
  if(!box.isConnected||S.me?.id!==uid)return;
  const rows=history.data||[],pairs=matches.data||[];
  const groups=new Map();for(const x of rows){const key=fd(x.ends_at).split('/').slice(0,2).join('/');if(!groups.has(key))groups.set(key,[]);groups.get(key).push(x);}
  const total=rows.reduce((sum,x)=>sum+Number(x.balance),0);
  target.innerHTML=`<h3>سوابق واجد شرایط</h3><div class="gc recon-totals"><span class="mu">ماندهٔ قابل بررسی</span><b>${fmt(total)} ${RL()}</b></div>${rows.length?`<div class="recon-selection-head"><span id="recon_count" aria-live="polite">۰ سابقه انتخاب‌شده</span><button type="button" class="chipb" id="recon_all">انتخاب همه</button></div>${[...groups].map(([month,items])=>`<div class="recon-month mu">${esc(month)}</div>${items.map(x=>`<label class="batch-slot-card recon-history-card"><span class="recon-card-main"><b>${esc(fd(x.ends_at))}</b><small>پرداخت‌شده: ${fmt(Number(x.paid))} ${RL()}</small><small>مانده: ${fmt(Number(x.balance))} ${RL()}</small></span><span class="recon-card-amount"><b>${fmt(Number(x.amount))}</b><small>${RL()}</small></span><input type="checkbox" name="history_choice" value="${esc(x.id)}"></label>`).join('')}`).join('')}<div class="gc recon-totals"><span class="mu">ماندهٔ انتخاب‌شده</span><b id="recon_selected_balance">۰ ${RL()}</b></div><button type="button" class="p wide" id="recon_submit" disabled>ارسال سوابق انتخاب‌شده</button>`:'<p class="gc recon-empty mu">سابقهٔ واجد شرایطی یافت نشد.</p>'}<h3>نوبت‌های مشابه</h3>${pairs.map((x,i)=>`<div class="gc recon-match"><p>شخصی: ${esc(fd(x.personal_start))} · ${esc(new Date(x.personal_start).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran'}))}</p><p>مشترک: ${esc(fd(x.shared_start))} · ${esc(new Date(x.shared_start).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran'}))}</p><button type="button" class="p wide" data-match-index="${i}">انتخاب نوبت مشترک و ارسال درخواست</button></div>`).join('')||'<p class="gc recon-empty mu">نوبت مشابهی در زیرساخت جدید یافت نشد.</p>'}`;
  const checks=[...target.querySelectorAll('input[name=history_choice]')],allButton=target.querySelector('#recon_all');
  const updateSelection=()=>{const ids=new Set(checks.filter(c=>c.checked).map(c=>c.value));target.querySelector('#recon_count').textContent=pn(ids.size)+' سابقه انتخاب‌شده';target.querySelector('#recon_selected_balance').textContent=fmt(rows.filter(x=>ids.has(String(x.id))).reduce((sum,x)=>sum+Number(x.balance),0))+' '+RL();target.querySelector('#recon_submit').disabled=!ids.size;allButton.textContent=ids.size===checks.length?'لغو انتخاب همه':'انتخاب همه';};
  if(allButton){checks.forEach(c=>c.onchange=updateSelection);allButton.onclick=()=>{const value=!checks.every(c=>c.checked);checks.forEach(c=>c.checked=value);updateSelection();};updateSelection();}
  target.querySelectorAll('[data-match-index]').forEach(b=>b.onclick=()=>{const x=pairs[Number(b.dataset.matchIndex)];askYes('تطبیق نوبت','پس از پذیرش مؤسس، نوبت مشترک حفظ می‌شود.','ارسال',async()=>{const r=await sb.rpc('planning_propose_schedule_match',{p_personal:x.personal_id,p_shared:x.shared_id,p_personal_version:x.personal_version,p_shared_version:x.shared_version});if(r.error)return fail(r.error);closeSheet(1);await loadShifts();home();msg('درخواست تطبیق برنامه ارسال شد');});});
  const submit=target.querySelector('#recon_submit');if(submit)submit.onclick=async()=>{const ids=[...target.querySelectorAll('input[name=history_choice]:checked')].map(x=>x.value);if(!ids.length)return msg('حداقل یک سابقه انتخاب کنید',1);submit.disabled=true;try{const r=await sb.rpc('planning_propose_history_import',{p_source:source,p_shared:shared,p_shifts:ids});if(r.error)return fail(r.error);closeSheet(1);await loadShifts();home();msg('درخواست تطبیق ارسال شد');}finally{submit.disabled=false;}};
  }catch(e){if(box.isConnected)target.textContent='اطلاعات تطبیق قابل خواندن نیست.';}finally{this.disabled=false;}
 };
}
const historyMoved=s=>Number((S.historyLedger||[]).find(x=>x.source_pharmacy_id===s.pharmacy_id&&x.source_shift_id===s.id)?.opening||0);
const historyIncoming=()=> (S.historyLedger||[]).filter(x=>x.shared_pharmacy_id===S.cur);
const historyOutstanding=()=>historyIncoming().reduce((a,x)=>a+Number(x.opening)-Number(x.paid_confirmed),0);
const historyPaid=()=>historyIncoming().reduce((a,x)=>a+Number(x.paid_confirmed),0);
const historyClaim=shifts=>shifts.reduce((a,s)=>a+Number(s.amount)-Number(bal(s).paid_confirmed)-historyMoved(s),0)+historyOutstanding();
const historyOpen=x=>Number(x.opening)>Number(x.paid_confirmed)||Number(x.paid_pending)>0;
function historySettlementCards(mode='all'){
 if(S.historyLedger===null&&mode==='all')return '<div class="card mu">ماندهٔ انتقالی قابل خواندن نیست؛ اطلاعات مالی ممکن است ناقص باشد.</div>';
 const rows=S.historyLedger||[],filter=r=>mode==='pending'?r.status==='pending'&&r.can_decide:mode==='archive'?r.status!=='pending':r.status==='pending',requests=(S.historyRequests||[]).filter(filter);
 const matches=(S.scheduleMatches||[]).filter(filter);if(!rows.length&&!requests.length&&!matches.length)return '';
 const incoming=mode==='all'?historyIncoming().filter(historyOpen):mode==='archive'?historyIncoming().filter(x=>!historyOpen(x)):[],outgoing=mode==='archive'?rows.filter(x=>x.source_pharmacy_id===S.cur):[];
 if(!requests.length&&!matches.length&&!incoming.length&&!outgoing.length)return '';
 return (mode==='archive'?'':'<div class="gt">'+(mode==='pending'?'درخواست‌های تطبیق نیازمند تأیید':'تطبیق و ماندهٔ انتقالی')+'</div>')+matches.map(r=>`<div class="card"><b>تطبیق برنامه · ${({pending:'در انتظار تأیید',accepted:'تأییدشده',rejected:'ردشده',withdrawn:'پس‌گرفته‌شده'})[r.status]||''}</b><p>در صورت پذیرش نوبت مشترک حفظ و نوبت شخصی از برنامه فعال خارج می‌شود.</p>${r.can_decide?`<button class="p" onclick="scheduleMatchDecision('${esc(r.id)}',true)">پذیرش</button><button class="d" onclick="scheduleMatchDecision('${esc(r.id)}',false)">رد</button>`:''}${r.can_withdraw?`<button onclick="withdrawScheduleMatch('${esc(r.id)}')">پس‌گرفتن درخواست</button>`:''}</div>`).join('')+requests.map(r=>`<div class="card"><b>${({pending:'در انتظار تأیید تطبیق',accepted:'تطبیق تأییدشده',rejected:'ردشده',withdrawn:'پس‌گرفته‌شده'})[r.status]||''}</b><p>${mode==='archive'&&r.status==='accepted'?'ماندهٔ توافق‌شده':'مانده پیشنهادی'}: ${fmt((r.items||[]).reduce((a,x)=>a+Number(x.balance),0))} ${RL()}</p>${(r.items||[]).map(x=>`<small>${esc(fd(x.ends_at))} · مبلغ ${fmt(Number(x.amount))} · پرداخت قبلی ${fmt(Number(x.paid))} · مانده ${fmt(Number(x.balance))}</small><br>`).join('')}${r.reason?`<p>${esc(r.reason)}</p>`:''}${r.can_decide?`<button class="p" onclick="historyDecision('${esc(r.id)}',true)">تأیید انتقال</button><button class="d" onclick="historyDecision('${esc(r.id)}',false)">رد با دلیل</button>`:''}${r.can_withdraw?`<button onclick="withdrawHistory('${esc(r.id)}')">پس‌گرفتن درخواست</button>`:''}</div>`).join('')+
 incoming.map(x=>{const remaining=Number(x.opening)-Number(x.paid_confirmed),available=remaining-Number(x.paid_pending);return `<div class="card"><b>${esc(x.pharmacist_name)} · ماندهٔ انتقالی</b><p>مانده: ${fmt(remaining)} ${RL()} · پرداخت در انتظار: ${fmt(Number(x.paid_pending))}</p>${available>0&&!curM()?.ended_at?`<button class="p" onclick="openHistoryPayment('${esc(x.source_shift_id)}')">ثبت پرداخت مانده</button>`:''}</div>`;}).join('')+
 outgoing.map(x=>`<div class="card"><b>مانده به حساب مشترک منتقل شده است</b><p>${fmt(Number(x.opening))} ${RL()} · سابقهٔ کار و پرداخت قبلی حفظ شده است.</p></div>`).join('');
}
function pharmacistTransferHistory(){const archive=historySettlementCards('archive');return archive?'<details class="gc owner-transfer"><summary><b>سوابق تطبیق و انتقال</b>'+uiChevron()+'</summary>'+archive+'</details>':'';}
function openOwnerReconciliationHistory(){openSheet('سوابق تطبیق',historySettlementCards('archive')||'<div class="gc recon-empty mu">سابقه‌ای برای نمایش وجود ندارد.</div>')}
function ownerTransferSummary(){
 if(S.historyLedger===null)return '<div class="card mu">ماندهٔ انتقالی قابل خواندن نیست؛ اطلاعات مالی ممکن است ناقص باشد.</div>';
 const rows=historyIncoming().filter(historyOpen);if(!rows.length)return '';
 const pending=rows.reduce((a,x)=>a+Number(x.paid_pending),0);
 return `<details class="gc owner-transfer"><summary><div><b>ماندهٔ انتقالی</b><small class="mu">پرداخت در انتظار: ${fmt(pending)} ${RL()}</small></div><div class="owner-transfer-value"><b>${fmt(historyOutstanding())} ${RL()}</b>${uiChevron()}</div></summary><div class="owner-transfer-details">${rows.map(x=>{const remaining=Number(x.opening)-Number(x.paid_confirmed),available=remaining-Number(x.paid_pending);return `<div class="owner-debt-row"><div><b>${esc(x.pharmacist_name)}</b><small>مانده: ${fmt(remaining)} ${RL()} · در انتظار: ${fmt(Number(x.paid_pending))} ${RL()}</small></div>${available>0&&!curM()?.ended_at?`<button class="p" onclick="openHistoryPayment('${esc(x.source_shift_id)}')">ثبت پرداخت مانده</button>`:''}</div>`;}).join('')}</div></details>`;
}
async function scheduleMatchDecision(id,yes){const r=await sb.rpc('planning_decide_schedule_match',{p_request:id,p_accept:yes});if(r.error)return fail(r.error);await loadShifts();home();}
async function withdrawScheduleMatch(id){const r=await sb.rpc('planning_withdraw_schedule_match',{p_request:id});if(r.error)return fail(r.error);await loadShifts();home();}
async function historyDecision(id,yes){
 const run=async reason=>{const r=await sb.rpc('planning_decide_history_import',{p_request:id,p_accept:yes,p_reason:reason||null});if(r.error)return fail(r.error);await loadShifts();home();msg(yes?'مانده منتقل شد':'تطبیق رد شد');};
 if(yes)askYes('تأیید انتقال','ماندهٔ مورد توافق به دفتر مشترک منتقل و سوابق مبدأ محفوظ می‌شود.','تأیید',()=>run(null));else askWhy('دلیل رد تطبیق','رد',run);
}
async function withdrawHistory(id){const r=await sb.rpc('planning_withdraw_history_import',{p_request:id});if(r.error)return fail(r.error);await loadShifts();home();}
function openHistoryPayment(id){
 const x=historyIncoming().find(r=>r.source_shift_id===id);if(!x)return;
 const max=Number(x.opening)-Number(x.paid_confirmed)-Number(x.paid_pending);
 openSheet('ثبت پرداخت ماندهٔ انتقالی',`<div class="fm"><p>قابل پرداخت: ${fmt(max)} ${RL()}</p><label>مبلغ (${RL()})<input id="hist_pay_amount" inputmode="numeric" value="${fmt(max)}"></label><label>تاریخ پرداخت${dsel('hist_pay_date')}</label><label>توضیحات<input id="hist_pay_note"></label><button class="p wide" onclick="saveHistoryPayment('${esc(id)}',this)">ثبت برای تأیید طرف مقابل</button></div>`);
}
async function saveHistoryPayment(id,b){
 const amount=num($('#hist_pay_amount').value)*K(),d=rd('hist_pay_date');if(amount<=0)return msg('مبلغ معتبر وارد کنید',1);
 b.disabled=true;try{const r=await sb.rpc('phase1_create_history_payment',{p_source_shift:id,p_amount:amount,p_date:d.j,p_gdate:d.g,p_note:$('#hist_pay_note').value});if(r.error)return fail(r.error);closeSheet(1);await loadShifts();home();msg('پرداخت در انتظار تأیید طرف مقابل است');}finally{b.disabled=false;}
}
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
function ownEditableShift(id){return [...(S.shifts||[]),...(S.plan||[]),...(S.calAll||[])].find(s=>s.id===id&&s.pharmacist_id===S.me?.id)}
function canResubmitShift(s){
 if(!s||S.me?.role!=='pharmacist'||s.pharmacist_id!==S.me.id||s.incoming||s.planning||S.offlineOnly||!navigator.onLine)return false;
 const member=S.ms.find(m=>m.pharmacy_id===s.pharmacy_id&&!m.ended_at);
 if(!member||!['rejected','pending','confirmed','planned'].includes(s.status)||(s.status==='confirmed'&&member.pharmacies.owner_id)||historyMoved(s)>0||S.voidRequests?.get(s.id)?.status==='pending')return false;
 const b=bal(s);return !(Number(b.paid_confirmed)>0||Number(b.paid_pending)>0||(S.ent||[]).some(e=>e.shift_id===s.id&&['pending','confirmed'].includes(e.status||'confirmed')));
}
function openRejectedShift(id){
 const shift=ownEditableShift(id);
 if(!canResubmitShift(shift))return msg('این شیفت قابل اصلاح نیست',1);
 openShift(shift);
}
function editShiftRate(shift,pharmacy,date){return shift?.uses_pharmacy_rate&&shift.pharmacy_id===pharmacy&&shift.shift_gdate===date?Number(shift.rate):phRate(pharmacy,date)}
const editErrors={shift_changed_refresh:'شیفت تغییر کرده است. صفحه را تازه کنید و دوباره تلاش کنید.',shift_not_editable:'این شیفت دیگر قابل اصلاح نیست.',payment_locked:'برای این شیفت پرداخت ثبت شده است.',resolve_substitute_financial_commitment:'ابتدا تعهد مالی جایگزین را تعیین تکلیف کنید.',history_transferred:'سابقهٔ مالی این شیفت منتقل شده است.',cancellation_pending:'درخواست ابطال این شیفت در انتظار پاسخ است.',shift_overlap:'زمان این شیفت با شیفت دیگری تداخل دارد.',planning_overlap:'زمان این شیفت با یک برنامهٔ ثبت‌شده تداخل دارد.',agreement_rate_required:'برای این تاریخ نرخ توافقی تعیین نشده است.',use_planning_workflow:'این شیفت باید از مسیر مدیریت برنامه اصلاح شود.',shift_not_started:'تاریخ کارکرد نمی‌تواند در آینده باشد.',unauthorized:'دسترسی به داروخانه یا شیفت مجاز نیست.'};
function conflictDetails(row){
 const label=esc(row.pharmacy_name||phNm(row.pharmacy_id)||'داروخانهٔ دیگر');
 return `داروخانه: <b>${label}</b><br>تاریخ: ${esc(jd(row.shift_date))}<br>ساعت: <bdi dir="ltr">${esc(row.start_time.slice(0,5))}–${esc(row.end_time.slice(0,5))}</bdi><br>مدت تداخل: ${pn(row.overlap_minutes)} دقیقه`;
}
function showBlockingShiftConflict(row){openSheet('تداخل ساعت شیفت',`<p class="mu" style="line-height:2">این شیفت با برنامهٔ زیر تداخل دارد:<br>${conflictDetails(row)}</p><button class="wide" type="button" onclick="closeSheet(3)">اصلاح ساعت</button>`,3)}
async function saveShift(button){
 if(SVBUSY)return;
 const editId=$('#f_edit_id')?.value||null,editing=editId?ownEditableShift(editId):null;
 if(editId&&!canResubmitShift(editing))return msg('این شیفت قابل اصلاح نیست',1);
 const pharmacy=shiftFormPharmacy(),pharmacyField=$('#f_pharmacy');
 const membership=S.ms.find(m=>m.pharmacy_id===pharmacy&&!m.ended_at),userId=S.me.id;
 if(!membership)return msg('داروخانهٔ انتخاب‌شده فعال نیست.',1);
 const {jalali:date,gregorian:gdate}=shiftFormDate();
 const mode=$('#f_m').value,locked=phLock(pharmacy,gdate),lockedRate=locked?editShiftRate(editing,pharmacy,gdate):0,value=locked?lockedRate:shiftManualRate($('#f_r').value,mode,editing);
 const start=$('#f_s').value,end=$('#f_e').value,substitute=$('#f_o').value,note=$('#f_n').value;
 if((S.offlineOnly||!navigator.onLine)&&(editId||S.me.role!=='pharmacist'||membership.pharmacies.owner_id||substitute.trim()))return msg('در حالت آفلاین فقط ثبت شیفت شخصی بدون جایگزین امکان‌پذیر است.',1);
 if(S.sub.some(x=>endedSub(x)&&subKey(x.name)===subKey(substitute)))return msg('همکاری با این جایگزین پایان یافته است',1);
 if(!Number.isSafeInteger(value)||value<1)return msg(locked?'نرخ توافقی برای این تاریخ تعیین نشده است':'مبلغ را وارد کنید',1);
 if(!start||!end)return msg('ساعت‌ها را وارد کنید',1);
 if(S.shifts.concat(S.plan||[],S.calAll||[]).some(x=>x.id!==editId&&x.pharmacy_id==pharmacy&&x.pharmacist_id==S.me.id&&shiftMinute(x.shift_gdate,x.start_time)==shiftMinute(gdate,start)&&x.status!='voided'&&x.status!='rejected'))return msg('این شیفت (همین تاریخ و ساعت شروع) قبلاً ثبت شده است',1);
 const future=shiftMinute(gdate,start)>tehranMinute(),requestedPlan=$('#f_k').value=='plan',planned=requestedPlan||future;
 if(editId&&editing.status!=='planned'&&planned)return msg('کارکرد باید در زمان گذشته یا شروع‌شده ثبت شود.',1);
 const formStillCurrent=()=>button.isConnected&&$('#sh1')?.classList.contains('on')&&S.me?.id===userId&&shiftFormPharmacy()===pharmacy&&S.ms.some(m=>m.pharmacy_id===pharmacy&&!m.ended_at)&&(!editId||canResubmitShift(editing));
 SVBUSY=true;button.disabled=true;if(pharmacyField)pharmacyField.disabled=true;
 try{
  // The server's own-conflict query covers legacy and accepted modern work; offline retains the idempotent queue.
  if(!S.offlineOnly&&navigator.onLine){
   const {data,error}=await sb.rpc('phase1_shift_conflicts',{p_day:gdate,p_start:start,p_end:end,p_exclude:editId});
   if(!formStillCurrent())return;
   if(error)throw error;
   const overlaps=data||[],same=overlaps.find(s=>s.pharmacy_id===pharmacy),other=overlaps.find(s=>s.pharmacy_id!==pharmacy);
   // Existing unchanged intervals may be kept; edits must not conflict with themselves.
   const unchanged=editing&&editing.pharmacy_id===pharmacy&&editing.shift_gdate===gdate&&String(editing.start_time).slice(0,5)===start&&String(editing.end_time).slice(0,5)===end;
   if(!unchanged){
    if(same||(!membership.pharmacies.owner_id&&other)){showBlockingShiftConflict(same||other);return;}
    if(other&&!await confirmShiftWarning('این شیفت با برنامهٔ زیر هم‌پوشانی دارد:<br>'+conflictDetails(other)))return;
    if(!formStillCurrent())return;
   }
  }
  if(!editId&&!membership.pharmacies.owner_id&&S.me.role==='pharmacist'&&!substitute.trim()){
   const draft={p_pharmacy:pharmacy,p_date:date,p_gdate:gdate,p_start:start,p_end:end,p_substitute:'',p_note:note,planned,mode,value};
   const operation=enqueuePrivateShift(draft);
   closeSheet(1);home();msg(navigator.onLine?'شیفت در صف ثبت قرار گرفت':'شیفت ذخیره شد؛ در انتظار اینترنت');
   void syncPrivateShifts();
   return;
  }
  const params={p_pharmacy:pharmacy,p_date:date,p_gdate:gdate,p_start:start,p_end:end,p_substitute:substitute,p_note:note};
  const r=editId?await sb.rpc('phase1_edit_legacy_shift',{...params,p_id:editId,p_expected_updated_at:editing.updated_at,p_mode:lockedRate?'hourly':mode,p_value:value}):await registerPharmacyShift(params,planned,lockedRate?'hourly':mode,value,!!lockedRate);
  if(r.error){if(editErrors[r.error.message])return msg(editErrors[r.error.message],1);if(r.error.message==='use_substitute_assignment_workflow')return msg('جایگزین متصل باید از مسیر درخواست جایگزینی برنامه انتخاب و تأیید شود.',1);return fail(r.error);}
  closeSheet(1);
  await loadShifts();
  if(substitute.trim()){
   if(planned)await syncSubNames();
   else{const saved=S.shifts.concat(S.calAll||[]).find(x=>x.pharmacy_id===pharmacy&&x.id==r.data);if(saved)await autoOwed([saved])}
  }
  home();
  msg(editId?(editing.status==='planned'?'برنامه اصلاح شد':membership.pharmacies.owner_id?'شیفت اصلاح شد و منتظر تأیید مؤسس است':'شیفت اصلاح شد'):planned?(future&&!requestedPlan?'این شیفت برای آینده بود؛ به «شیفت‌های آینده» منتقل شد':'برنامه‌ی شیفت ثبت شد'):membership.pharmacies.owner_id?'شیفت ثبت شد و در انتظار تأیید مؤسس است':'شیفت ثبت شد');
 }catch(e){fail(e)}
 finally{SVBUSY=false;button.disabled=false;if(pharmacyField)pharmacyField.disabled=false}
}

// ---------- لیست شیفت‌ها ----------

const pn=n=>(+n).toLocaleString('fa-IR',{useGrouping:false});
ST.planned='برنامه‌ریزی‌شده';
function shSt(s){if(s.incoming)return s.financial_voided?'x':s.amount>0&&s.paid_amount>=s.amount?'s':'c';if(s.status=='planned')return'n';if(s.status=='pending')return'p';if(s.status=='confirmed')return bal(s).paid_confirmed>=s.amount?'s':'c';return''}
async function calMove(d){
 const c=S.cm||tj().slice(0,2),hidden=calHid();
 const selected=calPhs(c).filter(m=>!hidden.includes(String(m.pharmacy_id)));
 let y=c[0],m=c[1]+d;if(m>12){m=1;y++}if(m<1){m=12;y--}
 S.cm=[y,m];S.cd=null;S.planningCalendar=(S.planningUpcoming||[]).filter(r=>r.shift_date?.startsWith(`${y}/${pad(m)}/`));
 if(hidden.length&&selected.length&&selected.every(m=>m.ended_at)){
  const next=new Set(calPhs(S.cm).map(m=>m.pharmacy_id));
  if(!selected.some(m=>next.has(m.pharmacy_id)))lsSet('cal_hide:'+S.me?.id,'[]');
 }
 const request=S.calendarMoveRequest=(S.calendarMoveRequest||0)+1, bounds=planningMonthBounds([y,m]),cached=S.planningMonthlyCache?.[bounds.from],range=S.planningUpcomingBounds;
 if(cached||(range&&bounds.from>=range.from&&bounds.until<=range.until)){S.planningCalendar=cached||S.planningCalendar;S.planningCalendarError=false;renderHomeCalendar();return;}
 if(S.offlineOnly){renderHomeCalendar();return;}await loadPlanningDisplay(false);if(S.calendarMoveRequest===request&&S.cm?.[0]===y&&S.cm?.[1]===m)renderHomeCalendar();
}
function renderHomeCalendar(){const host=$('.home-calendar')||$('.no-pharmacy-calendar');if(!host||S.pg!=='home'){home();return;}const mine=S.me.role==='pharmacist';const list=mine?S.shifts.filter(s=>s.pharmacist_id===S.me.id&&s.status!=='voided'&&s.status!=='rejected').concat(S.plan.filter(s=>s.pharmacist_id===S.me.id)):S.shifts.concat(S.plan);host.innerHTML=calCard(list,mine);if(mine){void refreshCalendarNet();const upcoming=$('#pl_list');if(upcoming)upcoming.innerHTML=planRows(true);}}
function calPick(d){S.cd=S.cd==d?null:d;renderHomeCalendar()}
const validPhColor=c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c);
const PHC=["#B8DDD0", "#BDD7ED", "#D0C4E8", "#EAC1CD", "#F2C9B0", "#F0E2AA", "#CEDDAE", "#AEDADD", "#C4C9E2", "#DDCDBB"];
const PHCN=["سبز نعنایی", "آبی آسمانی", "بنفش اسطوخودوسی", "صورتی گلبهی", "هلویی", "زرد کره‌ای", "سبز پسته‌ای", "آبی فیروزه‌ای", "یاسی خاکستری", "بژ شنی"];
const PHCOLD=["#84cc16", "#eab308", "#c026d3", "#64748b", "#8b5a3c", "#6b7a1f", "#c8b08a", "#a14f8c"];
const PHCTEXT="#263C36",PHCSUB="#40534D";
function normalizePhColor(c){if(!validPhColor(c))return null;const i=PHCOLD.indexOf(c.toLowerCase());return i>=0?PHC[i]:c.toUpperCase();}
const lsMap=()=>{try{return JSON.parse(lsGet('ph_col3:'+S.me?.id)||'{}')||{}}catch(e){return{}}};
function phChosen(q){const a=(S.pcol||{})[q],b=lsMap()[q];return normalizePhColor(a)||normalizePhColor(b)}
function phCol(pid){if(pid==='incoming-substitute')return '#0d9488';const c=phChosen(pid);if(c)return c;const ids=S.ms.map(x=>x.pharmacy_id),used=new Set();ids.forEach(q=>{const z=phChosen(q);if(z)used.add(z)});
 let r=null;ids.forEach(q=>{if(!phChosen(q)){const z=PHC.find(y=>!used.has(y))||PHC[ids.indexOf(q)%PHC.length];used.add(z);if(q==pid)r=z}});return r||PHC[0]}
function phDef(){return PHC[0]}
async function setPhCol(pid,hex){if(!validPhColor(hex))return;hex=hex.toUpperCase();pid=String(pid);S.pcol=S.pcol||{};S.pcol[pid]=hex;const m=lsMap();m[pid]=hex;lsSet('ph_col3:'+S.me?.id,JSON.stringify(m));
 document.querySelectorAll('[data-p="'+pid+'"]').forEach(e=>{if(e.tagName=='BUTTON')e.style.setProperty('--c',hex);else e.style.background=hex});
 document.querySelectorAll('[data-sw="'+pid+'"] .sw1').forEach(e=>{e.classList.toggle('on',e.dataset.c==hex);e.setAttribute('aria-pressed',String(e.dataset.c==hex))});
 try{const r=await sb.rpc('set_my_pharmacy_color',{p_pharmacy:pid,p_color:hex});if(r.error&&!S.colW){S.colW=1;/Could not find the function|PGRST202/.test((r.error.message||'')+(r.error.code||''))?msg('رنگ فقط روی همین دستگاه ذخیره شد. برای هماهنگی بین دستگاه‌ها، فایل pharmacy_color_v1.sql را در Supabase اجرا کنید',1):fail(r.error)}}catch(e){}}
const swHtml=(pid,cur,fn)=>`<div class="sw pharmacy-palette" data-sw="${esc(pid)}">${PHC.map((x,i)=>`<button type="button" class="sw1 ${x===normalizePhColor(cur)?'on':''}" data-c="${x}" style="--c:${x}" title="${PHCN[i]}" aria-label="${PHCN[i]}" aria-pressed="${x===normalizePhColor(cur)}" onclick="${fn}('${pid}','${x}');updateColorSwatch('${pid}','${x}')"></button>`).join('')}<button type="button" class="sw1 custom-swatch" aria-label="رنگ دلخواه" title="رنگ دلخواه" onclick="customPhColor('${pid}','${fn}')">+</button></div>`;
const COLHINT='رنگ داروخانه فقط برای شناسایی است و انتخاب آن فقط برای شما قابل مشاهده است.';
const paletteInput=()=> '';
function updateColorSwatch(pid,hex){const root=document.querySelector('[data-sw="'+pid+'"]');if(root)root.querySelector('.custom-swatch').style.background=PHC.includes(hex)?'':hex;}
function customPhColor(pid,fn){
 const c=pid==='new'?(S.npc||PHC[0]):phCol(pid);
 const rgb=c.match(/[0-9a-f]{2}/gi).map(x=>parseInt(x,16)/255),max=Math.max(...rgb),min=Math.min(...rgb),d=max-min,l=(max+min)/2;
 const h=d===0?0:60*(max===rgb[0]?((rgb[1]-rgb[2])/d+6)%6:max===rgb[1]?(rgb[2]-rgb[0])/d+2:(rgb[0]-rgb[1])/d+4);
 openSheet('رنگ دلخواه',`<div class="gc custom-color"><div id="color-preview" style="background:${c}"></div>${[['h','رنگ',360,h],['s','شدت رنگ',100,d?100*d/(1-Math.abs(2*l-1)):0],['l','تیرگی و روشنی',100,l*100]].map(([k,t,m,v])=>`<label>${t}<input type="range" id="color-${k}" min="0" max="${m}" value="${Math.round(v)}"></label>`).join('')}<output id="color-hex" class="latin" dir="ltr">${c}</output></div><button class="p wide" id="color-confirm">تأیید رنگ</button>`,2);
 const update=()=>{const h=+$('#color-h').value,s=+$('#color-s').value/100,l=+$('#color-l').value/100,a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};const hex=('#'+f(0)+f(8)+f(4)).toUpperCase();$('#color-preview').style.background=hex;$('#color-hex').textContent=hex;};
 document.querySelectorAll('#sh2 input[type=range]').forEach(e=>e.oninput=update);
 const tracks=()=>{const h=+$('#color-h').value,s=+$('#color-s').value,l=+$('#color-l').value;$('#color-s').style.setProperty('--track',`linear-gradient(to right,hsl(${h} 0% ${l}%),hsl(${h} 100% ${l}%))`);$('#color-l').style.setProperty('--track',`linear-gradient(to right,#000,hsl(${h} ${s}% 50%),#fff)`);};
 document.querySelectorAll('#sh2 input[type=range]').forEach(e=>e.oninput=()=>{update();tracks()});tracks();
 $('#color-confirm').onclick=()=>{const hex=$('#color-hex').textContent;(fn==='npPick'?npPick:setPhCol)(pid,hex);updateColorSwatch(pid,hex);closeSheet(2)};
}
const colBlock=(pid,cur,fn)=>`<div class="gt">رنگ داروخانه</div><div class="gc" style="padding:14px 16px">${swHtml(pid,cur,fn)}</div>`;
function npPick(pid,hex){if(!validPhColor(hex))return;hex=hex.toUpperCase();S.npc=hex;document.querySelectorAll('[data-sw="new"] .sw1').forEach(e=>{e.classList.toggle('on',e.dataset.c==hex);e.setAttribute('aria-pressed',String(e.dataset.c==hex))})}
function openPhColor(id){const x=S.ms.find(m=>m.pharmacy_id==id);if(!x)return;openSheet('رنگ داروخانه',`<div class="gt" style="margin-top:0">${esc(x.pharmacies.name)}</div><div class="gc" style="padding:14px 16px">${swHtml(id,phCol(id),'setPhCol')}</div>`)}
function calPhs(month=S.cm||tj().slice(0,2)){
 const prefix=mkM(month[0],month[1])+'/',mine=S.me.role==='pharmacist';
 const present=new Set([...(S.calAll||[]),...S.shifts,...(S.plan||[]),...(S.planningCalendar||[]),...(mine?incomingShiftRows():[])]
  .filter(s=>s.status!=='voided'&&s.status!=='rejected'&&(!mine||s.pharmacist_id===S.me.id)&&s.shift_date.startsWith(prefix))
  .map(s=>s.calendar_key||s.pharmacy_id));
 const result=S.ms.filter(m=>!m.ended_at||present.has(m.pharmacy_id));
 if(mine&&present.has('incoming-substitute'))result.push({pharmacy_id:'incoming-substitute',pharmacies:{name:'جایگزینی دریافتی'},ended_at:null});
 return result;
}
const phNm=pid=>pid==='incoming-substitute'?'جایگزینی دریافتی':(S.ms.find(m=>m.pharmacy_id==pid)?.pharmacies?.name)||'';
const calHid=()=>{try{const h=JSON.parse(lsGet('cal_hide:'+S.me?.id)||'[]');return Array.isArray(h)?h.map(String):[]}catch(e){return[]}};
const calMulti=()=>calPhs().length>1;
function calTog(pid){pid=String(pid);const ids=calPhs().map(m=>String(m.pharmacy_id));let h=calHid();const vis=ids.filter(x=>!h.includes(x));
 if(vis.length==ids.length)h=ids.filter(x=>x!=pid);else if(h.includes(pid))h=h.filter(x=>x!=pid);else{h=h.concat(pid);if(ids.every(x=>h.includes(x)))h=[]}
 lsSet('cal_hide:'+S.me?.id,JSON.stringify(h));S.cd=null;renderHomeCalendar()}
function calShowAll(){lsSet('cal_hide:'+S.me?.id,'[]');S.cd=null;renderHomeCalendar()}
function calSt(s){if(s.planning)return s.status==='pending'?'p':'n';if(s.incoming)return shSt(s);if(s.pharmacy_id===S.cur)return shSt(s);if(s.status=='planned')return'n';if(s.status=='pending')return'p';if(s.status=='confirmed')return((S.calBal||{})[s.id]?.paid_confirmed||0)>=s.amount?'s':'c';return''}
function calSrc(list,mine){
 const multi=calMulti(),h=multi?calHid():[];
 const all=[...(S.calAll||[]),...list,...(S.planningCalendar||[]),...(mine?incomingShiftRows().filter(r=>!r.financial_voided):[])];
 const unique=new Map(all.filter(s=>!(mine&&s.pharmacist_id!==S.me.id)&&!h.includes(String(s.calendar_key||s.pharmacy_id))).map(s=>[(s.planning?'plan:':'shift:')+s.id+':'+Boolean(s.incoming),s]));
 return{list:[...unique.values()],multi:multi?1:0,single:calPhs().filter(m=>!h.includes(String(m.pharmacy_id))).length<=1};
}
function calChips(M){if(!M.multi)return'';const h=calHid(),ms=calPhs();if(ms.length<2)return'';
 const all=!ms.some(m=>h.includes(String(m.pharmacy_id)));
 return `<div class="cpc"><button type="button" class="cpb all ${all?'on':'off'}" onclick="calShowAll()"><span>همه</span></button>${ms.map(m=>`<button type="button" class="cpb ${h.includes(String(m.pharmacy_id))?'off':'on'}" data-p="${m.pharmacy_id}" style="--c:${phCol(m.pharmacy_id)}" onclick="calTog('${m.pharmacy_id}')"><i></i><span>${esc(m.pharmacies.name)}</span></button>`).join('')}</div>`}
function calDots(arr,multi){if(!multi||!arr)return'';const ix=q=>S.ms.findIndex(m=>m.pharmacy_id==q),ids=[...new Set(arr.map(s=>s.calendar_key||s.pharmacy_id))].sort((a,b)=>ix(a)-ix(b));if(!ids.length)return'';
 return `<span class="cdt">${ids.slice(0,3).map(i=>`<u data-p="${i}" style="background:${phCol(i)}"></u>`).join('')}${ids.length>3?'<em>+</em>':''}</span>`}
function calendarDayGrid(offset,days){return ['ش','ی','د','س','چ','پ','ج'].map(x=>`<div class="h">${x}</div>`).join('')+'<div></div>'.repeat(offset)+days.map(d=>`<div class="d ${d.cls||''}" ${d.attrs||''}>${pn(d.day)}${d.mark||''}</div>`).join('');}
function calendarFrame({title,month,year,cells,previous,next,extra='',legend='',monthSummary='',monthAmount=''}){
 const arrow=(path,attrs,label)=>`<button type="button" ${attrs} aria-label="${label}" style="display:flex;align-items:center"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></button>`;
 const heading=`<b>${esc(month)} <span class="yr">${pn(year)}</span></b>`;
 return `<div class="ml">${esc(title)}</div>${extra}<div class="cn">${arrow('M9 6l6 6-6 6',previous,'ماه قبل')}${monthSummary?`<div class="calendar-month-heading">${heading}<small class="mu">${esc(monthSummary)}</small>${monthAmount?`<small class="calendar-month-amount">${esc(monthAmount)}</small>`:''}</div>`:heading}${arrow('M15 6l-6 6 6 6',next,'ماه بعد')}</div><div class="cal">${cells}</div><div class="cg">${legend}</div>`;
}
function shiftReplacementOwed(){const ow={};(S.ent||[]).forEach(e=>{if(e.kind==='owed'&&e.shift_id)ow[e.shift_id]=(ow[e.shift_id]||0)+(+e.amount||0)});return ow}
function netShiftWork(amount,total,id,sub,owed){return sub?Math.max(0,amount-(owed[id]!=null?owed[id]:total)):amount}
function calCard(list0,mine){const M=calSrc(list0,mine),list=M.list;const t=tj(),c=S.cm||[t[0],t[1]],k=`${c[0]}/${pad(c[1])}/`,g=j2g(c[0],c[1],1),n2=c[1]==12?j2g(c[0]+1,1,1):j2g(c[0],c[1]+1,1),
 D0=new Date(g[0],g[1]-1,g[2]),n=Math.round((new Date(n2[0],n2[1]-1,n2[2])-D0)/864e5),wd=(D0.getDay()+1)%7,rk={p:3,c:2,s:1,n:0,'':-1},st={},by={};
 const monthShifts=list.filter(s=>s.status!=='voided'&&s.status!=='rejected'&&!s.financial_voided&&s.shift_date?.startsWith(k));
 const owed=mine?shiftReplacementOwed():{};
 const actual=monthShifts.filter(s=>!s.planning&&['confirmed','pending'].includes(s.status));
 const net=actual.reduce((total,s)=>{const amount=Number(s.amount)||0;return total+(mine&&!s.incoming?netShiftWork(amount,amount,s.id,isSubSh(s),owed):amount)},0);
 const monthSummary=`${pn(monthShifts.length)} شیفت · ${fh(monthShifts.reduce((total,s)=>total+(Number(s.hours)||0),0))}`;
 const monthAmount=mine?calendarNetLabel(c):`کارکرد: ${fmt(net)} ${RL()}`;
 monthShifts.forEach(s=>{const d=+s.shift_date.split('/')[2];let x=calSt(s);if(!M.single&&x!='n')x='';(by[d]=by[d]||[]).push(s);if(st[d]==null||rk[x]>rk[st[d]])st[d]=x});
 const cells=calendarDayGrid(wd,Array.from({length:n},(_,i)=>{const d=i+1;return {day:d,cls:`${st[d]||''} ${S.cd==d?'sel':''} ${(c[0]==t[0]&&c[1]==t[1]&&d==t[2])?'tdy':''} ${(c[0]<t[0]||(c[0]==t[0]&&(c[1]<t[1]||(c[1]==t[1]&&d<t[2]))))?'pst':''}`,attrs:`onclick="calPick(${d})"`,mark:calDots(by[d],M.multi)}}));
 const tm=x=>x?String(x).slice(0,5):'',sel=S.cd&&by[S.cd]?`<div class="dls"><div class="dh">${pn(S.cd)} ${MN[c[1]-1]}</div>${by[S.cd].slice().sort((a,b)=>tm(b.start_time).localeCompare(tm(a.start_time))).map(s=>{const t1=tm(s.start_time),t2=tm(s.end_time),tt=t1&&t2?` · ${t1}–${t2}`:'';return `<div class="dr"><div class="dm"><b class="dn">${M.multi?`<i class="pdt" data-p="${s.calendar_key||s.pharmacy_id}" style="background:${phCol(s.calendar_key||s.pharmacy_id)}"></i>${esc(s.planning||s.incoming?s.pharmacy_name||'جایگزینی دریافتی':phNm(s.pharmacy_id))}`:esc(s.incoming?s.pharmacy_name||'جایگزینی دریافتی':s.pharmacist_name)}</b><small class="mu">${M.multi?esc(s.pharmacist_name)+' · ':''}${fh(s.hours)}${tt}</small></div><div class="dv"><b>${fmt(s.amount)}</b><span class="b ${s.status}">${s.planning?planningLabel(s):ST[s.status]}</span></div></div>`}).join('')}</div>`:'';
 const legend=`${M.single?`<span><i class="lg" style="--c:var(--wa)"></i>در انتظار تأیید</span><span><i class="lg" style="--c:var(--bl,#2b6fd6)"></i>تأییدشده</span><span><i class="lg" style="--c:var(--ok)"></i>تسویه‌شده</span>`:''}<span><i style="border:2px dashed var(--pr);width:6px;height:6px"></i>برنامه‌ریزی‌شده</span>`;
 return `<div class="card">${calendarFrame({title:'تقویم شیفت‌ها',month:MN[c[1]-1],year:c[0],cells,previous:'onclick="calMove(-1)"',next:'onclick="calMove(1)"',extra:calChips(M),legend,monthSummary,monthAmount})}${M.single?'':`<p class="mu" style="font-size:12px;margin:8px 2px 0;line-height:1.9">برای دیدن وضعیت شیفت‌ها (در انتظار تأیید، تأییدشده، تسویه‌شده) یک داروخانه را انتخاب کن.</p>`}${S.planningCalendarError?'<p class="mu">نوبت‌های برنامه جدید بارگذاری نشدند.</p>':''}${sel}</div>`}
const sfl=[['all','همه'],['pending','در انتظار تأیید'],['confirmed','تأییدشده'],['settled','تسویه‌شده'],['rejected','ردشده و ابطال‌شده']];
function shF(s){const f=S.sf||'all';return f=='all'||(f=='settled'?shSt(s)=='s':f=='confirmed'?shSt(s)=='c':f=='rejected'?(s.status=='rejected'||s.status=='voided'||s.financial_voided):s.status=='pending')}
const todK=()=>{const x=tj();return `${x[0]}/${pad(x[1])}/${pad(x[2])}`};
const stL=s=>{const x=shSt(s);return s.status=='rejected'||s.status=='voided'?['x',ST[s.status]]:[x,x=='s'?'تسویه‌شده':ST[s.status]]};
const jd=s=>{const q=s.split('/');return `${pn(+q[2])} ${MN[+q[1]-1]}`};
function allMyHomeRows(list=[]){
 const rows=[...list,...(S.calAll||[]),...upcomingPlanningRows(false)].filter(r=>r.pharmacist_id===S.me.id&&!['voided','rejected'].includes(r.status)&&!r.financial_voided&&(!r.planning||r.planning_state==='accepted')&&(!r.shift_gdate||r.status!=='planned'||r.incoming||S.ms.some(m=>m.pharmacy_id===r.pharmacy_id&&!m.ended_at)));
 return [...new Map(rows.map(r=>[(r.planning?'plan:':'shift:')+r.id+':'+!!r.incoming,r])).values()];
}
function nextFutureRow(list){const now=tehranMinute();return list.filter(s=>s.status==='planned'&&shiftMinute(s.shift_gdate,s.start_time)>now).sort((a,b)=>shiftMinute(a.shift_gdate,a.start_time).localeCompare(shiftMinute(b.shift_gdate,b.start_time)))[0];}
function homeUpcomingRows(own){
 const rows=own?allMyHomeRows(S.plan||[]):[...(S.plan||[]),...upcomingPlanningRows()];
 const now=tehranMinute(),hidden=own&&calMulti()?calHid():[];
 return [...new Map(rows.filter(s=>s.status==='planned'&&shiftMinute(s.shift_gdate,s.start_time)>now&&!hidden.includes(String(s.calendar_key||s.pharmacy_id))).map(r=>[(r.planning?'plan:':'shift:')+r.id+':'+!!r.incoming,r])).values()].sort((a,b)=>shiftMinute(a.shift_gdate,a.start_time).localeCompare(shiftMinute(b.shift_gdate,b.start_time)));
}
let calendarNetRequest=null;
function calendarNetKey(c){return JSON.stringify([S.me?.id,S._lt,...c]);}
function calendarNetLabel(c){
 const now=tj('Asia/Tehran'),label=c[0]*12+c[1]>=now[0]*12+now[1]?'کارکرد پیش‌بینی‌شده':'کارکرد خالص';
 const entry=calendarNetRequest;
 if(!entry||entry.key!==calendarNetKey(c)||entry.state!==S||!entry.rows)return label+': '+(S.offlineOnly||entry?.error&&entry.key===calendarNetKey(c)?'در دسترس نیست':'در حال محاسبه…');
 const hidden=calMulti()?calHid():[],rows=entry.rows.filter(r=>!hidden.includes(r.calendar_key)),future=label==='کارکرد پیش‌بینی‌شده';
 const total=rows.reduce((sum,r)=>sum+Number(future?r.projected_net:r.actual_net),0);
 const due=rows.reduce((sum,r)=>sum+Number(r.unreported||0),0);
 return label+': '+fmt(total)+' '+RL()+(due?' · '+pn(due)+' نتیجهٔ ثبت‌نشده':'');
}
async function refreshCalendarNet(){
 const c=(S.cm||tj().slice(0,2)).slice(),key=calendarNetKey(c),target=$('.home-calendar .calendar-month-amount')||$('.no-pharmacy-calendar .calendar-month-amount')||$('.calendar-month-amount');
 if(!target||S.offlineOnly||!navigator.onLine||S.me?.role!=='pharmacist')return;
 let entry=calendarNetRequest;
 if(!entry||entry.key!==key||entry.state!==S||entry.error){
  const bounds=planningMonthBounds(c);
  entry={key,state:S,promise:Promise.resolve(sb.rpc('phase1_calendar_net_projection',{p_from:bounds.from,p_until:bounds.until})).then(({data,error})=>{if(error)throw error;return data||[]})};
  calendarNetRequest=entry;
 }
 try{entry.rows=await entry.promise;}catch{entry.error=true}
 if(target.isConnected&&calendarNetRequest===entry&&entry.state===S&&calendarNetKey(S.cm||tj().slice(0,2))===key)target.textContent=calendarNetLabel(c);
}
function nextCard(list){const P=S.me.role==='pharmacist',L=P?allMyHomeRows(list):list.filter(s=>s.status!='voided'&&s.status!='rejected').concat(upcomingPlanningRows()),up=nextFutureRow(L),
 s=up||L.filter(r=>shiftMinute(r.shift_gdate,r.start_time)<=tehranMinute()).sort((a,b)=>(a.shift_date+' '+a.start_time)<(b.shift_date+' '+b.start_time)?1:-1)[0];if(P&&(S.planningUpcomingError||S.calAllError)&&!S.offlineOnly)return '<div class="card mu">شیفت بعدی همهٔ داروخانه‌ها قابل دریافت نیست. صفحه را تازه کنید.</div>';if(!s)return '';const z=s.planning?['n',planningLabel(s)]:stL(s);
 return `<div class="card nx"><div class="ml">${up?'شیفت بعدی':'آخرین شیفت'}</div><div class="r"><b>${P?`${jd(s.shift_date)} · <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi>`:esc(s.pharmacist_name)}</b><b>${fmt(s.amount)} <small>${RL()}</small></b></div><div class="r"><small>${P?`${esc(s.pharmacy_name||phNm(s.pharmacy_id)||curP()?.name||'')} · ${fh(s.hours)}${s.substitute_name?' · جایگزین: '+esc(s.substitute_name):''}`:`${jd(s.shift_date)} · <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> · ${fh(s.hours)}`}</small><span class="st ${z[0]}">${z[1]}</span></div></div>`}
function weekCard(list){const L=list.filter(s=>s.status!='voided'&&s.status!='rejected'),now=new Date(),w0=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(now.getDay()+1)%7),
 f=new Intl.DateTimeFormat('en-u-ca-persian',{year:'numeric',month:'numeric',day:'numeric'});let cells='',pc=0,all=0,ns=0;
 ['ش','ی','د','س','چ','پ','ج'].forEach(x=>cells+=`<div class="h">${x}</div>`);
 for(let i=0;i<7;i++){const d=new Date(w0.getFullYear(),w0.getMonth(),w0.getDate()+i),q=f.formatToParts(d),g=n=>+q.find(x=>x.type==n).value,k=`${g('year')}/${pad(g('month'))}/${pad(g('day'))}`,
  D=L.filter(s=>s.shift_date==k);let c='';D.forEach(s=>{const x=shSt(s);if(x!='n'){all++;if(x=='p')pc++;if(x!='s')ns++}if(!c||c=='n'||(x=='p')||(x=='c'&&c=='s'))c=x});
  cells+=`<div class="d ${c} ${k==todK()?'tdy':''}">${pn(g('day'))}</div>`}
 const m=!all?'این هفته شیفتی ثبت نشده':pc?`${pn(pc)} شیفت این هفته در انتظار تأیید است`:ns?'شیفت‌های این هفته تأیید شده‌اند؛ تسویه باقی است':'همه‌ی شیفت‌های این هفته تسویه شده';
 return `<div class="card wk"><div class="ml">این هفته</div><div class="cal" style="margin-top:8px">${cells}</div><p style="color:var(--${!all?'mu':pc?'wa':ns?'bl':'ok'})">${m}</p></div>`}

function anCard(list,all=false){const L=list.filter(s=>s.status=='confirmed'),T=tj(),ms=[];let y=T[0],m=T[1];
 for(let i=0;i<6;i++){ms.unshift([y,m]);m--;if(m<1){m=12;y--}}
 const K=a=>`${a[0]}/${pad(a[1])}/`,agg=(a,cap)=>{const k=K(a),r={h:0,a:0,by:{}};L.filter(s=>s.shift_date.startsWith(k)&&(!cap||+s.shift_date.split('/')[2]<=cap)).forEach(s=>{r.h+=s.hours;r.a+=s.amount;const o=r.by[s.pharmacist_id]||(r.by[s.pharmacist_id]={n:s.pharmacist_name,h:0,a:0,c:0});o.h+=s.hours;o.a+=s.amount;o.c++});return r},
 D=ms.map(a=>agg(a)),cur=D[5],pre=agg(ms[4],T[2]),mx=Math.max(...D.map(x=>x.a),1),r2=v=>Math.round(v*100)/100,
 dl=(a,b)=>!b?'<span class="dl2">—</span>':`<span class="dl2 ${a>=b?'u':'d'}" dir="ltr" style="unicode-bidi:isolate">${a>=b?'+':'−'}${pn(Math.abs(Math.round((a-b)/b*100)))}٪</span>`;
 const rows=Object.entries(cur.by).sort((a,b)=>b[1].a-a[1].a).map(([id,o])=>{const q=pre.by[id];return `<div class="pc"><div><b>${esc(o.n)}</b><small>${fh(r2(o.h))} · ${pn(o.c)} شیفت</small></div><div style="text-align:left"><b>${fmt(o.a)}</b><small>${q?dl(o.a,q.a):'ماه قبل: —'}</small></div></div>`});
 if(all)return rows.join('');
 return `<div class="card"><div class="ml">تحلیل ماهانه · فقط شیفت‌های تأییدشده</div>
 <div class="kps" style="margin:10px 0 0"><div class="kp" style="cursor:default"><span>مبلغ ${MN[T[1]-1]}</span><b>${fmt(cur.a)}</b><small>${RL()} · ${dl(cur.a,pre.a)} نسبت به ماه قبل تا همین روز</small></div><div class="kp" style="cursor:default"><span>ساعت ${MN[T[1]-1]}</span><b>${fhT(r2(cur.h))}</b><small>${dl(cur.h,pre.h)} نسبت به ماه قبل تا همین روز</small></div></div>
 <div class="bars">${D.map((x,i)=>`<div class="c ${i==5?'now':''}">${x.a?`<small class="bv">${cpS(x.a)}</small>`:''}<i style="height:${Math.round(x.a/mx*100)}%" title="${fmt(x.a)}"></i><small>${MN[ms[i][1]-1]}</small></div>`).join('')}</div>
 ${rows.length?`<div class="ml" style="margin:12px 0 2px">به تفکیک مسئول فنی</div>${homeSummaryList(rows,x=>x,'openHomeAnalysisMembers()','مشاهده همه مسئولان فنی')}`:'<p class="mu" style="margin:8px 0 0">این ماه هنوز شیفت تأییدشده‌ای نیست.</p>'}</div>`}

function openHomeAnalysisMembers(){openSheet('به تفکیک مسئول فنی',anCard(S.shifts,true))}

const HOME_SHIFT_PREVIEW_LIMIT=3;
function upcomingMoreRow(label,action=''){
 return `<div class="gc upcoming-more"><button type="button" class="clean-row"${action?` onclick="${action}"`:''}><span>${label}</span><span class="row-chevron">${uiChevron()}</span></button></div>`;
}

function planRows(own){const L=homeUpcomingRows(own);
  if(S.planningUpcomingError||(own&&S.calAllError))return '<div class="card mu" role="status">شیفت‌های پیش رو کامل بارگذاری نشدند. صفحه را تازه کنید.</div>';
 if(!L.length)return '<div class="card mu" style="margin-bottom:12px">شیفت آینده‌ای ثبت نشده است.</div>';
 const V=S.plAll?L:L.slice(0,HOME_SHIFT_PREVIEW_LIMIT);
 return V.map(s=>s.planning?`<button type="button" class="card upcoming-summary" onclick="openUpcomingPlanning('${esc(s.id)}','${esc(s.shift_gdate)}','${esc(s.pharmacy_id)}',${!!s.incoming})"><span class="upcoming-main"><b>${jd(s.shift_date)}${own?' · '+esc(s.pharmacy_name||phNm(s.pharmacy_id)||'داروخانه'):' · '+esc(s.pharmacist_name)}</b><small class="mu"><bdi dir="ltr">${esc(s.start_time)} – ${esc(s.end_time)}</bdi> · ${fh(s.hours)}${s.incoming?' · جایگزینی دریافتی':''}</small></span><span class="upcoming-amount"><b>${fmt(s.amount)}</b><small class="mu">${RL()}</small></span><span class="row-chevron">${uiChevron()}</span></button>`:`<div class="card plc upcoming-compact" style="--ph-color:${phCol(s.pharmacy_id)}"><b>${jd(s.shift_date)}${own?' · '+esc(phNm(s.pharmacy_id)||'داروخانه'):' · '+esc(s.pharmacist_name)}</b><small class="mu"><bdi dir="ltr">${s.start_time}–${s.end_time}</bdi> · ${fh(s.hours)} · ${fmt(s.amount)} ${RL()}${s.substitute_name?' · جایگزین: '+esc(s.substitute_name):''}</small>${own&&s.pharmacy_id===S.cur?`<div class="plb">${canResubmitShift(s)?`<button class="pib" onclick="openRejectedShift('${s.id}')">اصلاح</button>`:''}<button class="pib" style="color:var(--ok);border-color:var(--ok)" aria-label="انجام شد" title="انجام شد" onclick="planAsk('${s.id}')"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><button class="pib d" aria-label="حذف" title="حذف" onclick="planDel('${s.id}')"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><button class="pib" aria-label="اشتراک‌گذاری" title="اشتراک‌گذاری" onclick="shareTxt('${s.pharmacy_id}','${s.id}')"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button></div>`:''}</div>`).join('')+(!S.plAll&&L.length>HOME_SHIFT_PREVIEW_LIMIT?upcomingMoreRow(`مشاهده همه شیفت‌ها (${pn(L.length)})`,'plMore()'):'')}
function planCard(own){const L=own?S.plan.filter(s=>s.pharmacist_id==S.me.id):S.plan;if(!L.length&&!own&&!upcomingPlanningRows().length)return'';S.plOwn=!!own;
 return `<div class="gt np">شیفت‌های پیش رو</div><div id="pl_list">${planRows(own)}</div>`}
function plMore(){S.plAll=true;const html=planRows(S.plOwn);S.plAll=false;openSheet('شیفت‌های پیش رو',html.replace(/<button type="button" class="wide" style="margin-bottom:12px" onclick="plMore\(\)">[^<]*<\/button>/,''))}

function planAsk(id){const s=S.plan.find(x=>x.id==id);if(!s)return;askYes('انجام شد؟',`شیفت ${jd(s.shift_date)} · ${s.start_time}–${s.end_time} به مبلغ <b>${fmt(s.amount)} ${RL()}</b> به‌عنوان شیفت انجام‌شده ثبت شود؟`,'ثبت شیفت',()=>planDone(id))}
const completingPlans=new Set();
async function planDone(id){
 const s=S.plan.find(x=>x.id==id);
 if(!s||completingPlans.has(id))return;
 if(shiftMinute(s.shift_gdate,s.start_time)>tehranMinute())return msg('زمان شروع این شیفت هنوز نرسیده است',1);
 completingPlans.add(id);
 try{
  const r=s.uses_pharmacy_rate?await sb.rpc('complete_dated_shift',{p_id:id}):await sb.rpc('phase1_save_legacy_shift',{p_id:id,p_pharmacy:s.pharmacy_id,p_date:s.shift_date,p_gdate:s.shift_gdate,p_start:s.start_time,p_end:s.end_time,p_mode:s.rate_mode,p_value:s.rate_mode=='hourly'?s.rate:s.amount,p_substitute:s.substitute_name||'',p_note:s.note||''});
  if(r.error)return fail(r.error);
  S.plan=S.plan.filter(x=>x.id!=id);
  await loadShifts();
  const saved=S.shifts.find(x=>x.id==id);
  if(saved&&String(saved.substitute_name||'').trim())await autoOwed([saved]);
  home();msg(curP().owner_id?'شیفت ثبت شد و در انتظار تأیید مؤسس است':'شیفت ثبت شد');
 }catch(e){fail(e)}
 finally{completingPlans.delete(id)}
}
function planDel(id){askYes('حذف برنامه','این برنامه حذف شود؟','حذف',async()=>{const r=await sb.rpc('delete_planned',{p_id:id});if(r.error)return fail(r.error);quick('حذف شد',()=>{S.plan=S.plan.filter(x=>x.id!=id)})})}
const hmT=d=>new Date(d).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'}),dyT=d=>{const x=new Date(d);return x.toDateString()==new Date().toDateString()?'امروز':x.toLocaleDateString('fa-IR-u-ca-persian',{month:'long',day:'numeric'})};
async function loadCi(){if(!S.cur){S.ci=[];return}const r=await sb.from('shift_checkins').select('*').eq('pharmacy_id',S.cur).order('at',{ascending:false}).limit(60);S.ci=r.error?[]:r.data}
function homeCheckinRows(){const seen=new Set(),on=[];(S.ci||[]).forEach(c=>{const k=c.person_name.trim().toLowerCase();if(seen.has(k))return;seen.add(k);if(c.kind=='in')on.push(c)});
 return on;}
const homePresentRow=c=>`<div class="pc"><b>${esc(c.person_name)}</b><small>از ${dyT(c.at)} ساعت ${hmT(c.at)}</small></div>`;
const homeCheckinLogRow=c=>`<div class="pc"><span>${esc(c.person_name)} · ${c.kind=='in'?'ورود':'خروج'}</span><small>${dyT(c.at)} ${hmT(c.at)}</small></div>`;
function openHomeCheckins(present){openSheet(present?'الان در داروخانه':'ثبت‌های اخیر', (present?homeCheckinRows():(S.ci||[])).map(present?homePresentRow:homeCheckinLogRow).join(''))}
function ciCard(rec){const on=homeCheckinRows(),log=S.ci||[],names=[...new Set([S.me.full_name,...S.shifts.map(s=>s.substitute_name),...(S.ci||[]).map(c=>c.person_name)].filter(Boolean))];
 return `<div class="card"><div class="ml">الان در داروخانه</div>${on.length?homeSummaryList(on,homePresentRow,'openHomeCheckins(true)','مشاهده همه افراد حاضر'):'<p class="mu" style="margin:8px 0">کسی ثبت ورود نکرده است.</p>'}
 ${rec?`<div class="fm" style="margin-top:10px"><label>نام فرد<input id="ci_n" list="ci_l" value="${esc(S.ciN||'')}" placeholder="جایگزین یا خودتان"></label><datalist id="ci_l">${names.map(n=>`<option value="${esc(n)}">`).join('')}</datalist></div><div style="display:flex;gap:8px;margin-top:8px"><button class="p" style="flex:1" onclick="ciGo('in')">ثبت ورود</button><button style="flex:1" onclick="ciGo('out')">ثبت خروج</button></div>`:''}
 ${log.length?`<div class="ml" style="margin:12px 0 2px">آخرین ثبت‌ها</div>${homeSummaryList(log,homeCheckinLogRow,'openHomeCheckins(false)','مشاهده همه ثبت‌های اخیر',5)}`:''}</div>`}
async function ciGo(k){const n=($('#ci_n').value||'').trim();if(!n)return msg('نام را وارد کنید',1);S.ciN=n;const r=await sb.rpc('record_checkin',{p_pharmacy:S.cur,p_person:n,p_kind:k});if(r.error)return fail(r.error);await loadCi();home();msg(k=='in'?'ورود ثبت شد':'خروج ثبت شد')}
const futL=()=>{
 const now=tehranMinute();
 return S.shifts.filter(s=>s.pharmacist_id==S.me.id&&['pending','confirmed'].includes(s.status)&&
  bal(s).paid_confirmed+bal(s).paid_pending==0&&shiftMinute(s.shift_gdate,s.start_time)>now);
};
const futBanner=()=>{const L=futL();return L.length?`<div class="card"><b>${pn(L.length)} شیفت با تاریخ آینده به‌عنوان انجام‌شده ثبت شده است</b><p class="mu" style="margin:6px 0 10px">می‌توانید همه را یک‌جا به «شیفت‌های آینده» منتقل کنید.</p><button class="p bigp" onclick="fixFut()">انتقال به شیفت آینده</button></div>`:''};
let movingFutureShifts=false;
async function fixFut(){
 if(movingFutureShifts)return;
 movingFutureShifts=true;
 let moved=0;
 try{
  for(const s of futL()){
   const r=await sb.rpc('move_shift_to_plan',{p_id:s.id});
   if(r.error){fail(r.error);break}
   await dropOwed(s.id);
   moved++;
  }
  await loadShifts0();home();
  if(moved)msg(pn(moved)+' شیفت به شیفت‌های آینده منتقل شد');
 }catch(e){fail(e)}
 finally{movingFutureShifts=false}
}
async function autoFut(){S._af=S._af||{};if(!S.cur||S._af[S.cur]||!S.me||!futL().length)return;S._af[S.cur]=1;await fixFut()}
const statusTone=v=>({pending:'p',confirmed:'c',settled:'s',rejected:'x'})[v]||'';
const uiChevron=(back=false)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+(back?'M9 6l6 6-6 6':'M15 6l-6 6 6 6')+'"/></svg>';
function compactStatusFilter(anchor,title,options,selected,apply){
 const payment=title==='وضعیت پرداخت';
 const optionsHtml=options.map(([v,t])=>`<button type="button" class="filter-option clean-row" data-filter-option="${v}" aria-pressed="${selected===v}"><span class="filter-option-name"><i class="status-dot" data-status="${v}"></i>${t}</span><span class="filter-tick" aria-hidden="true">${selected===v?'✓':''}</span></button>`).join('');
 if(!anchor||!matchMedia('(min-width:768px)').matches||!HTMLElement.prototype.showPopover){
  const sheet=openSheet(title,'<div class="gc shift-filter-options '+(payment?'payment-filter-options':'')+'">'+optionsHtml+'</div>');
  sheet.querySelectorAll('[data-filter-option]').forEach(b=>b.onclick=()=>{apply(b.dataset.filterOption);closeSheet(1)});
  return;
 }
 document.querySelector('.desktop-status-popover')?.remove();
 const pop=document.createElement('div');pop.className='desktop-status-popover'+(payment?' payment-filter-options':'');pop.setAttribute('popover','auto');pop.setAttribute('aria-label',title);pop.innerHTML=optionsHtml;document.body.append(pop);
 const close=()=>{if(pop.matches(':popover-open'))pop.hidePopover();pop.remove();anchor.setAttribute('aria-expanded','false');window.removeEventListener('resize',close);window.removeEventListener('scroll',onScroll,true)};
 const onScroll=e=>{if(!(e.target instanceof Node)||!pop.contains(e.target))close()};
 pop.addEventListener('toggle',()=>{if(!pop.matches(':popover-open'))close()});
 pop.querySelectorAll('[data-filter-option]').forEach(b=>b.onclick=()=>{apply(b.dataset.filterOption);close();anchor.focus()});
 pop.showPopover();anchor.setAttribute('aria-expanded','true');
 const r=anchor.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;
 pop.style.left=Math.max(8,Math.min(r.right-w,innerWidth-w-8))+'px';
 pop.style.top=(r.bottom+h+8<=innerHeight?r.bottom+6:Math.max(8,r.top-h-6))+'px';
 window.addEventListener('resize',close);window.addEventListener('scroll',onScroll,true);
}
function shiftList(){const v=S.sf||'all';return (curM()?.ended_at?'':futBanner())+`<div class="shift-history-toolbar"><span class="shift-history-title">سوابق شیفت‌ها</span><div class="gc shift-filter-card"><button type="button" class="filter-trigger clean-row" aria-haspopup="true" aria-expanded="false" onclick="openShiftFilter(this)"><span>وضعیت شیفت‌ها</span><span class="filter-value-wrap"><b id="shift-filter-value" data-status="${v}">${sfl.find(f=>f[0]===v)?.[1]||'همه'}</b>${uiChevron()}</span></button></div></div><div id="sl_rows">${shRows()}</div>`}
function openShiftFilter(anchor){compactStatusFilter(anchor,'وضعیت شیفت‌ها',sfl,S.sf||'all',shFil);if(S.offlineOnly&&$('#sh1'))$('#sh1').dataset.offlineLocalSheet='1';}



function ownShiftListRows(primary,other,me){
 const rows=new Map();
 for(const row of [...primary,...other])if(row.pharmacist_id===me&&row.status!=='planned'&&!rows.has(row.id))rows.set(row.id,row);
 return [...rows.values()];
}
function shRows(){const me=S.me.id,PO=curP()?.owner_id,cs=stOpen(),g={},act=s=>s.status!='voided'&&s.status!='rejected',pnm=(phNm(S.cur)||curP()?.name||'').trim(),fl=(S.sf||'all')!='all',ck=monP().slice(0,7);
 S.shO=S.shO||{};
 const personal=S.pg==='sh'&&S.me.role==='pharmacist'&&!curM()?.ended_at;
 const base=personal?ownShiftListRows(S.shifts,S.calAll||[],me):S.shifts;
 const received=personal?incomingShiftRows():[];
 const seen=new Set(base.map(s=>s.id));
 [...base,...received.filter(s=>!seen.has(s.id))].filter(shF).sort((a,b)=>byDate(b,a)).forEach(s=>{const k=s.shift_date.slice(0,7);(g[k]=g[k]||[]).push(s)});
 const keys=Object.keys(g);
 const rows=keys.map((k,ix)=>{const A=g[k].filter(s=>act(s)&&!s.financial_voided),pend=base.filter(s=>s.shift_date.startsWith(k+'/')&&s.status=='pending').length,
  op=S.shO[k]!==undefined?S.shO[k]:(fl||k==ck||(ix==0&&!keys.includes(ck)));
  const total=`${personal?'جمع ناخالص':'جمع'+(pnm?' '+esc(pnm):'')}: ${fmt(A.reduce((a,s)=>a+(Number(s.amount)||0),0))} ${RL()}`;
  const pending=pend?`<span class="st p mp">${pn(pend)} در انتظار تأیید</span>`:'';
  const head=monthHeader(k,g[k].length,'شیفت',total,op,`shMo(this,'${k}')`,pending);
  const body=g[k].map(s=>{if(s.incoming)return incomingShiftCard(s);const z=stL(s),b=bal(s),vr=shiftVoidControls(s,b),bt=`${canResubmitShift(s)?`<button class="p" onclick="openRejectedShift('${s.id}')">اصلاح</button>`:''}`+(s.pharmacy_id!==S.cur?'':`${!curM()?.ended_at&&act(s)&&s.pharmacist_id==me&&!(b.paid_confirmed+b.paid_pending>0)&&!vr.pending?`<button class="d" onclick="voidS('${s.id}')">ابطال</button>`:''}${cs&&act(s)&&s.status=='confirmed'&&rem(s)>0?`<button class="p" onclick="settleOne('${s.id}')">تسویه شد</button>`:''}${act(s)&&s.pharmacist_id==me?`<button class="shi" aria-label="اشتراک‌گذاری" title="اشتراک‌گذاری" onclick="shareTxt('${s.pharmacy_id}','${s.id}')"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button>`:''}`);
  return shiftWorkCard(s,personal?(phNm(s.pharmacy_id)||s.pharmacist_name):s.pharmacist_name,z,`${isSubSh(s)?`<small class="shift-context">${S.me.role==='pharmacist'?'جایگزین: ':'جایگزین: '}${esc(s.substitute_name)}${S.me.role==='pharmacist'?' · خارج از کارکرد شخصی':''}</small>`:''}
  ${(personal?S.ms.find(m=>m.pharmacy_id===s.pharmacy_id)?.pharmacies.owner_id:PO)&&s.status=='confirmed'?`<small>پرداخت تأییدشده: <bdi>${fmt(b.paid_confirmed)} ${RL()}</bdi></small>${b.paid_pending?`<small>پرداخت در انتظار تأیید: <bdi>${fmt(b.paid_pending)} ${RL()}</bdi></small>`:''}`:''}${s.reject_reason?`<small>${esc(s.reject_reason)}</small>`:''}${s.void_reason?`<small>${esc(s.void_reason)}</small>`:''}${vr.label}`,bt+vr.action)}).join('');
  return `<div class="smo ${op?'open':''}" data-mk="${k}">${head}<div class="cw ${op?'open':''}" ${op?'':'inert'}><div class="mb">${body}</div></div></div>`}).join('');
 return `${rows||'<div class="card mu">شیفتی برای نمایش نیست.</div>'}`}
function shMo(button,key){S.shO[key]=toggleMonth(button)}
async function dropOwed(id){if(S.me.role!='pharmacist')return;try{const d=await sb.from('substitute_entries').delete().eq('shift_id',id).eq('kind','owed');if(d.error){msg('شیفت ابطال شد، ولی بدهی آن حذف نشد: '+d.error.message,1);return}S.ent=(S.ent||[]).filter(e=>!(e.shift_id==id&&e.kind=='owed'))}catch(e){}}
function voidS(id){askWhy('ابطال شیفت','ابطال',async r=>{
 const s=S.shifts.find(x=>x.id===id);if(s?.status==='confirmed'&&curP()?.owner_id){const request=await sb.rpc('request_shift_void',{p_shift:id,p_reason:r});if(request.error)return fail(request.error);await loadShifts();home();msg('درخواست ابطال ارسال شد');return;}
 const x=await sb.rpc('void_shift',{p_id:id,p_reason:r});if(x.error)return fail(x.error);await dropOwed(id);quick('شیفت ابطال شد',()=>setSt(S.shifts,id,'voided','void_reason',r))})}

function shiftVoidControls(shift,balance){
 const empty={pending:false,label:'',action:''};
 if(historyMoved(shift)>0)return {pending:true,label:'<small>مانده منتقل‌شده؛ سابقه محفوظ است</small>',action:''};
 if(shift.pharmacy_id!==S.cur||shift.status!=='confirmed'||!curM()||curM().ended_at||!S.voidRequests)return empty;
 const request=S.voidRequests.get(shift.id);
 const pharmacist=shift.pharmacist_id===S.me.id;
 const owner=curP()?.owner_id===S.me.id&&!pharmacist;
 if(request?.status==='pending'){
  const label='<small>درخواست ابطال در انتظار پاسخ طرف مقابل</small>';
  const action=request.requested_by!==S.me.id&&(pharmacist||owner)?`<button type="button" onclick="reviewShiftVoid('${shift.id}')">بررسی درخواست ابطال</button>`:'';
  return {pending:true,label,action};
 }
 if(!owner)return empty;
 const label=request?.status==='rejected'?'<small>درخواست ابطال رد شد</small>':'';
 const action=balance.paid_confirmed+balance.paid_pending>0?'':`<button type="button" onclick="requestShiftVoid('${shift.id}')">درخواست ابطال</button>`;
 return {pending:false,label,action};
}
function requestShiftVoid(id){
 askWhy('درخواست ابطال شیفت','ارسال درخواست',async reason=>{
  const result=await sb.rpc('request_shift_void',{p_shift:id,p_reason:reason});
  if(result.error)return fail(result.error);
  await loadShifts();home();msg('درخواست ابطال برای مسئول فنی ارسال شد');
 })
}
function reviewShiftVoid(id){
 const shift=S.shifts.find(s=>s.id===id);
 const request=S.voidRequests?.get(id);
 if(!shift||shift.status!=='confirmed'||request?.status!=='pending'||request.requested_by===S.me.id||(shift.pharmacist_id!==S.me.id&&curP()?.owner_id!==S.me.id))return;
 const balance=bal(shift),paid=balance.paid_pending+balance.paid_confirmed>0;
 const amount=`<bdi>${fmt(shift.amount)} ${RL()}</bdi>`;
 const owner=MB.find(m=>m.user_id===request.requested_by)?.name;
 const payment=[balance.paid_confirmed>0?'پرداخت تأییدشده':'',balance.paid_pending>0?'پرداخت در انتظار تأیید':''].filter(Boolean).join(' و ');
 const effect=balance.paid_confirmed>0?'برای این شیفت پرداخت تأییدشده ثبت شده است و امکان ابطال شیفت وجود ندارد.':
  balance.paid_pending>0?'برای این شیفت پرداختی در انتظار تأیید است و فعلاً امکان ابطال شیفت وجود ندارد. وضعیت پرداخت را در بخش مالی بررسی کنید.':
  `با تأیید شما، شیفت ابطال می‌شود و ${amount} از ماندهٔ قابل پرداخت کم می‌شود.`;
 const field=(label,value)=>`<div><dt>${label}</dt><dd>${value}</dd></div>`;
 const note=(label,value)=>`<div class="void-review-text"><span class="void-review-label">${label}</span><p>${esc(value)}</p></div>`;
 openSheet('درخواست ابطال شیفت',`<div class="card">
 <div class="void-review-head"><div><span>داروخانه</span><b>${esc(phNm(shift.pharmacy_id)||'—')}</b></div>
 <div class="void-review-total"><span>مبلغ شیفت</span><b>${amount}</b></div></div>
 <dl class="void-review-details">
 ${field('تاریخ',esc(jd(shift.shift_date)))}
 ${field('ساعت شروع و پایان',`<bdi dir="ltr">${esc(shift.start_time)}–${esc(shift.end_time)}</bdi>`)}
 ${field('مدت کار',fh(shift.hours))}
 ${field('وضعیت پرداخت',payment||'پرداختی ثبت نشده')}
 ${field('درخواست‌دهنده',owner&&owner!=='—'?esc(owner)+' (مؤسس)':'مؤسس داروخانه')}
 ${shift.substitute_name?field('جایگزین',esc(shift.substitute_name)):''}
 </dl>
 ${note('دلیل درخواست ابطال',request.reason)}
 ${shift.note?.trim()?note('توضیحات شیفت',shift.note):''}
 <p class="mu void-review-effect">${effect}</p></div>
 <div class="void-review-actions">
 ${paid?'':`<button class="p wide" onclick="decideShiftVoid('${id}',true)">تأیید و ابطال شیفت</button>`}
 <button class="wide" onclick="decideShiftVoid('${id}',false)">رد درخواست</button></div>`);
}
async function decideShiftVoid(id,approve){
 const request=S.voidRequests?.get(id);
 if(request?.status!=='pending')return;
 const result=await sb.rpc('decide_shift_void',{p_request:request.id,p_approve:approve});
 if(result.error)return fail(result.error);
 if(approve)await dropOwed(id);
 closeSheet(1);await loadShifts();home();msg(approve?'شیفت ابطال شد':'درخواست ابطال رد شد');
}

// ================= بخش ۲ =================
const bal=s=>(s.pharmacy_id!==S.cur?S.calBal?.[s.id]:S.bal[s.id])||{paid_confirmed:0,paid_pending:0};
const rem=s=>Math.max(0,s.amount-bal(s).paid_confirmed-bal(s).paid_pending-historyMoved(s));
const dsel=id=>{const[y,mo,d]=tj(),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,i]);
 return `<div class="dt dw" id="${id}"><select>${opt(ys,y)}</select><select>${opt(MN.map((n,i)=>[i+1,n]),mo)}</select><select>${opt([...Array(31)].map((_,i)=>[i+1,i+1]),d)}</select><button type="button" class="dbtn" onclick="pickD('${id}')">${dTx(y,mo,d)}</button></div>`};
const rd=id=>{const s=document.querySelectorAll('#'+id+' select'),jy=+s[0].value,jm=+s[1].value,jd=+s[2].value,[gy,gm,gd]=j2g(jy,jm,jd);
 return{j:`${jy}/${pad(jm)}/${pad(jd)}`,g:`${gy}-${pad(gm)}-${pad(gd)}`}};
const shiftLbl=(id,shifts=S.shifts)=>{const s=shifts.find(x=>x.id==id);return s?`${s.shift_date} <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi>`:'—'};
const nm=v=>v?fmtN(num(v)):'';

// ---------- صف تأیید شیفت (مؤسس) ----------
function approvalQueueRows(){return S.shifts.filter(s=>s.status==='pending')}
function approvalQueueCard(s){return `<div class="lr" data-notification-shift="${esc(s.id)}" tabindex="-1"><div class="lt"><b>${esc(s.pharmacist_name)}</b><span>${fmt(s.amount)} ${RL()}</span></div>
 <small class="mu">${s.shift_date} · <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> · ${fh(s.hours)}${s.substitute_name?' · جایگزین: '+esc(s.substitute_name):''}</small>${s.note?`<div class="mu">${esc(s.note)}</div>`:''}
 <div class="fb"><button class="p" onclick="okS('${s.id}')">تأیید</button><button class="d" onclick="noS('${s.id}')">رد</button></div></div>`;}
function queue(){const q=approvalQueueRows();
 return `<section class="approval-queue"><div class="gt">صف تأیید شیفت‌ها <span class="mu" style="font-weight:400">(${pn(q.length)} مورد)</span></div>
 ${q.length?`<div class="approval-queue-grid gc g2" style="padding:0 16px">${q.map(approvalQueueCard).join('')}</div>${q.length>3?`<div class="gc approval-queue-more"><button type="button" class="clean-row" onclick="openApprovalQueue()"><span>مشاهده همه شیفت‌های در انتظار تأیید (${pn(q.length)})</span><span class="row-chevron">${uiChevron()}</span></button></div>`:''}`:
 '<div class="gc approval-queue-empty"><p class="mu" style="padding:14px 0;margin:0;text-align:center">شیفتی در انتظار تأیید نیست.</p></div>'}</section>`}
function openApprovalQueue(){const q=approvalQueueRows();const sheet=openSheet('صف تأیید شیفت‌ها ('+pn(q.length)+')',`<div class="gc" style="padding:0 16px">${q.map(approvalQueueCard).join('')}</div>`);sheet.dataset.approvalQueue='1';return sheet}
function closeApprovalQueue(){if($('#sh1')?.dataset.approvalQueue)closeSheet(1,true)}
async function okS(id){
 const shift=S.shifts.find(s=>s.id===id);
 const r=shift?.uses_pharmacy_rate
  ? await sb.rpc('confirm_dated_shift',{p_id:id,p_amount:shift.amount})
  : await sb.rpc('phase1_confirm_legacy_shift',{p_id:id,p_amount:shift?.amount});
 if(r.error){if(shift?.uses_pharmacy_rate){await loadShifts();home()}return fail(r.error)}
 closeApprovalQueue();quick('شیفت تأیید شد',()=>setSt(S.shifts,id,'confirmed'));
}
function noS(id){askWhy('رد شیفت','رد',async t=>{
 const r=await sb.rpc('reject_shift',{p_id:id,p_reason:t});if(r.error)return fail(r.error);closeApprovalQueue();quick('شیفت رد شد',()=>setSt(S.shifts,id,'rejected','reject_reason',t))})}

// ---------- پرداخت‌ها ----------
function payCard(){const me=S.me,own=curP().owner_id==me.id,live=curM()&&!curM().ended_at;
 return `${own?'<div class="owner-payment-overview"><h2 class="owner-payment-heading">مانده قابل پرداخت به هر مسئول فنی</h2>':'<div class="cols eq"><div class="c1"><div class="card"><h2>پرداخت‌ها</h2><p class="mu" style="margin-top:-4px">دریافتی را ثبت کنید تا مؤسس پرداخت را تأیید کند. مبلغ پس از تأیید طرف مقابل از مانده کم می‌شود.</p></div></div><div class="c2">'}
${live?`<div class="gc np owner-payment-register"><div class="srow tap add" onclick="openPay()"><span class="plus">+</span><b>${own?'ثبت پرداخت جدید':'ثبت دریافتی'}</b></div></div>`:''}
 ${own?debtCard()+ownerTransferSummary()+'</div>':'</div></div>'}${payList(own)}`}
const pendMe=()=>S.pay.filter(p=>p.status=='pending'&&p.created_by!=S.me.id).length,bdg=n=>n?`<span class="bdg">${pn(n)}</span>`:'';
const pfl=[['all','همه'],['pending','در انتظار تأیید'],['confirmed','تأییدشده'],['void','ردشده و ابطال‌شده']];
function payList(own=false){const v=S.pyf||'all';return `<div class="payment-history-toolbar">${own?'<span class="payment-history-title">سوابق پرداخت‌ها</span>':''}<div class="gc payment-filter-card"><button type="button" class="filter-trigger clean-row" aria-haspopup="true" aria-expanded="false" onclick="openPaymentFilter(this)"><span>وضعیت پرداخت</span><span class="filter-value-wrap"><b id="payment-filter-value" data-status="${v}">${pfl.find(f=>f[0]===v)?.[1]||'همه'}</b>${uiChevron()}</span></button></div></div><div id="pl_rows">${payRows()}</div>`}
function openPaymentFilter(anchor){compactStatusFilter(anchor,'وضعیت پرداخت',pfl,S.pyf||'all',payFil)}
function payFil(v){if(!pfl.some(f=>f[0]===v))return;S.pyf=v;const label=$('#payment-filter-value');if(label){label.textContent=pfl.find(f=>f[0]===v)[1];label.dataset.status=v;}const rows=$('#pl_rows');if(rows)rows.innerHTML=payRows()}
function payF(p){const f=S.pyf||'all';return f=='all'||(f=='void'?(p.status=='rejected'||p.status=='voided'):p.status==f)}
const paymentDetailLabel=open=>`<span>${open?'بستن':'جزئیات'}</span><svg class="payment-detail-chevron" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;
function setPaymentDetailState(b,open){if(!b)return;b.innerHTML=paymentDetailLabel(open);b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'بستن جزئیات':'مشاهده جزئیات');}
function payRow(p,full,pharmacy=curP(),readOnly=false){const me=S.me,own=pharmacy.owner_id==me.id,z=p.status=='pending'?'p':p.status=='confirmed'?'s':'x';
 const who=own?esc(p.pharmacist_name):(p.created_by==me.id?'ثبت: شما':'ثبت: مؤسس');
 const sub=`${jd(p.paid_date)} · ${own?who+' · ثبت: '+(p.created_by==me.id?'شما':'مسئول فنی'):who}`;
 const live=!readOnly&&curM()&&!curM().ended_at,canOk=live&&p.status=='pending'&&p.created_by!=me.id,canVoid=live&&((p.status=='pending'&&p.created_by==me.id)||(p.status=='confirmed'&&((!curP().owner_id&&p.created_by==me.id)||me.is_admin)));
 return `<div class="sr pr"><div class="pm"><b>${fmt(p.amount)} ${RL()}</b><small>${sub}</small>${p.note?`<small>${esc(p.note)}</small>`:''}${p.reject_reason?`<small>${esc(p.reject_reason)}</small>`:''}${p.void_reason?`<small>${esc(p.void_reason)}</small>`:''}</div>
 <div class="am"><span class="st ${z}" style="display:block">${ST[p.status]||p.status}</span></div>
 ${full?`<div class="fb pa"><button class="payment-detail-toggle" aria-label="مشاهده جزئیات" aria-expanded="false" onclick="pit('${p.id}',this)">${paymentDetailLabel(false)}</button>${canOk?`<button class="p" onclick="okP('${p.id}')">${own?'تأیید':'تأیید دریافت وجه'}</button><button class="d" onclick="noP('${p.id}')">رد</button>`:''}${canVoid?`<button class="d" onclick="voidP('${p.id}')">ابطال</button>`:''}</div><div id="pi_${p.id}" class="mu pit" hidden></div>`:''}</div>`}
function payMo(button,key){S.payMonths??={};S.payMonths[key]=toggleMonth(button)}
function payRows(){const g={};S.pay.filter(payF).slice().sort((a,b)=>a.paid_date<b.paid_date?1:a.paid_date>b.paid_date?-1:0).forEach(p=>{const k=p.paid_date.slice(0,7);(g[k]=g[k]||[]).push(p)});
 const rows=Object.keys(g).map((k,i)=>{const open=S.payMonths?.[k]??i===0;return `<div class="smo ${open?'open':''}">${monthHeader(k,g[k].length,'دریافتی',`تأییدشده: ${fmt(g[k].filter(p=>p.status==='confirmed').reduce((a,p)=>a+p.amount,0))} ${RL()}`,open,`payMo(this,'${k}')`)}<div class="cw ${open?'open':''}" ${open?'':'inert'}><div class="mb">${g[k].map(p=>payRow(p,1)).join('')}</div></div></div>`}).join('');
 return rows||'<div class="card mu">پرداختی برای نمایش نیست.</div>'}
function payForm(own){
 if(!own)return `<div class="receipt-form np">
 <div class="gc"><div class="srow"><span class="k">تاریخ پرداخت</span>${dsel('p_d')}</div>
 <label class="srow"><span class="k">مبلغ کل (${RL()})</span><input id="p_t" aria-label="مبلغ کل" inputmode="numeric" dir="ltr" oninput="this.value=nm(this.value);split()"></label>
 <label class="srow"><span class="k">توضیحات</span><input id="p_n" aria-label="توضیحات" placeholder="اختیاری"></label></div>
 <p class="mu receipt-hint">مبلغ از قدیمی‌ترین شیفت تأییدشده با مانده قابل ثبت تقسیم می‌شود. مبلغ هر شیفت قابل تغییر است.</p>
 <div id="p_rows"></div><div id="p_s" class="receipt-summary"></div>
 <button id="receipt-submit" class="p wide" disabled onclick="savePay()">ثبت دریافتی و ارسال برای تأیید مؤسس</button></div>`;

 const ps=[...new Map(S.shifts.filter(s=>s.status=='confirmed').map(s=>[s.pharmacist_id,s.pharmacist_name])).entries()];
 return `<div id="owner-payment-form" class="owner-pay-form np">
 <section class="owner-pay-section" aria-labelledby="owner-pay-info-title">
  <h3 id="owner-pay-info-title">اطلاعات پرداخت</h3>
  <div class="gc owner-pay-fields">
   <label class="srow owner-pay-field"><span class="k">مسئول فنی</span><select id="p_p" aria-label="مسئول فنی" onchange="split()">${opt(ps,ps[0]?.[0])}</select></label>
   <div class="srow owner-pay-field"><span class="k">تاریخ پرداخت</span>${dsel('p_d')}</div>
   <label class="srow owner-pay-field owner-pay-note"><span class="k">توضیحات</span><input id="p_n" placeholder="اختیاری" aria-label="توضیحات"></label>
  </div>
 </section>
 <section class="owner-pay-section owner-pay-amount" aria-labelledby="owner-pay-amount-title">
  <label id="owner-pay-amount-title" for="p_t">مبلغ کل پرداخت</label>
  <div class="owner-pay-amount-input"><input id="p_t" inputmode="numeric" dir="ltr" placeholder="۰" aria-label="مبلغ کل پرداخت" oninput="this.value=nm(this.value);split()"><span>${RL()}</span></div>
  <div class="owner-pay-available"><span>مانده قابل ثبت برای شیفت‌ها</span><b id="p_available">—</b></div>
 </section>
 <section class="owner-pay-section owner-pay-alloc" aria-labelledby="owner-pay-alloc-title">
  <div class="owner-pay-section-head"><h3 id="owner-pay-alloc-title">تخصیص به شیفت‌ها</h3><span id="p_alloc_meta" class="mu"></span></div>
  <p class="mu owner-pay-hint">مبلغ از قدیمی‌ترین شیفت تأییدشده تقسیم می‌شود. مبلغ هر شیفت قابل تغییر است؛ پرداخت‌های تأییدشده و در انتظار تأیید از مانده کم شده‌اند.</p>
  <div id="p_rows"></div>
 </section>
 <div class="owner-pay-review"><div id="p_s" class="owner-pay-summary"></div>
 <button id="owner-payment-submit" type="button" class="p wide" onclick="savePay()">ثبت پرداخت و ارسال برای تأیید</button>
 <p class="mu owner-pay-caption">پرداخت پس از تأیید مسئول فنی در حساب تسویه منظور می‌شود.</p></div>
 </div>`}

function cand(){const el=$('#p_p'),pid=el?el.value:S.me.id;
 return S.shifts.filter(s=>s.status=='confirmed'&&s.pharmacist_id==pid&&rem(s)>0)
 .sort((a,b)=>a.shift_gdate<b.shift_gdate?-1:a.shift_gdate>b.shift_gdate?1:(a.start_time<b.start_time?-1:1))}
function split(){if(!$('#p_rows'))return;let left=num($('#p_t').value);const c=cand(),ownerForm=!!$('#owner-payment-form');
 if(ownerForm){
  $('#p_available').textContent=fmt(c.reduce((sum,s)=>sum+rem(s),0))+' '+RL();
  $('#p_alloc_meta').textContent=pn(c.length)+' شیفت';
 }
 $('#p_rows').innerHTML=c.length?`${c.map(s=>{const a=Math.min(left,dvr(rem(s)));left-=a;
 const field=`<input class="am" data-id="${s.id}" data-max="${rem(s)}" inputmode="numeric" value="${a?fmtN(a):''}" oninput="this.value=nm(this.value);sumP(1)"${ownerForm?' aria-label="مبلغ تخصیص به شیفت '+esc(s.shift_date)+'" placeholder="۰"':' style="width:120px;text-align:center"'}>`;
 if(ownerForm)return `<div class="owner-pay-shift"><div class="owner-pay-shift-info"><b>${esc(s.shift_date)}</b><small><bdi dir="rtl">${esc(s.start_time)} تا ${esc(s.end_time)}</bdi></small><small>قابل ثبت: <bdi>${fmt(rem(s))} ${RL()}</bdi></small></div><label class="owner-pay-shift-amount"><span>مبلغ تخصیص</span>${field}<small>${RL()}</small></label></div>`;
 return `<div class="sr pr" style="align-items:center"><div class="pm"><b>${s.shift_date}</b><small><bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> · قابل ثبت: <bdi>${fmt(rem(s))} ${RL()}</bdi></small></div>${field}</div>`}).join('')}`
  :'<p class="mu payment-empty">در حال حاضر هیچ شیفت تأییدشده‌ای با مبلغ قابل ثبت وجود ندارد.</p>';
 sumP()}
function sumP(syncTotal){
 const assigned=[...document.querySelectorAll('#p_rows .am')].reduce((sum,input)=>sum+num(input.value),0);
 const totalInput=$('#p_t');
 const receiptSubmit=$('#receipt-submit');if(receiptSubmit)receiptSubmit.disabled=assigned<=0||!document.querySelector('#p_rows .am');
 if(syncTotal)totalInput.value=assigned?fmtN(assigned):'';
 const unassigned=num(totalInput.value)-assigned;
 if($('#owner-payment-form')){
  $('#p_s').innerHTML=`<div class="owner-pay-summary-row"><span>جمع مبلغ تخصیص‌یافته</span><bdi><b>${fmtN(assigned)} ${RL()}</b></bdi></div>${unassigned>0?`<div class="owner-pay-unassigned"><bdi>${fmtN(unassigned)} ${RL()}</bdi> به هیچ شیفتی اختصاص نیافته و ثبت نمی‌شود.</div>`:''}`;
 }else $('#p_s').innerHTML=`جمع مبلغ برای شیفت‌ها: <bdi><b>${fmtN(assigned)} ${RL()}</b></bdi>${unassigned>0?`<div style="color:var(--wa)"><bdi>${fmtN(unassigned)} ${RL()}</bdi> به هیچ شیفتی اختصاص نیافته و ثبت نمی‌شود.</div>`:''}`;
}

async function savePay(){const own=curP().owner_id==S.me.id,pid=own?($('#p_p')||{}).value:S.me.id,inp=[...document.querySelectorAll('#p_rows .am')];
 if(!pid)return msg('مسئول فنی را انتخاب کنید.',1);
 const t=nI($('#p_t').value);
 if(!t)return msg('مبلغ کل را وارد کنید.',1);
 const amt=i=>{const a=nI(i.value),m=+i.dataset.max;return a>m&&a-m<K()?m:a},items=inp.map(i=>({shift_id:i.dataset.id,amount:amt(i)})).filter(x=>x.amount>0);
 if(!items.length)return msg('برای ثبت، مبلغی را به دست‌کم یک شیفت اختصاص دهید.',1);
 if(inp.some(i=>amt(i)>+i.dataset.max))return msg('مبلغ واردشده برای یکی از شیفت‌ها بیشتر از مبلغ قابل ثبت آن است. مبلغ همان ردیف را اصلاح کنید.',1);
 const s=items.reduce((a,x)=>a+x.amount,0);
 if(Math.abs(t-s)>=K()&&!confirm(`مبلغ واردشده ${fmt(t)} ${RL()} است. مبلغی که برای شیفت‌ها ثبت می‌شود ${fmt(s)} ${RL()} است. ثبت شود؟`))return;
 const d=rd('p_d');
 const r=await sb.rpc('create_payment',{p_pharmacy:S.cur,p_pharmacist:pid,p_date:d.j,p_gdate:d.g,p_items:items,p_note:$('#p_n').value});
 if(r.error)return fail(r.error);if($('#receipt-submit'))closeSheet(1);await loadShifts();home();msg(own?'پرداخت ثبت شد و در انتظار تأیید مسئول فنی است.':'دریافتی ثبت شد و در انتظار تأیید مؤسس است.')}
async function okP(id){const r=await sb.rpc('confirm_payment',{p_id:id});if(r.error)return fail(r.error);await loadShifts();home();msg('پرداخت تأیید شد')}
function noP(id){askWhy('رد پرداخت','رد',async t=>{
 const r=await sb.rpc('reject_payment',{p_id:id,p_reason:t});if(r.error)return fail(r.error);quick('پرداخت رد شد',()=>setSt(S.pay,id,'rejected','reject_reason',t))})}
function voidP(id){askWhy('ابطال پرداخت','ابطال',async t=>{
 const r=await sb.rpc('void_payment',{p_id:id,p_reason:t});if(r.error)return fail(r.error);quick('پرداخت ابطال شد',()=>setSt(S.pay,id,'voided','void_reason',t))})}
async function pit(id,b){const c=$('#pi_'+id);if(!c||c.dataset.busy)return;
 if(!c.hidden){c.dataset.busy=1;c.style.height=c.scrollHeight+'px';c.offsetHeight;c.classList.add('cl');c.style.height='0px';setPaymentDetailState(b,false);
  setTimeout(()=>{c.hidden=true;c.classList.remove('cl');c.style.height='';delete c.dataset.busy},380);return}
 c.dataset.busy=1;
 const r=await sb.from('payment_items').select('shift_id,amount').eq('payment_id',id);if(r.error){delete c.dataset.busy;return fail(r.error)}
 const shifts=b?.closest('#ph_history')?.history?.shifts||S.shifts;
 const opening=await sb.rpc('phase1_history_payment_details',{p_payment:id});
 c.innerHTML=[...r.data.map(x=>`${shiftLbl(x.shift_id,shifts)}: <b>${fmt(x.amount)}</b> ${RL()}`),...(opening.data||[]).map(x=>`پرداخت مانده انتقالی: <b>${fmt(Number(x.amount))}</b> ${RL()}`)].map(x=>'<div class="payment-detail-row">'+x+'</div>').join('')||'—';
 c.classList.add('cl');c.style.height='0px';c.hidden=false;c.offsetHeight;c.classList.remove('cl');c.style.height=c.scrollHeight+'px';setPaymentDetailState(b,true);
 setTimeout(()=>{c.style.height='';delete c.dataset.busy},380)}

// ---------- حساب خصوصی جایگزین‌ها (فقط داروساز) ----------
const EK={owed:'بستانکار (او شیفت رفت)',paid:'بدهکار (به او پرداختم)'};
const entOK=e=>!e.status||e.status=='confirmed',isLk=x=>!!x&&x.link_status=='active',isLkP=x=>!!x&&x.link_status=='pending';
const endedSub=x=>x?.link_status==='ended';
const ES={pending:['در انتظار تأیید','p'],confirmed:['تأییدشده','s'],rejected:['ردشده','x'],voided:['ابطال‌شده','x']};
const ENT_CHIP=e=>e.status&&ES[e.status]?`<span class="st ${ES[e.status][1]}">${ES[e.status][0]}</span>`:'';
function subBal(id){const sub=S.sub.find(x=>x.id===id),linked=isLk(sub)||endedSub(sub);return S.ent.filter(e=>e.substitute_id==id&&entOK(e)&&(!linked||e.status==='confirmed')).reduce((a,e)=>a+(e.kind=='owed'?e.amount:-e.amount),0)}
function subPend(id){const r={o:0,p:0,n:0};S.ent.filter(e=>e.substitute_id==id&&e.status=='pending').forEach(e=>{r.n++;if(e.kind=='owed')r.o+=e.amount;else r.p+=e.amount});return r}
function subView(){const s=S.sft||'sum';
 return `<div class="gt">حساب خصوصی جایگزین‌ها</div>${segHtml('seg_sft',[['sum','خلاصه'],['ent','تراکنش‌ها'],['rep','گزارش']],s,'sftGo')}<div id="sft_c">${subBody(s)}</div>`}
const subBody=s=>s=='ent'?subEnt():s=='rep'?subRepCard():subSum();
function sftGo(v){S.sft=v;segSet($('#seg_sft'),['sum','ent','rep'].indexOf(v));$('#sft_c').innerHTML=subBody(v)}
const noSub='<p class="mu" style="margin:14px 6px">ابتدا از بخش «خلاصه» یک جایگزین اضافه کنید.</p>';
const subLast=id=>{const d=S.ent.filter(e=>e.substitute_id==id&&e.kind=='owed').map(e=>String(e.entry_date)).sort().pop();return d||''};
function subRow(o){const x=o.x,b=o.b,l=subLast(x.id),pd=subPend(x.id),chip=endedSub(x)?'<span class="st p">پایان‌یافته</span>':isLk(x)?'<span class="st s" style="margin-inline-start:6px">متصل</span>':isLkP(x)?'<span class="st p" style="margin-inline-start:6px">منتظر پذیرش</span>':'';return `<div class="srow tap" data-n="${esc(subKey(x.name))}" onclick="subHist('${x.id}')"><span class="k"><b>${esc(x.name)}</b>${chip}${l?`<small class="mu" style="display:block;font-size:12px">آخرین شیفت: ${l}</small>`:''}${pd.n?`<small style="display:block;font-size:12px;color:var(--wa)">${pn(pd.n)} مورد در انتظار تأیید جایگزین</small>`:''}</span><span class="v" style="direction:rtl;display:flex;align-items:center;gap:10px"><b>${fmt(Math.abs(b))} ${RL()}</b>${b>(endedSub(x)?pd.p:0)?`<button class="p" style="padding:6px 14px;font-size:13px" onclick="event.stopPropagation();openEnt('${x.id}')">${endedSub(x)?'ثبت پرداخت':'تسویه'}</button>`:b<0?'<span class="mu">(اضافه‌پرداخت)</span>':pd.n?'<span class="mu">(در انتظار تأیید)</span>':'<span class="mu">(تسویه)</span>'}</span></div>`}
function subDups(){const g={};S.sub.forEach(x=>{const k=subKey(x.name);if(k)(g[k]=g[k]||[]).push(x)});return Object.values(g).filter(a=>a.length>1&&!a.some(x=>x.link_status))}
function subDupCard(){const D=subDups();if(!D.length)return'';return `<div class="gt">احتمالاً تکراری</div><div class="gc" style="padding:0 16px;margin-bottom:12px">${D.map((a,i)=>`<div class="srow"><span class="k">${a.map(x=>esc(x.name)).join('، ')}</span><button class="p" style="padding:6px 14px;font-size:13px" onclick="mergeAsk(${i})">ادغام</button></div>`).join('')}</div>`}
function mergeAsk(i){const a=subDups()[i];if(!a)return;const t=a.find(x=>/^[\p{L}\p{N}\s\u200c]+$/u.test(String(x.name).trim()))||a[0],o=a.filter(x=>x!==t);
 askYes('ادغام جایگزین‌ها',`«${a.map(x=>esc(x.name)).join('»، «')}» یک نفر حساب شوند و با نام «${esc(t.name)}» بمانند؟ تراکنش‌های همه یکی می‌شود.`,'ادغام',()=>mergeSub(t.id,o.map(x=>x.id)))}
async function mergeSub(t,ids){if(!ids.length)return;return msg('ادغام سوابق نیازمند بررسی دستی است؛ هیچ تراکنشی تغییر نکرد.',1);const r=await sb.from('substitute_entries').update({substitute_id:t}).in('substitute_id',ids);if(r.error)return fail(r.error);
 const d=await sb.from('substitutes').delete().in('id',ids);if(d.error)return fail(d.error);await loadSub();home();msg('جایگزین‌ها ادغام شدند')}
const SCHV='<svg class="chv" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
function subZ(f){const m=$('#sub_z');if(!m)return;const o=typeof f=='boolean'?f:!m.classList.contains('open');S.subZ=o;m.classList.toggle('open',o);const c=m.querySelector('.cw');if(c)c.classList.toggle('open',o)}
function subQ(){const q=subKey($('#s_q').value);let n=0;document.querySelectorAll('#sub_l [data-n]').forEach(r=>{const ok=!q||r.dataset.n.includes(q);r.style.display=ok?'':'none';if(ok)n++});
 if(q)subZ(true);const a=$('#sub_none'),b=$('#sub_ok');if(a)a.style.display=q&&!n?'':'none';if(b)b.style.display=q?'none':''}
function subSum(){const A=S.sub.map(x=>({x,b:subBal(x.id)})),O=A.filter(o=>o.b!=0||subPend(o.x.id).n>0).sort((a,c)=>Math.abs(c.b)-Math.abs(a.b)),Z=A.filter(o=>!(o.b!=0||subPend(o.x.id).n>0)),cr=A.filter(o=>o.b>0),tot=cr.reduce((a,o)=>a+o.b,0);
 const head=`<div class="card"><div class="ml">مانده قابل پرداخت به جایگزین‌ها</div><p style="font-size:24px;font-weight:800;margin:6px 0 2px">${fmt(tot)} ${RL()}</p><p class="mu" style="margin:0">${cr.length?'به '+pn(cr.length)+' نفر بدهکارید':'مانده قابل پرداخت به جایگزین‌ها صفر است.'}</p></div><div class="gc np" style="margin:12px 0"><div class="srow tap add" onclick="openSub()"><span class="plus">+</span><b>افزودن جایگزین</b></div></div>`;
 const q=S.sub.length>8?`<div class="gc np" style="margin-bottom:10px"><div class="srow"><input id="s_q" placeholder="جستجوی جایگزین" oninput="subQ()"></div></div>`:'';
 const list=S.sub.length?`<div id="sub_l">${q}${O.length?`<div class="gc" style="padding:0 16px">${O.map(subRow).join('')}</div>`:'<p class="mu" id="sub_ok" style="margin:10px 6px">همهٔ حساب‌ها تسویه‌شده است.</p>'}<p class="mu" id="sub_none" style="display:none;margin:10px 6px">نتیجه‌ای یافت نشد.</p>${Z.length?`<div class="smo ${S.subZ?'open':''}" id="sub_z"><div class="mh mt" role="button" onclick="subZ()"><span class="mn">${SCHV}<span>تسویه‌شده</span><small class="mc">${pn(Z.length)} نفر</small></span></div><div class="cw ${S.subZ?'open':''}"><div class="mb"><div class="gc" style="padding:0 16px">${Z.map(subRow).join('')}</div></div></div></div>`:''}</div>`:'<p class="mu" style="margin:14px 6px">برای شروع، نام یک جایگزین را اضافه کنید.</p>';
 const G=S.subGap||[],gapCard=G.length?`<div class="card" style="margin:12px 0"><div class="ml">شیفت‌های جایگزین‌دار بدون حساب</div><p style="font-size:20px;font-weight:800;margin:6px 0 2px">${fmt(G.reduce((a,g)=>a+g.amount,0))} ${RL()}</p><p class="mu" style="margin:0 0 12px;line-height:1.9">${pn(G.length)} شیفت که بستانکاری جایگزین برایشان ثبت نشده. اگر قبلاً به جایگزین پرداخته‌اید «نادیده بگیر» را بزنید.</p><div class="fb"><button class="p" onclick="subGapAsk()">ثبت به‌عنوان بدهی</button><button onclick="subGapIgn()">نادیده بگیر</button></div></div>`:'';
 return '<div class="cols sub-summary-layout"><div class="c1">'+head+gapCard+subDupCard()+'</div><div class="c2">'+list+'</div></div>'}
async function subGapRun(){const G=S.subGap||[];if(!G.length)return;const rows=[];
 const ex=await sb.from('substitute_entries').select('shift_id').eq('kind','owed').in('shift_id',G.map(g=>g.id));if(ex.error)return fail(ex.error);
 const had=new Set(ex.data.map(e=>String(e.shift_id)));
 G.forEach(g=>{if(had.has(String(g.id)))return;const x=S.sub.find(y=>subKey(y.name)==subKey(g.name));if(x&&!endedSub(x))rows.push({pharmacist_id:S.me.id,substitute_id:x.id,shift_id:g.id,kind:'owed',amount:g.amount,entry_date:g.date,note:'ثبت از شیفت‌های قبلی'})});
 if(!rows.length)return msg('جایگزینی برای ثبت پیدا نشد',1);
 for(let i=0;i<rows.length;i+=100){const r=await sb.from('substitute_entries').insert(rows.slice(i,i+100));if(r.error)return fail(r.error)}
 await loadSub();await syncSubNames();home();msg(pn(rows.length)+' بستانکاری ثبت شد')}
function subGapAsk(){const G=S.subGap||[];askYes('ثبت به‌عنوان بدهی','برای '+pn(G.length)+' شیفت، بستانکاری جایگزین (برابر مبلغ همان شیفت) ثبت شود؟ پرداخت‌هایی که کرده‌اید را بعداً با «تسویه» ثبت کنید.','ثبت',subGapRun)}
function subGapIgn(){try{localStorage.setItem('ps_gap_ign',JSON.stringify([...gapIgn(),...(S.subGap||[]).map(g=>String(g.id))]))}catch(e){}S.subGap=[];home()}
function subLkCard(x){
 if(endedSub(x))return '<div class="card"><div class="ml">همکاری پایان یافته</div><p class="mu">پرداخت ماندهٔ شیفت‌های قبلی تا تسویهٔ کامل قابل ثبت است.</p></div>';
 if(isLk(x))return `<div class="card"><div class="ml">اتصال به کاربر واقعی</div><p style="font-weight:700;margin:6px 0 2px">${esc(x.linked_name||'')}${x.linked_username?` <small class="mu" dir="ltr">@${esc(x.linked_username)}</small>`:''}</p><p class="mu" style="margin:0 0 10px;font-size:13px;line-height:1.9">بستانکاری‌ها و پرداخت‌هایی که ثبت می‌کنید برای تأیید یا رد به او می‌رسد. تراکنش تأییدشده قفل می‌شود. موارد در انتظار تأیید قابل ابطال با دلیل هستند؛ سوابق خصوصی قبل از اتصال در حساب مشترک منظور نمی‌شوند.</p><div class="fb"><button onclick="subOld('${x.id}')">ثبت شیفت‌های قدیمی</button><button class="d" onclick="subUnlinkAsk('${x.id}')">قطع اتصال</button></div></div>`;
 if(isLkP(x))return `<div class="card"><div class="ml">اتصال به کاربر واقعی</div><p style="margin:6px 0 10px;line-height:1.9">درخواست برای <b>${esc(x.linked_name||'')}</b>${x.linked_username?` <small class="mu" dir="ltr">@${esc(x.linked_username)}</small>`:''} فرستاده شد و منتظر پذیرش اوست.</p><div class="fb"><button class="d" onclick="subUnlink('${x.id}')">لغو درخواست</button></div></div>`;
 return `<div class="card"><div class="ml">اتصال به کاربر واقعی</div><p class="mu" style="margin:6px 0 10px;font-size:13px;line-height:1.9">اگر این جایگزین در فارماشیفت حساب دارد، او را وصل کنید تا بستانکاری‌ها و پرداخت‌ها را تأیید یا رد کند. تا وصل نکنید این حساب فقط برای خودتان است.</p><div class="fb"><button class="p" onclick="subLkUser('${x.id}')">با نام کاربری</button><button onclick="subLkInv('${x.id}')">با لینک دعوت</button></div></div>`}
function subLkUser(id){openSheet('اتصال با نام کاربری',`<p class="mu" style="margin:0 6px 12px;line-height:1.9">نام کاربریِ حساب مسئول فنیِ جایگزین را بنویسید. تا او نپذیرد چیزی برایش نمایش داده نمی‌شود.</p><div class="gc"><div class="srow"><span class="k">نام کاربری</span><input id="lk_u" dir="ltr" autocapitalize="none" autocomplete="off" placeholder="username"></div></div><button class="p wide" onclick="subLkGo('${id}')">ارسال درخواست</button>`,2);setTimeout(()=>$('#lk_u')&&$('#lk_u').focus(),380)}
async function subLkGo(id){const u=fa($('#lk_u').value).trim().toLowerCase().replace(/^@/,'');if(!u)return msg('نام کاربری را بنویسید',1);
 const r=await sb.rpc('request_sub_link',{p_sub:String(id),p_username:u});if(r.error)return fail(r.error);closeSheet(2);await loadSub();home();subHist(id);msg('درخواست برای '+((r.data&&r.data.name)||'او')+' فرستاده شد')}
async function subLkInv(id){const r=await sb.rpc('create_sub_invite',{p_sub:String(id)});if(r.error)return fail(r.error);await loadSub();
 const x=S.sub.find(y=>y.id==id),url=location.origin+location.pathname+'?sub='+r.data;S._lkTxt=`سلام ${x?x.name:''}، برای وصل شدن حساب شیفت‌هایمان در فارماشیفت این لینک را باز کن:\n${url}`;
 openSheet('لینک دعوت',`<p class="mu" style="margin:0 6px 12px;line-height:1.9">این لینک ۷ روز اعتبار دارد و یک‌بار مصرف است. جایگزین باید با حساب مسئول فنی وارد (یا ثبت‌نام) شود و دعوت را بپذیرد. تا نپذیرد چیزی برایش نمایش داده نمی‌شود.</p><div class="gc"><div class="srow"><span class="k">لینک</span><input id="lk_l" dir="ltr" readonly value="${esc(url)}"></div></div><div class="wl-r" style="margin-top:10px"><button class="bigp wl-s" onclick="cpv(this,S._lkTxt)">کپی</button><button class="p bigp" onclick="lkShare()">ارسال</button></div>`,2)}
function lkShare(){const x=S._lkTxt||'';if(navigator.share)navigator.share({text:x}).catch(()=>{});else cpx(x)}
function subUnlinkAsk(id){const x=S.sub.find(y=>y.id==id);if(!x)return;askYes('قطع اتصال','اتصال «'+esc(x.name)+'» به کاربر قطع شود؟ ثبت شیفت جدید برای این اتصال متوقف می‌شود. موارد قبلی تا تسویهٔ کامل قابل پیگیری‌اند و طرف مقابل باخبر می‌شود.','قطع اتصال',()=>subUnlink(id))}
async function subUnlink(id){const r=await sb.rpc('unlink_sub',{p_sub:String(id)});if(r.error)return fail(r.error);await loadSub();home();subHist(id);msg('اتصال قطع شد')}
async function loadSubCorrections(){const uid=S.me?.id;if(!uid)return;const r=await sb.rpc('my_sub_entry_void_requests');if(S.me?.id===uid)S.subCorrections=r.error?[]:r.data||[];}
function subCorrectionControls(id,status,sid,recipient=false){
 const requests=(S.subCorrections||[]).filter(r=>r.entry_id===id),pending=requests.find(r=>r.status==='pending'),latest=requests[0];
 if(pending)return `<p class="mu">درخواست اصلاح: ${esc(pending.reason)} · در انتظار پاسخ</p>${pending.recipient_id===S.me.id?`<button class="p" onclick="decideSubCorrection('${esc(pending.id)}',true,'${esc(sid)}',${recipient})">پذیرش ابطال</button><button class="d" onclick="decideSubCorrection('${esc(pending.id)}',false,'${esc(sid)}',${recipient})">رد با دلیل</button>`:''}`;
 const previous=latest?.status==='rejected'?`<p class="mu">درخواست رد شد: ${esc(latest.decision_reason||'')}</p>`:'';
 return previous+(status==='confirmed'?`<button class="d" onclick="requestSubCorrection('${esc(id)}','${esc(sid)}',${recipient})">درخواست اصلاح / ابطال</button>`:'');
}
async function refreshSubCorrection(sid,recipient){await Promise.all([loadSubPair()]);home();if(sid){if(recipient)crOpen(sid);else subHist(sid);}}
function requestSubCorrection(id,sid,recipient){askWhy('دلیل درخواست اصلاح','ارسال درخواست',async reason=>{const r=await sb.rpc('request_sub_entry_void',{p_entry:id,p_reason:reason});if(r.error)return fail(r.error);await refreshSubCorrection(sid,recipient);msg('درخواست برای طرف مقابل ارسال شد');});}
function decideSubCorrection(id,yes,sid,recipient){const run=async reason=>{const r=await sb.rpc('decide_sub_entry_void',{p_request:id,p_accept:yes,p_reason:reason||null});if(r.error)return fail(r.error);await refreshSubCorrection(sid,recipient);msg(yes?'اصلاح با توافق دو طرف ثبت شد':'درخواست رد شد');};if(yes)askYes('تأیید اصلاح','با تأیید شما تراکنش ابطال می‌شود؛ سابقه حفظ خواهد شد.','تأیید',()=>run(null));else askWhy('دلیل رد درخواست','رد',run);}
function subVoid(eid,sid){askWhy('ابطال تراکنش','ابطال',async t=>{const r=await sb.rpc('sub_void_entry',{p_id:String(eid),p_reason:t});if(r.error)return fail(r.error);await loadSub();home();if(sid)subHist(sid);msg('ابطال شد و جایگزین باخبر می‌شود')})}
function subHist(id){const x=S.sub.find(y=>y.id==id);if(!x)return;const b=subBal(id),pd=subPend(id),k=subKey(x.name),lk=isLk(x),
  E=S.ent.filter(e=>e.substitute_id==id).sort((a,c)=>String(c.entry_date).localeCompare(String(a.entry_date))),gp=(S.subGap||[]).filter(g=>subKey(g.name)==k),g={};
 E.forEach(e=>{const m=String(e.entry_date).slice(0,7);(g[m]=g[m]||[]).push(e)});
 const row=e=>{const sl=e.shift_id?shiftLbl(e.shift_id):'—',bt=e.status=='voided'||endedSub(x)?'':e.status=='pending'&&lk?`<button class="d" onclick="subVoid('${e.id}','${id}')">ابطال</button>`:e.status?'':`<button class="d" onclick="subDelEnt('${e.id}','${id}')">حذف</button>`;
  return `<div class="lr"><div class="lt"><b>${e.kind=='owed'?'شیفت‌رفته (بستانکاری)':'پرداخت به او'}</b><span>${fmt(e.amount)} ${RL()}</span></div><small class="mu">${e.entry_date}${sl!='—'?' · '+sl:''}${e.status?' · '+ENT_CHIP(e):''}</small>${e.reject_reason&&(e.status=='rejected'||e.status=='voided')?`<div class="mu" style="color:var(--er)">${e.status=='voided'?'دلیل ابطال':'دلیل رد'}: ${esc(e.reject_reason)}</div>`:''}${e.note?`<div class="mu">${esc(e.note)}</div>`:''}${bt?`<div class="fb">${bt}</div>`:''}${(lk||endedSub(x))?subCorrectionControls(e.id,e.status,id):''}</div>`};
 const months=Object.keys(g).map(m=>{const q=m.split('/');return `<div class="mh"><span>${MN[+q[1]-1]} ${pn(q[0])}</span><span>${pn(g[m].length)} مورد</span></div><div class="gc g2" style="padding:0 16px">${g[m].map(row).join('')}</div>`}).join('')||'<p class="mu" style="margin:10px 6px">هنوز تراکنشی ثبت نشده است.</p>';
 const gapT=gp.length&&!lk?`<p class="mu" style="margin:12px 6px;line-height:1.9">${pn(gp.length)} شیفت قدیمی (${fmt(gp.reduce((a,t)=>a+t.amount,0))} ${RL()}) بدون حساب است؛ از کارت بالای صفحهٔ خلاصه ثبتشان کنید.</p>`:'';
 const del=lk||endedSub(x)||(!S.subNames||S.subNames.has(k))?'':`<button class="d wide" style="margin-top:14px" onclick="subDelAsk('${id}')">حذف جایگزین</button>`;
 openSheet(esc(x.name),`<div class="card"><div class="ml">مانده حساب</div><p style="font-size:22px;font-weight:800;margin:6px 0 2px">${fmt(Math.abs(b))} ${RL()}</p><p class="mu" style="margin:0 0 10px">${b>0?'مانده قابل پرداخت':b<0?'اضافه‌پرداخت کرده‌اید':'تسویه‌شده'}</p>${pd.n?`<p style="margin:0 0 10px;font-size:13px;line-height:1.9;color:var(--wa)">${pn(pd.n)} مورد در انتظار تأیید جایگزین است${pd.o?` (بستانکاری ${fmt(pd.o)} ${RL()})`:''}${pd.p?` (پرداخت ${fmt(pd.p)} ${RL()})`:''}؛ تا تأیید نشود در مانده نمی‌آید.</p>`:''}${!endedSub(x)||b>pd.p?`<div class="fb"><button class="p" onclick="closeSheet(1);openEnt('${id}')">${endedSub(x)?'ثبت پرداخت':b>0?'تسویه':'ثبت تراکنش'}</button></div>`:''}</div>${subLkCard(x)}${gapT}${months}${del}`)}
async function subOld(id){const x=S.sub.find(y=>y.id==id);if(!x)return;
 const q=await fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,start_time,end_time,hours,amount,substitute_name,status').eq('pharmacist_id',S.me.id).not('substitute_name','is',null).order('id'));if(q.error)return fail(q.error);
 const have=new Set(S.ent.filter(e=>e.kind=='owed'&&e.shift_id).map(e=>String(e.shift_id))),
 L=q.data.filter(s=>s.status==='confirmed'&&s.amount>0&&subKey(s.substitute_name)==subKey(x.name)&&!have.has(String(s.id))).sort((a,c)=>String(c.shift_date).localeCompare(String(a.shift_date)));
 if(!L.length)return msg('همهٔ شیفت‌های این جایگزین در حساب هستند',1);S._old={id,L};
 openSheet('ثبت شیفت‌های قدیمی',`<p class="mu" style="margin:0 6px 12px;line-height:1.9">شیفت‌هایی که با نام «${esc(x.name)}» ثبت شده ولی بستانکاری ندارند. هر کدام را که او واقعاً رفته تیک بزنید؛ برای تأیید او می‌رود. اگر پولش را قبلاً داده‌اید، بعد از ثبت یک «تسویه» (پرداخت کلی) هم ثبت کنید.</p><div class="gc" style="padding:0 16px">${L.map(s=>`<label class="lr" style="flex-direction:row;align-items:center;gap:12px;cursor:pointer"><input type="checkbox" class="oldc" value="${s.id}" onchange="oldSum()" style="width:22px;height:22px;padding:0;flex:none;accent-color:var(--pr)"><div style="flex:1"><div class="lt"><b>${s.shift_date}</b><span>${fmt(s.amount)} ${RL()}</span></div><small class="mu"><bdi dir="rtl">${fdg(String(s.start_time).slice(0,5))} تا ${fdg(String(s.end_time).slice(0,5))}</bdi> · ${esc(phNm(s.pharmacy_id))}</small></div></label>`).join('')}</div><p class="mu" id="old_s" style="margin:10px 6px">چیزی انتخاب نشده است.</p><div class="fb" style="margin-top:6px"><button onclick="oldAll()">انتخاب همه</button><button class="p" onclick="oldGo()">ثبت انتخاب‌شده‌ها</button></div>`,2)}
function oldSum(){const o=S._old;if(!o)return;const ids=[...document.querySelectorAll('.oldc:checked')].map(c=>String(c.value)),T=o.L.filter(s=>ids.includes(String(s.id))).reduce((a,s)=>a+s.amount,0);$('#old_s').textContent=ids.length?pn(ids.length)+' شیفت انتخاب شد — جمع '+fmt(T)+' '+RL():'چیزی انتخاب نشده است.'}
function oldAll(){const c=[...document.querySelectorAll('.oldc')],on=c.some(x=>!x.checked);c.forEach(x=>x.checked=on);oldSum()}
async function oldGo(){const o=S._old;if(!o)return;const ids=[...document.querySelectorAll('.oldc:checked')].map(c=>String(c.value));if(!ids.length)return msg('شیفتی انتخاب نشده',1);
 const rows=o.L.filter(s=>ids.includes(String(s.id))).map(s=>({pharmacist_id:S.me.id,substitute_id:o.id,shift_id:s.id,kind:'owed',amount:s.amount,entry_date:s.shift_date,note:'ثبت از شیفت‌های قبلی'}));
 for(let i=0;i<rows.length;i+=100){const r=await sb.from('substitute_entries').insert(rows.slice(i,i+100));if(r.error)return fail(r.error)}
 S._old=null;await loadSub();closeSheet(2);home();subHist(o.id);msg(pn(rows.length)+' شیفت برای تأیید جایگزین ثبت شد')}
function subDelEnt(eid,sid){askYes('حذف تراکنش','این تراکنش حذف شود؟','حذف',async()=>{const r=await sb.from('substitute_entries').delete().eq('id',eid);if(r.error)return fail(r.error);S.ent=S.ent.filter(x=>x.id!=eid);await syncSubNames();home();subHist(sid);msg('حذف شد')})}
function subDelAsk(id){const x=S.sub.find(y=>y.id==id);if(!x)return;askYes('حذف جایگزین','«'+esc(x.name)+'» و همهٔ تراکنش‌هایش حذف شود؟','حذف',async()=>{const a=await sb.from('substitute_entries').delete().eq('substitute_id',id);if(a.error)return fail(a.error);const r=await sb.from('substitutes').delete().eq('id',id);if(r.error)return fail(r.error);await loadSub();closeSheet(1);home();msg('جایگزین حذف شد')})}
function subEntBtn(e){const x=S.sub.find(y=>y.id==e.substitute_id);return e.status=='voided'||endedSub(x)?'':e.status==='confirmed'&&isLk(x)?subCorrectionControls(e.id,e.status,e.substitute_id):e.status==='pending'?`<button class="d" onclick="subVoid('${e.id}','')">ابطال</button>`:e.status?'':`<button class="d" onclick="delEnt('${e.id}')">حذف</button>`}
function subEnt(){if(!S.sub.length)return noSub;
  return `<div class="gc np sub-transaction-register"><div class="srow tap add" onclick="openEnt()"><span class="plus">+</span><b>ثبت تراکنش</b></div></div><div class="gc g2 sub-transaction-grid" style="padding:0 16px">${S.ent.map(e=>`<div class="lr"><div class="lt"><b>${esc((S.sub.find(x=>x.id==e.substitute_id)||{}).name||'—')}</b><span>${fmt(e.amount)} ${RL()}</span></div>
   <small class="mu">${e.entry_date} · ${EK[e.kind]}${e.shift_id?' · '+shiftLbl(e.shift_id):''}${e.status?' · '+ENT_CHIP(e):''}</small>${e.reject_reason&&(e.status=='rejected'||e.status=='voided')?`<div class="mu" style="color:var(--er)">${e.status=='voided'?'دلیل ابطال':'دلیل رد'}: ${esc(e.reject_reason)}</div>`:''}${e.note?`<div class="mu">${esc(e.note)}</div>`:''}${subEntBtn(e)?`<div class="fb">${subEntBtn(e)}</div>`:''}</div>`).join('')||'<p class="mu" style="padding:14px 0;margin:0">تراکنشی ثبت نشده است.</p>'}</div>`}
function subRepCard(){if(!S.sub.length)return noSub;
  return `<div class="sub-report-layout"><div class="sub-report-chart">`+subDash()+`</div>`+`
  <div class="gc np sub-report-filter"><div class="srow tap" onclick="pickOpt('sr_s','جایگزین')"><span class="k">جایگزین</span><select id="sr_s" hidden>${opt(S.sub.map(x=>[x.id,x.name]),S.sub[0].id)}</select><b class="v" id="v_sr_s" style="direction:rtl">${esc(S.sub[0].name)}</b></div>
  <div class="srow tap"><span class="k">از تاریخ</span>${dsv('sr_f',rfi().f)}</div><div class="srow tap"><span class="k">تا تاریخ</span>${dsv('sr_t',rfi().t)}</div></div>
  <button class="p bigp np sub-report-export" onclick="subRep()">پیش‌نمایش و PDF</button></div>`}
async function addSub(){const n=$('#s_n').value.trim();if(!n)return msg('نام جایگزین را بنویسید',1);
 const r=await sb.from('substitutes').insert({pharmacist_id:S.me.id,name:n});if(r.error)return fail(r.error);await loadSub();home();msg('جایگزین اضافه شد')}
function pickShift(){const s=S.shifts.find(x=>x.id==$('#e_f').value);if(!s)return;
 const x=S.sub.find(y=>subKey(y.name)==subKey(s.substitute_name));if(x&&!$('#e_s').disabled)$('#e_s').value=x.id;
 if(!num($('#e_a').value))$('#e_a').value=fmtN(dvr(s.amount))}
async function addEnt(){const a=nI($('#e_a').value);if(!a)return msg('مبلغ را وارد کنید',1);
 const d=rd('e_d'),r=await sb.from('substitute_entries').insert({pharmacist_id:S.me.id,substitute_id:$('#e_s').value,shift_id:$('#e_f').value||null,kind:$('#e_k').value,amount:a,entry_date:d.j,note:$('#e_n').value.trim()});
 if(r.error)return fail(r.error);const lx=S.sub.find(y=>y.id==$('#e_s').value);await loadSub();home();msg(isLk(lx)||endedSub(lx)?'ثبت شد و برای تأیید به '+(lx.linked_name||lx.name)+' رفت':'تراکنش ثبت شد')}
function delEnt(id){askYes('حذف تراکنش','این تراکنش حذف شود؟','حذف',async()=>{
 const r=await sb.from('substitute_entries').delete().eq('id',id);if(r.error)return fail(r.error);S.ent=S.ent.filter(x=>x.id!=id);home();msg('حذف شد')})}
async function loadSub(withCorrections=true){const uid=S.me?.id;S.sub=[];S.ent=[];if(!uid||S.me?.role!='pharmacist')return;
 const[a,e]=await Promise.all([sb.from('substitutes').select('*').order('name'),fetchAll(()=>sb.from('substitute_entries').select('*').order('created_at',{ascending:false}).order('id'))]);
 if(S.me?.id!==uid)return;
 if(a.error)return fail(a.error);if(e.error)return fail(e.error);S.sub=a.data;S.ent=e.data;if(withCorrections)await loadSubCorrections()}
async function loadCr(withCorrections=true){
 const userId=S.me?.id;
 if(S.me?.role!='pharmacist'){S.cr=[];S.subShiftHistory=[];return}
 const request=S.crRequest=(S.crRequest||0)+1;
 const [ledger,history]=await Promise.allSettled([
  sb.rpc('my_sub_ledger'),
  fetchAll(()=>sb.rpc('my_substitute_shift_details').order('shift_gdate',{ascending:false}).order('start_time',{ascending:false}).order('shift_id'))
 ]);
 if(S.me?.id!==userId||S.crRequest!==request)return;
 if(ledger.status==='fulfilled'&&!ledger.value.error&&Array.isArray(ledger.value.data))S.cr=ledger.value.data;
 if(history.status==='fulfilled'&&!history.value.error)S.subShiftHistory=history.value.data;
 S.subShiftHistoryError=history.status==='rejected'||!!history.value?.error;if(withCorrections)await loadSubCorrections();
}
async function loadSubPair(){const uid=S.me?.id;await Promise.all([loadSub(false),loadCr(false)]);if(uid&&S.me?.id===uid&&S.me?.role==='pharmacist')await loadSubCorrections()}
const shiftPageTabs=[['mine','شیفت‌های من'],['sub','جایگزینی‌های دریافتی']];
function pharmacistShiftPage(live){
 return segHtml('seg_sh_kind',shiftPageTabs,S.shiftKind||'mine','shiftKindGo')+
  `<div id="sh_kind_body">${pharmacistShiftBody(live)}</div>`;
}
function pharmacistShiftBody(live){
 if(S.shiftKind==='sub')return substituteShiftHistory();
 if(!curP()&&!S.ms.length&&!(S.shifts||[]).length)return '<div class="card mu">هنوز شیفتی ثبت نکرده‌اید. برای شروع، داروخانه‌ای اضافه کنید یا شیفت جایگزینی دریافت کنید.</div><div class="gc"><button type="button" class="clean-row" onclick="openNewPh()">افزودن داروخانه</button></div><div class="gc"><button type="button" class="clean-row" onclick="openJoin()">اتصال با کد دعوت</button></div>';
 return (live?addRows():'')+shiftList()+
  (S.subShiftHistoryError?'<p class="mu">بارگذاری شیفت‌های جایگزینی انجام نشد.</p>':'');
}
function shiftKindGo(kind){
 S.shiftKind=kind;
 segSet($('#seg_sh_kind'),shiftPageTabs.findIndex(t=>t[0]===kind));
 $('#sh_kind_body').innerHTML=pharmacistShiftBody(!!curM()&&!curM().ended_at);
 if($('#seg_sf'))segPlace($('#seg_sf'));
}
function incomingShiftRows(){
 return (S.subShiftHistory||[]).map(s=>({...s,id:s.shift_id,incoming:true,
  pharmacy_id:'incoming-substitute',pharmacist_id:S.me.id,pharmacist_name:S.me.full_name,
  amount:s.amount==null?null:Number(s.amount),paid_amount:s.paid_amount==null?null:Number(s.paid_amount),
  hours:Number(s.hours),status:'confirmed'}));
}
function workedShiftRows(){
 const rows=(S.hrs||[]).filter(s=>!isSubSh(s)),ids=new Set(rows.map(s=>s.id));
 return rows.concat(incomingShiftRows().filter(s=>!ids.has(s.id)));
}
function shiftWorkCard(s,title,state,extra='',actions=''){
 return `<div class="sr swr shift-work ${isSubSh(s)&&!s.incoming?'delegated-shift':''}" data-notification-shift="${esc(s.id)}" tabindex="-1"><div><b>${esc(title)}</b><small>${esc(jd(s.shift_date))} · <bdi dir="ltr">${esc(s.start_time)}–${esc(s.end_time)}</bdi> · ${fh(s.hours)}</small>${extra}</div>
 <div class="am">${s.amount==null?'':`<b>${fmt(s.amount)}</b><span class="un">${RL()}</span>`}${state?`<span class="st ${state[0]}" style="display:block">${state[1]}</span>`:''}</div>${actions?`<div class="sba">${actions}</div>`:''}</div>`;
}
function incomingShiftState(s){
 if(s.financial_voided)return ['x','بستانکاری ابطال شده'];
 if(s.amount==null||s.paid_amount==null)return null;
 if(s.paid_amount>=s.amount)return ['s','تسویه‌شده'];
 return s.paid_amount>0?['p','بخشی پرداخت شده']:['p','تسویه‌نشده'];
}
function incomingShiftContext(s){
 return `<small class="shift-context">جایگزینی${s.pharmacy_name?' · '+esc(s.pharmacy_name):''}</small>`;
}
function incomingShiftCard(s){
 const remaining=s.amount-s.paid_amount;
 const extra=incomingShiftContext(s)+(s.paid_amount>0&&remaining>0?`<small>مانده: ${fmt(remaining)} ${RL()}</small>`:'');
 return shiftWorkCard(s,s.pharmacist_name,incomingShiftState(s),extra,`<button onclick="incomingShiftDetail('${s.id}')">جزئیات</button>`);
}
function incomingShiftDetail(id){
 const s=incomingShiftRows().find(row=>row.id===id);
 if(!s)return;
 openSheet('جزئیات شیفت جایگزینی',shiftWorkCard(s,s.pharmacist_name,incomingShiftState(s),
  incomingShiftContext(s)+(s.paid_amount==null?'':`<small>پرداخت تأییدشده: ${fmt(s.paid_amount)} ${RL()}</small>`))+
  (s.collaboration_ended?'<p class="mu">همکاری پایان یافته است. پرداخت‌های مربوط به این شیفت تا تسویهٔ کامل قابل پیگیری‌اند.</p>':''));
}
function substituteShiftHistory(){
 const groups={};
 incomingShiftRows().sort((a,b)=>byDate(b,a)).forEach(s=>(groups[s.shift_date.slice(0,7)]||=[]).push(s));
 S.incomingMonths=S.incomingMonths||{};
 const error=S.subShiftHistoryError?'<p class="mu">بارگذاری سوابق جایگزینی انجام نشد. دوباره به‌روزرسانی کنید.</p>':'';
 const list=Object.entries(groups).map(([key,rows],index)=>{
  const open=S.incomingMonths[key]??(index===0);
  const total=rows.reduce((sum,s)=>sum+(s.financial_voided?0:s.amount||0),0);
  const header=monthHeader(key,rows.length,'شیفت',total?`جمع: ${fmt(total)} ${RL()}`:'',open,`incomingMonth(this,'${key}')`);
  return `<div class="smo ${open?'open':''}">${header}<div class="cw ${open?'open':''}" ${open?'':'inert'}><div class="mb">${rows.map(incomingShiftCard).join('')}</div></div></div>`;
 }).join('');
 return error+(list||(!error?'<div class="card mu">هنوز شیفتی که به‌عنوان جایگزین انجام داده‌اید، تأیید نشده است.</div>':''));
}
function incomingMonth(button,key){S.incomingMonths[key]=toggleMonth(button)}
// ---------- سمت جایگزین: مانده مطالبات از مسئولین فنی (تأیید یا رد) ----------
const crPendN=()=>(S.cr||[]).reduce((a,l)=>a+(l.status=='pending'?1:0)+(l.entries||[]).filter(e=>e.status=='pending').length,0);
const crBal=l=>(l.entries||[]).filter(e=>e.status=='confirmed').reduce((a,e)=>a+(e.kind=='owed'?e.amount:-e.amount),0);
function crReq(l){return `<div class="card" style="border:2px solid var(--wa)"><div class="ml">درخواست اتصال</div><p style="margin:6px 0 10px;line-height:1.9"><b>${esc(l.pharmacist_name)}</b>${l.pharmacist_username?` <small class="mu" dir="ltr">@${esc(l.pharmacist_username)}</small>`:''} می‌خواهد شما را با نام «${esc(l.label)}» به حساب شیفت‌هایش وصل کند. اگر بپذیرید، بستانکاری‌ها و پرداخت‌هایی که برایتان ثبت می‌کند به شما می‌رسد تا تأیید یا رد کنید. فقط همین موارد را می‌بینید، نه بقیهٔ حساب او را.</p><div class="fb"><button class="p" onclick="crLinkResp('${l.sub_id}',true)">قبول</button><button class="d" onclick="crLinkResp('${l.sub_id}',false)">رد</button></div></div>`}
function crCard(l){const E=l.entries||[],pend=E.filter(e=>e.status=='pending'),b=crBal(l);return `<div class="card"><b>${esc(l.pharmacist_name)}</b>${l.status==='ended'?'<div class="mu">همکاری پایان یافته · در حال تسویه</div>':''}${l.pharmacist_username?` <small class="mu" dir="ltr">@${esc(l.pharmacist_username)}</small>`:''}<div class="ml" style="margin-top:10px">${b>0?'ماندهٔ طلب شما':b<0?'اضافه‌پرداخت به شما':'حساب تسویه است'}</div><p style="font-size:22px;font-weight:800;margin:4px 0 6px">${fmt(Math.abs(b))} ${RL()}</p>${pend.length?`<p style="font-size:13px;margin:0 0 10px;color:var(--wa)">${pn(pend.length)} مورد در انتظار تأیید شماست</p>`:''}<div class="fb"><button class="p" onclick="crOpen('${l.sub_id}')">${pend.length?'بررسی و تأیید':'مشاهده حساب'}</button></div></div>`}
function crView(){const all=S.cr||[],L=all.filter(l=>l.status!=='ended'||crBal(l)!==0||(l.entries||[]).some(e=>e.status==='pending')),arch=all.filter(l=>!L.includes(l));if(!all.length)return '<p class="mu" style="margin:14px 6px">هنوز هیچ مسئول فنی شما را به‌عنوان جایگزین وصل نکرده است.</p>';
 return `<div class="gt">مانده مطالبات از مسئولین فنی</div><p class="mu" style="margin:-4px 6px 10px;font-size:13px;line-height:1.9">وقتی مسئول فنی شما را به‌عنوان جایگزین ثبت کند، بستانکاری و پرداخت‌هایش اینجا برای تأیید یا رد شما می‌آید. مانده فقط از موارد تأییدشده حساب می‌شود.</p>`+L.map(l=>l.status=='pending'?crReq(l):crCard(l)).join('')+(arch.length?'<details><summary>سوابق همکاری‌های تسویه‌شده</summary>'+arch.map(crCard).join('')+'</details>':'')}
function crRow(e,sid){const s=e.shift,o=e.kind=='owed';return `<div class="lr"><div class="lt"><b>${o?'کارکرد شیفت جایگزینی':'پرداخت دریافتی'}</b><span>${fmt(e.amount)} ${RL()}</span></div><small class="mu">${e.date}${s?` · <bdi dir="ltr">${String(s.start).slice(0,5)}–${String(s.end).slice(0,5)}</bdi>${s.hours?' · '+fh(s.hours):''}${s.pharmacy?' · '+esc(s.pharmacy):''}`:''}${e.status&&e.status!='pending'?' · '+ENT_CHIP(e):''}</small>${e.reason?`<div class="mu" style="color:var(--er)">${e.status=='voided'?'دلیل ابطال':'دلیل رد'}: ${esc(e.reason)}</div>`:''}${e.note?`<div class="mu">${esc(e.note)}</div>`:''}${e.status=='pending'?`<div class="fb"><button class="p" onclick="crOk(['${e.id}'],'${sid}')">${o?'تأیید':'دریافت شد'}</button><button class="d" onclick="crNo('${e.id}','${sid}')">${o?'رد':'نرسید'}</button></div>`:''}${subCorrectionControls(e.id,e.status,sid,true)}</div>`}
function crOpen(sid){const l=(S.cr||[]).find(y=>String(y.sub_id)==String(sid));if(!l)return;const E=l.entries||[],pend=E.filter(e=>e.status=='pending'),rest=E.filter(e=>e.status!='pending'),b=crBal(l),g={};
 rest.forEach(e=>{const m=String(e.date).slice(0,7);(g[m]=g[m]||[]).push(e)});
 const months=Object.keys(g).sort().reverse().map(m=>{const q=m.split('/');return `<div class="mh"><span>${MN[+q[1]-1]} ${pn(q[0])}</span><span>${pn(g[m].length)} مورد</span></div><div class="gc g2" style="padding:0 16px">${g[m].map(e=>crRow(e,sid)).join('')}</div>`}).join('');
 openSheet(esc(l.pharmacist_name),`<div class="card"><div class="ml">${b>0?'ماندهٔ طلب شما':b<0?'اضافه‌پرداخت به شما':'حساب تسویه است'}</div><p style="font-size:22px;font-weight:800;margin:6px 0 2px">${fmt(Math.abs(b))} ${RL()}</p><p class="mu" style="margin:0;font-size:12px">فقط موارد تأییدشدهٔ شما حساب می‌شود.</p></div>${pend.length?`<div class="gt">در انتظار تأیید شما (${pn(pend.length)})</div><div class="gc g2" style="padding:0 16px">${pend.map(e=>crRow(e,sid)).join('')}</div>${pend.length>1?`<button class="p wide" style="margin-top:10px" onclick="crOkAll('${sid}')">تأیید همهٔ ${pn(pend.length)} مورد</button>`:''}`:''}${months}${l.status==='active'?`<button class="d wide" style="margin-top:14px" onclick="crUnlinkAsk('${sid}')">قطع اتصال</button>`:''}`)}
async function crOk(ids,sid){const r=await sb.rpc('sub_respond_entries',{p_ids:ids.map(String),p_accept:true,p_reason:null});if(r.error)return fail(r.error);await loadCr();if(!S.cr.some(l=>l.sub_id===sid))closeSheet(1);home();crOpen(sid);msg('تأیید شد')}
function crOkAll(sid){const l=(S.cr||[]).find(y=>String(y.sub_id)==String(sid));if(!l)return;const ids=(l.entries||[]).filter(e=>e.status=='pending').map(e=>String(e.id));if(!ids.length)return;askYes('تأیید همه','همهٔ '+pn(ids.length)+' مورد در انتظار تأیید را تأیید می‌کنید؟ اگر موردی درست نیست، اول همان را جدا رد کنید.','تأیید همه',()=>crOk(ids,sid))}
function crNo(eid,sid){askWhy('رد','رد',async t=>{const r=await sb.rpc('sub_respond_entries',{p_ids:[String(eid)],p_accept:false,p_reason:t});if(r.error)return fail(r.error);await loadCr();if(!S.cr.some(l=>l.sub_id===sid))closeSheet(1);home();crOpen(sid);msg('درخواست تأیید نشد و به مسئول فنی اطلاع داده می‌شود.')})}
async function crLinkResp(sid,ok){const r=await sb.rpc('respond_sub_link',{p_sub:String(sid),p_accept:ok});if(r.error)return fail(r.error);await loadCr();home();msg(ok?'اتصال برقرار شد؛ موارد در انتظار تأیید را بررسی کنید':'درخواست رد شد')}
function crUnlinkAsk(sid){askYes('قطع اتصال','اتصال شما به این مسئول فنی قطع شود؟ شیفت جدیدی برای این اتصال ثبت نمی‌شود. موارد قبلی تا تسویهٔ کامل در «طلب من» قابل پیگیری‌اند.','قطع اتصال',async()=>{const r=await sb.rpc('unlink_sub',{p_sub:String(sid)});if(r.error)return fail(r.error);await loadCr();closeSheet(1);home();msg('اتصال قطع شد')})}
// لینک دعوت جایگزین: ?sub=کد
async function subInvCheck(){let c=null;try{c=localStorage.getItem('ps_sub_inv')}catch(e){}if(!c||!S.me||S._inv)return;S._inv=1;
 const drop=()=>{try{localStorage.removeItem('ps_sub_inv')}catch(e){}};
 if(S.me.role!='pharmacist'){drop();return msg('لینک دعوت جایگزین فقط با حساب مسئول فنی کار می‌کند',1)}
 const r=await sb.rpc('peek_sub_invite',{p_code:c});if(r.error){drop();return msg(r.error.message,1)}
 S._invCode=c;openSheet('دعوت جایگزین',`<p style="margin:0 6px 14px;line-height:1.9"><b>${esc(r.data.pharmacist_name)}</b> می‌خواهد شما را به‌عنوان جایگزین به حساب شیفت‌هایش وصل کند. اگر بپذیرید، بستانکاری‌ها و پرداخت‌هایی که برایتان ثبت می‌کند به شما می‌رسد تا تأیید یا رد کنید.</p><div class="fb"><button class="p" onclick="subInvOk()">پذیرفتن</button><button onclick="subInvNo()">الان نه</button></div>`,3)}
async function subInvOk(){const c=S._invCode;closeSheet(3);const a=await sb.rpc('accept_sub_invite',{p_code:c});if(a.error)return fail(a.error);try{localStorage.removeItem('ps_sub_inv')}catch(e){}await loadCr();S.pg='fin';S.ft='cr';home();msg('اتصال برقرار شد')}
function subInvNo(){try{localStorage.removeItem('ps_sub_inv')}catch(e){}closeSheet(3)}

// ---------- هماهنگی جایگزین‌های شیفت‌ها با حساب خصوصی ----------
const subKey=n=>String(n||'').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[^\p{L}\p{N}]+/gu,'').toLowerCase();
const isSubSh=s=>!!String(s.substitute_name||'').trim();
// درآمد خالص: برای شیفتی که جایگزین رفته، مبلغ منهای بستانکاری جایگزین (اگر ثبت نشده باشد، همان مبلغ شیفت فرض می‌شود)
const incL=()=>{const ow={};(S.ent||[]).forEach(e=>{if(e.kind=='owed'&&e.shift_id)ow[e.shift_id]=(ow[e.shift_id]||0)+(+e.amount||0)});
 const ordinary=(S.incS||[]).map(x=>x.sub?{...x,a:Math.max(0,x.a-(ow[x.id]!=null?ow[x.id]:x.t))}:x);
 const incoming=incomingShiftRows().filter(s=>!s.financial_voided).map(s=>({id:s.id,ph:s.pharmacy_id,d:s.shift_date,h:s.hours,t:s.amount,a:s.paid_amount,st:s.start_time,en:s.end_time}));
 const incomingIds=new Set(incoming.map(x=>x.id));
 return ordinary.filter(x=>!incomingIds.has(x.id)).concat(incoming).filter(x=>x.a>0)};
let SUBSYNC=null;
// نام هر جایگزینی که در شیفت‌ها (قدیمی و جدید) آمده و در لیست خصوصی نیست را اضافه می‌کند
const gapIgn=()=>{try{return new Set(JSON.parse(localStorage.getItem('ps_gap_ign')||'[]'))}catch(e){return new Set()}};
function syncSubNames(){if(S.me.role!='pharmacist')return Promise.resolve();if(SUBSYNC)return SUBSYNC;
 return SUBSYNC=(async()=>{try{
  const[a,r]=await Promise.all([sb.from('substitutes').select('*'),fetchAll(()=>sb.from('shifts').select('id,substitute_name,status,amount,shift_date').eq('pharmacist_id',S.me.id).order('id'))]);
  if(a.error||r.error)return;
  const live=r.data.filter(s=>s.status!='voided'&&s.status!='rejected'),have=new Set(a.data.map(x=>subKey(x.name))),add=new Map();
  live.forEach(s=>{const n=String(s.substitute_name||'').trim(),k=subKey(n);if(k&&!have.has(k)&&!add.has(k))add.set(k,n)});
  if(add.size){const i=await sb.from('substitutes').insert([...add.values()].map(n=>({pharmacist_id:S.me.id,name:n})));if(i.error)return}
  await loadSub();
  S.subNames=new Set(live.map(s=>subKey(s.substitute_name)).filter(Boolean));
  // فقط فهرست «شیفت‌های جایگزین‌دار بدون حساب» برای کارت دستی، آن هم از ۱۴۰۵/۰۸/۱۸ به بعد (شیفت‌های قدیمی‌تر دیگر پیشنهاد نمی‌شوند)؛ هیچ ثبت یا حذف خودکاری انجام نمی‌شود
  const ow=new Set(S.ent.filter(e=>e.kind=='owed'&&e.shift_id).map(e=>String(e.shift_id))),ig=gapIgn();
  S.subGap=live.filter(s=>subKey(s.substitute_name)&&s.status==='confirmed'&&s.amount>0&&String(s.shift_date)>='1405/08/18'&&!ow.has(String(s.id))&&!ig.has(String(s.id))).map(s=>({id:s.id,name:String(s.substitute_name).trim(),amount:s.amount,date:s.shift_date}));
 }catch(e){}finally{SUBSYNC=null}})()}
// برای شیفت‌های تازه‌ثبت‌شده: بستانکاری جایگزین (برابر مبلغ شیفت) در حساب خصوصی ساخته می‌شود؛ تکراری ساخته نمی‌شود
async function autoOwed(list){if(S.me.role!='pharmacist')return;AEERR=null;
 try{
  const L=list.filter(s=>s&&s.status==='confirmed'&&s.pharmacist_id==S.me.id&&String(s.substitute_name||'').trim()&&s.amount>0);
  if(!L.length)return;
  await syncSubNames();
  const[sb1,ex]=await Promise.all([sb.from('substitutes').select('*'),sb.from('substitute_entries').select('shift_id').eq('kind','owed').in('shift_id',L.map(s=>s.id))]);
  if(sb1.error||ex.error){AEERR=(sb1.error||ex.error).message;return}
  const done=new Set(ex.data.map(e=>e.shift_id)),rows=[];
  L.forEach(s=>{if(done.has(s.id))return;const x=sb1.data.find(y=>subKey(y.name)==subKey(s.substitute_name));if(x&&!endedSub(x)&&!isLk(x)&&!isLkP(x))rows.push({pharmacist_id:S.me.id,substitute_id:x.id,shift_id:s.id,kind:'owed',amount:s.amount,entry_date:s.shift_date,note:'ثبت خودکار از شیفت'})});
  if(rows.length){const r=await sb.from('substitute_entries').insert(rows);if(r.error){AEERR=r.error.message;return}await loadSub();await syncSubNames()}
 }catch(e){AEERR=(e&&e.message)||'خطا'}}

// ================= بخش ۳ =================
let RF=null,IM=[];
const rfi=()=>RF||(RF={f:[tj()[0],tj()[1],1],t:tj(),p:''});
const jk=a=>`${a[0]}/${pad(a[1])}/${pad(a[2])}`;
// واحد نمایش و ورود مبالغ: toman یا rial (ذخیره در دیتابیس همیشه ریال است)
let REPU=(()=>{try{return localStorage.getItem('unit2')||'t'}catch(e){return 't'}})();
const ru=fmt,ux=v=>Math.round(REPU=='t'?v/10:v),RL=()=>REPU=='t'?'تومان':'ریال';
function setU(v){if(v==REPU)return;document.querySelectorAll('.usw .seg').forEach(s=>segSet(s,v=='r'?0:1));REPU=v;try{localStorage.setItem('unit2',v)}catch(e){}const y=window.scrollY;setTimeout(()=>{home();window.scrollTo(0,y)},170)}
let _us=0;const unitSel=()=>`<span class="usw">${segHtml('seg_u'+(++_us),[['r','ریال'],['t','تومان']],REPU,'setU')}</span>`;
const dsv=(id,v,u)=>{const ys=[];for(let i=1403;i<=1412;i++)ys.push([i,i]);
 return `<div class="dt dw" id="${id}"${u?' onchange="repUpd()"':''}><select>${opt(ys,v[0])}</select><select>${opt(MN.map((n,i)=>[i+1,n]),v[1])}</select><select>${opt([...Array(31)].map((_,i)=>[i+1,i+1]),v[2])}</select><button type="button" class="dbtn" onclick="pickD('${id}')">${dTx(v[0],v[1],v[2])}</button></div>`};
const byDate=(p,q)=>p.shift_date<q.shift_date?-1:p.shift_date>q.shift_date?1:(p.start_time<q.start_time?-1:1);
const reportTabs=[['pharmacy','گزارش داروخانه'],['work','کارکرد من']];
const personalReport=()=>S.me.role==='pharmacist'&&(!curP()||S.repKind==='work');
function repPage(){
 return (curP()?segHtml('seg_rep_kind',reportTabs,S.repKind||'pharmacy','repKindGo'):'')+repCard();
}
function repKindGo(kind){
 S.repKind=kind;
 segSet($('#seg_rep_kind'),reportTabs.findIndex(t=>t[0]===kind));
 $('#rep').outerHTML=repCard();
}
function repRows(){const f=rfi(),a=jk(f.f),b=jk(f.t),own=curP()?.owner_id==S.me.id;
 if(personalReport())return workedShiftRows().filter(s=>s.status==='confirmed'&&s.shift_date>=a&&s.shift_date<=b).map(s=>({...s,amount:s.financial_voided?0:s.amount||0,pharmacist_id:S.me.id,pharmacist_name:S.me.full_name,substitute_name:s.incoming?'شیفت جایگزینی':'شیفت شخصی',report_pharmacy:s.incoming?s.pharmacy_name:phNm(s.pharmacy_id)})).sort(byDate);
 return S.shifts.filter(s=>s.status=='confirmed'&&s.shift_date>=a&&s.shift_date<=b&&(!f.p||s.pharmacist_id==f.p)&&(own||s.pharmacist_id==S.me.id)).sort(byDate)}
function repUpd(){const f=rfi();f.f=rd('r_f').j.split('/').map(Number);f.t=rd('r_t').j.split('/').map(Number);const p=$('#r_p');if(p)f.p=p.value;home();const r=$('#rep');if(r)r.scrollIntoView()}
function repCard(){const f=rfi(),R=repRows(),work=personalReport(),PO=!work&&curP()?.owner_id,own=PO==S.me.id,
 ps=[...new Map(S.shifts.map(s=>[s.pharmacist_id,s.pharmacist_name])).entries()],sm=fn=>R.reduce((a,s)=>a+fn(s),0),
 tot=sm(s=>s.amount),paid=PO?sm(s=>bal(s).paid_confirmed):0,
 kp=(t,v)=>`<div class="kp" style="cursor:default"><span>${t}</span><b>${v}</b></div>`;
 return `<div id="rep">
 <div class="cols"><div class="c1"><div class="gc np"><div class="srow tap"><span class="k">از تاریخ</span>${dsv('r_f',f.f,1)}</div><div class="srow tap"><span class="k">تا تاریخ</span>${dsv('r_t',f.t,1)}</div>
 ${own?`<div class="srow tap" onclick="pickOpt('r_p','مسئول فنی')"><span class="k">مسئول فنی</span><select id="r_p" hidden onchange="repUpd()"><option value="">همهٔ مسئولین فنی (هر نفر جدا)</option>${opt(ps,f.p)}</select><b class="v" id="v_r_p" style="direction:rtl">${esc((f.p&&(ps.find(x=>x[0]==f.p)||[])[1])||'همهٔ مسئولین فنی (هر نفر جدا)')}</b></div>`:''}
 </div></div><div class="c2">
 ${R.length?`<div class="kps">${kp('تعداد شیفت',R.length)}${work?kp('تفکیک کارکرد',`<small>شیفت شخصی:</small> ${pn(R.filter(s=>!s.incoming).length)}<br><small>شیفت جایگزینی:</small> ${pn(R.filter(s=>s.incoming).length)}`)+kp('دریافتی تأییدشده از جایگزینی',ru(sm(s=>s.incoming?s.paid_amount||0:0))+' '+RL()):''}${kp('جمع ساعت',fhT(Math.round(sm(s=>s.hours)*100)/100))}${kp('جمع مبلغ ('+RL()+')',ru(tot))}${PO?kp('وضعیت پرداخت ('+RL()+')','<span style="font-size:15px;line-height:1.7">پرداخت‌شده: '+ru(paid)+'<br>مانده قابل پرداخت: '+ru(tot-paid)+'</span>'):''}</div>`:""}
 ${R.length?'<p class="mu np" style="margin:0 6px 12px">فقط شیفت‌های تأییدشدهٔ این بازه در گزارش می‌آیند.</p>':""}
 ${R.length?`<div class="np rp-b"><button class="p bigp" onclick="repPdf()">پیش‌نمایش و PDF</button><button class="bigp" style="margin-top:8px" onclick="xl()">خروجی Excel</button></div>`:'<div class="card mu">پس از ثبت کارکرد تأییدشده در این بازه، خروجی گزارش در دسترس خواهد بود.</div>'}</div></div></div>`}
// ---------- برگهٔ گزارش (همیشه روشن، مخصوص PDF) ----------
function sheetHTML(o){const days={},cnt={},seen={};let H=0,T=0;
 o.rows.forEach(r=>{days[r.d]=(days[r.d]||0)+r.amt;cnt[r.d]=(cnt[r.d]||0)+1;H+=r.h;T+=r.amt});
 const cv=!o.noCover,body=o.rows.map(r=>{const f=!seen[r.d];seen[r.d]=1;
  return `<tr><td>${r.d}${r.est?' <b>*</b>':''}${r.pend?' <b>†</b>':''}</td><td><span dir="ltr" style="unicode-bidi:isolate">${r.t}</span></td>${o.pcol?`<td>${esc(r.p||'—')}</td>`:''}${cv?`<td>${esc(r.c||'—')}</td>`:''}<td>${r.amt&&r.h?ru(r.amt/r.h):'<span style="color:#8aa0a3">بدون اطلاعات</span>'}</td>${f?`<td rowspan="${cnt[r.d]}" class="dy">${days[r.d]?ru(days[r.d]):'<span style="color:#8aa0a3;font-weight:400">بدون اطلاعات</span>'}</td>`:''}</tr>`}).join('')||'<tr><td colspan="5">در این بازه موردی ثبت نشده است.</td></tr>';
 H=Math.round(H*100)/100;
 const meta=o.meta.map(([label,value,kind])=>{
  const bankKind=label==='شماره کارت'?'card':label==='شماره شبا'?'iban':'';
  const bankValue=bankKind?fa(value).replace(/[\s-]/g,'').toUpperCase():'';
  const card=bankKind==='card'&&/^\d{16}$/.test(bankValue);
  const copyable=card||(bankKind==='iban'&&/^IR\d{24}$/.test(bankValue));
  const identifier=!!bankKind||label==='شماره موبایل';
  const display=card?bankValue.match(/\d{4}/g).join('-'):identifier?fa(value):value;
  return `<div${kind==='w'?' class="w2"':''}><span>${label}</span><b${kind||identifier?` class="${kind?'lt ':''}${identifier?'latin':''}"`:''}${identifier?' dir="ltr"':''}${card?' data-pdf-card':''}${copyable?` data-report-bank="${bankKind}" data-report-value="${bankValue}"`:''}>${esc(display)}</b></div>`
 }).join('');
 const owner=o.meta.find(([label])=>label==='مسئول فنی')?.[1]||'';
 return `<div class="sheet" data-report-owner="${esc(owner)}"><div class="sh-h"><div class="sh-br"><i>${LOGO}</i><div class="sh-k">${esc(o.title)}</div></div><div class="sh-n">${esc(o.pharmacy)}</div><div class="sh-m">${meta}</div></div>
 <div class="sh-b"><table><tr><th>تاریخ</th><th>ساعت شروع تا پایان</th>${o.pcol?'<th>داروخانه</th>':''}${cv?`<th>${o.pcol?'نوع شیفت':'جایگزین'}</th>`:''}<th>نرخ ساعتی (${RL()})</th><th>جمع کارکرد روز (${RL()})</th></tr>${body}</table>
 <div class="sh-s"><div><span>جمع کل ساعت</span><b>${fh(H)}</b></div>${o.noAmt?'':`<div class="am"><span>جمع کل مبلغ (${RL()})</span><b>${ru(T)}</b></div>`}</div>
 ${o.extra||''}<div class="sh-g"><div>امضای ${o.s1}</div>${o.s2?`<div>امضای ${o.s2}</div>`:''}</div></div><div class="sh-f"><i>${LOGO}</i>صادر شده از ${APP}</div></div>`}
function reportPaymentSheet(){
 const groups=[...$('#pa').querySelectorAll('.sheet')].map(report=>({
  owner:report.dataset.reportOwner,
  fields:[['شماره کارت',report.querySelector('[data-report-bank="card"]')?.dataset.reportValue],
   ['شماره شبا',report.querySelector('[data-report-bank="iban"]')?.dataset.reportValue]]
 })).filter(group=>group.fields.some(([,value])=>value));
 if(!groups.length)return;
 const icon='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
 const panel=openSheet('اطلاعات پرداخت',groups.map(({owner,fields})=>`
  ${owner?`<div class="report-pay-name">${esc(owner)}</div>`:''}<div class="gc">
  ${fields.map(([label,value])=>`<div class="srow"><div class="report-pay-field"><span class="mu">${label}</span>
  <bdi dir="ltr" class="latin">${value?(label==='شماره کارت'?bkG(value):value):'—'}</bdi></div>
  ${value?`<button type="button" class="report-pay-copy" data-copy-value="${value}" aria-label="کپی ${label}">${icon}</button>`:''}</div>`).join('')}</div>`).join(''));
 panel.querySelector('.stoast').setAttribute('role','status');
 panel.querySelectorAll('[data-copy-value]').forEach(button=>{button.onclick=()=>cpv(null,button.dataset.copyValue)})
}
function showSheet(h){const p=$('#pa');
 p.innerHTML=`<div class="pbar np"><button type="button" class="p" onclick="sheetPdf()">ذخیره PDF / چاپ</button><button type="button" id="reportPay" hidden onclick="reportPaymentSheet()">اطلاعات پرداخت</button><button type="button" id="reportClose">بستن</button>${isIOS()?'<span id="pdfHint" class="mu"></span>':''}</div><div class="print-content">${h}</div>`;
 $('#reportClose').addEventListener('click',()=>closePrint());
 $('#reportPay').hidden=!p.querySelector('[data-report-bank]');
 window._pdfFile=null;window._pdfSt=null;window._pdfFails=0;p.hidden=false;p.querySelector('.print-content').scrollTop=0;document.body.style.overflow='hidden';
 hsync();
 if(isIOS())pdfPrep()
}
function closePrint(){$('#pa').hidden=true;document.body.style.overflow='';window._pdfFile=null;window._pdfSt=null;window._pdfTok=(window._pdfTok||0)+1}
function isIOS(){return /iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1)}
function ldJs(u){return new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no(new Error('load'))};document.head.appendChild(e)})}
async function pdfLibs(){
 if(!window.html2canvas){try{await ldJs('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js')}catch(e){await ldJs('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js')}}
 if(!(window.jspdf&&window.jspdf.jsPDF)){try{await ldJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')}catch(e){await ldJs('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js')}}
}
function pdfSave(f){const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
function pdfUi(){
 const bt=document.querySelector('#pa .pbar button.p'),ht=document.getElementById('pdfHint');if(!bt)return;
 const st=window._pdfSt,T={busy:['در حال آماده‌سازی PDF…','کمی صبر کنید؛ PDF دارد ساخته می‌شود'],ready:['ارسال / ذخیره PDF','PDF آماده است. دکمه را بزنید و واتساپ یا Files را انتخاب کنید'],err:['تلاش دوباره','ساخت PDF نشد (اینترنت یا فیلتر). دوباره امتحان کنید']}[st];
 if(!T)return;
 bt.disabled=st=='busy';bt.style.opacity=st=='busy'?'.6':'';bt.textContent=T[0];
 if(ht)ht.textContent=T[1];
 void bt.offsetWidth}
async function pdfPrep(){
 const tok=window._pdfTok=(window._pdfTok||0)+1;
 window._pdfFile=null;window._pdfSt='busy';pdfUi();
 let host;
 try{
  await new Promise(r=>setTimeout(r,80));
  if(window._pdfTok!=tok)return;
  await pdfLibs();
  try{await document.fonts.ready}catch(e){}
  if(window._pdfTok!=tok)return;
  const sh=[...document.querySelectorAll('#pa .sheet')];if(!sh.length)throw new Error('empty');
  host=document.createElement('div');host.style.cssText='position:fixed;left:-10000px;top:0;width:794px;background:#fff;z-index:-1;direction:rtl';
  document.body.appendChild(host);
  const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait'});
  const M=8,W=210-2*M,H=297-2*M;let first=1;
  for(const el of sh){
   if(window._pdfTok!=tok)return;
   host.innerHTML='';const c=el.cloneNode(true);c.style.cssText='width:794px;max-width:none;margin:0;border-radius:0;box-shadow:none';host.appendChild(c);
   c.querySelectorAll('svg').forEach(v=>{const col=getComputedStyle(v).color;v.innerHTML=v.innerHTML.replace(/currentColor/g,col)});
   const card=c.querySelector('[data-pdf-card]');
   const cardBox=card?.getBoundingClientRect(),sheetBox=card&&c.getBoundingClientRect();
   const cv=await window.html2canvas(c,{scale:2,backgroundColor:'#ffffff',useCORS:true,logging:false,windowWidth:794});
   if(window._pdfTok!=tok)return;
   const hh=cv.height*W/cv.width;
   if(!first)doc.addPage();first=0;
   const firstPage=doc.getNumberOfPages(),pagePixels=Math.floor(H*cv.width/W);
   if(hh<=H){doc.addImage(cv.toDataURL('image/jpeg',.92),'JPEG',M,M,W,hh)}
   else{let y=0,k=0;
    while(y<cv.height){const h=Math.min(pagePixels,cv.height-y),p=document.createElement('canvas');p.width=cv.width;p.height=h;const x=p.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,p.width,h);x.drawImage(cv,0,y,cv.width,h,0,0,cv.width,h);if(k++)doc.addPage();doc.addImage(p.toDataURL('image/jpeg',.92),'JPEG',M,M,W,h*W/cv.width);y+=h}}
   if(card){
    const mmPerCssPixel=W/sheetBox.width;
    const cardMiddle=(cardBox.top+cardBox.height/2-sheetBox.top)*cv.width/sheetBox.width;
    const pageOffset=hh>H?Math.floor(cardMiddle/pagePixels):0;
    doc.setPage(firstPage+pageOffset);
    doc.setFont('courier','bold');
    doc.setFontSize(parseFloat(getComputedStyle(card).fontSize)*mmPerCssPixel*72/25.4);
    // Use the report image for visual alignment and retain the grouped card as selectable text.
    const cardRight=M+(cardBox.right-sheetBox.left)*mmPerCssPixel;
    doc.text(card.textContent,cardRight,
     M+(cardMiddle-pageOffset*pagePixels)*W/cv.width,{align:'right',baseline:'middle',renderingMode:'invisible'});
    doc.setPage(doc.getNumberOfPages())
   }
  }
  if(window._pdfTok!=tok)return;
  window._pdfFile=new File([doc.output('blob')],'PharmaShift-report.pdf',{type:'application/pdf'});
  window._pdfSt='ready'
 }catch(e){
  console.warn('pdf',e);
  if(window._pdfTok==tok){window._pdfSt='err';window._pdfFails=(window._pdfFails||0)+1}
 }finally{if(host)host.remove();if(window._pdfTok==tok)pdfUi()}
}
function sheetPdf(){
 if(!isIOS()){window.print();return}
 const st=window._pdfSt,f=window._pdfFile;
 if(st=='ready'&&f){
  if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(e=>{if(e&&e.name!='AbortError')pdfSave(f)});
  else pdfSave(f);
  return}
 if(st=='err'){if(window._pdfFails>=2){window.print();return}pdfPrep()}
}
function repPdf(){const f=rfi(),a=jk(f.f),b=jk(f.t);if(a>b)return msg('تاریخ شروع بعد از تاریخ پایان است',1);
 const R=repRows(),work=personalReport(),g=new Map();R.forEach(s=>{if(!g.has(s.pharmacist_id))g.set(s.pharmacist_id,{n:s.pharmacist_name,r:[]});g.get(s.pharmacist_id).r.push(s)});
 if(!g.size)return msg('در این بازه شیفت تأییدشده‌ای نیست',1);const iss=jk(tj());
 showSheet([...g.entries()].map(([gid,x])=>sheetHTML({title:work?'گزارش کارکرد من':'گزارش داروخانه',pharmacy:work?'کارکرد من':curP().name,pcol:work,meta:[['مسئول فنی',x.n],['بازهٔ گزارش',`از ${a} تا ${b}`],['تاریخ صدور',iss],...(work?[]:payMeta(gid))],
  rows:x.r.map(s=>({d:s.shift_date,t:`<bdi dir="rtl">${s.start_time}–${s.end_time}</bdi>`,c:s.substitute_name,p:s.report_pharmacy,h:s.hours,amt:s.amount})),extra:work?`<p>دریافتی تأییدشدهٔ جایگزینی: ${fmt(x.r.reduce((sum,s)=>sum+(s.incoming?s.paid_amount||0:0),0))} ${RL()}</p>`:'',s1:'مسئول فنی',s2:work?'':'مؤسس / کارفرما'})).join(''))}
// گزارش کارکرد جایگزین: مبلغ‌ها از حساب خصوصی مسئول فنی (نه از مبلغ شیفت)
async function subRep(){const id=$('#sr_s')?$('#sr_s').value:'',x=S.sub.find(y=>y.id==id);if(!x)return msg('جایگزین را انتخاب کنید',1);
 const a=rd('sr_f').j,b=rd('sr_t').j;if(a>b)return msg('تاریخ شروع بعد از تاریخ پایان است',1);
 const q=await fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,start_time,end_time,hours,amount,substitute_name,status').eq('pharmacist_id',S.me.id).not('substitute_name','is',null).order('id'));if(q.error)return fail(q.error);
 const inR=d=>d>=a&&d<=b,E=S.ent.filter(e=>e.substitute_id==id&&e.status!='rejected'&&e.status!='voided'),owed={};
 E.filter(e=>e.kind=='owed'&&e.shift_id).forEach(e=>{const o=owed[e.shift_id]||(owed[e.shift_id]={t:0,p:0});o.t+=e.amount;if(e.status=='pending')o.p=1});
 const sh=q.data.filter(s=>s.status!='voided'&&s.status!='rejected'&&s.status!='planned'&&subKey(s.substitute_name)==subKey(x.name)&&inR(s.shift_date)).sort(byDate),
 rows=sh.map(s=>{const o=owed[s.id];return{d:s.shift_date,t:`<bdi dir="rtl">${fdg(String(s.start_time).slice(0,5))} تا ${fdg(String(s.end_time).slice(0,5))}</bdi>`,p:phNm(s.pharmacy_id),h:s.hours,amt:o?o.t:(s.amount||0),est:!o,pend:!!(o&&o.p)}}),
 oth=E.filter(e=>e.kind=='owed'&&!e.shift_id&&inR(e.entry_date)),pd=E.filter(e=>e.kind=='paid'&&inR(e.entry_date)),
 sum=l=>l.reduce((q,e)=>q+e.amount,0),work=rows.reduce((q,r)=>q+r.amt,0),
 rec=rows.filter(r=>!r.est&&!r.pend).reduce((q,r)=>q+r.amt,0)+sum(oth.filter(entOK)),sp=sum(pd.filter(entOK)),tb=subBal(id),
 mini=(t,l)=>`<div class="sh-x"><b>${t}</b><table><tr><th>تاریخ</th><th>توضیحات</th><th>مبلغ (${RL()})</th></tr>${l.map(e=>`<tr><td>${e.entry_date}</td><td>${esc(e.note||'بدون توضیحات')}${e.status=='pending'?' (در انتظار تأیید جایگزین)':''}</td><td>${ru(e.amount)}</td></tr>`).join('')}</table></div>`;
 if(!rows.length&&!oth.length&&!pd.length)return msg('در این بازه شیفت یا پرداختی برای این جایگزین نیست',1);
 const nE=rows.filter(r=>r.est).length,nP=rows.filter(r=>r.pend).length,names=[...new Set(rows.map(r=>r.p).filter(Boolean))];
 const extra=(nE?`<p style="color:#8a5a00;font-size:12px;margin:8px 0 0">* ${pn(nE)} شیفت بستانکاریِ ثبت‌شده ندارد؛ مبلغ خود شیفت نمایش داده شده و در «مانده حساب» حساب نشده است.</p>`:'')+(nP?`<p style="color:#8a5a00;font-size:12px;margin:8px 0 0">† ${pn(nP)} شیفت در انتظار تأیید جایگزین است و هنوز در «مانده حساب» حساب نشده.</p>`:'')+(oth.length?mini('سایر بستانکاری‌های ثبت‌شده',oth):'')+(pd.length?mini('پرداخت‌ها به جایگزین (بدهکار)',pd):'')
 +`<div class="sh-s"><div><span>جمع کارکرد همهٔ شیفت‌های بازه (${RL()})</span><b>${ru(work)}</b></div><div><span>جمع پرداخت‌ها در بازه (${RL()})</span><b>${ru(sp)}</b></div><div class="am"><span>مانده حساب ثبت‌شده در این بازه (${RL()})</span><b>${ru(rec-sp)}</b></div><div><span>مانده کل حساب تا امروز (${RL()})</span><b>${ru(Math.abs(tb))}${tb>0?' — بدهکارید':tb<0?' — اضافه‌پرداخت':' — تسویه‌شده'}</b></div></div>`;
 showSheet(sheetHTML({title:'گزارش کارکرد جایگزین',pharmacy:names.length==1?names[0]:'همهٔ داروخانه‌ها',meta:[['مسئول فنی',S.me.full_name],['جایگزین',x.name],['بازهٔ گزارش',`از ${a} تا ${b}`],['تاریخ صدور',jk(tj())]],rows,noCover:1,noAmt:1,pcol:names.length>1,extra,s1:'مسئول فنی',s2:'جایگزین'}))}
function repGroups(){const g=new Map();repRows().forEach(s=>{if(!g.has(s.pharmacist_id))g.set(s.pharmacist_id,{id:s.pharmacist_id,n:s.pharmacist_name,r:[]});g.get(s.pharmacist_id).r.push(s)});return [...g.values()]}
function xlName(){const f=rfi();return `shifts-${jk(f.f).replace(/\//g,'-')}_${jk(f.t).replace(/\//g,'-')}.xlsx`}
const ensXl=async()=>{if(typeof ExcelJS=='undefined'){try{await loadJs('https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js')}catch(e){}}if(typeof XLSX=='undefined'){try{await loadJs('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js')}catch(e){}}};
async function xlPlain(){if(!repRows().length)return msg('در این بازه شیفت تأییدشده‌ای نیست',1);await ensXl();if(typeof XLSX=='undefined')return msg('کتابخانهٔ Excel بارگذاری نشده؛ اینترنت را بررسی کنید',1);
 const R=repRows(),work=personalReport(),PO=!work&&curP()?.owner_id,
 a=[['تاریخ','شروع','پایان','ساعت','نرخ ساعتی ('+RL()+')','مبلغ ('+RL()+')','مسئول فنی',work?'نوع شیفت':'جایگزین',...(work?['داروخانه','دریافتی تأییدشدهٔ جایگزینی ('+RL()+')']:[]),...(PO?['پرداخت‌شده ('+RL()+')']:[])],
 ...R.map(s=>[fdg(s.shift_date),fdg(s.start_time),fdg(s.end_time),s.hours,s.hours?ux(s.amount/s.hours):0,ux(s.amount),s.pharmacist_name,s.substitute_name||'—',...(work?[s.report_pharmacy,s.incoming?ux(s.paid_amount||0):null]:[]),...(PO?[ux(bal(s).paid_confirmed)]:[])])],
 ws=XLSX.utils.aoa_to_sheet(a),wb=XLSX.utils.book_new();wb.Workbook={Views:[{RTL:true}]};
 XLSX.utils.book_append_sheet(wb,ws,'شیفت‌ها');XLSX.writeFile(wb,xlName())}
async function xl(){
 if(!repRows().length)return msg('در این بازه شیفت تأییدشده‌ای نیست',1);
 await ensXl();if(typeof ExcelJS=='undefined'||personalReport())return xlPlain();
 const f=rfi(),a=jk(f.f),b=jk(f.t),iss=jk(tj());if(a>b)return msg('تاریخ شروع بعد از تاریخ پایان است',1);
 const G=repGroups();if(!G.length)return msg('در این بازه شیفت تأییدشده‌ای نیست',1);
 try{
 const wb=new ExcelJS.Workbook();wb.creator=APP;
 const TEAL='FF0B6E66',TL='FFE3F2EF',WH='FFFFFFFF',BR={style:'thin',color:{argb:'FFCFE3DF'}},BD={top:BR,bottom:BR,left:BR,right:BR},nf='#,##0',used={};
 const sn=t=>{const n=String(t||'گزارش').replace(/[\\\/\?\*\[\]:]/g,' ').slice(0,28)||'گزارش';let k=n,i=2;while(used[k])k=n+' '+(i++);used[k]=1;return k};
 const fill=c=>({type:'pattern',pattern:'solid',fgColor:{argb:c}});
 const put=(ws,ad,v,o={})=>{const c=ws.getCell(ad);c.value=v;c.font={name:'B Nazanin',size:o.sz||13,bold:!!o.b,color:{argb:o.fc||'FF18262B'}};if(o.fill)c.fill=fill(o.fill);c.alignment={vertical:'middle',horizontal:'center',wrapText:true};if(o.bd)c.border=BD;if(o.nf)c.numFmt=o.nf;return c};
 const sheet=(name,cols)=>{const ws=wb.addWorksheet(sn(name),{views:[{rightToLeft:true,showGridLines:false}],pageSetup:{paperSize:9,fitToPage:true,fitToWidth:1,fitToHeight:0}});ws.columns=cols.map(w=>({width:w}));return ws};
 const band=(ws,n,rowsN)=>{for(let r=1;r<=rowsN;r++)for(let c=1;c<=n;c++)ws.getCell(r,c).fill=fill(TEAL)};
 const sign=(ws,r,ad,t)=>{ws.mergeCells(ad);put(ws,ad.split(':')[0],t,{fc:'FF667A80',sz:12});const [x,y]=ad.split(':');for(const k of [x,y]){const c=ws.getCell(k);c.border={top:{style:'thin',color:{argb:'FF9FB5B2'}}}}};
 // خلاصه (فقط وقتی چند مسئول فنی هست)
 if(G.length>1){const ws=sheet('خلاصه',[22,12,14,22,22,22]);band(ws,6,3);ws.mergeCells('A1:F1');ws.mergeCells('A2:F2');ws.mergeCells('A3:F3');
  put(ws,'A1','خلاصهٔ گزارش مسئولین فنی',{fill:TEAL,fc:'FFD6EFEB',sz:12});put(ws,'A2',curP().name,{fill:TEAL,fc:WH,b:1,sz:22});put(ws,'A3',`از ${a} تا ${b}  |  تاریخ صدور: ${iss}`,{fill:TEAL,fc:WH,sz:13});
  ws.getRow(2).height=34;ws.getRow(3).height=22;
  ['مسئول فنی','تعداد شیفت','جمع ساعت','جمع مبلغ ('+RL()+')','پرداخت‌شده ('+RL()+')','مانده قابل پرداخت ('+RL()+')'].forEach((h,i)=>put(ws,String.fromCharCode(65+i)+'5',h,{fill:TL,fc:TEAL,b:1,bd:1}));
  ws.getRow(5).height=28;let r=6,tH=0,tA=0,tP=0,tN=0;
  G.forEach(g=>{const H=Math.round(g.r.reduce((q,s)=>q+s.hours,0)*100)/100,A=g.r.reduce((q,s)=>q+s.amount,0),P=g.r.reduce((q,s)=>q+bal(s).paid_confirmed,0);tH+=H;tA+=A;tP+=P;tN+=g.r.length;
   put(ws,'A'+r,g.n,{bd:1,b:1});put(ws,'B'+r,g.r.length,{bd:1});put(ws,'C'+r,H,{bd:1});put(ws,'D'+r,ux(A),{bd:1,nf});put(ws,'E'+r,ux(P),{bd:1,nf});put(ws,'F'+r,ux(A-P),{bd:1,nf,b:1,fill:'FFFFF7E6'});r++});
  put(ws,'A'+r,'جمع کل',{fill:TL,fc:TEAL,b:1,bd:1});put(ws,'B'+r,tN,{fill:TL,fc:TEAL,b:1,bd:1});put(ws,'C'+r,Math.round(tH*100)/100,{fill:TL,fc:TEAL,b:1,bd:1});put(ws,'D'+r,ux(tA),{fill:TL,fc:TEAL,b:1,bd:1,nf});put(ws,'E'+r,ux(tP),{fill:TL,fc:TEAL,b:1,bd:1,nf});put(ws,'F'+r,ux(tA-tP),{fill:'FFFFF7E6',fc:'FF8A5A00',b:1,bd:1,nf})}
 // یک برگه برای هر مسئول فنی، هم‌شکل PDF
 G.forEach(g=>{const ws=sheet(g.n,[15,22,22,22,26]);band(ws,5,4);['A1:E1','A2:E2','A3:B3','C3:D3','A4:B4','C4:D4'].forEach(x=>ws.mergeCells(x));
  put(ws,'A1','گزارش کارکرد مسئول فنی',{fill:TEAL,fc:'FFD6EFEB',sz:12});put(ws,'A2',curP().name,{fill:TEAL,fc:WH,b:1,sz:22});
  put(ws,'A3','مسئول فنی',{fill:TEAL,fc:'FFD6EFEB',sz:12});put(ws,'C3','بازهٔ گزارش',{fill:TEAL,fc:'FFD6EFEB',sz:12});put(ws,'E3','تاریخ صدور',{fill:TEAL,fc:'FFD6EFEB',sz:12});
  put(ws,'A4',g.n,{fill:TEAL,fc:WH,b:1,sz:15});put(ws,'C4',`از ${a} تا ${b}`,{fill:TEAL,fc:WH,b:1,sz:14});put(ws,'E4',iss,{fill:TEAL,fc:WH,b:1,sz:14});
  ws.getRow(2).height=34;ws.getRow(4).height=24;
  ['تاریخ','ساعت شروع تا پایان','جایگزین','نرخ ساعتی ('+RL()+')','جمع کارکرد روز ('+RL()+')'].forEach((h,i)=>put(ws,String.fromCharCode(65+i)+'6',h,{fill:TL,fc:TEAL,b:1,bd:1}));
  ws.getRow(6).height=28;let r=7,H=0,T=0;const cnt={},sum={},first={};
  g.r.forEach(s=>{cnt[s.shift_date]=(cnt[s.shift_date]||0)+1;sum[s.shift_date]=(sum[s.shift_date]||0)+s.amount});
  g.r.forEach(s=>{H+=s.hours;T+=s.amount;if(first[s.shift_date]==null)first[s.shift_date]=r;
   put(ws,'A'+r,s.shift_date,{bd:1});put(ws,'B'+r,`<bdi dir="rtl">${s.start_time}–${s.end_time}</bdi>`,{bd:1});put(ws,'C'+r,s.substitute_name||'—',{bd:1});
   if(s.amount&&s.hours)put(ws,'D'+r,ux(s.amount/s.hours),{bd:1,nf});else put(ws,'D'+r,'بدون اطلاعات',{bd:1,fc:'FF8AA0A3'});
   put(ws,'E'+r,sum[s.shift_date]?ux(sum[s.shift_date]):'بدون اطلاعات',{bd:1,nf,b:1,fill:'FFF1F8F6',fc:TEAL});r++});
  Object.keys(first).forEach(d=>{if(cnt[d]>1)ws.mergeCells(`E${first[d]}:E${first[d]+cnt[d]-1}`)});
  r++;ws.mergeCells(`A${r}:B${r}`);put(ws,'A'+r,'جمع کل ساعت',{fill:TL,fc:TEAL,b:1});put(ws,'C'+r,Math.round(H*100)/100,{fill:TL,fc:TEAL,b:1,sz:15});
  put(ws,'D'+r,`جمع کل مبلغ (${RL()})`,{fill:'FFFFF7E6',fc:'FF8A5A00',b:1});put(ws,'E'+r,ux(T),{fill:'FFFFF7E6',fc:'FF8A5A00',b:1,sz:15,nf});ws.getRow(r).height=30;
 const pm=payMeta(g.id);if(pm.length){r+=2;ws.mergeCells(`A${r}:E${r}`);put(ws,'A'+r,'اطلاعات پرداخت',{fill:TL,fc:TEAL,b:1});pm.forEach(x=>{r++;ws.mergeCells(`B${r}:E${r}`);put(ws,'A'+r,x[0],{bd:1,b:1});put(ws,'B'+r,String(x[1]),{bd:1})})}
  r+=2;ws.getRow(r).height=42;r++;sign(ws,r,`A${r}:B${r}`,'امضای مسئول فنی');sign(ws,r,`D${r}:E${r}`,'امضای مؤسس / کارفرما');
  r+=2;ws.mergeCells(`A${r}:E${r}`);put(ws,'A'+r,`صادر شده از ${APP}`,{fc:'FF8AA0A3',sz:9})});
 const buf=await wb.xlsx.writeBuffer(),u=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})),l=document.createElement('a');
 l.href=u;l.download=xlName();document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)
 }catch(e){console.error(e);msg('خروجی رنگی ساخته نشد؛ فایل ساده داده شد',1);xlPlain()}}

// ---------- ثبت گروهی شیفت‌ها از متن (نوت، تلگرام، پیام…) ----------
const impCard=()=>`<div class="np">
 <p class="mu" style="margin-top:-4px">متن شیفت‌ها را از نوت (یا هر جای دیگر) بچسبانید. مبلغ‌های بدون واحد با واحد انتخابی برنامه محاسبه می‌شوند. عدد کوتاه مثل ۵۰۰ برای نرخ ساعتی یعنی ۵۰۰ هزار تومان. پیش از ثبت، مبلغ و داروخانه را بررسی کنید.</p>
 <div class="gc shift-import-text"><label for="i_t" class="mu">متن شیفت‌ها</label><textarea id="i_t" oninput="invalidateImport()" rows="6"></textarea></div>
 <div class="gc"><label class="srow"><span class="k">ضرب نرخ در</span><input id="i_k" oninput="invalidateImport()" value="1" size="7" dir="ltr" inputmode="decimal"></label></div>
 <button type="button" class="p wide" onclick="impParse()">تحلیل متن</button><div id="i_p"></div></div>`;
let IMD=new Set();
const importKey=(ph,date,time)=>ph+'|'+fa(date)+'|'+String(time).slice(0,5);
let importRevision=0;
function invalidateImport(){importRevision++;IM=[];$('#i_p').textContent='';}
async function impDup(uid,revision){
 const found=new Set();
 try{
  const result=await fetchAll(()=>sb.from('shifts').select('pharmacy_id,shift_date,start_time,status').eq('pharmacist_id',uid).order('id'));
  if(result.error||!Array.isArray(result.data))return false;
  for(const x of result.data)if(!['voided','rejected'].includes(x.status))found.add(importKey(x.pharmacy_id,x.shift_date,x.start_time));
 }catch{return false}
 if(S.me?.id!==uid||revision!==importRevision)return false;
 IMD=found;
 return true;
}
let IMA={rm:'',rv:'',ph:'',u:{}},IMK=1,IMC={},IMSK=0;
const IMWK={'یک':0,'دو':1,'سه':2,'چهار':3,'پنج':4},IMWN=['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه'],IMWR=/(?:(یک|دو|سه|چهار|پنج)[\s\u200c]*)?شنبه|جمعه/;
const imN=s=>fa(s||'').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200e\u200f]/g,' ').replace(/[\u064B-\u065F\u0640]/g,'').replace(/[ \t]+/g,' ').trim();
const imT=s=>' '+imN(s).toLowerCase()+' ',imK=s=>imT(s).replace(/ (دکتر|خانم|آقای|آقا|جناب|سرکار|مهندس) /g,' ').replace(/\s+/g,' ').trim();
const imWd=(y,m,d)=>{const g=j2g(y,m,d);return new Date(g[0],g[1]-1,g[2]).getDay()},imMD=m=>m<=6?31:30;
function impDate(s){let r=s,j=null,wd=null,m;const w=r.match(IMWR);
 if(w){wd=w[1]?IMWK[w[1]]:(w[0]=='جمعه'?5:6);r=r.replace(w[0],' ')}
 if(m=r.match(/(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/)){j=[+m[1],+m[2],+m[3]];r=r.replace(m[0],' ')}
 else if(m=r.match(new RegExp('(\\d{1,2})\\s*(?:ام)?\\s*('+MN.join('|')+')(?:\\s*ماه)?(?:\\s*(\\d{4}))?'))){j=[m[3]?+m[3]:0,MN.indexOf(m[2])+1,+m[1]];r=r.replace(m[0],' ')}
 else if(m=r.match(new RegExp('('+MN.join('|')+')\\s*(?:ماه)?\\s*(\\d{1,2})(?![\\d:])'))){j=[0,MN.indexOf(m[1])+1,+m[2]];r=r.replace(m[0],' ')}
 else if(m=r.match(/(^|[^\d\/:])(\d{1,2})\/(\d{1,2})(?![\d\/:])/)){if(+m[2]<=12&&+m[3]<=31){j=[0,+m[2],+m[3]];r=r.replace(m[0],m[1]+' ')}}
 if(!j)return{j:null,wd,r};
 let[y,mo,d]=j,warn='';if(mo<1||mo>12||d<1||d>imMD(mo))return{j:null,wd,r,bad:1};
 if(!y)y=tj()[0];
 if(d>jalaliMonthDays(y,mo))return{j:null,wd,r,bad:1};
 if(wd!=null&&imWd(y,mo,d)!=wd)warn='روز هفته با تاریخ نمی‌خواند';
 return{j:[y,mo,d],wd,warn,r}}
function impTime(s){const m=s.match(/(\d{1,2})(?:[:٫.](\d{2}))?\s*(?:تا|الی|-|–|—|to)\s*(\d{1,2})(?:[:٫.](\d{2}))?/);
 if(!m)return{r:s};const a=+m[1],b=m[2]?+m[2]:0,c=+m[3],d=m[4]?+m[4]:0;if(a>=24||c>24||(c===24&&d!==0)||b>59||d>59||a===c%24&&b===d)return{r:s};
 return{s:pad(a%24)+':'+pad(b),e:pad(c%24)+':'+pad(d),r:s.replace(m[0],' ')}}
function impRate(s,dm){let r=s,mode=dm||'';
 if(/ساعتی|هر\s*ساعت|ساعته|به\s*ازای\s*ساعت|در\s*ساعت/.test(r))mode='hourly';else if(/(^|\s)(کل|مبلغ|جمع|یکجا|شیفتی)(\s|$)/.test(r))mode='total';
 const m=r.match(/(\d[\d,٬]*(?:\.\d+)?)\s*(هزار|میلیون)?\s*(تومان|تومن|ت|ریال)?/);
 if(!m)return{rate:null,r};let n=parseFloat(m[1].replace(/[,٬]/g,'')),u='';
 if(m[3]=='ریال')u='r';else if(m[3])u='t';
 if(m[2]=='هزار'){n*=1000;u=u||'t'}else if(m[2]=='میلیون'){n*=1e6;u=u||'t'}
 if(!(n>0)||(n<10&&!u))return{rate:null,r};
 return{rate:{n,unit:u,mode},r:r.replace(m[0],' ')}}
const IMFILL=/(^| )(ساعت|ساعتی|از|الی|تا|شیفت|شیفتی|ثبت|نرخ|هر|کل|مبلغ|تومان|تومن|ریال|هزار|ت|در|و|برای|به|ساعته|جمع|یکجا|زمان|تاریخ|روز|ماه|ام)(?= |$)/g;
function impLabel(r,kind){let t=imN(r).replace(/[:：,،;؛\-–—_()\[\]{}*•|\/\\"'«».]+/g,' ');t=' '+t+' ';
 t=t.replace(IMFILL,' ').replace(IMFILL,' ');let k=kind||'';
 const pr=/ (کاور شده|کاورشده|کاور|جایگزین|توسط|همراه|با) /g,ph=/ (داروخانه|داروخونه|دارخونه|داروخانهٔ) /g;
 if(pr.test(t)){k='person';t=t.replace(pr,' ')}if(ph.test(t)){k=k||'pharmacy';t=t.replace(ph,' ')}
 t=t.replace(/\s+/g,' ').trim();if(!t||/^(ندارد|نداره|بدون|نیست)$/.test(t))return null;return{text:t,kind:k}}
const imKnown=()=>[...new Set([...(S.shifts||[]).map(s=>s.substitute_name),...(S.ci||[]).map(c=>c.person_name)].filter(Boolean))].filter(n=>imK(n)!=imK(S.me.full_name));
const imSub=(a,b)=>{const x=imK(a).split(' ').filter(Boolean),y=imK(b).split(' ').filter(Boolean);return x.length&&x.every(t=>y.includes(t))};
const imMe=t=>/^(خودم|من|خودش|اینجانب|خود)$/.test(imK(t))||imSub(t,S.me.full_name);
const imPhs=()=>(S.ms||[]).filter(m=>!m.ended_at&&m.pharmacies);
const imPhn=n=>imT(n).replace(/ (داروخانه|داروخونه|دارخونه) /g,' ').replace(/\s+/g,' ').trim();
function imRes(l){if(!l)return{t:'none'};const oth=imKnown().filter(n=>imSub(l.text,n)),me=imMe(l.text);
 if(me&&!oth.length)return{t:'me'};if(me)return{t:'ask',pre:''};
 const matches=imPhs().filter(m=>{const a=imPhn(m.pharmacies.name),b=imPhn(l.text);return a&&b&&(a.includes(b)||b.includes(a))});
 if(matches.length>1&&l.kind!='person')return{t:'ask',pre:''};
 const pm=matches[0];
 if(pm&&l.kind!='person')return{t:'ph',id:pm.pharmacy_id};
 if(l.kind=='person')return{t:'sub',name:l.text};
 return{t:'ask',pre:oth.length?'sub':''}}
async function impParse(){
 if(IMBUSY)return;
 const uid=S.me.id,revision=++importRevision,host=$('#i_p');
 host.textContent='';
 const raw=fa($('#i_t').value).replace(/\r/g,''),k=Number(fa($('#i_k').value).replace('٫','.')),lab=/تاریخ\s*[:：]/.test(raw);if(!Number.isFinite(k)||k<=0)return msg('ضریب نرخ باید عددی بزرگ‌تر از صفر باشد.',1);
 let its=[],skip=0;IMK=k;IMC={};IMA={rm:'',rv:'',ph:S.cur,u:{}};
 const build=(src,dd,tt,rr,lb,pl)=>{const o={src:src.trim().slice(0,70),j:dd.j,wd:dd.wd,warn:dd.warn||'',s:tt.s,e:tt.e,rate:rr,lb,pl,err:''};
  if(dd.bad)o.err='تاریخ نامعتبر';else if(!o.j)o.err='تاریخ پیدا نشد';else if(!o.s)o.err='ساعت پیدا نشد';
  if(!o.err){o.h=hrs(o.s,o.e);o.ds=`${o.j[0]}/${pad(o.j[1])}/${pad(o.j[2])}`}return o};
 if(lab){raw.split(/\n(?=[^\n]*تاریخ\s*[:：])/).forEach(b=>{const g=l=>{const m=b.match(new RegExp(l+'[^:：\\n]*[:：]\\s*([^\\n]+)'));return m?m[1].trim():''};
   const dd=impDate(g('تاریخ')),z=g('زمان')||b.replace(/تاریخ[^\n]*/,''),tt=impTime(z),r=g('نرخ'),rr=r?impRate(r,/(^|\s)(کل|مبلغ)(\s|$)/.test(r)?'total':'hourly').rate:null,
    lb=impLabel(g('کاور'),'person'),pl=impLabel(g('داروخانه'),'pharmacy');
   if(dd.j||tt.s||rr)its.push(build(b,dd,tt,rr,lb,pl))})}
 else{let cR=null,cP=null;const hR=[],hP=[];raw.split(/\n|[;؛]/).forEach(line=>{if(!line.trim())return;const dd=impDate(imN(line)),tt=impTime(dd.r),rr=impRate(tt.r);
   if(!dd.j&&!tt.s){if(rr.rate&&/نرخ|ساعتی|مبلغ|کل|تومان|ریال|هزار/.test(line)){cR=rr.rate;hR.push(rr.rate);return}const lb=impLabel(rr.r);if(lb&&(lb.kind=='pharmacy'||imRes(lb).t=='ph')){cP=lb;hP.push(lb);return}skip++;return}
   const o=build(line,dd,tt,rr.rate,impLabel(rr.r),null);if(!o.rate)o.rate=cR;o.pl=cP;its.push(o)});
  its.forEach(o=>{if(!o.rate&&hR.length==1)o.rate=hR[0];if(!o.pl&&hP.length==1)o.pl=hP[0]})}
 const checked=await impDup(uid,revision);
 if(revision!==importRevision||S.me?.id!==uid||host!==$('#i_p'))return;
 if(!checked){host.textContent='بررسی شیفت‌های قبلی انجام نشد. دوباره «تحلیل متن» را بزنید.';return;}
 IM=its;IMSK=skip;
 $('#i_p').innerHTML=its.length?`<div id="i_q">${impQHtml(its,lab)}</div><div id="i_tb"></div>`:'<p class="mu">شیفتی در متن پیدا نشد. هر شیفت باید یک تاریخ و ساعت داشته باشد، مثل «یکشنبه ۳ آبان ساعت ۱۷-۲۱:۳۰».</p>';
 if(its.length){segSet($('#seg_rm'),IMA.rm=='hourly'?0:IMA.rm=='total'?1:-1);impTable()}}
function impRateQ(ok){const box='<div class="gc" style="padding:12px 16px;margin-top:10px">',fs=ok.map(impFin);
 const nr=ok.filter((o,i)=>!o.rate&&!fs[i].rl).length,nm=ok.filter((o,i)=>o.rate&&!o.rate.mode&&fs[i].rl!=2).length;
 return nr||nm?`${box}<b>${nr?`برای ${pn(nr)} شیفت مبلغی در متن نبود`:'مبلغ‌ها از چه نوعی هستند؟'}</b><p class="mu" style="margin:6px 0 10px">${nr?'مبلغ را نرخ هر ساعت می‌دهید یا مبلغ کل شیفت؟':'عددهای متن نرخ هر ساعت‌اند یا مبلغ کل شیفت؟'}</p>${segHtml('seg_rm',[['hourly','نرخ ساعتی'],['total','مبلغ کل شیفت']],'','impRM')}${nr?`<input id="i_rv" dir="ltr" inputmode="numeric" placeholder="مبلغ به ${RL()} (عدد کوتاه یعنی هزار تومان)" oninput="impAns()" style="width:100%;margin-top:10px;font:inherit;color:var(--tx);background:var(--cd);border:1px solid var(--bd);border-radius:8px;padding:8px">`:''}</div>`:''}
function impQHtml(its,lab){const ok=its.filter(o=>!o.err),box='<div class="gc" style="padding:12px 16px;margin-top:10px">';let h='';
 const rq=impRateQ(ok);IMA.rqh=rq;h+=`<div id="i_rq">${rq}</div>`;
 const own=imPhs();
 if(ok.some(o=>![o.lb,o.pl].some(l=>l&&imRes(l).t=='ph')))h+=`${box}<b>داروخانه</b><p class="mu" style="margin:6px 0 10px">در متن اسم داروخانه‌ای نبود. شیفت‌ها برای همین داروخانه‌اند؟</p><select id="i_ph" onchange="impAns()" style="width:100%;font:inherit;padding:8px;border-radius:8px">${own.map(m=>`<option value="${m.pharmacy_id}" ${m.pharmacy_id==S.cur?'selected':''}>${m.pharmacy_id==S.cur?'بله، همین: ':''}${esc(m.pharmacies.name)}</option>`).join('')}</select><small>اگر داروخانه در فهرست نیست، ابتدا آن را در «داروخانه‌های من» اضافه کنید.</small></div>`;
 const q={};ok.forEach(o=>[o.lb,o.pl].forEach(l=>{if(!l)return;const r=imRes(l);if(r.t=='ask')q[imK(l.text)]={text:l.text,pre:r.pre}}));
 Object.keys(q).forEach(key=>{const x=q[key],pre=IMA.u[key]=IMA.u[key]||x.pre;h+=`${box}<b>«${esc(x.text)}» چیست؟</b><p class="mu" style="margin:6px 0 10px">این اسم در متن آمده ولی برچسب ندارد. مشخص کنید:</p><select data-k="${esc(key)}" onchange="impAns()" style="width:100%;font:inherit;padding:8px;border-radius:8px"><option value="">انتخاب کنید…</option><option value="me" ${pre=='me'?'selected':''}>خودم هستم (${esc(S.me.full_name)})</option><option value="sub" ${pre=='sub'?'selected':''}>شخص دیگری است (جایگزین)</option>${own.map(m=>`<option value="p:${m.pharmacy_id}">داروخانه: ${esc(m.pharmacies.name)}</option>`).join('')}<option value="ign">نادیده بگیر</option></select></div>`});
 if(!lab&&!ok.some(o=>o.lb))h+=`<p class="mu" style="margin:10px 4px 0">اسم شخصی در متن نبود؛ شیفت‌ها برای «${esc(S.me.full_name)}» ثبت می‌شوند.</p>`;
 return h}
function impRM(v){IMA.rm=v;segSet($('#seg_rm'),v=='hourly'?0:1);impTable()}
function impAns(){const a=$('#i_rv'),p=$('#i_ph');if(a)IMA.rv=a.value;if(p)IMA.ph=p.value;
 document.querySelectorAll('#i_q select[data-k]').forEach(s=>IMA.u[s.dataset.k]=s.value);
 const rqe=$('#i_rq');if(rqe){const hh=impRateQ(IM.filter(o=>!o.err));if(hh!=IMA.rqh){IMA.rqh=hh;rqe.innerHTML=hh;segSet($('#seg_rm'),IMA.rm=='hourly'?0:IMA.rm=='total'?1:-1);const iv=$('#i_rv');if(iv)iv.value=IMA.rv}}
 impTable()}
function impConv(r,mode){
 const value=r.unit==='r'?r.n:r.unit==='t'?r.n*10:rateI(r.n,mode);
 return Math.round(value*IMK);
}
function impFin(o){const A=IMA,f={sub:'',phid:A.ph||S.cur,pend:0};if(o.err)return o.f=f;
 [o.pl,o.lb].forEach(l=>{if(!l)return;let r=imRes(l);if(r.t=='ask'){const a=A.u[imK(l.text)]||'';if(!a){f.pend=1;return}r=a=='me'?{t:'me'}:a=='sub'?{t:'sub',name:l.text}:a[0]=='p'&&a[1]==':'?{t:'ph',id:a.slice(2)}:{t:'none'}}
  if(r.t=='sub')f.sub=r.name;else if(r.t=='ph')f.phid=r.id;});
 if(!imPhs().some(m=>m.pharmacy_id===f.phid))f.pend=1;
 const rateDay=o.j?j2g(...o.j).map(pad).join('-'):undefined;
 const PR=f.phid?phRate(f.phid,rateDay):0,PL=f.phid&&phLock(f.phid,rateDay);f.rateMissing=!!(PL&&!PR);if(f.rateMissing)f.pend=1;let mode,v=0;f.rl=0;
 if(PL||(PR&&!o.rate)){mode='hourly';v=PR;f.rl=PL?2:1}
 else{mode=o.rate?(o.rate.mode||A.rm):A.rm;if(!mode)f.pend=1;else if(o.rate)v=impConv(o.rate,mode);else if(A.rv)v=rateI(A.rv,mode);else f.pend=1}
 f.mode=mode;
 f.v=v;f.hr=mode=='total'?Math.round(v/(o.h||1)):v;f.tot=mode=='total'?v:Math.round(v*o.h);
 if(!Number.isSafeInteger(v)||v<1||!Number.isSafeInteger(f.tot)||f.tot<1)f.pend=1;
 f.dup=!!f.phid&&IMD.has(importKey(f.phid,o.ds,o.s));return o.f=f}
function impTk(i,c){IMC[i]=c;impSum()}
function impSum(){const n=IM.filter((o,i)=>!o.err&&!o.f.pend&&(IMC[i]!==undefined?IMC[i]:!o.f.dup)).length,e=$('#i_n');if(e)e.textContent=n+' مورد آمادهٔ ثبت'}
function impTable(){IM.forEach(impFin);const nm=m=>{const p=(S.ms||[]).find(x=>x.pharmacy_id==m);return p&&p.pharmacies?p.pharmacies.name:'—'};
 $('#i_tb').innerHTML=`<div class="tw" style="margin-top:10px"><table><tr><th></th><th>تاریخ</th><th>ساعت</th><th>مدت</th><th>داروخانه</th><th>نرخ ساعتی (${RL()})</th><th>مبلغ شیفت</th><th>جایگزین</th><th></th></tr>
 ${IM.map((o,i)=>o.err?`<tr><td></td><td colspan="7" class="mu">${esc(o.src)}</td><td style="color:var(--er)">${esc(o.err)}</td></tr>`
 :`<tr><td><input type="checkbox" class="ick" value="${i}" ${o.f.pend?'disabled':''} ${!o.f.pend&&(IMC[i]!==undefined?IMC[i]:!o.f.dup)?'checked':''} onchange="impTk(${i},this.checked)"></td><td>${o.wd!=null||o.j?IMWN[imWd(...o.j)]+' ':''}${o.ds}${o.warn?`<br><small style="color:var(--wa)">${esc(o.warn)}</small>`:''}</td><td>${o.s}–${o.e}</td><td>${o.h}</td><td>${esc(nm(o.f.phid))}</td><td>${o.f.pend?'—':fmt(o.f.hr)}</td><td>${o.f.pend?'—':fmt(o.f.tot)}</td><td>${esc(o.f.sub||'—')}</td><td style="color:var(--wa)">${o.f.rateMissing?'نرخ توافقی برای این تاریخ ثبت نشده':o.f.pend?'پاسخ لازم':o.f.dup?'تکراری':o.f.rl==2&&o.rate?'نرخ متن نادیده شد؛ نرخ ثابت داروخانه':o.f.rl?'نرخ ثابت داروخانه':''}</td></tr>`).join('')}</table></div>
 ${IMSK?`<p class="mu" style="margin:8px 4px 0;font-size:13px">${pn(IMSK)} خط بدون شیفت (مثل روزهای خالی) نادیده گرفته شد.</p>`:''}
 <p><button class="p" onclick="impSave()">ثبت شیفت‌های انتخاب‌شده</button> <span class="mu" id="i_n"></span></p>`;impSum()}
let IMBUSY=false;
function impSave(){
 const selected=[...document.querySelectorAll('#i_tb .ick:checked')].map(x=>+x.value);
 if(!selected.length)return msg('حداقل یک شیفت را انتخاب کنید.',1);
 return impRun(selected);
}
async function impRun(sel){
 if(IMBUSY||!sel.length)return;
 const uid=S.me.id,revision=importRevision,host=$('#i_p');
 const current=()=>!!host&&S.me?.id===uid&&revision===importRevision&&host===$('#i_p')&&$('#sh1')?.classList.contains('on');
 if(!current())return;
 IMBUSY=true;
 const form=host.closest('.np'),controls=[...form.querySelectorAll('input,select,textarea,button')].filter(el=>!el.disabled);
 controls.forEach(el=>el.disabled=true);
 let ok=0,bad=0,skip=0;
 try{
  const drafts=sel.map(i=>{
   const o=IM[i],f=o.f,[gy,gm,gd]=j2g(...o.j);
   const draft={o,f,pharmacy_id:f.phid,shift_gdate:`${gy}-${pad(gm)}-${pad(gd)}`,start_time:o.s,end_time:o.e};
   return {...draft,...shiftInterval(draft)};
  });
  if(drafts.some(d=>d.f.pend||!imPhs().some(m=>m.pharmacy_id===d.pharmacy_id)))return msg('داروخانه و مبلغ شیفت‌ها را بررسی کنید.',1);
  if(drafts.some(d=>shiftOutsideHours(d.pharmacy_id,d.shift_gdate,d.start_time,d.end_time))&&!await confirmShiftWarning('بخشی از شیفت‌های انتخاب‌شده خارج از ساعات کاری داروخانه است.','ساعات کاری داروخانه','ادامهٔ ثبت'))return;
  const existing=await existingShiftIntervals(drafts);
  if(!current())return;
  let hasCross=false;
  for(const draft of drafts){
   const overlap=existing.filter(s=>intervalsOverlap(draft,s));
   if(overlap.some(s=>s.pharmacy_id===draft.pharmacy_id&&s.start===draft.start&&
    (s.end!==draft.end||(s.f&&(s.f.mode!==draft.f.mode||s.f.v!==draft.f.v||s.f.sub!==draft.f.sub))))){
    return msg('در تاریخ '+fdg(draft.o.ds)+' دو شیفت با ساعت شروع یکسان و مشخصات متفاوت دارید. اطلاعات را بررسی کنید.',1);
   }
   if(overlap.some(s=>s.pharmacy_id===draft.pharmacy_id&&s.start!==draft.start)){
    return msg('در تاریخ '+fdg(draft.o.ds)+' دو شیفت در یک داروخانه هم‌پوشانی دارند. ساعت‌ها را بررسی کنید.',1);
   }
   if(overlap.some(s=>s.pharmacy_id!==draft.pharmacy_id))hasCross=true;
   existing.push(draft);
  }
  if(hasCross&&!await confirmShiftWarning('بعضی از شیفت‌های انتخاب‌شده با شیفت‌های داروخانه‌های دیگر هم‌پوشانی دارند.'))return;
  if(!current())return;
  if(!await impDup(uid,revision))return msg('بررسی شیفت‌های قبلی انجام نشد. شیفتی ارسال نشد.',1);
  const failed=[];
  for(const {o,f,shift_gdate} of drafts){
   if(!current())return;
   const ph=f.phid,dk=importKey(ph,o.ds,o.s);
   if(IMD.has(dk)){skip++;continue}
   const r=await registerPharmacyShift({p_pharmacy:ph,p_date:o.ds,p_gdate:shift_gdate,p_start:o.s,p_end:o.e,p_substitute:f.sub,p_note:''},false,f.mode,f.v,f.rl===2);
   if(!current())return;
   if(r.error){
    bad++;failed.push(o);
    o.warn=r.error.message==='agreement_rate_required'?'نرخ توافقی برای این تاریخ ثبت نشده است':'ثبت این ردیف تأیید نشد';
    if(!r.error.code||r.status===0||r.status===401||r.status===429||r.status>=500)throw r.error;
   }else{ok++;IMD.add(dk)}
  }
  await loadShifts();
  if(!current())return;
  await syncSubNames();
  if(!current())return;
  IM=failed;IMC={};
  if(bad)impTable();else{host.textContent='';home();}
  msg(pn(ok)+' شیفت ثبت شد'+(skip?'، '+pn(skip)+' تکراری بود':'')+(bad?'، '+pn(bad)+' مورد نیاز به بررسی دارد':''),bad&&!ok);
 }catch(e){
  if(current()){
   host.textContent='ثبت گروهی متوقف شد. ثبت '+pn(ok)+' شیفت تأیید شد. برای بررسی موارد باقی‌مانده، دوباره «تحلیل متن» را بزنید.';
  }
 }finally{IMBUSY=false;controls.forEach(el=>el.disabled=false)}
}
// ================= بخش ۴ =================
let MB=[];
async function loadMb(){MB=[];if(!S.cur)return;
 const r=await sb.from('memberships').select('id,user_id,role,started_at,ended_at,history_visible_from,membership_rate_periods(effective_on,hourly_rate)').eq('pharmacy_id',S.cur).order('started_at');
 if(r.error)return fail(r.error);const ids=[...new Set(r.data.map(x=>x.user_id))],nmap={};
 const p=await sb.from('profiles').select('id,full_name').in('id',ids);(p.data||[]).forEach(x=>nmap[x.id]=x.full_name);
 MB=r.data.map(x=>({...x,name:nmap[x.user_id]||'—'}))}
const fd=d=>d?new Date(d).toLocaleDateString('fa-IR',{year:'numeric',month:'2-digit',day:'2-digit'}):'—';
function coopCard(){const me=S.me,ph=curP(),adm=me.is_admin,mine=ph.owner_id==me.id,RL={owner:'مؤسس',pharmacist:'مسئول فنی'},live=curM()&&!curM().ended_at,
 own=MB.find(x=>x.role=='owner'&&!x.ended_at),share=own&&MB.some(x=>x.user_id==me.id&&x.role=='pharmacist'&&!x.ended_at)&&MB.filter(x=>x.role=='pharmacist'&&!x.ended_at).length==1;
 return `<div class="gt np" style="display:flex;justify-content:space-between;align-items:center"><span>${ph.owner_id?'همکاری‌ها':'داروخانهٔ شخصی'}</span><span style="display:flex;gap:8px">${canEditPh(ph)?`<button class="chipb" onclick="editPh('${S.cur}')">ویرایش</button>`:''}${live?`<button class="chipb" onclick="openInv()">+ دعوت</button>`:''}</span></div>
 <div class="gc" style="padding:0 16px">${MB.map(x=>`<div class="lr"><div class="lt"><b>${esc(x.name)}</b><span class="bs"><span class="b">${RL[x.role]||x.role}</span><span class="b ${x.ended_at?'arch':'confirmed'}">${x.ended_at?(ph.owner_id?'پایان‌یافته':'بایگانی'):'فعال'}</span></span></div>
 <small class="mu">شروع ${fd(x.started_at)}${x.ended_at?' · پایان '+fd(x.ended_at):''}</small>
 ${x.role=='pharmacist'&&!x.ended_at&&(x.user_id==me.id||mine||adm)?`<div class="fb np"><button class="d" onclick="endCo('${x.id}',false)">${ph.owner_id?'پایان همکاری':'بایگانی داروخانه'}</button>${adm?`<button class="d" onclick="endCo('${x.id}',true)">پایان اجباری (ادمین)</button>`:''}</div>`:''}</div>`).join('')||'<p class="mu" style="padding:14px 0;margin:0">هنوز عضوی نیست.</p>'}</div>
 ${share?`<div class="gt np">اشتراک تاریخچه با مؤسس</div><p class="mu np" style="margin:-4px 6px 10px;font-size:13px">مؤسس فعلاً شیفت‌های بعد از ${fd(own.history_visible_from)} را می‌بیند. می‌توانید تاریخچهٔ قبل‌تر را هم نشان دهید.</p><div class="gc np"><div class="srow tap"><span class="k">از تاریخ</span>${dsel('h_d')}</div></div><button class="bigp np" onclick="shareH()">نمایش از این تاریخ</button>`:''}`}
function endCo(id,force){const pers=!curP().owner_id;askYes('پایان همکاری',force?'همکاری بدون بررسی تسویه پایان داده شود؟':pers?'داروخانهٔ شخصی بایگانی شود؟ دیگر نمی‌توانید شیفت جدید ثبت کنید و این کار برگشت ندارد؛ ولی همهٔ شیفت‌ها و ساعت‌ها در گزارش‌ها و پروفایل باقی می‌مانند.':'همکاری پایان داده شود؟ فقط وقتی همهٔ شیفت‌ها تسویه شده باشد انجام می‌شود.','تأیید',async()=>{
 const r=await sb.rpc('end_cooperation',{p_membership:id,p_force:force});if(r.error)return fail(r.error);await loadMs();home();msg(pers&&!force?'داروخانه بایگانی شد':'همکاری پایان یافت')})}
async function shareH(){if(curP()?.owner_id)return openReconciliationPreview();msg('انتقال سوابق فقط از مسیر تطبیق توافقی در دفتر مشترک آزمایشی امکان‌پذیر است.',1)}
const CHV='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
Object.assign(IC,{help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',book:'<path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4z"/><path d="M5 16a4 4 0 0 1 4-4h10"/>'});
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
// ---------- راهنما، سؤالات متداول، پشتیبانی ----------
const SUPPORT={tg:'',phone:'',email:'',hours:''}; // پشتیبانی: آیدی تلگرام بدون @، شماره، ایمیل، ساعات پاسخ‌گویی
const HT={pln:'مدیریت شیفت‌های ثابت',home:'خانه',sh:'شیفت‌ها',fin:'مالی',rep:'گزارش‌ها',q:'تأیید شیفت‌ها',pay:'پرداخت‌ها',pf:'پروفایل'};
const REPH=[['بازهٔ گزارش','از تاریخ و تا تاریخ را انتخاب کنید. فقط شیفت‌های تأییدشده در گزارش می‌آیند.'],['خروجی','«پیش‌نمایش و PDF» برگهٔ امضادار می‌سازد (از آن‌جا ذخیره PDF یا چاپ). «خروجی Excel» همان گزارش را به‌صورت فایل می‌دهد.']];
const HLP={p:{home:[['شیفت بعدی و تقویم','کارت بالا شیفت بعدی شماست. در تقویم رنگ هر روز وضعیت شیفت را نشان می‌دهد: نارنجی در انتظار تأیید، آبی تأییدشده، سبز تسویه‌شده، خط‌چین برنامه‌ریزی‌شده. روی هر روز بزنید تا جزئیاتش بیاید.'],['درآمد','«دریافتی بابت شیفت‌های این ماه» فقط واریزی‌های تأییدشدهٔ مربوط به شیفت‌های همین ماه را حساب می‌کند؛ اگر شیفت‌های ماه قبل را در این ماه تسویه کنید، برای همان ماه قبل می‌مانند. نمودار «درآمد ماهانه» هم همین مبلغ‌ها را بر اساس ماهِ شیفت نشان می‌دهد؛ روی هر ماه بزنید تا ریزش بیاید.'],['تغییر داروخانه','با کادر بالای صفحه بین داروخانه‌ها جابه‌جا شوید.']],
 sh:[['ثبت شیفت','با «+ ثبت شیفت» شیفت انجام‌شده یا برنامهٔ شیفت آینده را ثبت کنید. مبلغ را می‌شود کل شیفت یا نرخ هر ساعت داد. اگر داروخانه نرخ ساعتی ثابت داشته باشد، مبلغ خودکار از همان نرخ حساب می‌شود (در داروخانهٔ مشترک، مؤسس نرخ جدید را پیشنهاد می‌دهد و مسئول فنی باید آن را بپذیرد).'],['عدد کوتاه','نرخ ساعتی زیر ۱۰۰۰ و مبلغ کل زیر ۱۰۰٬۰۰۰ به‌صورت هزار تومان حساب می‌شود (مثلاً ۵۰۰ یعنی ۵۰۰٬۰۰۰ تومان).'],['ثبت گروهی شیفت‌ها','متن شیفت‌ها را از نوت (یا هر جای دیگر) بچسبانید تا یک‌جا ثبت شوند. اگر نرخ، داروخانه یا اسمی مشخص نبود، قبل از ثبت می‌پرسم؛ اسم داروخانهٔ جدید هم در صورت تأیید ساخته می‌شود.'],['قفل و ابطال','شیفت تأییدشده قابل ویرایش نیست. تا وقتی پرداختی برایش ثبت نشده، می‌توانید آن را با ذکر دلیل ابطال کنید.'],['تسویه در داروخانهٔ شخصی','وقتی پول شیفت‌ها را گرفتید، «انتخاب برای تسویه» را بزنید، شیفت‌های دریافت‌شده را تیک بزنید، «ادامه» را بزنید و تاریخ واریز را بدهید. برای یک شیفت هم می‌توانید روی دکمهٔ «تسویه شد» همان کارت بزنید.']],
 fin:[['دریافتی از مؤسس','دریافتی را ثبت کنید؛ بعد از تأیید مؤسس از مانده مطالبات شما کم می‌شود. پرداخت‌های ثبت‌شده توسط مؤسس را شما تأیید یا رد می‌کنید.'],['تسویه با جایگزین‌ها','حساب خصوصی شما با جایگزین‌هاست و مؤسس آن را نمی‌بیند: بستانکاری‌ها، پرداخت‌ها و گزارش. گزارش کارکرد جایگزین همهٔ شیفت‌های بازه را می‌آورد، حتی اگر حساب تسویه باشد.'],['اتصال جایگزین','روی نام جایگزین بزنید و او را با نام کاربری یا لینک دعوت وصل کنید. بعد از پذیرفتن، بستانکاری و پرداخت‌های جدید برای تأیید یا رد او می‌رود. پرداخت یک مبلغ کلی است و به شیفت خاصی وصل نمی‌شود.'],['مانده مطالبات از مسئولین فنی','اگر داروسازی شما را به‌عنوان جایگزین وصل کرده باشد، تب «طلب من» ظاهر می‌شود. آنجا بستانکاری‌ها را تأیید یا رد می‌کنید و پرداخت‌ها را با «دریافت شد» یا «نرسید» پاسخ می‌دهید.']],rep:REPH},
 o:{home:[['در انتظار تأیید','بالای صفحه نوار نارنجی شیفت‌ها و پرداخت‌های منتظر شما را نشان می‌دهد.'],['مانده به مسئولین فنی','هر مسئول فنی با جمع شیفت‌های تأییدشده و مانده‌اش آمده؛ دکمه‌های کپی کارت و شبا برای پرداخت هستند.']],
 q:[['تأیید یا رد','هر شیفت را بررسی و تأیید کنید. برای رد شیفت باید دلیل بنویسید و مسئول فنی آن را می‌بیند.']],
 pay:[['ثبت پرداخت','با «+ ثبت پرداخت جدید» مسئول فنی و تاریخ را بزنید. مبلغ از قدیمی‌ترین شیفت تأییدشده تقسیم می‌شود و هر ردیف قابل تغییر است.'],['تأیید طرف مقابل','هر پرداخت بعد از تأیید مسئول فنی در حساب‌ها حساب می‌شود.']],rep:REPH}};
HLP.p.home.push(['شیفت بعدی / آخرین شیفت','اگر شیفت آینده داشته باشید، نزدیک‌ترین شیفت (اول تاریخ، بعد ساعت شروع) با عنوان «شیفت بعدی» نشان داده می‌شود؛ اگر نه، «آخرین شیفت».'],['رنگ داروخانه‌ها در تقویم','هر داروخانه یک رنگ دارد که از «داروخانه‌های من» تغییر می‌کند. زیر هر روز نقطهٔ رنگیِ داروخانه‌های آن روز می‌آید و روزهای گذشته کم‌رنگ‌اند. با چیپ‌های بالای تقویم می‌توانید هر داروخانه را نشان یا پنهان کنید.'],['اعلان‌ها','زنگ بالای صفحه مرکز اعلان‌هاست. اعلان تازه نشانهٔ قرمز دارد و با زدن روی آن، همان داروخانه و همان بخش باز می‌شود.']);
HLP.p.sh.push(['شیفت آینده','شیفتی که ساعت شروعش هنوز نرسیده، حتی اگر از «ثبت شیفت» بزنید، خودکار به «شیفت‌های آینده» می‌رود و پیام می‌بینید؛ جایگزین و یادداشت هم حفظ می‌شود. شیفت‌های آیندهٔ قدیمی که اشتباهی «انجام‌شده» ثبت شده‌اند، با کادر بالای صفحهٔ شیفت‌ها یک‌جا منتقل می‌شوند.'],['ماه‌به‌ماه و ساعت‌ها','لیست شیفت‌ها ماه‌به‌ماه است؛ ماه جاری باز و ماه‌های قدیمی بسته‌اند. جمع ساعت‌ها به‌صورت «N ساعت و M دقیقه» نشان داده می‌شود.']);
HLP.o.pay.push(['ماندهٔ انتقالی','در پرداخت‌ها، خلاصه ماندهٔ انتقالی را باز کنید تا جزئیات و امکان ثبت پرداخت مانده را ببینید. سوابق تطبیق در مدیریت شیفت‌های ثابت قابل مشاهده است.'],['مانده قابل پرداخت به هر مسئول فنی','بالای صفحهٔ پرداخت‌ها، مانده هر مسئول فنی، تعداد و جمع شیفت‌های تأییدشده‌اش و دکمه‌های «کپی کارت» و «کپی شبا» را می‌بینید؛ بعد از واریز، پرداخت را همان‌جا ثبت کنید.']);
HLP.p.sh.push(['ثبت شیفت ثابت','از گزینه ثبت شیفت ثابت، روزهای هفته، ساعت و نرخ را بررسی و ثبت کنید. برنامه به‌صورت پیش‌فرض از امروز بدون تاریخ پایان است؛ در صورت نیاز بازه زمانی تعیین کنید. برنامه مشترک پس از پذیرش طرف مقابل معتبر است.'],['مدیریت شیفت‌های ثابت و جایگزینی','از بخش شیفت‌ها وارد مدیریت شوید. تغییر ساعت یا پایان برنامه مشترک نیازمند پذیرش طرف مقابل است. برنامه آینده مطالبات قطعی ایجاد نمی‌کند.']);
HLP.p.fin.push(['حساب خصوصی جایگزین‌ها','جایگزین غیرمتصل فقط برای شما قابل مشاهده است. جایگزین متصل فقط اطلاعات مالی خودش را مشاهده می‌کند. گزارش جایگزین شامل شیفت‌های او در بازه انتخاب‌شده از همه داروخانه‌هاست؛ مانده حساب از تراکنش‌های ثبت‌شده محاسبه می‌شود.']);
HLP.p.pln=[['مدیریت برنامه','در این صفحه می‌توانید برنامه‌های ثبت‌شده، درخواست‌ها، تغییر ساعت، واگذاری و پایان برنامه را بررسی کنید.']];
HLP.o.pln=[['مدیریت برنامه','برنامه مشترک و تغییرات آن با پذیرش طرف مقابل معتبر است. نوبت‌های انجام‌شده و سوابق مالی حفظ می‌شوند.']];
HLP.o.q.push(['شیفت ثابت','برای بررسی برنامه‌ها، گزینه مدیریت شیفت‌های ثابت و جایگزینی را انتخاب کنید.']);
const PFH=[['اطلاعات شخصی','صفحه قفل است. «ویرایش» را بزنید تا شمارهٔ موبایل قابل تغییر شود، بعد «ذخیره» یا «انصراف».'],['نام کاربری','نام کاربری یکتای شماست و به‌جای ایمیل نمایش داده می‌شود؛ بار اول از شما ساخته می‌شود. نام و نام خانوادگی باید فارسی باشد.'],['داروخانه‌های من','ساخت داروخانه با انتخاب نوع (روزانه یا شبانه‌روزی) و ویرایش نام، نوع، آدرس، موقعیت روی نقشه، رنگ و نرخ ساعتی.'],['همکاری‌ها','دعوت، ویرایش و فهرست همکاران هر داروخانه.'],['نمایش','حالت روز، شب یا دارک بلو، رنگ برنامه و پس‌زمینهٔ طرح‌دار.'],['امنیت','تغییر رمز با وارد کردن رمز فعلی، رمز جدید و تکرار آن. حساب‌های ساخته‌شده با گوگل رمز جدا ندارند.']];
HLP.p.pf=[PFH[0],PFH[1],['اطلاعات پرداخت','شمارهٔ کارت و شبای شما زیر گزارش PDF چاپ می‌شود و مؤسس با دکمه‌های کپی از آن برای پرداخت استفاده می‌کند. فقط خودتان آن را ویرایش می‌کنید.'],...PFH.slice(2)];
HLP.o.pf=PFH;
HLP.p.home.push(['برآورد درآمد تا پایان ماه','این کارت برآورد غیرقطعی درآمد است؛ با «جزئیات» اجزای برآورد را ببینید.'],['شیفت‌های نیازمند ثبت کارکرد','برای نوبت‌های گذشته، کارت مربوط را باز کنید؛ کارکرد واقعی را ثبت کنید یا در صورت انجام‌نشدن، گزینه «انجام نشد» را انتخاب کنید.']);
HLP.p.sh.push(['فیلتر و جایگزینی دریافتی','با وضعیت شیفت‌ها فهرست را محدود کنید. تب جایگزینی‌های دریافتی مربوط به نوبت‌هایی است که به شما واگذار شده‌اند.'],['تطبیق سوابق','در «تطبیق سوابق شخصی و مشترک» پیش‌نمایش سوابق واجد شرایط را بررسی و موارد موردنظر را انتخاب کنید؛ انتخاب به‌تنهایی سابقه‌ای منتقل نمی‌کند.']);
HLP.p.pln.push(['واگذاری چند نوبت آینده','در مدیریت جایگزین‌ها، نوبت‌ها را دستی، بر اساس بازه تاریخ و روز هفته یا از یک نوبت شروع به بعد انتخاب کنید. سپس ادامه دهید و اطلاعات جایگزین را بررسی کنید.'],['فیلتر نوبت‌ها و سوابق پاسخ‌ها','بین «روز انتخاب‌شده» و «همه نوبت‌ها» جابه‌جا شوید. با باز کردن سوابق پاسخ‌ها، نتیجه درخواست‌ها را ببینید.'],['تغییر ساعت برنامه','در جزئیات نوبت، محدوده تغییر (فقط همین نوبت یا نوبت‌های بعدی) و ساعات پیشنهادی را مشخص کنید.'],['تقویم شیفت‌های ثابت','روز موردنظر را انتخاب کنید تا نوبت‌های آن روز نمایش داده شوند.']);
HLP.o.pln.push(['درخواست‌ها و تقویم','درخواست‌های ثبت و تغییر ساعت را در بخش درخواست‌ها بررسی کنید؛ تقویم نوبت‌های برنامه‌ریزی‌شده و بخش بازه‌های بدون مسئول، وضعیت پوشش را نشان می‌دهند.'],['تطبیق سوابق','سوابق شخصی و مشترک واجد شرایط را در پیش‌نمایش بررسی کنید.']);
HLP.p.fin.push(['ثبت دریافتی جدید','تاریخ، مبلغ و توضیحات را وارد کنید. مبلغ بین شیفت‌های تأییدشده دارای مانده قابل ثبت تقسیم می‌شود؛ می‌توانید سهم هر شیفت را اصلاح کنید. تا تأیید مؤسس، دریافتی قطعی نیست.'],['فیلتر وضعیت پرداخت','از ردیف وضعیت پرداخت برای محدود کردن تاریخچه به وضعیت موردنظر استفاده کنید.']);
HLP.p.pf.push(['عکس پروفایل','روی تصویر پروفایل بزنید، عکس را از گالری انتخاب کنید و پس از تنظیم اندازه و موقعیت، ذخیره کنید. امکان حذف عکس نیز وجود دارد.']);
HLP.o.pf.push(HLP.p.pf.at(-1));
const helpItems=l=>`<div class="gc" style="padding:0 16px">${l.map(x=>`<div class="lr"><b>${x[0]}</b><small class="mu" style="line-height:1.9;font-size:13px">${x[1]}</small></div>`).join('')}</div>`;
const helpRow=pg=>{const l=((HLP[S.me.role=='pharmacist'?'p':'o'])||{})[pg];return l?`<div class="gc np" style="margin-top:12px"><div class="srow tap add" onclick="openHelp('${pg}')"><span class="plus" style="font-size:18px">؟</span><b>راهنمای این بخش</b></div></div>`:''};
function openHelp(pg){const selected={home:[0,2],sh:[3,4,6],pln:[4,6,8],fin:[5,6],q:[3,4],pay:[5],rep:[10],pf:[1,2,7,11]}[pg]||[0];openSheet('راهنما — '+HT[pg],helpItems(HLP[S.me.role=='pharmacist'?'p':'o'][pg]||[])+selected.map(i=>`<details class="card faq-group"><summary>${esc(FAQ_GROUPS[i][0])}</summary>${helpItems(FAQ_GROUPS[i][1])}</details>`).join('')+'<button class="p wide" onclick="closeSheet(1)">متوجه شدم</button>')}
const HCH='<svg class="hch" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="flex:none;transition:transform .25s"><path d="M15 6l-6 6 6 6"/></svg>';
function quickStartCard(role){
 const isPharmacist=role==='pharmacist';
 const steps=isPharmacist?[
  ['داروخانه را انتخاب کنید','در خانه «افزودن داروخانه» را برای دفتر شخصی بزنید. اگر کد همکاری دارید، از «اتصال با کد دعوت» استفاده کنید و داروخانهٔ درست را از بالای صفحه انتخاب کنید.'],
  ['اولین کارکرد را ثبت کنید','در «شیفت‌ها»، شیفت انجام‌شده را ثبت کنید. برای نوبت برنامه‌ریزی‌شده‌ای که انجام شده، از «ثبت کارکرد» همان نوبت استفاده کنید. کارکرد مشترک برای بررسی به مؤسس می‌رود.'],
  ['مانده و پرداخت را بررسی کنید','در «مالی»، پرداخت ثبت‌شدهٔ مؤسس را پس از بررسی دریافت وجه تأیید یا رد کنید. برای خروجی گزارش، بخش «گزارش‌ها» را باز کنید.']
 ]:[
  ['داروخانه و همکاری را آماده کنید','در خانه «افزودن داروخانه» را بزنید و نوع، ساعات و نرخ پایه را بررسی کنید. در پروفایل ← همکاری‌ها، «دعوت» را بزنید و کد مسئول فنی را برای همکار بفرستید. اگر کد دعوت مؤسس دارید، از «اتصال با کد دعوت» استفاده کنید.'],
  ['کارکرد را بررسی کنید','داروخانهٔ درست را از بالای صفحه انتخاب کنید. در «تأیید شیفت‌ها» کارکرد ثبت‌شده را تأیید کنید یا همراه دلیل برگردانید.'],
  ['پرداخت را ثبت کنید','بعد از واریز وجه، در «پرداخت‌ها» گزینهٔ «ثبت پرداخت جدید» را بزنید. ثبت پرداخت برای تأیید مسئول فنی فرستاده می‌شود. برای خروجی گزارش، بخش «گزارش‌ها» را باز کنید.']
 ];
 return `<section class="card quick-start" aria-labelledby="quick-start-title">
 <h2 id="quick-start-title">راهنمای شروع سریع ${isPharmacist?'مسئول فنی':'مؤسس'}</h2>
 <p>با حساب خود وارد شوید. کد دعوت برای پیوستن به همکاری است.</p>
 <ol>${steps.map(([title,text])=>`<li><strong>${esc(title)}</strong><p>${esc(text)}</p></li>`).join('')}</ol>
 <p>فارماشیفت وضعیت پرداخت را ثبت می‌کند. واریز وجه خارج از برنامه انجام می‌شود.</p>
 ${legalLinks()}
 <button type="button" onclick="pfGo('sup')">پشتیبانی و پیگیری تیکت</button>
 </section>`;
}
const hlpCard=()=>{const r=HLP[S.me.role=='pharmacist'?'p':'o'];return quickStartCard(S.me.role)+`<p class="mu" style="margin:0 4px 10px">روی هر بخش بزنید تا توضیحاتش باز شود.</p>`+Object.keys(r).map(k=>`<div class="card hl" data-k="${k}"><div class="fb" style="justify-content:space-between;flex-wrap:nowrap;cursor:pointer" onclick="hlpTog('${k}')"><div><b>${HT[k]}</b><div class="mu" style="font-size:12px">${pn(r[k].length)} مورد</div></div>${HCH}</div><div class="cw"><div>${helpItems(r[k]).replace('padding:0 16px','padding:0 16px;margin-top:12px')}</div></div></div>`).join('')};
function hlpTog(k){document.querySelectorAll('.card.hl').forEach(c=>{const o=c.dataset.k==k&&!c.querySelector('.cw').classList.contains('open');c.querySelector('.cw').classList.toggle('open',o);c.querySelector('.hch').style.transform=o?'rotate(-90deg)':''})}
const FAQ=[["فارماشیفت چیست؟", "فارماشیفت، فضای کاری دیجیتال مسئولین فنی و مؤسسان داروخانه است که امکان مدیریت شیفت‌ها، کارکردها، امور مالی و همکاری‌های حرفه‌ای را در بستری یکپارچه فراهم می‌کند."], ["فارماشیفت برای چه کسانی طراحی شده است؟", "برای مسئولین فنی، مؤسسان داروخانه و داروسازانی که به‌صورت مستقل یا جایگزین فعالیت می‌کنند."], ["آیا هر دو طرف باید حساب کاربری داشته باشند؟", "خیر. مسئول فنی می‌تواند در فضای کاری مستقل، شیفت‌ها، کارکردها و دریافتی‌های خود را مدیریت کند. در صورت اتصال به مؤسس، امکان مدیریت مشترک همکاری فراهم می‌شود."], ["آیا می‌توان همکاری با چند داروخانه را هم‌زمان مدیریت کرد؟", "بله. اطلاعات کاری و مالی هر داروخانه به‌صورت جداگانه مدیریت می‌شود."], ["آیا مؤسس می‌تواند چند داروخانه را مدیریت کند؟", "بله. فارماشیفت برای مدیریت چند داروخانه و همکاری با مسئولین فنی مختلف طراحی شده است."], ["آیا فارماشیفت نرم‌افزار حسابداری داروخانه است؟", "خیر. بر روابط کاری، شیفت‌ها و امور مالی مرتبط با همکاری تمرکز دارد و جایگزین حسابداری عمومی داروخانه نیست."], ["آیا فارماشیفت مستقیماً حقوق را پرداخت می‌کند؟", "خیر. بستری برای ثبت، تأیید و پیگیری پرداخت‌هاست و مستقیماً وجهی منتقل نمی‌کند."], ["آیا فارماشیفت در اختلافات دخالت می‌کند؟", "بستری بی‌طرف برای ثبت اطلاعات، بررسی سوابق و مدیریت توافقات است و مرجع داوری نیست."], ["چگونه حساب ایجاد کنم؟", "از صفحه ثبت‌نام اطلاعات موردنیاز را وارد کنید و نقش مسئول فنی یا مؤسس داروخانه را انتخاب کنید."], ["آیا ثبت‌نام نیازمند دعوت‌نامه است؟", "خیر. دعوت‌نامه برای ایجاد همکاری مشترک است."], ["نام کاربری چه کاربردی دارد؟", "شناسه اختصاصی شما برای جست‌وجو و ارتباط با سایر کاربران است."], ["چرا ایمیل باید تأیید شود؟", "برای احراز مالکیت ایمیل و بازیابی امن‌تر حساب."]];
FAQ.push(['چرا شیفت من «در انتظار تأیید» است؟','در داروخانه‌ای که مؤسس دارد، هر شیفت باید مؤسس تأیید کند. در داروخانهٔ شخصی شیفت مستقیم تأییدشده ثبت می‌شود.'],
['در داروخانهٔ شخصی شیفت را چطور تسویه کنم؟','در صفحهٔ شیفت‌ها «انتخاب برای تسویه» را بزنید و شیفت‌هایی را که پولشان واریز شده تیک بزنید. جمع مبلغ نشان داده می‌شود تا با واریزی مقایسه کنید. هر شیفت با مبلغ کامل خودش تسویه می‌شود.'],['شیفت تأییدشده را می‌شود ویرایش کرد؟','نه. برای جلوگیری از اختلاف، شیفت تأییدشده قفل است. فقط اگر پرداختی برایش ثبت نشده باشد، می‌شود آن را ابطال و دوباره ثبت کرد.'],
['پرداخت کی در حساب‌ها حساب می‌شود؟','وقتی طرف مقابل آن را تأیید کند. پرداخت در انتظار تأیید هنوز از مانده کم نمی‌شود.'],
['چرا شیفت یا پرداخت رد شد؟','دلیل رد روی همان کارت نوشته شده است. کارکرد تأییدنشده را پس از بررسی دلیل، اصلاح و مجدداً ارسال کنید.'],
['واحد مبلغ را چطور عوض کنم؟','با کلید «ریال / تومان» بالای صفحه یا در پروفایل ← نمایش. ذخیره‌سازی همیشه به ریال است و فقط نمایش عوض می‌شود.'],
['جایگزین چطور ثبت می‌شود؟','هنگام ثبت شیفت گزینهٔ «افزودن جایگزین» را روشن و نام او را بنویسید. تا او را به کاربر واقعی وصل نکنید، حساب مالی شما با او در «مالی ← تسویه با جایگزین‌ها» خصوصی است.'],
['جایگزین را چطور به حساب خودش وصل کنم؟','مالی ← جایگزین‌ها ← روی نام او بزنید ← «با نام کاربری» یا «با لینک دعوت». بعد از پذیرفتن او، بستانکاری‌ها و پرداخت‌هایی که ثبت می‌کنید برایش می‌رود تا تأیید یا رد کند. مانده فقط از موارد تأییدشده حساب می‌شود و تراکنش تأییدشده قفل است؛ اصلاحش با «ابطال» و ذکر دلیل است.'],
['چطور همکار یا مؤسس را دعوت کنم؟','پروفایل ← همکاری‌ها ← «+ دعوت». کد ۷ روز اعتبار دارد و یک‌بار مصرف است؛ طرف مقابل از «پیوستن با کد دعوت» استفاده می‌کند.'],
['گزارش PDF را چطور ذخیره کنم؟','گزارش‌ها ← «پیش‌نمایش و PDF» ← «ذخیره PDF / چاپ». روی کامپیوتر و اندروید در پنجرهٔ چاپ مقصد را روی ذخیره به‌صورت PDF بگذارید. روی آیفون یک‌بار بزنید تا PDF ساخته شود، بعد دوباره بزنید تا ارسال (مثلاً واتساپ) یا ذخیره در Files باز شود.'],
['داروخانه را چطور حذف کنم؟','حذف فقط وقتی ممکن است که شیفت یا پرداختی ثبت نشده باشد. در غیر این‌صورت همکاری را پایان دهید یا داروخانهٔ شخصی را بایگانی کنید؛ سابقه در گزارش‌ها می‌ماند.'],
['رمزم را فراموش کردم','در صفحهٔ ورود «رمز را فراموش کرده‌اید؟» را بزنید (ایمیل لازم است). حساب‌های فقط نام‌کاربری بازیابی خودکار ندارند و باید با پشتیبانی تماس بگیرند.']);
const FAQ_GROUPS=[["آشنایی با فارماشیفت", [["فارماشیفت چیست؟", "فضای کاری دیجیتال مسئولین فنی و مؤسسان داروخانه، از برنامه‌ریزی شیفت تا تسویه‌حساب."], ["آیا فارماشیفت وجه منتقل می‌کند؟", "خیر. پرداخت‌ها در فارماشیفت ثبت و پیگیری می‌شوند؛ انتقال وجه خارج از برنامه انجام می‌شود."]]], ["حساب کاربری", [["چگونه اطلاعات حساب را مدیریت کنم؟", "در پروفایل، اطلاعات فردی، اطلاعات بانکی و تنظیمات حساب را بررسی کنید."]]], ["داروخانه‌ها و همکاری‌ها", [["آیا بدون اتصال به مؤسس می‌توانم فعالیت کنم؟", "بله. در فضای کاری مستقل می‌توانید شیفت و دریافتی را ثبت کنید."], ["چگونه داروخانه را انتخاب کنم؟", "از انتخابگر داروخانه در بالای صفحه استفاده کنید."]]], ["ثبت و مدیریت شیفت‌ها", [["چگونه شیفت ثبت کنم؟", "در تب شیفت‌ها، ثبت شیفت را انتخاب کنید و تاریخ، ساعت و مبلغ را بررسی کنید."], ["آیا شیفت تأییدشده قابل ویرایش است؟", "خیر. برای شیفت پرداخت‌نشده می‌توانید مطابق شرایط درخواست ابطال ثبت کنید."]]], ["برنامه‌ریزی شیفت‌ها", [["چگونه شیفت ثابت ایجاد کنم؟", "در تب شیفت‌ها، ثبت شیفت ثابت را انتخاب کنید، روزهای هفته، ساعات و بازه را تعیین کنید."], ["آیا برنامه آینده مطالبات ایجاد می‌کند؟", "خیر. کارکرد واقعی باید ثبت و در همکاری مشترک تأیید شود."], ["چگونه برنامه را تغییر دهم؟", "از مدیریت شیفت‌های ثابت یا جزئیات نوبت اقدام کنید. تغییرات مشترک نیازمند پذیرش طرف مقابل است."]]], ["مطالبات و تسویه‌حساب", [["ثبت پرداخت چه تفاوتی با تسویه دارد؟", "ثبت پرداخت به معنای تأیید دریافت وجه نیست؛ پس از تأیید تمام مانده، حساب تسویه می‌شود."]]], ["مدیریت جایگزین‌ها", [["چگونه شیفت را واگذار کنم؟", "از جزئیات نوبت یا مدیریت شیفت‌های ثابت و جایگزینی، گزینه معرفی جایگزین را انتخاب کنید."], ["اطلاعات مالی جایگزین برای چه کسی نمایش داده می‌شود؟", "جایگزین متصل اطلاعات مالی مربوط به خودش را مشاهده می‌کند؛ حساب خصوصی جایگزین غیرمتصل برای شماست."]]], ["دعوت و اتصال کاربران", [["چگونه همکاری را آغاز کنم؟", "از بخش همکاری‌ها، مسیر دعوت یا پیوستن به همکاری را انتخاب کنید."]]], ["اختلافات و پایان همکاری", [["آیا پایان برنامه به معنای پایان همکاری است؟", "خیر. پایان برنامه کاری و پایان همکاری دو اقدام جداگانه هستند. سوابق قبلی حفظ می‌شوند."]]], ["اینترنت و استفاده آفلاین", [["معنای در انتظار اینترنت چیست؟", "اطلاعات هنوز با سرور همگام نشده‌اند؛ پس از اتصال، وضعیت ثبت را بررسی کنید."]]], ["گزارش‌ها و سوابق", [["تفاوت گزارش داروخانه و کارکرد من چیست؟", "گزارش داروخانه شامل شیفت‌های ثبت‌شده مربوط به همکاری است؛ کارکرد من، کارکرد شخصی و جایگزینی دریافتی شما را تفکیک می‌کند."]]], ["امنیت و حریم خصوصی", [["آیا اطلاعات بانکی قابل تغییر است؟", "در پروفایل می‌توانید اطلاعات بانکی خود را بررسی و ویرایش کنید؛ دسترسی باید محدود به افراد مجاز باشد."]]]];
FAQ_GROUPS[1][1].push(HLP.p.pf.at(-1));
FAQ_GROUPS[4][1].push(HLP.p.pln[3],HLP.p.home.at(-1));
FAQ_GROUPS[6][1].push(HLP.p.pln[1],HLP.p.pln[2]);
FAQ_GROUPS[5][1].push(HLP.p.fin.at(-2),HLP.p.fin.at(-1),HLP.p.home.at(-2));
FAQ_GROUPS[10][1].push(HLP.p.sh.at(-1));
const faqCard=()=>FAQ_GROUPS.map(([label,items])=>`<details class="card faq-group"><summary>${esc(label)}</summary>${helpItems(items)}</details>`).join('')+`<details class="card faq-group"><summary>راهنمای عملیات و تنظیمات</summary>${helpItems(FAQ)}</details>`;
function faqTg(i){const a=$('#fa'+i),c=$('#fc'+i),o=a.classList.toggle('open');c.textContent=o?'−':'＋'}
const supCopy=b=>cpv(b,supportTechnicalSummary());
function supCard(){const s=SUPPORT,o=[];
 if(s.tg)o.push(mrow('chat','تلگرام','@'+s.tg,`window.open('https://t.me/${s.tg}','_blank')`));
 if(s.phone)o.push(mrow('user','تماس تلفنی',s.phone,`location.href='tel:${s.phone}'`));
 if(s.email)o.push(mrow('doc','ایمیل',s.email,`location.href='mailto:${s.email}'`));
 return `<div class="settings-support support-page">
 <section class="support-contact"><div class="gt">ارتباط با پشتیبانی</div>
 <div class="card support-ticket-card"><b class="support-card-title">پشتیبانی داخل فارماشیفت</b><p class="mu">مشکل یا سؤال خود را ثبت کنید و پاسخ را همین‌جا پیگیری کنید. هدف پاسخ اولیه در پایلوت حداکثر ۲۴ ساعت کاری است. مسائل امنیتی و مالی در اولویت‌اند.</p>
 <div class="support-actions"><button type="button" class="p support-primary" onclick="supportTicketOpen()">ثبت تیکت پشتیبانی</button><button type="button" class="support-secondary" onclick="supportTickets()">پیگیری تیکت‌ها</button></div></div>
 ${o.length?`<div class="mg support-external">${o.join('')}</div>`:''}${s.hours?`<p class="mu support-hours">پاسخ‌گویی: ${esc(s.hours)}</p>`:''}
 </section>
 <section class="support-contact"><div class="gt">درخواست حریم خصوصی</div>
 <div class="card support-ticket-card"><p class="mu">برای دسترسی، اصلاح یا حذف اطلاعات درخواست ثبت کنید. اگر به حساب دسترسی ندارید: ${supportEmailLink()}</p>
 <div class="support-actions"><button type="button" class="support-secondary" onclick="supportTicketOpen('privacy')">ثبت درخواست حریم خصوصی</button></div></div>
 </section>
 <section class="support-report"><div class="gt">گزارش باگ</div><div class="card support-diagnostic-card"><p class="mu">بخش خطا، مراحل و نتیجه را ثبت کنید. فقط نسخهٔ برنامه و نوع کلی دستگاه به اطلاعات فنی اضافه می‌شود.</p><div class="support-actions"><button type="button" class="p support-primary" onclick="supportBugOpen()">ثبت گزارش باگ</button><button type="button" class="support-secondary" onclick="supCopy(this)">کپی نسخه و نوع دستگاه</button></div></div></section>
 <section class="support-guides"><div class="gt">راهنما و پرسش‌های متداول</div>${mrow('book','راهنمای برنامه','توضیح هر بخش',"pfGo('hlp')")}${mrow('help','سؤالات متداول','پاسخ پرسش‌های رایج',"pfGo('faq')")}</section></div>`}


const helpBtn=pg=>((HLP[S.me.role=='pharmacist'?'p':'o']||{})[pg])?`<button class="c rb" onclick="openHelp('${pg}')" aria-label="راهنمای این بخش" style="font-size:19px;font-weight:800">؟</button>`:'';
// ---------- به‌روزرسانی لحظه‌ای (Supabase Realtime) ----------
const RT={ch:null,pid:null,d:null,t:null,run:0,ms:false,data:false,render:false};
const uiBusy=()=>{const a=document.activeElement;return !!document.querySelector('.shw')||!$('#pa').hidden||!!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))};
async function softRefresh(){
 clearTimeout(RT.t);
 if(!S.me||S.offlineOnly||!navigator.onLine||document.hidden)return;
 if(uiBusy()||RT.run||manualRefreshBusy||offlineRetryBusy){RT.t=setTimeout(softRefresh,3000);return}
 RT.run=1;
 try{
  const syncMemberships=RT.ms,syncData=RT.data||(!RT.ms&&!RT.render);
  RT.ms=false;RT.data=false;
  const membershipReloaded=syncMemberships&&await loadMs(true);
  if(membershipReloaded)RT.render=true;
  if(syncData&&!membershipReloaded){await loadShifts();RT.render=true}
  if(RT.sub){RT.sub=0;await Promise.all([loadSubPair()]);RT.render=true}
  if(uiBusy()){RT.t=setTimeout(softRefresh,3000);return}
  if(RT.render){RT.render=false;const y=window.scrollY;home();window.scrollTo(0,y);if(S.pg==='pln')await $('#recurring-plans')?.planningRefresh?.();}
 }catch(e){console.error(e)}finally{RT.run=0}
}
function queueRefresh(){clearTimeout(RT.d);RT.d=setTimeout(softRefresh,700)}
function rtEv(){RT.data=true;queueRefresh()}
function refreshMemberships(){if(!S.me)return;RT.ms=true;queueRefresh()}
function rtStop(){if(RT.ch){try{sb.removeChannel(RT.ch)}catch(e){}}RT.ch=null;RT.pid=null}
function rtStart(force){
 if(!S.me)return;
 if(RT.ch&&RT.pid===S.cur&&!force)return;
 rtStop();RT.pid=S.cur;
 try{
  let c=sb.channel('ps-'+(S.cur||S.me.id));
  if(S.cur)['shifts','payments','shift_checkins','memberships'].forEach(tb=>{
   c=c.on('postgres_changes',{event:'*',schema:'public',table:tb,filter:'pharmacy_id=eq.'+S.cur},rtEv);
  });
  c=c.on('postgres_changes',{event:'UPDATE',schema:'public',table:'memberships',filter:'user_id=eq.'+S.me.id},refreshMemberships);
  c=c.on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',filter:'user_id=eq.'+S.me.id},ntEv);
  RT.ch=c.subscribe();
 }catch(e){console.error(e)}
}
sb.auth.onAuthStateChange(ev=>{if(ev=='SIGNED_OUT')rtStop()});
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&S.me&&!S.offlineOnly&&navigator.onLine){rtStart();RT.data=true;RT.sub=1;refreshMemberships()}
});
setInterval(()=>{if(!document.hidden&&navigator.onLine&&S.me&&!S.offlineOnly){RT.data=true;RT.sub=1;refreshMemberships()}},60000);
window.addEventListener('online',()=>{if(S.me&&!S.offlineOnly){rtStart();RT.data=true;RT.sub=1;refreshMemberships()}});
// ---------- آواتار پیش‌فرض و اعلان‌ها ----------
const AVT='<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="18.5" r="6.5"/><path d="M11.5 37.5c1.2-6.2 6.2-9.5 12.5-9.5s11.3 3.3 12.5 9.5"/></svg>';
// Private per-account avatar; never persist object URLs or photos on the device.
let avatarState={uid:null,url:null,epoch:0,loaded:false};
const avatarWrites=new Set();
function avatarMarkup(){return avatarState.uid===S.me?.id&&avatarState.url?'<img class="profile-avatar-image" alt="" src="'+esc(avatarState.url)+'">':AVT;}
function repaintAvatar(){
 for(const el of document.querySelectorAll('#pfav,.hd .av,.nv-av')){el.innerHTML=avatarMarkup()+(el.id==='pfav'?'<span class="avatar-edit-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14 5 5 5M4 20l4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20z"/></svg></span>':'');}
}
function clearProfileAvatar(){if(avatarState.url)URL.revokeObjectURL(avatarState.url);avatarState={uid:null,url:null,epoch:avatarState.epoch+1,loaded:false};}
function setAvatar(uid,blob){
 if(S.me?.id!==uid)return;
 if(avatarState.url)URL.revokeObjectURL(avatarState.url);
 avatarState={uid,url:blob?URL.createObjectURL(blob):null,epoch:avatarState.epoch+1,loaded:true};repaintAvatar();
}
async function loadProfileAvatar(uid){
 if(avatarState.uid===uid&&avatarState.loaded)return;
 clearProfileAvatar();avatarState.uid=uid;const epoch=avatarState.epoch;
 try{const r=await sb.storage.from('profile-avatars').download(uid+'/avatar.jpg');if(avatarState.epoch!==epoch||S.me?.id!==uid)return;
 if(!r.error&&r.data)setAvatar(uid,r.data);else avatarState.loaded=true;}catch(_){}
}
function openProfileAvatar(){
 const uid=S.me?.id;if(!uid||S.offlineOnly)return msg('برای تغییر عکس به اینترنت متصل شوید.',1);if(avatarWrites.has(uid))return msg('در حال ذخیره تغییرات عکس…');
 const sheet=openSheet('عکس پروفایل',`<div class="avatar-editor"><div class="avatar-editor-current">${avatarMarkup()}</div><label class="p avatar-file-button">انتخاب عکس از گالری<input type="file" accept="image/*" aria-label="انتخاب عکس از گالری"></label><div class="avatar-crop" hidden><canvas width="320" height="320" aria-label="پیش‌نمایش برش عکس"></canvas><div class="gc avatar-sliders"><label>بزرگ‌نمایی<input type="range" min="1" max="3" step=".05" value="1" data-zoom></label><label>جابه‌جایی افقی<input type="range" min="-1" max="1" step=".02" value="0" data-x></label><label>جابه‌جایی عمودی<input type="range" min="-1" max="1" step=".02" value="0" data-y></label></div><button class="p wide" type="button" data-avatar-save disabled>ذخیره عکس</button></div><p class="mu" role="status" data-avatar-status></p><button class="c wide avatar-remove" type="button" ${avatarState.url?'':'hidden'}>حذف عکس پروفایل</button></div>`);
 const input=sheet.querySelector('input[type=file]'),crop=sheet.querySelector('.avatar-crop'),canvas=sheet.querySelector('canvas'),save=sheet.querySelector('[data-avatar-save]'),remove=sheet.querySelector('.avatar-remove'),status=sheet.querySelector('[data-avatar-status]'),current=sheet.querySelector('.avatar-editor-current');
 const sliders=['zoom','x','y'].map(k=>sheet.querySelector('[data-'+k+']'));let image=null,api=null,source=null,seq=0,busy=false;
 const valid=()=>sheet.isConnected&&!sheet.dataset.closing&&S.me?.id===uid;
 const release=()=>{if(source)URL.revokeObjectURL(source);source=null;image=null;seq++;};
 sheet.onSheetClose=release;
 const redraw=()=>{if(image&&api)api.drawAvatar(canvas,image,...sliders.map(x=>Number(x.value)));};
 sliders.forEach(s=>s.oninput=redraw);
 input.onchange=async()=>{const file=input.files?.[0];if(!file||busy)return;release();const n=seq;save.disabled=true;crop.hidden=true;current.hidden=false;status.textContent='در حال آماده‌سازی عکس…';
 try{if(file.size>25*1024*1024||!file.type.startsWith('image/'))throw Error('invalid');
 api=await import('./src/features/profile-avatar.mjs');if(!valid()||seq!==n)return;
 source=URL.createObjectURL(file);const img=new Image();img.src=source;await img.decode();
 if(!valid()||seq!==n)return;if(img.naturalWidth*img.naturalHeight>50000000)throw Error('large');image=img;sliders.forEach((s,i)=>s.value=i?'0':'1');redraw();crop.hidden=false;current.hidden=true;save.disabled=false;status.textContent=''; 
 }catch(_){if(valid()&&seq===n){release();status.textContent='این عکس قابل خواندن نیست. عکس دیگری انتخاب کنید.';}}};
 const lock=yes=>{busy=yes;if(yes)avatarWrites.add(uid);else avatarWrites.delete(uid);input.disabled=yes;save.disabled=yes||!image;remove.disabled=yes;sliders.forEach(s=>s.disabled=yes);};
 save.onclick=async()=>{if(busy||!image||!valid())return;lock(true);status.textContent='در حال ذخیره…';
 try{const blob=await api.encodeAvatar(canvas);if(!valid())return;const session=await sb.auth.getSession();if(session.data?.session?.user?.id!==uid||!valid())throw Error('session');
 const r=await sb.storage.from(api.AVATAR_BUCKET).upload(api.avatarPath(uid),blob,{upsert:true,contentType:'image/jpeg',cacheControl:'0'});if(r.error)throw r.error;
 if(S.me?.id===uid)setAvatar(uid,blob);if(valid()){closeSheet(1);msg('عکس پروفایل ذخیره شد.');}
 }catch(_){if(valid())status.textContent='ذخیره عکس انجام نشد. دوباره تلاش کنید.';}finally{avatarWrites.delete(uid);if(valid())lock(false);}};
 remove.onclick=()=>{if(busy||!valid())return;askYes('حذف عکس پروفایل','عکس پروفایل حذف شود؟','حذف',async()=>{if(!valid()||busy)return;lock(true);try{const session=await sb.auth.getSession();if(session.data?.session?.user?.id!==uid||!valid())throw Error('session');const r=await sb.storage.from('profile-avatars').remove([uid+'/avatar.jpg']);if(r.error)throw r.error;if(S.me?.id===uid)setAvatar(uid,null);if(valid()){closeSheet(1);msg('عکس پروفایل حذف شد.');}}catch(_){if(valid())status.textContent='حذف عکس انجام نشد.';}finally{avatarWrites.delete(uid);if(valid())lock(false);}});};
}

const ntN=()=>(S.nt||[]).filter(n=>!n.read_at).length;
const bellBtn=()=>`<button class="c rb" onclick="openNt()" aria-label="اعلان‌ها"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${IC.bell}</svg>${ntN()?`<i class="bd">${pn(ntN())}</i>`:''}</button>`;
async function loadNt(){
 const user=S.me?.id;
 if(!user)return;
 await sb.rpc('phase1_refresh_my_reminders');
 const [proposals,recent,unreadRates]=await Promise.all([
  sb.rpc('my_pending_rates'),
  sb.from('notifications').select('*').eq('user_id',user).order('created_at',{ascending:false}).limit(60),
  fetchAll(()=>sb.from('notifications').select('*').eq('user_id',user).eq('kind','pharmacy_rate_changed').is('read_at',null).order('created_at',{ascending:false}).order('id')),
 ]);
 if(S.me?.id!==user)return;
 S.rateInbox={user,rows:proposals.data||[],failed:!!proposals.error};
 S.nt=[...new Map([...(recent.data||[]),...(unreadRates.data||[])].map(n=>[n.id,n])).values()];
 if(S.pg=='pf'&&S.pfp=='nt')markNt();
}
function rateDateLabel(value){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value||''))return value||'';
 return new Intl.DateTimeFormat('fa-IR-u-ca-persian',{dateStyle:'long',timeZone:TEHRAN}).format(new Date(value+'T12:00:00Z'));
}
function rateNoticeCards(){
 return (S.nt||[]).filter(n=>n.kind==='pharmacy_rate_changed'&&!n.read_at).map(n=>
  `<div class="card"><b>تغییر نرخ ساعتی · ${esc(phNm(n.pharmacy_id)||'داروخانه')}</b>
  <p>${fmt(Number(n.amt))} ${RL()} در ساعت، از ${esc(rateDateLabel(n.ref_id))}</p>
  <button type="button" onclick="ackRateNotice('${esc(n.id)}',this)">متوجه شدم</button></div>`).join('');
}
async function ackRateNotice(id,button){
 button.disabled=true;
 try{
  const now=new Date().toISOString();
  const r=await sb.rpc('phase1_ack_notification',{p_id:id});
  if(r.error)return fail(r.error);
  await loadNt();home();
 }catch(e){fail(e)}finally{button.disabled=false}
}
function markNt(){const u=(S.nt||[]).filter(n=>!n.read_at&&n.kind!=='pharmacy_rate_changed');S.ntNew=new Set([...(S.ntNew||[]),...u.map(n=>n.id)]);if(!u.length)return;const now=new Date().toISOString();u.forEach(n=>n.read_at=now);sb.rpc('phase1_mark_notifications',{p_ids:u.map(n=>n.id)}).then(()=>{})}
function openNt(){S.ntNew=new Set();S.pg='pf';S.pfp='nt';markNt();home();window.scrollTo(0,0)}
function ntEv(p){try{if(p&&p.new&&p.new.title)msg(p.new.title)}catch(e){}try{if(['co_ended','pharmacy_rate_changed','rate_decided','rate_proposed'].includes(p?.new?.kind))refreshMemberships();if(p&&p.new&&/^(cr|sb)_/.test(p.new.kind||''))RT.sub=1}catch(e){}rtEv()}

function pendingRateCards(){
 const inbox=S.rateInbox;
 if(S.offlineOnly||!navigator.onLine||!inbox||inbox.user!==S.me?.id)return '';
 if(inbox.failed)return '<p class="mu" role="status">پیشنهادهای نرخ دریافت نشد. صفحه را تازه کنید.</p>';
 return inbox.rows.map(row=>{
  const action=S.me.role==='pharmacist'
   ? `<div class="fb"><button class="p" onclick="answerRate('${esc(row.id)}',true,this)">تأیید نرخ</button>
      <button class="d" onclick="answerRate('${esc(row.id)}',false,this)">رد پیشنهاد</button></div>`
   : `<small>در انتظار پاسخ ${esc(row.pharmacist_name)}</small>`;
  return `<section class="card" data-rate-offer><b>پیشنهاد نرخ ساعتی · ${esc(row.pharmacy_name)}</b>
   <p>${fmt(Number(row.hourly_rate))} ${RL()} در ساعت، از ${esc(rateDateLabel(row.effective_on))}</p>
   <small>مهلت پاسخ تا پایان روز شروع است. این نرخ پس از تأیید برای نوبت‌های آینده اعمال می‌شود.</small>${action}</section>`;
 }).join('');
}
async function answerRate(id,accept,button){
 const user=S.me?.id;
 if(!user||S.rateInbox?.user!==user||!navigator.onLine||S.offlineOnly)return;
 const buttons=button.closest('[data-rate-offer]').querySelectorAll('button');
 buttons.forEach(b=>b.disabled=true);
 try{
  const {error}=await sb.rpc('decide_membership_rate',{p_id:id,p_accept:accept});
  if(S.me?.id!==user)return;
  if(error&&!error.message?.includes('rate_proposal_expired'))return fail(error);
  await loadMs();
  if(S.me?.id!==user)return;
  await loadShifts();
  if(S.me?.id!==user)return;
  home();
  msg(error?'این پیشنهاد دیگر معتبر نیست':accept?'نرخ پیشنهادی تأیید شد':'پیشنهاد رد شد و نرخ قبلی حفظ شد');
 }catch(e){fail(e)}finally{buttons.forEach(b=>b.disabled=false)}
}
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
// ---------- شروع ----------
// Auth callbacks may repeat on focus, refresh and getUser. One boot per session identity.
let authEpoch=0, authBootUid=null, authBootController=null;
sb.auth.onAuthStateChange((ev,ses)=>{
 if(ev==='PASSWORD_RECOVERY'||(REC&&ses?.user)){
  if(REC&&authBootUid===ses?.user?.id)return;
  authBootController?.abort();authEpoch++;authBootUid=ses?.user?.id||null;
  REC=true;setTimeout(recView,0);return;
 }
 const uid=ses?.user?.id;
 if(ev==='SIGNED_OUT'||ev==='TOKEN_REFRESHED'||(ev==='SIGNED_IN'&&loginPending)){
  failedSessionRefresh=null;
  if(ev==='SIGNED_OUT')sessionRefresh=null;
 }
 if(!uid&&ev==='INITIAL_SESSION'&&refreshLimited()&&!loginPending){
  finishLogin();
  return bootErr('تمدید ورود موقتاً متوقف شده است. کمی صبر کنید تا برنامه دوباره تلاش کند.');
 }
 activeOfflineSessionUser=ses?.user||null;
 if(!uid){
  offlineTransportBlocked=false;
  // A stale INITIAL_SESSION callback must not overwrite an in-flight sign-in.
  if(ev!=='SIGNED_OUT'&&loginPending)return;
  connectionBanner('');offlineBootUser=null;clearOfflineHistory(authBootUid||S.me?.id);authBootController?.abort();authEpoch++;authBootUid=null;finishLogin();clearProfileAvatar();
  S={me:null,ms:[],cur:null,shifts:[],pay:[],bal:{},sub:[],ent:[],cr:[],tab:'login',wel:1};
  if(window.__URLERR){bootErr(window.__URLERR);window.__URLERR=null}else authView();
  return;
 }
 if(authBootUid===uid){if(ev==='SIGNED_IN'&&loginPending)finishLogin();return;}
 if(S.me&&S.me.id!==uid){connectionBanner('');rtStop();clearProfileAvatar();offlineTransportBlocked=false;clearOfflineHistory(S.me?.id);offlineBootUser=null;S={me:null,ms:[],cur:null,shifts:[],pay:[],bal:{},sub:[],ent:[],cr:[],tab:'login',wel:1};$('#app').textContent='در حال بارگذاری حساب…';}
 authBootController?.abort();
 const epoch=++authEpoch, controller=new AbortController();
 authBootUid=uid;authBootController=controller;
 setTimeout(async()=>{
  try{
   if(epoch!==authEpoch)return;
   // The auth event already contains the session. The profile read still enforces server authorization.
   if(ev==='INITIAL_SESSION'&&!navigator.onLine&&Number(ses.expires_at)*1000>Date.now()&&!ses.user.app_metadata?.ps_admin&&!sessionStorage.getItem(GOOGLE_INTENT)&&!window.__URLERR&&openOfflinePrivateMode(ses.user))return;
   await boot(ses.user,undefined,controller.signal);
  }catch(error){
   if(epoch===authEpoch&&!controller.signal.aborted){authBootUid=null;bootErr(error?.message||'خطا در بارگذاری حساب');}
  }finally{if(epoch===authEpoch)finishLogin()}
 },0);
});


document.addEventListener('click',offlineGuardEvent,true);document.addEventListener('change',offlineGuardEvent,true);
// ---------- بازخورد بارگذاری بدون تغییر اندازهٔ دکمه ----------
document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('button[onclick]');
 if(!b||b.dataset.nobusy)return;
 const code=b.getAttribute('onclick');
 if(/\bthis\b|\bevent\b/.test(code))return;
 e.stopPropagation();e.preventDefault();
 if(b.disabled||b.classList.contains('busy'))return;
 let r;
 try{r=(0,eval)(code)}catch(err){console.error(err);return}
 if(r&&typeof r.then==='function'){
  b.disabled=true;b.classList.add('busy','ps-loading');b.setAttribute('aria-busy','true');
  const done=()=>{if(b.isConnected){b.disabled=false;b.classList.remove('busy','ps-loading');b.removeAttribute('aria-busy')}};
  r.then(done,err=>{console.error(err);done()});
 }
},true);

// ---------- bottom sheets / wheels / drag-switch ----------
const fdg=s=>String(s).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
function openSheet(title,html,lv){lv=lv||1;const replacing=$('#sh'+lv)?.classList.contains('on');closeSheet(lv,1);const w=document.createElement('div');w.className='shw';w.id='sh'+lv;w.style.zIndex=40+lv;
 w.innerHTML=`<div class="shb"></div><div class="shp"><div class="shh"><div class="shg"></div><div class="sht">${title}</div><button type="button" class="shx" aria-label="بستن"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="stoast"></div><div class="shc">${html}</div></div>`;
 if(replacing)w.classList.add('on');document.body.appendChild(w);if(!replacing)requestAnimationFrame(()=>{if(w.isConnected&&!w.dataset.closing)w.classList.add('on');});
 w.querySelector('.shb').onclick=()=>closeSheet(lv);const xb=w.querySelector('.shx');xb.onclick=()=>closeSheet(lv);xb.addEventListener('pointerdown',e=>e.stopPropagation());
 const p=w.querySelector('.shp'),h=w.querySelector('.shh');let y0=null,dy=0;
 h.addEventListener('pointerdown',e=>{y0=e.clientY;dy=0;p.classList.add('dg');h.setPointerCapture(e.pointerId)});
 h.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);p.style.transform=`translateY(${dy}px)`});
 const up=()=>{if(y0==null)return;y0=null;p.classList.remove('dg');p.style.transform='';if(dy>90)closeSheet(lv)};
 h.addEventListener('pointerup',up);h.addEventListener('pointercancel',()=>{y0=null;dy=0;p.classList.remove('dg');p.style.transform='';});return w}
function closeSheet(lv,now){const w=$('#sh'+lv);if(!w)return;if(w.dataset.closing&&!now)return;w.onSheetClose?.();w.onSheetClose=null;if(now)w.remove();else{w.dataset.closing='';w.classList.remove('on');setTimeout(()=>w.remove(),400)}}
const _home=home;home=function(){[2,1].forEach(l=>{const w=$('#sh'+l);if(w&&w.classList.contains('on'))closeSheet(l)});return _home.apply(this,arguments)};


function wheel(title,cols,ok,ltr,instant=false,dateMode=false){const h=40;
 openSheet(title,`<div class="wh" ${ltr?'dir="ltr"':''}><div class="wband"></div>${cols.map(c=>`<div class="wc">${c.it.map(x=>`<div>${x[1]}</div>`).join('')}</div>`).join('')}</div><button class="p wide" id="wok">تأیید</button>`,2);
 const E=[...document.querySelectorAll('#sh2 .wc')];
 const value=(el,i)=>cols[i].it[Math.min(cols[i].it.length-1,Math.max(0,Math.round(el.scrollTop/h)))][0];
 const bind=el=>[...el.children].forEach((c,k)=>c.onclick=()=>{el.style.scrollBehavior=instant||dateMode?'auto':'smooth';el.scrollTop=k*h});
 const syncDays=()=>{if(!dateMode)return;const n=jalaliMonthDays(Number(value(E[0],0)),Number(value(E[1],1)));if(cols[2].it.length===n)return;const d=Math.min(n,Number(value(E[2],2)));cols[2].it=jalaliDays(n);E[2].innerHTML=cols[2].it.map(x=>'<div>'+x[1]+'</div>').join('');bind(E[2]);E[2].style.scrollBehavior='auto';E[2].scrollTop=(d-1)*h;};
 const init=()=>{E.forEach((el,i)=>{el.style.scrollBehavior='auto';el.scrollTop=Math.max(0,cols[i].it.findIndex(x=>x[0]==cols[i].v))*h});syncDays()};if(instant)init();else setTimeout(init,30);
 E.forEach(bind);if(dateMode)E.slice(0,2).forEach(el=>el.addEventListener('scroll',syncDays,{passive:true}));
 $('#wok').onclick=()=>{syncDays();const v=E.map(value);closeSheet(2);ok(v)}}

function planningPickOccurrence(slots,selected,done){
 const date=v=>new Date(v).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran',year:'numeric',month:'long',day:'numeric'});
 const time=v=>new Date(v).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hour12:false});
 const sheet=openSheet('انتخاب نوبت شروع','<div class="batch-card-list start-picker">'+slots.map(s=>`<label class="batch-slot-card"><span><b>${esc(date(s.starts_at))}</b><small><bdi dir="ltr">${esc(time(s.starts_at))} – ${esc(time(s.ends_at))}</bdi></small></span><input type="radio" name="batch_start" value="${esc(s.occurrence_id)}" ${s.occurrence_id===selected?'checked':''}></label>`).join('')+'<button type="button" class="p wide" id="batch_start_confirm">تأیید نوبت شروع</button></div>',2);
 const button=sheet.querySelector('#batch_start_confirm');button.disabled=!sheet.querySelector('input:checked');
 sheet.querySelectorAll('input[name=batch_start]').forEach(c=>c.onchange=()=>{button.disabled=false;});
 button.onclick=()=>{const value=sheet.querySelector('input:checked')?.value;if(value&&slots.some(s=>s.occurrence_id===value)){done(value);closeSheet(2);}};
}
function planningOpenForm(title,form){
 if(!form?.isConnected)return;
 const previous=$('#sh1'),back=previous?.planningBack,scroll=previous?.querySelector('.shc')?.scrollTop||0;
 const anchor=document.createComment('planning-form');form.before(anchor);
 const sheet=openSheet(title,'<div class="recurring-plans planning-modal"></div>',1);
 sheet.dataset.planningForm='1';sheet.querySelector('.planning-modal').append(form);form.hidden=false;
 if(form.matches('form'))form.classList.add('shift-form');
 sheet.onSheetClose=()=>{form.hidden=true;if(anchor.isConnected)anchor.replaceWith(form);else form.remove();};
 sheet.planningBack=()=>planningOpenForm(title,form);if(back||form.planningStepBack){const btn=document.createElement('button');btn.type='button';btn.className='planning-back';btn.innerHTML=uiChevron(true);btn.setAttribute('aria-label','بازگشت');btn.addEventListener('pointerdown',e=>e.stopPropagation());btn.onclick=()=>{if(form.planningStepBack?.()){sheet.querySelector('.shc').scrollTop=0;return;}closeSheet(1,true);back?.();const sc=$('#sh1 .shc');if(sc)sc.scrollTop=scroll};sheet.querySelector('.shh').append(btn);}
}
function planningCloseForm(){if($('#sh1')?.dataset.planningForm||$('#sh1')?.dataset.planningCategory)closeSheet(1,true);}
function planningCategory(title,sections){
 const nodes=sections.filter(x=>x?.isConnected);if(!nodes.length)return openSheet(title,'<div class="card mu">موردی برای نمایش نیست.</div>');
 const anchors=nodes.map(n=>{const a=document.createComment('planning-category');n.before(a);return a});
 const sheet=openSheet(title,'<div class="recurring-plans planning-category-view"></div>',1);
 sheet.dataset.planningCategory='1';sheet.dataset.categoryTitle=title;sheet.planningBack=()=>planningCategory(title,nodes);
 nodes.forEach(n=>{n.classList.remove('planning-source-hidden');sheet.querySelector('.planning-category-view').append(n)});
 if(title==='درخواست‌ها'||title==='سوابق'){
  const state=title==='درخواست‌ها'?'pending':'history';
  let count=0;for(const group of sheet.querySelectorAll('[data-request-group]')){
   const visible=[...group.querySelectorAll('[data-request-status]')].filter(n=>state==='pending'?n.dataset.requestStatus==='pending':n.dataset.requestStatus!=='pending');
   count+=visible.length;group.classList.toggle('planning-group-empty',!visible.length);
  }
  if(!count){const empty=document.createElement('div');empty.className='planning-empty-card';empty.textContent=state==='pending'?'درخواست در انتظار پاسخ ندارید.':'سابقه‌ای برای نمایش وجود ندارد.';sheet.querySelector('.planning-category-view').prepend(empty);}
 }
 sheet.onSheetClose=()=>{nodes.forEach(n=>n.querySelectorAll('.planning-group-empty').forEach(g=>g.classList.remove('planning-group-empty')));nodes.forEach((n,i)=>{if(anchors[i].isConnected)anchors[i].replaceWith(n)});};
}
function jalaliMonthDays(y,m){if(m<=6)return 31;if(m<=11)return 30;const [gy,gm,gd]=j2g(y+1,1,1);const last=new Date(Date.UTC(gy,gm-1,gd-1));return Number(new Intl.DateTimeFormat('en-u-ca-persian',{timeZone:'UTC',day:'numeric'}).format(last));}
const jalaliDays=n=>Array.from({length:n},(_,i)=>[i+1,fdg(i+1)]);
function dateWheel(title,ys,y,m,d,done){return wheel(title,[{it:ys,v:y},{it:MN.map((n,i)=>[i+1,n]),v:m},{it:jalaliDays(jalaliMonthDays(y,m)),v:Math.min(d,jalaliMonthDays(y,m))}],done,false,true,true)}
function planningPick(kind,value,done){
 const options=n=>Array.from({length:n},(_,i)=>[pad(i),fdg(pad(i))]);
 if(kind==='time'){const raw=String(value||'').split('T').at(-1),[h,m]=/^\d{2}:\d{2}/.test(raw)?raw.slice(0,5).split(':'):['09','00'];
  return wheel('انتخاب ساعت',[{it:options(24),v:h},{it:options(60),v:m}],v=>done(v.join(':')),true,true);}
 const raw=String(value||'').split('T')[0],date=/^\d{4}-\d{2}-\d{2}$/.test(raw)?new Date(raw+'T12:00:00Z'):new Date();
 const parts=d=>{const p=new Intl.DateTimeFormat('en-u-ca-persian',{timeZone:'Asia/Tehran',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(d);return ['year','month','day'].map(k=>Number(p.find(x=>x.type===k).value));};
 const [y,m,d]=parts(date),base=tj('Asia/Tehran')[0],years=[];for(let i=Math.min(y,base-5);i<=Math.max(y,base+10);i++)years.push([i,fdg(i)]);
 dateWheel('انتخاب تاریخ شمسی',years,y,m,d,v=>{
  const [gy,gm,gd]=j2g(...v.map(Number)),iso=gy+'-'+pad(gm)+'-'+pad(gd);
  if(parts(new Date(iso+'T12:00:00Z')).join()!==v.map(Number).join())return msg('روز انتخاب‌شده در این ماه معتبر نیست',1);
  done(iso);
 });
}
function dateTxt(){const s=document.querySelectorAll('#f_d select');return `${fdg(s[2].value)} ${MN[s[1].value-1]} ${fdg(s[0].value)}`}
function pickDate(){const s=document.querySelectorAll('#f_d select'),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,fdg(i)]);
 dateWheel('تاریخ شیفت',ys,+s[0].value,+s[1].value,+s[2].value,v=>{v.forEach((x,i)=>s[i].value=x);$('#v_d').textContent=dateTxt();prev()})}
function pickTime(id){const cur=($('#'+id).value||'09:00').split(':'),H=[...Array(24)].map((_,i)=>[pad(i),pad(i)]),M=[...Array(60)].map((_,i)=>[pad(i),pad(i)]);
 wheel(id=='f_s'?'ساعت شروع':'ساعت پایان',[{it:H,v:cur[0]},{it:M,v:cur[1]}],v=>{$('#'+id).value=v[0]+':'+v[1];$('#v_'+id).textContent=v[0]+':'+v[1];prev()},true)}
function fkGo(v){$('#f_k').value=v;segSet($('#seg_fk'),v=='done'?0:1)}
function fmGo(v){$('#f_m').value=v;segSet($('#seg_fm'),v=='total'?0:1);prev()}

function fixedRegisterRow(){return '<div class="srow tap add" onclick="openFixedShift()"><span class="plus">+</span><b>ثبت شیفت ثابت</b></div>'}
function planningLinks(create=true){return (create?'<div class="gc np">'+fixedRegisterRow()+'</div>':'')+`<div class="gc np"><button type="button" class="clean-row manage-shifts" onclick="goPg('pln')"><span>مدیریت شیفت‌های ثابت و جایگزینی</span><span class="row-chevron">${uiChevron()}</span></button></div>`;}
function openPlanningDay(day,id){S.openPlanDay=day;S.openPlanOccurrence=id||null;goPg('pln')}
async function openUpcomingPlanning(id,day,pharmacy,incoming){
 if(incoming){S.openIncomingOccurrence=id;goPg('pln');return;}
 if(S.cur!==pharmacy)await selectActivePharmacy(pharmacy);
 if(S.cur!==pharmacy)return;
 if(S.pg!=='home')return openPlanningDay(day,id);
 closeSheet(1,true);
 const host=document.createElement('div');host.className='recurring-plans';host.hidden=true;host.id='home-planning-detail';$('#home-planning-detail')?.remove();$('#app').append(host);
 const cfg=planningPilotConfig();
 if(!cfg){host.remove();msg('جزئیات نوبت قابل دریافت نیست.',1);return;}
 const loading=openSheet('جزئیات نوبت','<div class="planning-empty-card mu" role="status">در حال دریافت جزئیات…</div>');
 let ready=false;loading.onSheetClose=()=>{if(!ready)host.remove();};
 try{
  const {mountRecurringPlans}=await import('./src/features/recurring-plans.mjs');
  if(!host.isConnected)return;
  mountRecurringPlans(host,{...cfg,selectedDay:day,selectedOccurrence:id,compactSections:true,onInitialError:()=>{if(loading.isConnected)closeSheet(1,true);},openCategory:(title,sections)=>{ready=true;planningCategory(title,sections)},closeCategory:()=>{if($('#sh1')?.dataset.planningCategory)closeSheet(1,true)},pick:planningPick,pickPharmacy:pickShiftPharmacy,pickOccurrence:planningPickOccurrence,openForm:planningOpenForm,closeForm:planningCloseForm,feedback:msg,onComplete:()=>home(),confirmNotPerformed:confirmPlanningNotPerformed,calendarFrame,calendarDayGrid,actionContent:menuRowContent,openReconciliationHistory:S.me?.role==='owner'?openOwnerReconciliationHistory:null,formatMoney:amount=>fmt(amount)+' '+RL(),moneyUnit:()=>RL(),toRials:value=>rateI(value,'hourly'),fromMoney:amount=>dvr(amount),conflictsFor:myPlanningConflicts,personName:id=>id===S.me?.id?S.me.full_name:MB.find(m=>m.user_id===id)?.name||''});
 }catch(e){host.remove();if(loading.isConnected)closeSheet(1,true);msg('جزئیات نوبت قابل دریافت نیست.',1);}
}
function confirmPlanningNotPerformed(apply){askYes('انجام نشد','این شیفت انجام نشده است؟','ثبت انجام‌نشدن',apply);}

function openFixedShift(){S.openFixed=true;goPg('pln');}
const addRows=()=>{const settle=stRow();return `<div class="ph-shift-actions"><div class="gc np ph-shift-register">${fixedRegisterRow()}<div class="srow tap add" onclick="openShift()"><span class="plus">+</span><b>ثبت شیفت</b></div><div class="srow tap add" onclick="openImp()"><span class="plus">+</span><b>ثبت گروهی شیفت‌ها</b></div></div>`+planningLinks(false)+'</div>'+(settle?'<div class="gc np">'+settle+'</div>':'')};
function openImp(){openSheet('ثبت گروهی شیفت‌ها',impCard())}
function pickShiftPharmacy(select,readout){
 if(!select||select.disabled)return;
 const level=select.closest('#sh1')?2:1;
 const options=[...select.options].map(option=>orow(option,select)).join('');
 const sheet=openSheet('انتخاب داروخانه','<div class="gc">'+options+'</div>',level);
 if(S.offlineOnly)sheet.dataset.offlineLocalSheet='1';
 sheet.querySelectorAll('.srow[data-v]').forEach(row=>row.onclick=()=>{
  closeSheet(level);
  if(!select.isConnected||select.disabled||select.value===row.dataset.v)return;
  select.value=row.dataset.v;
  readout.textContent=select.selectedOptions[0]?.textContent||'';
  select.dispatchEvent(new Event('change',{bubbles:true}));
 });
 return sheet;
}
function pharmacyPickerRow(id,choices,selected,onchange){
 const label=choices.find(x=>String(x[0])===String(selected))?.[1]||choices[0]?.[1]||'';
 return `<div class="srow tap shift-pharmacy-row" role="button" tabindex="0" aria-haspopup="dialog" onclick="pickShiftPharmacy(this.querySelector('select'),this.querySelector('b'))" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}"><span class="k">داروخانه</span><b class="v" id="v_${id}">${esc(label)}</b><select hidden id="${id}" onchange="${onchange}">${opt(choices,selected)}</select></div>`;
}

function openShift(editing=null){if((S.offlineOnly||!navigator.onLine)&&(editing||!offlinePrivateAuthoring()))return msg('در حالت آفلاین فقط ثبت شیفت شخصی امکان‌پذیر است.',1);const[y,mo,d]=editing?editing.shift_date.split('/').map(Number):tj(TEHRAN),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,i]);
 const active=S.ms.filter(m=>!m.ended_at);
 const pharmacies=S.offlineOnly||!navigator.onLine?active.filter(m=>!m.pharmacies.owner_id):active;
 const pharmacy=editing?.pharmacy_id||(pharmacies.some(m=>m.pharmacy_id===S.cur)?S.cur:pharmacies[0]?.pharmacy_id);
 if(!pharmacy)return msg('داروخانهٔ فعالی برای ثبت شیفت وجود ندارد.',1);
 const pharmacyRow=pharmacies.length>1
  ?pharmacyPickerRow('f_pharmacy',pharmacies.map(m=>[m.pharmacy_id,m.pharmacies.name]),pharmacy,'shiftPharmacyChanged()')
  :`<div class="srow shift-pharmacy-row"><span class="k">داروخانه</span><b class="v">${esc(phNm(pharmacy))}</b><input type="hidden" id="f_pharmacy" value="${esc(pharmacy)}"></div>`;
 const hr=phRate(pharmacy);
 const amtBlk=`<div id="f_locked" hidden><div class="gc"><div class="srow"><span class="k">نرخ ساعتی داروخانه برای این تاریخ</span><b id="f_hourly_rate"></b></div></div></div>
 <div id="f_manual"><div class="gc"><div class="srow sg">${segHtml('seg_fm',[['total','مبلغ کل شیفت'],['hourly','نرخ هر ساعت']],hr?'hourly':'total','fmGo')}</div>
 <div class="srow"><span class="k">مبلغ (${RL()})</span><input id="f_r" inputmode="numeric" dir="ltr" oninput="this.value=this.value?fmtN(num(this.value)):'';prev()"></div></div></div>`;
 openSheet(editing?'اصلاح شیفت':'ثبت شیفت',`<div class="np"><input type="hidden" id="f_edit_id" value="${esc(editing?.id||'')}">
 <select id="f_k" hidden><option value="done">done</option><option value="plan">plan</option></select>
 <select id="f_m" hidden><option value="total">total</option><option value="hourly">hourly</option></select>
 <div id="f_d" hidden><select>${opt(ys,y)}</select><select>${opt(MN.map((n,i)=>[i+1,n]),mo)}</select><select>${opt([...Array(31)].map((_,i)=>[i+1,i+1]),d)}</select></div>
 <input type="hidden" id="f_s" value="16:00"><input type="hidden" id="f_e" value="00:00">
 <div class="gc">${pharmacyRow}${editing?(editing.status==='rejected'?`<div class="srow"><span class="k">دلیل رد</span><b>${esc(editing.reject_reason||'—')}</b></div>`:''):`<div class="srow sg">${segHtml('seg_fk',[['done','شیفت انجام‌شده'],['plan','برنامهٔ شیفت آینده']],'done','fkGo')}</div>`}
  <div class="srow tap" onclick="pickDate()"><span class="k">تاریخ</span><b class="v" id="v_d" style="direction:rtl">${fdg(d)} ${MN[mo-1]} ${fdg(y)}</b></div></div>
 <div class="gc"><div class="srow tap" onclick="pickTime('f_s')"><span class="k">ساعت شروع</span><b class="v" id="v_f_s">16:00</b></div>
  <div class="srow tap" onclick="pickTime('f_e')"><span class="k">ساعت پایان</span><b class="v" id="v_f_e">00:00</b></div></div>
  ${amtBlk}
 <p id="f_hours_warning" class="wn" role="status" hidden>بخشی از این شیفت خارج از ساعات کاری داروخانه است. می‌توانید ثبت را ادامه دهید.</p>
 <div class="gc" style="margin-top:12px"><div class="srow"><span class="k">افزودن جایگزین</span><button type="button" class="ios" id="t_sub" onclick="subTg()" aria-label="جایگزین"></button></div>
  <div class="srow xr" id="x_sub"><span class="k">نام جایگزین</span><input id="f_o"></div>
  <div class="srow"><span class="k">توضیحات</span><input id="f_n"></div></div>
 <div class="pv" id="pv"></div><button class="p wide" onclick="saveShift(this)">${editing?'ذخیره اصلاحات':'ذخیره شیفت'}</button></div>`);if(editing){
  $('#f_k').value=editing.status==='planned'?'plan':'done';
  for(const [id,value] of [['f_s',editing.start_time],['f_e',editing.end_time]]){$('#'+id).value=String(value).slice(0,5);$('#v_'+id).textContent=$('#'+id).value}
  $('#f_m').value=editing.rate_mode||'hourly';segSet($('#seg_fm'),$('#f_m').value==='total'?0:1);
  $('#f_r').value=fmtN(dvr($('#f_m').value==='total'?editing.amount:editing.rate));
  $('#f_n').value=editing.note||'';
  if(editing.substitute_name){$('#t_sub').classList.add('on');$('#x_sub').classList.add('on');$('#f_o').value=editing.substitute_name}
  prev();
 }else shiftPharmacyChanged()}

// hold & drag on any segmented switch
(function(){let g=null;
 const idxAt=(sg,x)=>{let best=0,bd=1e9;[...sg.querySelectorAll('button')].forEach((b,i)=>{const r=b.getBoundingClientRect(),d=x<r.left?r.left-x:x>r.right?x-r.right:0;if(d<bd){bd=d;best=i}});return best};
 document.addEventListener('pointerdown',e=>{const sg=e.target.closest&&e.target.closest('.seg,.nav');if(!sg)return;if(sg.classList.contains('nav')&&matchMedia('(min-width:900px)').matches)return;const b=[...sg.querySelectorAll('button')];g={sg,b,x0:e.clientX,i0:b.findIndex(k=>k.classList.contains('on')),i:-1,mv:false,id:e.pointerId}});
 document.addEventListener('pointermove',e=>{if(!g||e.pointerId!=g.id)return;if(!g.mv&&Math.abs(e.clientX-g.x0)<8)return;g.mv=true;const i=idxAt(g.sg,e.clientX);if(i!=g.i){g.i=i;dragSet(g.sg,i)}});
 const end=e=>{if(!g)return;const o=g;g=null;if(o.mv){o.sg._nc=Date.now();if(o.i>=0&&o.i!=o.i0)o.b[o.i].click();else dragSet(o.sg,o.i0)}};
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
  document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('.srow');if(!r||e.target.closest('.dbtn'))return;const b=r.querySelector(':scope>.dt.dw>.dbtn');if(b)b.click()});
  let sbT=null;const sbOn=sg=>{sg.classList.add('sbar');clearTimeout(sg._sbT)};const sbOff=sg=>{clearTimeout(sg._sbT);sg._sbT=setTimeout(()=>sg.classList.remove('sbar'),350)};
  document.addEventListener('pointermove',e=>{if(g&&g.mv&&e.pointerId==g.id)sbOn(g.sg)});
  document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.classList&&(t.classList.contains('seg')||t.classList.contains('pl'))){sbOn(t);sbOff(t)}},true);
  const sbEnd=()=>document.querySelectorAll('.sbar').forEach(sbOff);
  document.addEventListener('pointerup',sbEnd);document.addEventListener('pointercancel',sbEnd);
 document.addEventListener('click',e=>{const sg=e.target.closest&&e.target.closest('.seg,.nav');if(sg&&sg._nc&&Date.now()-sg._nc<350&&e.isTrusted){e.stopPropagation();e.preventDefault()}},true)})();

// ---------- round 2: toggle, profile + payment sheets ----------
function subTg(){const b=$('#t_sub'),on=!b.classList.contains('on');b.classList.toggle('on',on);$('#x_sub').classList.toggle('on',on);
 if(on)setTimeout(()=>$('#f_o').focus(),280);else $('#f_o').value=''}
function openPay(){const own=curP().owner_id==S.me.id;openSheet(own?'ثبت پرداخت جدید':'ثبت دریافتی جدید',payForm(own));split()}
const _pfGo=pfGo;pfGo=function(k){if(k=='acc'||k=='bank'){const o=S.pfp;S.pfp=k;const h=pfCard();S.pfp=o;openSheet(k=='acc'?'اطلاعات شخصی':'اطلاعات پرداخت',h);return}return _pfGo(k)};

// ---------- round 3: date wheels everywhere + transaction sheet ----------
const dTx=(y,m,d)=>`${fdg(d)} ${MN[m-1]} ${fdg(y)}`;
function pickD(id){const s=document.querySelectorAll('#'+id+' select'),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,fdg(i)]);
 dateWheel('تاریخ',ys,+s[0].value,+s[1].value,+s[2].value,v=>{v.forEach((x,i)=>s[i].value=x);const b=document.querySelector('#'+id+' .dbtn');if(b)b.textContent=dTx(v[0],v[1],v[2]);s[0].dispatchEvent(new Event('change',{bubbles:true}))});if(S.offlineOnly&&['r_f','r_t'].includes(id)&&$('#sh2'))$('#sh2').dataset.offlineLocalSheet='1';}
function entForm(sh,account){
 const ended=endedSub(account);return `<div class="pv"><div class="fm" style="margin-top:8px">
 <label>جایگزین<select id="e_s" ${ended?'disabled':''}>${opt((ended?[account]:S.sub.filter(x=>!endedSub(x))).map(x=>[x.id,x.name]),account?.id||'')}</select></label>
 <label>نوع<select id="e_k" ${ended?'disabled':''}>${opt(ended?[['paid',EK.paid]]:Object.entries(EK),ended?'paid':'owed')}</select></label>
 <label>مبلغ (${RL()})<input id="e_a" inputmode="numeric" oninput="this.value=nm(this.value)"></label>
 <label>تاریخ${dsel('e_d')}</label>
 <label>شیفت مرتبط (اختیاری)<select id="e_f" onchange="pickShift()"><option value="">—</option>${sh.map(s=>`<option value="${s.id}">${s.shift_date} <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> (${esc(s.substitute_name)})</option>`).join('')}</select></label>
 <label>توضیحات<input id="e_n"></label></div><p><button class="p" onclick="addEnt()">ثبت تراکنش</button></p></div>`}
function openEnt(id){
 const account=S.sub.find(x=>x.id===id),ended=endedSub(account);
 if(!account&&!S.sub.some(x=>!endedSub(x)))return msg('برای ثبت پرداخت، حساب جایگزین را باز کنید',1);
 const confirmed=new Set(S.ent.filter(e=>e.substitute_id===id&&e.kind==='owed'&&e.status==='confirmed').map(e=>e.shift_id));
 const sh=S.shifts.filter(s=>s.substitute_name&&s.status!=='voided'&&s.status!=='rejected'&&s.pharmacist_id===S.me.id&&(!ended||confirmed.has(s.id)));
 openSheet(ended?'ثبت پرداخت':'ثبت تراکنش',entForm(sh,account));
 if(account){
  const balance=subBal(id)-subPend(id).p;
  $('#e_s').value=id;$('#e_k').value='paid';
  if(balance>0)$('#e_a').value=nm(String(Math.round(ux(balance))));
 }
}

// ---------- round 4: login + pharmacy pages ----------
function arGo(v){$('#a_r').value=v;segSet($('#seg_ar'),v=='pharmacist'?0:1)}
function irGo(v){if($('#ir').value!==v&&$('#invo'))$('#invo').replaceChildren();$('#ir').value=v;segSet($('#seg_ir'),v=='owner'?0:1)}
function openNewPh(){S.npc=null;openSheet('داروخانهٔ جدید','<div class="gc"><div class="srow"><span class="k">نام</span><input id="np" placeholder="نام داروخانه"></div>'+npx()+'</div>'+colBlock('new',phDef(),'npPick')+hoursFields()+pharmacyNoteField('phase1_note')+'<button id="phase1_save" class="p wide" onclick="newPh()">ساخت داروخانه</button>');setTimeout(()=>$('#np')&&$('#np').focus(),380)}
function openJoin(){const owner=S.me.role==='owner';S.npk='';openSheet('پیوستن با کد دعوت','<div class="gc"><div class="srow"><span class="k">کد</span><input id="ic" class="invite-input" dir="ltr" placeholder="کد دعوت" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="characters"></div>'+(owner?KROW('','npKind')+rateRow('join',0,true):'')+'</div>'+(owner?'<p class="mu">تعیین نرخ پایه و ساعات کاری بر عهده مؤسس است.</p>'+hoursFields({},'daily',true):'')+'<button class="p wide" onclick="joinPh()">پیوستن</button>');setTimeout(()=>$('#ic')&&$('#ic').focus(),380)}
function openInv(){const isPh=S.me.role=='pharmacist';
 openSheet('ساخت کد دعوت',`<select id="ir" hidden>${isPh?'<option value="owner">owner</option>':''}<option value="pharmacist">pharmacist</option></select>
 <div class="gc"><div class="srow sg">${isPh?segHtml('seg_ir',[['owner','دعوت مؤسس'],['pharmacist','دعوت مسئول فنی']],'owner','irGo'):'<b>دعوت مسئول فنی</b>'}</div></div>
 <button class="p wide" onclick="mkInv()">ساخت کد دعوت</button><div id="invo" class="invite-output"></div>`);
 if(isPh)irGo('owner');else $('#ir').value='pharmacist'}

// ---------- round 5: option sheets, report page ----------
const phTxt=()=>{const x=S.ms.find(x=>x.pharmacy_id==S.cur)||S.ms[0];return x?esc(x.pharmacies.name)+(x.ended_at?' (غیرفعال)':x.pharmacies.owner_id?' (با مؤسس)':' (شخصی)'):''};
const orow=(o,s)=>`<div class="srow tap" data-v="${esc(o.value)}"><b class="v" style="direction:rtl;font-weight:${o.value==s.value?800:500}">${esc(o.textContent)}${s.id=='ph_s'?bdg((S.pc||{})[o.value]||0):''}</b>${o.value==s.value?'<span class="ck">✓</span>':''}</div>`;
function pickOpt(id,title){const s=$('#'+id);let h='<div class="gc">';
 [...s.children].forEach(c=>{if(c.tagName=='OPTGROUP'){h+='</div><div class="gt">'+esc(c.label)+'</div><div class="gc">';[...c.children].forEach(o=>h+=orow(o,s))}else h+=orow(c,s)});
 const sheet=openSheet(title,h+'</div>');if(S.offlineOnly&&['ph_s','r_p'].includes(id))sheet.dataset.offlineLocalSheet='1';
 document.querySelectorAll('#sh1 .srow[data-v]').forEach(r=>r.onclick=()=>{
  closeSheet(1);
  if(id==='ph_s')return selectActivePharmacy(r.dataset.v);
  s.value=r.dataset.v;const b=$('#v_'+id);if(b)b.textContent=r.textContent.replace('✓','').trim();s.dispatchEvent(new Event('change',{bubbles:true}))
 })}

function openSub(){openSheet('افزودن جایگزین','<div class="gc"><div class="srow"><span class="k">نام</span><input id="s_n" placeholder="نام جایگزین جدید"></div></div><button class="p wide" onclick="addSub()">افزودن جایگزین</button>');setTimeout(()=>$('#s_n')&&$('#s_n').focus(),380)}

function chDet(k){const d=CHD[k];if(!d)return;const{ms,ser}=d,rows=ms.slice().reverse().map(m=>{const r=ser.map(s=>s.v[mkM(m[0],m[1])]||0);return{m,r,t:r.reduce((a,b)=>a+b,0)}}).filter(x=>x.t>0);
 openSheet('جزئیات ماه‌ها',rows.length?`<div class="gc" style="padding:0 16px">${rows.map(x=>`<div class="lr"><div class="lt"><b>${MN[x.m[1]-1]} ${fdg(x.m[0])}</b><span><b>${ru(x.t)}</b> ${RL()}</span></div>${ser.length>1?x.r.map((v,i)=>v?`<small class="mu">${esc(ser[i].n)}: ${ru(v)}</small>`:'').join(''):''}</div>`).join('')}</div>`:'<p class="mu">موردی در این بازه ثبت نشده است.</p>')}


// ---------- edit / delete pharmacy ----------
const canEditPh=p=>!!p&&(p.owner_id?p.owner_id==S.me.id:true);
// نرخ ساعتی ثابت داروخانه (ریال در دیتابیس)؛ در داروخانهٔ دارای مؤسس فقط مؤسس می‌تواند آن را عوض کند
const membershipPh=id=>S.ms.find(m=>m.pharmacy_id===id)?.pharmacies;
const phRate=(id,day=tehranMinute().slice(0,10))=>{
 const p=membershipPh(id);
 const membership=S.ms.find(m=>m.pharmacy_id===id&&!m.ended_at);
 const base=Number(p?.hourly_rate)||0;
 if(p?.owner_id&&Array.isArray(membership?.membership_rate_periods))return workingRules?.rateEffectiveOn(membership.membership_rate_periods,day,0)||0;
 return workingRules?.rateEffectiveOn(p?.pharmacy_rate_periods,day,base)??base;
};
const phLock=(id,day)=>!!(membershipPh(id)?.owner_id&&membershipPh(id).owner_id!==S.me.id);
const hasDatedSettings=id=>Array.isArray(membershipPh(id)?.pharmacy_rate_periods);
const shiftOutsideHours=(id,day,start,end)=>{
 const p=membershipPh(id);
 return !!(p?.owner_id&&p.kind!=='24h'&&workingRules?.isOutsideWorkingHours(p.pharmacy_hours?.weekly,day,start,end));
};
function registerPharmacyShift(params,planned,mode,value,usesRate){
 if(membershipPh(params.p_pharmacy)?.owner_id&&S.me.role==='pharmacist')return sb.rpc('register_dated_shift',{...params,p_planned:planned});
 return sb.rpc('phase1_save_legacy_shift',{...params,p_id:null,p_mode:mode,p_value:value,p_planned:planned});
}
// Preserve an existing exact rate when the user has not edited the field.
function setHourlyRateField(e,rate){e.value=rate?fmtN(dvr(rate)):'';e.dataset.originalRate=rate?String(rate):'';e.dataset.originalDisplay=e.value;hourlyRatePreview(e);}
function hourlyRateField(e){if(!e||!e.value.trim())return null;return e.dataset.originalRate&&e.value===e.dataset.originalDisplay?Number(e.dataset.originalRate):rateI(e.value,'hourly');}
function hourlyRatePreview(e){const hint=document.getElementById(e.id+'_preview');if(hint){const rate=hourlyRateField(e);hint.textContent=rate>0?'نرخ قابل ثبت: '+fmt(rate)+' '+RL()+' در ساعت':'';hint.hidden=!(rate>0);}}
function hourlyRateInput(e){delete e.dataset.originalRate;delete e.dataset.originalDisplay;e.value=e.value?fmtN(num(e.value)):'';hourlyRatePreview(e);}
const rateRow=(p,v,required=S.me?.role==='owner')=>`<div class="srow"><span class="k">نرخ ساعتی (${RL()}) ${required?'*':'(اختیاری)'}</span><input id="${p}_hr" ${required?'required':''} inputmode="numeric" dir="ltr" placeholder="${required?'الزامی':'اختیاری'}" value="${v?fmtN(dvr(v)):''}" data-original-rate="${v||''}" data-original-display="${v?fmtN(dvr(v)):''}" oninput="hourlyRateInput(this)"></div><p class="mu" id="${p}_hr_preview" aria-live="polite" style="margin:4px 12px;font-size:12px" ${v?'':'hidden'}>${v?'نرخ قابل ثبت: '+fmt(v)+' '+RL()+' در ساعت':''}</p>`;
const rateVal=p=>hourlyRateField($('#'+p+'_hr'))||0;
const rateFail=e=>/Could not find the function|PGRST202|hourly_rate/.test((e.message||'')+(e.code||''))?msg('ابتدا فایل SQL مربوط به نرخ ساعتی (pharmacy_rate.sql) را در Supabase اجرا کنید',1):fail(e);
const rpcFail=e=>/Could not find the function|PGRST202/.test((e.message||'')+(e.code||''))?msg('ابتدا فایل SQL مربوط به این بخش (pharmacy_address_v2.sql) را در Supabase اجرا کنید',1):fail(e);
function editPh(id){const x=S.ms.find(m=>m.pharmacy_id==id);if(!x)return;S.epk=x.pharmacies.kind||'daily';
 openSheet('ویرایش داروخانه',`<div class="gc"><div class="srow"><span class="k">نام</span><input id="ep_n" value="${esc(x.pharmacies.name)}"></div>
 ${KROW(S.epk,'epKind')}${locRows('ep',x.pharmacies)}${rateRow('ep',x.pharmacies.base_hourly_rate||x.pharmacies.hourly_rate,!!x.pharmacies.owner_id)}</div>${colBlock(id,phCol(id),'setPhCol')}${hoursFields(x.pharmacies.pharmacy_hours?.weekly||{},S.epk,!!x.pharmacies.owner_id)}${pharmacyNoteField('phase1_note',S.privateNotes?.[id]||'')}
 ${x.pharmacies.owner_id===S.me.id&&hasDatedSettings(id)?`<button class="wide" type="button" onclick="editDatedRate('${id}')">تنظیم نرخ از تاریخ مشخص</button>`:''}
 <button class="wide shw2" onclick="shareTxt('${id}')"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg><span>اشتراک‌گذاری آدرس</span></button>
 <button class="p wide" style="margin-top:8px" id="phase1_save" onclick="phase1SavePh('ep','${id}')">ذخیره</button><button class="d wide" style="margin-top:8px" onclick="delPh('${id}')">حذف داروخانه</button>
 <p class="mu" style="font-size:12px;margin:10px 6px 0">حذف فقط وقتی ممکن است که شیفت یا پرداختی ثبت نشده باشد. در غیر این صورت، داروخانه را از کارت همکاری‌ها بایگانی کنید.</p>`)}
async function savePhN(id){return phase1SavePh('ep',id)}
const workingDayNames=['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه'];
function editWorkingHours(id){
 const p=membershipPh(id);if(p?.owner_id!==S.me.id)return;
 const weekly=p.pharmacy_hours?.weekly;
 if(p.kind==='24h')return msg('داروخانه شبانه‌روزی است');
 openSheet('ساعات کاری داروخانه',hoursFields(weekly||{},p.kind,true)+`<button type="button" class="p wide" onclick="saveWorkingHours('${id}',this)">ذخیره ساعات کاری</button>`);
}
async function saveWorkingHours(id,button){
 const payload=getPhase1Hours('daily');if(!payload)return msg('ساعات فعالیت را تکمیل و تغییرات را اعمال کنید',1);
 button.disabled=true;try{const r=await sb.rpc('set_pharmacy_hours',{p_pharmacy:id,p_weekly:payload});if(r.error)return fail(r.error);closeSheet(1);await loadMs();home();msg('ساعات کاری ذخیره شد');}catch(e){fail(e)}finally{button.disabled=false}
}
async function editDatedRate(id){
 if(membershipPh(id)?.owner_id!==S.me.id)return;
 const result=await sb.from('memberships').select('id,user_id,membership_rate_periods(effective_on,hourly_rate)').eq('pharmacy_id',id).eq('role','pharmacist').is('ended_at',null);
 if(result.error)return fail(result.error);
 const members=result.data||[];if(!members.length)return msg('ابتدا مسئول فنی را به داروخانه متصل کنید',1);
 const profiles=await sb.from('profiles').select('id,full_name').in('id',members.map(m=>m.user_id));
 if(profiles.error)return fail(profiles.error);
 const names=new Map(profiles.data.map(p=>[p.id,p.full_name]));
 openSheet('نرخ توافقی همکاری',`<div class="gc"><label class="srow">مسئول فنی <select id="dated_rate_member">${members.map(m=>`<option value="${esc(m.id)}">${esc(names.get(m.user_id)||'مسئول فنی')}</option>`).join('')}</select></label>
 <label class="srow">تاریخ شروع <input id="dated_rate_day" type="date" min="${tehranMinute().slice(0,10)}" value="${tehranMinute().slice(0,10)}"></label>
 <label class="srow">نرخ ساعتی (${RL()}) <input id="dated_rate_value" inputmode="numeric" dir="ltr" oninput="hourlyRateInput(this)"></label><p id="dated_rate_value_preview" class="mu" aria-live="polite" style="margin:4px 12px;font-size:12px" hidden></p>
 <div id="dated_rate_history"></div><p class="mu">تا تأیید مسئول فنی، نرخ فعلی حفظ می‌شود. پیشنهاد تا پایان روز شروع معتبر است و فقط روی نوبت‌های آینده اثر دارد. پیشنهاد تازه برای همان تاریخ جایگزین پیشنهاد قبلی می‌شود.</p>
 <button type="button" class="p wide" onclick="saveDatedRate('${id}',this)">ارسال پیشنهاد نرخ</button></div>`);
 const update=()=>{const m=members.find(m=>m.id===$('#dated_rate_member').value);const rates=m?.membership_rate_periods||[],day=$('#dated_rate_day').value;const rate=workingRules?.rateEffectiveOn(rates,day,0)||0;setHourlyRateField($('#dated_rate_value'),rate);
 $('#dated_rate_history').innerHTML=[...rates].sort((a,b)=>b.effective_on.localeCompare(a.effective_on)).map(r=>`<div class="srow">${esc(rateDateLabel(r.effective_on))} <b>${fmt(Number(r.hourly_rate))} ${RL()}</b></div>`).join('');};
 $('#dated_rate_member').onchange=update;$('#dated_rate_day').onchange=update;update();
}
async function saveDatedRate(id,button){
 const day=$('#dated_rate_day').value,rate=hourlyRateField($('#dated_rate_value')),member=$('#dated_rate_member').value;
 if(!member||!day||!Number.isSafeInteger(rate)||rate<1||rate>1000000000000)return msg('تاریخ و نرخ معتبر وارد کنید',1);
 button.disabled=true;
 try{const r=await sb.rpc('propose_membership_rate',{p_membership:member,p_day:day,p_rate:rate});if(r.error)return fail(r.error);closeSheet(1);await loadNt();home();msg('پیشنهاد برای مسئول فنی ارسال شد');}catch(e){fail(e)}finally{button.disabled=false}
}
function delPh(id){askYes('حذف داروخانه','این داروخانه برای همیشه حذف شود؟ این کار برگشت ندارد.','حذف',async()=>{
 const r=await sb.rpc('delete_pharmacy',{p_pharmacy:String(id)});if(r.error)return rpcFail(r.error);await loadMs();home();msg('داروخانه حذف شد')})}


// ---------- sliding highlight: sized and moved to the selected label (switches + bottom nav) ----------
function segPlace(sg,inst){if(!sg)return;const ind=sg.querySelector(':scope>.ind'),b=sg.querySelector(':scope>button.on');if(!ind||!b)return;const w=b.offsetWidth;if(!w)return;
 const quick=inst||!ind._set;if(quick)ind.style.transition='none';
 ind.style.width=w+'px';ind.style.transform=`translateX(${b.offsetLeft}px)`;
 if(quick){void ind.offsetWidth;ind.style.transition=''}
 ind._set=1;
 const mx=sg.scrollWidth-sg.clientWidth;if(mx>2){const rtl=getComputedStyle(sg).direction=='rtl';let t=b.offsetLeft+w/2-sg.clientWidth/2;t=rtl?Math.max(-mx,Math.min(0,t)):Math.max(0,Math.min(mx,t));sg.scrollTo({left:t,behavior:quick?'auto':'smooth'})}}
let _navPrev=null;
function navSet(n,i){n.querySelectorAll(':scope>button').forEach((b,k)=>b.classList.toggle('on',k==i));navPlace(n)}
function dragSet(el,i){el.classList.contains('nav')?navSet(el,i):segSet(el,i)}
function navPlace(nav,inst){if(!nav)return;const b=nav.querySelector(':scope>button.on');let ind=nav.querySelector(':scope>.nind');
 if(!b){if(ind)ind.style.opacity=0;return}
 const w=b.offsetWidth;if(!w)return;
 if(!ind){ind=document.createElement('span');ind.className='nind';nav.insertBefore(ind,nav.firstChild)}
 ind.style.opacity=1;ind.style.top=b.offsetTop+'px';ind.style.height=b.offsetHeight+'px';ind.style.borderRadius='99px';
 if(!ind._set){ind.style.transition='none';ind.style.width=(_navPrev?_navPrev.w:w)+'px';ind.style.transform=`translateX(${_navPrev?_navPrev.l:b.offsetLeft}px)`;void ind.offsetWidth;ind.style.transition=''}
 else if(inst){ind.style.transition='none'}
 ind.style.width=w+'px';ind.style.transform=`translateX(${b.offsetLeft}px)`;
 if(inst&&ind._set){void ind.offsetWidth;ind.style.transition=''}
 ind._set=1;_navPrev={l:b.offsetLeft,w}}
(function(){const ro=new ResizeObserver(es=>es.forEach(e=>{const t=e.target,k=t.offsetWidth+'x'+t.offsetHeight;if(t._k===k)return;t._k=k;if(t.classList.contains('seg'))segPlace(t,true);else if(t.classList.contains('nav'))navPlace(t,true)}));
 const scan=force=>{document.querySelectorAll('.seg').forEach(sg=>{const i=sg.querySelector(':scope>.ind');if(i&&(force||!i._set))segPlace(sg,true);if(sg._k===undefined)sg._k=sg.offsetWidth+'x'+sg.offsetHeight;ro.observe(sg)});
  document.querySelectorAll('.nav').forEach(n=>{const i=n.querySelector(':scope>.nind');if(force||!i||!i._set)navPlace(n,!!force);if(n._k===undefined)n._k=n.offsetWidth+'x'+n.offsetHeight;ro.observe(n)})};
 new MutationObserver(()=>scan(false)).observe(document.body,{childList:true,subtree:true});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>scan(true));
 window.addEventListener('resize',()=>scan(true));scan(false)})();

const IRC=Object.fromEntries(Object.entries({
'آذربایجان شرقی':'تبریز،مراغه،مرند،میانه،اهر،بناب،سراب،شبستر،هادی‌شهر،آذرشهر،اسکو،ملکان،بستان‌آباد،هشترود،جلفا،ورزقان،عجب‌شیر،کلیبر',
'آذربایجان غربی':'ارومیه،خوی،میاندوآب،بوکان،مهاباد،سلماس،پیرانشهر،نقده،تکاب،شاهین‌دژ،ماکو،اشنویه،سردشت،چالدران،پلدشت',
'اردبیل':'اردبیل،پارس‌آباد،مشگین‌شهر،خلخال،گرمی،بیله‌سوار،نمین،نیر،کوثر',
'اصفهان':'اصفهان،کاشان،خمینی‌شهر،نجف‌آباد،شاهین‌شهر،شهرضا،فولادشهر،زرین‌شهر،مبارکه،گلپایگان،فلاورجان،نطنز،آران و بیدگل،خوانسار،سمیرم،نائین،اردستان،داران،چادگان،دهاقان،تیران،زواره،بوئین و میاندشت',
'البرز':'کرج،فردیس،نظرآباد،اشتهارد،ساوجبلاغ،طالقان،کمال‌شهر،محمدشهر،مشکین‌دشت،هشتگرد،چهارباغ',
'ایلام':'ایلام،دهلران،آبدانان،ایوان،مهران،دره‌شهر،سرابله،چوار',
'بوشهر':'بوشهر،برازجان،کنگان،گناوه،دیر،جم،خورموج،دیلم،عسلویه،بندر ریگ',
'تهران':'تهران،شهریار،اسلامشهر،ری،ورامین،پاکدشت،قدس،ملارد،رباط‌کریم،بهارستان،پردیس،قرچک،دماوند،فیروزکوه،پیشوا،نسیم‌شهر،صالح‌آباد،پرند،باغستان،لواسان،اندیشه،صباشهر،چهاردانگه،وحیدیه،کهریزک',
'چهارمحال و بختیاری':'شهرکرد،بروجن،فارسان،لردگان،سامان،فرادنبه،اردل،کیار،جونقان',
'خراسان جنوبی':'بیرجند،قائن،فردوس،طبس،نهبندان،سرایان،بشرویه،سربیشه،درمیان',
'خراسان رضوی':'مشهد،نیشابور،سبزوار،تربت حیدریه،قوچان،کاشمر،تربت جام،گناباد،چناران،سرخس،بردسکن،تایباد،درگز،خواف،فریمان،طرقبه،شاندیز،رشتخوار،کلات،مه‌ولات',
'خراسان شمالی':'بجنورد،شیروان،اسفراین،جاجرم،آشخانه،فاروج،گرمه،راز و جرگلان',
'خوزستان':'اهواز،آبادان،خرمشهر،دزفول،ماهشهر،بندر امام خمینی،اندیمشک،بهبهان،شوشتر،ایذه،مسجدسلیمان،شادگان،رامهرمز،شوش،سوسنگرد،دهدز،لالی،باغ‌ملک،هندیجان،رامشیر،هویزه،گتوند،حمیدیه',
'زنجان':'زنجان،ابهر،خرمدره،قیدار،ماه‌نشان،خدابنده،طارم،سلطانیه',
'سمنان':'سمنان،شاهرود،دامغان،گرمسار،مهدی‌شهر،ایوانکی،میامی،سرخه',
'سیستان و بلوچستان':'زاهدان،چابهار،زابل،ایرانشهر،سراوان،خاش،کنارک،سرباز،نیک‌شهر،میرجاوه،زهک،راسک،کنارک',
'فارس':'شیراز،مرودشت،جهرم،فسا،کازرون،لار،داراب،آباده،فیروزآباد،اقلید،نی‌ریز،استهبان،سپیدان،سروستان،صدرا،زرقان،ممسنی،لامرد،مهر،بوانات',
'قزوین':'قزوین،تاکستان،بوئین‌زهرا،آبیک،محمدیه،الوند،آوج،بیدستان،اقبالیه',
'قم':'قم،کهک،جعفریه،سلفچگان',
'کردستان':'سنندج،سقز،بانه،مریوان،قروه،بیجار،کامیاران،دیواندره،دهگلان،سروآباد',
'کرمان':'کرمان،رفسنجان،سیرجان،بم،جیرفت،زرند،بردسیر،کهنوج،شهربابک،راور،بافت،عنبرآباد،قلعه‌گنج،منوجان،رودبار جنوب،انار،ریگان،فهرج',
'کرمانشاه':'کرمانشاه،اسلام‌آباد غرب،سنقر،هرسین،کنگاور،صحنه،جوانرود،پاوه،قصر شیرین،سرپل ذهاب،گیلانغرب،روانسر،ثلاث باباجانی،دالاهو',
'کهگیلویه و بویراحمد':'یاسوج،دهدشت،گچساران،دوگنبدان،سی‌سخت،لنده،چرام،لیکک',
'گلستان':'گرگان،گنبد کاووس،علی‌آباد کتول،آق‌قلا،بندر ترکمن،آزادشهر،کردکوی،مینودشت،رامیان،گالیکش،کلاله،بندر گز،مراوه‌تپه،گمیشان',
'گیلان':'رشت،بندر انزلی،لاهیجان،لنگرود،آستارا،تالش،رودسر،آستانه اشرفیه،صومعه‌سرا،فومن،رودبار،ماسال،سیاهکل،شفت،املش،رضوانشهر',
'لرستان':'خرم‌آباد،بروجرد،دورود،الیگودرز،ازنا،کوهدشت،نورآباد،الشتر،پلدختر،سپیددشت،چگنی،رومشکان',
'مازندران':'ساری،بابل،آمل،قائم‌شهر،بابلسر،تنکابن،نوشهر،چالوس،بهشهر،نکا،محمودآباد،رامسر،فریدون‌کنار،جویبار،گلوگاه،سوادکوه،عباس‌آباد،کلاردشت،نور،سرخرود،میاندورود',
'مرکزی':'اراک،ساوه،خمین،محلات،دلیجان،شازند،آشتیان،تفرش،زرندیه،کمیجان،خنداب،فراهان',
'هرمزگان':'بندرعباس،میناب،بندر لنگه،قشم،رودان،حاجی‌آباد،جاسک،پارسیان،بستک،کیش،بندر خمیر،سیریک،ابوموسی،بشاگرد',
'همدان':'همدان،ملایر،نهاوند،تویسرکان،اسدآباد،کبودرآهنگ،رزن،بهار،فامنین،دمق،لالجین',
'یزد':'یزد،میبد،اردکان،ابرکوه،مهریز،بافق،اشکذر،تفت،مروست،هرات،خاتم،بهاباد،زارچ'
}).map(([k,v])=>[k,[...new Set(v.split('،'))]]));

function locRows(p,o){o=o||{};const h=(i,v)=>`<input type="hidden" id="${p}_${i}" value="${esc(v==null?'':v)}">`;
 return h('pr',o.province)+h('c',o.city)+h('la',o.lat)+h('ln',o.lng)+
 `<div class="srow tap" onclick="pickProv('${p}')"><span class="k">استان</span><b class="v" id="${p}_pv" style="direction:rtl">${esc(o.province||'انتخاب')}</b></div>
 <div class="srow tap" onclick="pickCity('${p}')"><span class="k">شهر</span><b class="v" id="${p}_cv" style="direction:rtl">${esc(o.city||'انتخاب')}</b></div>
 <div class="srow"><span class="k">آدرس</span><input id="${p}_a" value="${esc(o.address||'')}"></div>
 <div class="srow"><span class="k">تلفن</span><input id="${p}_t" type="tel" inputmode="numeric" dir="ltr" value="${esc(o.phone||'')}"></div>
 <div class="srow tap" onclick="pickMap('${p}')"><span class="k">موقعیت روی نقشه</span><b class="v" id="${p}_mv" style="direction:rtl">${o.lat!=null&&o.lng!=null?'ثبت شد ✓':'انتخاب'}</b></div>`}
function locVals(p){const g=k=>($('#'+p+'_'+k).value||'').trim(),t=fa(g('t')).replace(/[\s-]/g,'');
 if(t&&!/^0\d{9,10}$/.test(t)){msg('شماره تلفن معتبر نیست (مثلاً ۰۲۱۲۲۳۳۴۴۵۵)',1);return null}
 return{p_province:g('pr'),p_city:g('c'),p_address:g('a'),p_lat:g('la')===''?null:+g('la'),p_lng:g('ln')===''?null:+g('ln'),p_phone:t}}
function srchSheet(title,items,cb,custom){
 const nz=x=>fa(String(x)).replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\s]/g,'').toLowerCase();
 openSheet(title,`<div class="gc"><div class="srow"><span class="k">جستجو</span><input id="sq" autocomplete="off"></div></div><div class="gc" id="sl" style="padding:0 16px"></div>`,2);
 const draw=()=>{const raw=$('#sq').value.trim(),q=nz(raw),f=items.filter(x=>!q||nz(x).includes(q));
  $('#sl').innerHTML=f.map(x=>`<div class="srow tap" data-v="${esc(x)}"><b class="v" style="direction:rtl;font-weight:500">${esc(x)}</b></div>`).join('')+(custom&&q&&!items.some(x=>nz(x)==q)?`<div class="srow tap" data-v="${esc(raw.slice(0,60))}"><b class="v" style="direction:rtl;color:var(--pr)">افزودن «${esc(raw.slice(0,60))}»</b></div>`:'')||'<p class="mu" style="padding:14px 0;margin:0">موردی پیدا نشد</p>'};
 draw();$('#sq').oninput=draw;
 $('#sl').onclick=e=>{const r=e.target.closest('.srow[data-v]');if(!r)return;closeSheet(2);cb(r.dataset.v)};
 setTimeout(()=>$('#sq')&&$('#sq').focus(),380)}
function pickProv(p){srchSheet('انتخاب استان',Object.keys(IRC),v=>{if($('#'+p+'_pr').value!=v){$('#'+p+'_pr').value=v;$('#'+p+'_c').value='';$('#'+p+'_cv').textContent='انتخاب'}$('#'+p+'_pv').textContent=v})}
function pickCity(p){const pr=$('#'+p+'_pr').value;if(!pr)return msg('اول استان را انتخاب کنید',1);
 srchSheet('انتخاب شهر',IRC[pr]||[],v=>{$('#'+p+'_c').value=v;$('#'+p+'_cv').textContent=v},1)}
const NKEY='web.c66a9c0f610b4d1cbf098a6d378175c8';let NSH=false;
const loadJs=u=>new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=u;sc.onload=ok;sc.onerror=()=>no(new Error('load'));document.head.appendChild(sc)}),
 loadCss=u=>{const l=document.createElement('link');l.rel='stylesheet';l.href=u;document.head.appendChild(l)};
async function loadLeaflet(){if(window.L&&window.L.map)return;
 try{loadCss('https://static.neshan.org/sdk/leaflet/1.4.0/leaflet.css');await loadJs('https://static.neshan.org/sdk/leaflet/1.4.0/leaflet.js');NSH=true}
 catch(e){loadCss('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css');
  try{await loadJs('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js')}catch(e2){throw new Error('نقشه بارگذاری نشد؛ اینترنت را بررسی کنید')}}}
let MP={};
async function mapGo(q,z){try{const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=fa&countrycodes=ir&q='+encodeURIComponent(q)),d=await r.json();
 if(!d.length)return false;if(MP.map)MP.map.setView([+d[0].lat,+d[0].lon],z);return true}catch(e){return false}}
async function mapFind(){const q=($('#mq').value||'').trim();if(!q)return;const ok=await mapGo([q,MP.c,MP.pr].filter(Boolean).join('، '),16);if(!ok)msg('جایی پیدا نشد؛ عبارت دیگری را امتحان کنید',1)}
function mapMe(){if(!navigator.geolocation)return msg('مرورگر موقعیت‌یابی ندارد',1);
 navigator.geolocation.getCurrentPosition(q=>{if(MP.map)MP.map.setView([q.coords.latitude,q.coords.longitude],17)},()=>msg('دسترسی به موقعیت داده نشد',1),{enableHighAccuracy:true,timeout:10000})}
async function pickMap(p){try{await loadLeaflet()}catch(e){return fail(e)}
 const la=parseFloat($('#'+p+'_la').value),ln=parseFloat($('#'+p+'_ln').value),has=isFinite(la)&&isFinite(ln),pr=$('#'+p+'_pr').value,c=$('#'+p+'_c').value;
 openSheet('انتخاب موقعیت',`<div style="position:relative;border-radius:20px;overflow:hidden;margin-bottom:12px"><div id="mp" dir="ltr" style="height:52vh;background:var(--cd)"></div><div class="mpin"></div>
 <div class="mps"><input id="mq" placeholder="جستجوی محله یا خیابان" onkeydown="if(event.key=='Enter')mapFind()"><button onclick="mapFind()">جستجو</button></div>
 <button class="mloc" onclick="mapMe()">موقعیت من</button></div>
 <p class="mu" style="margin:0 6px 10px;font-size:13px;text-align:center">نقشه را حرکت بدهید تا سنجاق روی محل داروخانه قرار بگیرد.</p>
 <button class="p wide" id="mok">تأیید موقعیت</button>`,2);
 setTimeout(()=>{if(!$('#mp'))return;const ctr=has?[la,ln]:[32.4,53.7],zm=has?17:5,
   m=NSH?new L.Map('mp',{key:NKEY,maptype:isDark()?'standard-night':'standard-day',poi:true,traffic:false,zoomControl:false,center:ctr,zoom:zm}):L.map('mp',{zoomControl:false}).setView(ctr,zm);
  if(!NSH)L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{subdomains:'abcd',maxZoom:19,attribution:'© OpenStreetMap © CARTO'}).addTo(m);
  L.control.zoom({position:'bottomright'}).addTo(m);
  MP={map:m,pr,c};m.invalidateSize();
  if(!has&&(c||pr))mapGo([c,pr].filter(Boolean).join('، '),c?12:8);
  $('#mok').onclick=()=>{const k=m.getCenter();$('#'+p+'_la').value=k.lat.toFixed(6);$('#'+p+'_ln').value=k.lng.toFixed(6);const b=$('#'+p+'_mv');if(b)b.textContent='ثبت شد ✓';closeSheet(2)}},420)}
function shareTxt(pid,sid){const x=S.ms.find(m=>m.pharmacy_id==pid),p=x&&x.pharmacies;if(!p)return;
 const lv=!!($('#ep_a')&&$('#ep_n')),v=(k,f)=>lv?($('#ep_'+k).value||'').trim():(p[f]==null?'':String(p[f])),T=['داروخانه '+(lv?$('#ep_n').value.trim():p.name)],
 pr=v('pr','province'),c=v('c','city'),a=v('a','address'),t=v('t','phone'),la=v('la','lat'),ln=v('ln','lng'),s=sid&&(S.shifts.find(y=>y.id==sid)||(S.plan||[]).find(y=>y.id==sid)),ad=[pr,c==pr?'':c,a].filter(Boolean).join('، ');
 if(ad)T.push('آدرس: '+ad);if(t)T.push('تلفن: '+t);if(la&&ln)T.push('موقعیت روی نقشه: https://www.google.com/maps?q='+la+','+ln);
 if(T.length<2)return msg('آدرس این داروخانه هنوز ثبت نشده؛ از «داروخانه‌های من» ثبتش کنید',1);
 if(s)T.push('','شیفت: '+jd(s.shift_date)+' · ساعت '+s.start_time+' تا '+s.end_time);
 const txt=T.join('\n'),cp=()=>{const z=document.createElement('textarea');z.value=txt;document.body.appendChild(z);z.select();try{document.execCommand('copy');msg('متن کپی شد ✓')}catch(e){msg('کپی نشد',1)}z.remove()};
 if(navigator.share)navigator.share({text:txt}).catch(e=>{if(e&&e.name!='AbortError')cp()});else cp()}
document.addEventListener('keydown',e=>{if(e.key!='Escape')return;for(const l of [3,2,1]){if($('#sh'+l)){closeSheet(l);return}}if($('#pa')&&!$('#pa').hidden)closePrint()});
function askWhy(title,ok,cb){openSheet(title,`<div class="gc"><div class="srow"><span class="k">دلیل</span><input id="why" placeholder="دلیل را بنویسید"></div></div><button class="p wide" id="why_ok">${ok}</button>`,3);setTimeout(()=>{const x=$('#why');x&&x.focus()},380);$('#why_ok').onclick=()=>{const v=$('#why').value.trim();if(!v)return msg('دلیل را بنویسید',1);closeSheet(3);cb(v)}}
function askYes(title,text,ok,cb){openSheet(title,`<p class="mu" style="margin:0 6px 14px;line-height:1.9">${text}</p><button class="p wide" id="yn_ok">${ok}</button>`,3);$('#yn_ok').onclick=()=>{closeSheet(3);cb()}}

// ---------- تسویهٔ شیفت‌ها در داروخانهٔ شخصی ----------
function stOpen(){const m=curM();return !!(curP()&&!curP().owner_id&&m&&!m.ended_at)}
function stList(){return S.shifts.filter(s=>s.status=='confirmed'&&s.pharmacist_id==S.me.id&&rem(s)>0).sort((a,b)=>a.shift_gdate<b.shift_gdate?-1:a.shift_gdate>b.shift_gdate?1:(a.start_time<b.start_time?-1:1))}
function stRow(){const n=stOpen()?stList().length:0;if(!n)return '';
 return `<div class="srow tap add" onclick="openSettle()"><span class="plus"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><b>انتخاب برای تسویه</b><small class="mu" style="margin-inline-start:auto">${pn(n)} شیفت</small></div>`}
function stToday(){const t=tj(),g=j2g(t[0],t[1],t[2]);return{j:`${t[0]}/${pad(t[1])}/${pad(t[2])}`,g:`${g[0]}-${pad(g[1])}-${pad(g[2])}`}}
async function stRun(items,d,note){
 const r=await sb.rpc('create_payment',{p_pharmacy:S.cur,p_pharmacist:S.me.id,p_date:d.j,p_gdate:d.g,p_items:items,p_note:note||''});
 if(r.error){fail(r.error);return false}
 let id=r.data;if(id&&typeof id=='object')id=Array.isArray(id)?(id[0]&&(id[0].id||id[0])):(id.id||id.payment_id||null);
 const q=id&&typeof id!='object'
  ?await sb.from('payments').select('id,status').eq('id',id).limit(1)
  :await sb.from('payments').select('id,status').eq('pharmacy_id',S.cur).eq('created_by',S.me.id).eq('status','pending').order('created_at',{ascending:false}).limit(1);
 const p=q.data&&q.data[0];
 if(p&&p.status=='pending'){
  const c=await sb.rpc('confirm_payment',{p_id:p.id});
  if(c.error){await sb.rpc('void_payment',{p_id:p.id,p_reason:'تأیید خودکار انجام نشد'});await loadShifts();home();
   msg('تأیید خودکار پرداخت انجام نشد. وضعیت پرداخت را در برنامه بررسی کنید. اگر مشکل ادامه داشت با پشتیبانی تماس بگیرید.',1);return false}}
 await loadShifts();
 const bad=items.filter(x=>{const s=S.shifts.find(y=>y.id==x.shift_id);return !s||bal(s).paid_confirmed<s.amount});
 if(bad.length){home();msg('پرداخت ثبت شد، اما همهٔ شیفت‌ها تسویه نشدند. صفحه را به‌روز کنید و وضعیت شیفت‌ها را بررسی کنید.',1);return false}
 return true}
function settleOne(id){const s=S.shifts.find(x=>x.id==id);if(!s)return;
 askYes('تسویهٔ شیفت',`شیفت ${jd(s.shift_date)} به مبلغ <b>${fmt(rem(s))} ${RL()}</b> با تاریخ واریز امروز تسویه شود؟`,'تسویه شد',async()=>{
  if(await stRun([{shift_id:s.id,amount:rem(s)}],stToday(),'تسویه'))quick('شیفت تسویه شد')})}
function openSettle(){S.stSel=new Set();S.stAmt='';S.stDt=null;S.stStep=1;openSheet('انتخاب برای تسویه',stStep1());stSync()}
function stGo(n){const w=$('#sh1');if(!w)return;S.stStep=n;w.querySelector('.sht').textContent=n==1?'انتخاب برای تسویه':'تأیید تسویه';
 w.querySelector('.shc').innerHTML=n==1?stStep1():stStep2();const p=w.querySelector('.shp');if(p)p.scrollTop=0;
 if(n==2&&S.stDt){const s=document.querySelectorAll('#st_d select');S.stDt.forEach((v,i)=>{if(s[i])s[i].value=v});const b=document.querySelector('#st_d .dbtn');if(b)b.textContent=dTx(S.stDt[0],S.stDt[1],S.stDt[2])}
 stSync()}
function stNext(){if(!(S.stSel&&S.stSel.size))return msg('هیچ شیفتی انتخاب نشده',1);stGo(2)}
function stBack(){const s=document.querySelectorAll('#st_d select');if(s.length==3)S.stDt=[...s].map(x=>+x.value);stGo(1)}
function stStep1(){const L=stList();
 if(!L.length)return '<p class="mu" style="margin:0 6px 14px;line-height:1.9">شیفت تأییدشدهٔ تسویه‌نشده‌ای نیست.</p>';
 return `<p class="mu" style="margin:0 6px 10px;line-height:1.9">شیفت‌هایی را که پولشان واریز شده تیک بزن، بعد «ادامه» را بزن. هر شیفت با مبلغ کامل خودش تسویه می‌شود.</p>
 <div style="margin:0 0 10px"><button type="button" id="st_all" onclick="stAll()" style="padding:5px 14px">انتخاب همه</button></div>
 <div id="st_rows">${L.map(s=>`<div class="sr stk" data-id="${s.id}" onclick="stTog('${s.id}')"><div class="stl"><i class="stc"></i><div><b>${jd(s.shift_date)}</b><small><bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> · ${fh(s.hours)}</small></div></div><div class="am"><b>${fmt(rem(s))}</b><span class="un">${RL()}</span></div></div>`).join('')}</div>
 <div class="stbar"><div class="sts" id="st_s"></div><button class="p wide" id="st_nx" onclick="stNext()">ادامه</button></div>`}
function stStep2(){const sel=S.stSel||new Set(),P=stList().filter(s=>sel.has(String(s.id))),t=P.reduce((a,s)=>a+rem(s),0),n=P.length;
 const ds=P.map(s=>s.shift_date).sort(),rng=n>1?`${jd(ds[0])} تا ${jd(ds[n-1])}`:(n?jd(ds[0]):'');
 return `<button type="button" class="stbk" onclick="stBack()"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>بازگشت و تغییر شیفت‌ها</button>
 <div class="gc" style="padding:14px 16px;margin-top:10px"><div class="mu" style="font-size:13px">جمع مبلغ تسویه</div><div style="font-size:24px;font-weight:800;margin:4px 0">${fmt(t)} <span class="mu" style="font-size:14px;font-weight:500">${RL()}</span></div><small class="mu">${pn(n)} شیفت${rng?' · '+rng:''}</small></div>
 <div class="gt">تاریخ واریز</div>
 <div class="gc" style="padding:12px 16px"><p class="mu" style="margin:0 0 10px;font-size:12.5px;line-height:1.9">تاریخی را انتخاب کن که پول به حسابت نشسته. اگر همین امروز گرفتی، همان امروز را نگه دار. این تاریخ در گزارش پرداخت‌هایت ثبت می‌شود.</p><div class="fm"><label>تاریخ واریز${dsel('st_d')}</label></div></div>
 <div class="gt">مقایسه با واریزی (اختیاری)</div>
 <div class="gc" style="padding:12px 16px"><p class="mu" style="margin:0 0 10px;font-size:12.5px;line-height:1.9">اگر مبلغ واریزشده را بزنی، با جمع بالا مقایسه می‌شود تا مطمئن شوی شیفت‌ها درست انتخاب شده‌اند. این عدد ذخیره نمی‌شود.</p><div class="fm"><label>مبلغ واریزی (${RL()})<input id="st_a" inputmode="numeric" value="${esc(S.stAmt||'')}" oninput="this.value=nm(this.value);S.stAmt=this.value;stSync()"></label></div><div id="st_s" style="margin-top:8px;line-height:1.9"></div></div>
 <div class="stbar"><button class="p wide" id="st_ok" onclick="stSave()">تسویه شد</button></div>`}
function stTog(id){id=String(id);const s=S.stSel;if(!s)return;s.has(id)?s.delete(id):s.add(id);stSync()}
function stAll(){const L=stList(),s=S.stSel;if(!s)return;if(L.length&&L.every(x=>s.has(String(x.id))))s.clear();else L.forEach(x=>s.add(String(x.id)));stSync()}
function stSync(){const L=stList(),sel=S.stSel||new Set(),P=L.filter(s=>sel.has(String(s.id))),t=P.reduce((a,s)=>a+rem(s),0),n=P.length,e=$('#st_s');
 if(S.stStep==1){
  document.querySelectorAll('#st_rows .stk').forEach(x=>x.classList.toggle('on',sel.has(x.dataset.id)));
  const ab=$('#st_all');if(ab)ab.textContent=L.length&&n==L.length?'برداشتن همه':'انتخاب همه';
  if(e)e.innerHTML=n?`انتخاب‌شده: <b>${pn(n)} شیفت</b> — جمع <b>${fmt(t)} ${RL()}</b>`:'شیفتی انتخاب نشده';
  const nx=$('#st_nx');if(nx)nx.disabled=!n;return}
 let h='';const a=$('#st_a');
 if(a&&a.value&&n){const d=nI(a.value)-t;h=Math.abs(d)<K()?`<span style="color:var(--ok)">با جمع شیفت‌ها برابر است</span>`:`<span style="color:var(--wa)">اختلاف با جمع شیفت‌ها: ${fmt(Math.abs(d))} ${RL()} (واریزی ${d>0?'بیشتر':'کمتر'} است)</span>`}
 if(e)e.innerHTML=h}
async function stSave(){const b=$('#st_ok');if(!b||b.disabled)return;const L=stList().filter(s=>(S.stSel||new Set()).has(String(s.id)));
 if(!L.length)return msg('هیچ شیفتی انتخاب نشده',1);
 b.disabled=true;
 const ok=await stRun(L.map(s=>({shift_id:s.id,amount:rem(s)})),rd('st_d'),'تسویه');
 if(ok)quick(`${pn(L.length)} شیفت تسویه شد`);else b.disabled=false}

/* ===== دکمهٔ عقب گوشی و سوایپ عقب: هر لایهٔ باز یک ورودی در تاریخچه ===== */
const H={d:0,pending:null};
function hLayers(){const L=[];if(typeof S=='undefined'||!S||!S.me)return L;
 if(S.pg&&S.pg!='home')L.push('pg');if(S.pg=='pf'&&S.pfp)L.push('pfp');
 const pa=document.getElementById('pa');if(pa&&!pa.hidden)L.push('pa');
 for(const l of [1,2,3]){const w=document.getElementById('sh'+l);if(w&&!w.dataset.cl)L.push('sh'+l)}return L}
function hClose(){const L=hLayers(),t=L[L.length-1];
 if(t&&t.startsWith('sh'))closeSheet(+t.slice(2));
 else if(t=='pa')closePrint();
 else if(t=='pfp'){if(S.pfp=='nt'){S.pfp=null;S.pg='home'}else S.pfp=null;home();window.scrollTo(0,0)}
 else if(t=='pg'){S.pfp=null;S.pg='home';home();window.scrollTo(0,0)}}
function hsync(){
 // Wait for the active entry to change before pushing a newly opened layer.
 if(H.pending!==null)return;
 const d=hLayers().length;
 if(d>H.d){for(let k=H.d+1;k<=d;k++)history.pushState({i:k},'');H.d=d}
 else if(d<H.d){H.pending=d;history.go(d-H.d)}
}
let _hT=0;function hSched(){clearTimeout(_hT);_hT=setTimeout(hsync,0)}
addEventListener('popstate',e=>{
 const i=(e.state&&e.state.i)||0;
 const reachedPending=H.pending===i;
 H.pending=null;
 if(!reachedPending&&i<H.d){
  let n=6;while(hLayers().length>i&&n-->0)hClose();
 }
 H.d=i;hSched()});
{const _os=openSheet;openSheet=function(){const w=_os.apply(this,arguments);hSched();return w};
 const _cs=closeSheet;closeSheet=function(lv,now){const w=document.getElementById('sh'+lv);if(w&&!now)w.dataset.cl='1';const r=_cs.apply(this,arguments);hSched();return r};
 const _cp=closePrint;closePrint=function(){const r=_cp.apply(this,arguments);hSched();return r};
 const pa=document.getElementById('pa');if(pa)new MutationObserver(hSched).observe(pa,{attributes:true,attributeFilter:['hidden']})}
try{const st=history.state;if(st&&st.i>0){H.d=st.i;H.pending=0;history.go(-st.i)}else history.replaceState({i:0},'')}catch(e){H.d=0;H.pending=null}

function polishVisibleText(root){if(!root||root.closest?.('script,style,textarea,input,select,[contenteditable]'))return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!n.parentElement||n.parentElement.closest('script,style,textarea,input,select,[contenteditable],.bank-copy,a[href],.copyable,.latin'))continue;let v=n.nodeValue;v=v.replace(/([0-9۰-۹]{1,2}:[0-9۰-۹]{2})\s*[–—-]\s*([0-9۰-۹]{1,2}:[0-9۰-۹]{2})/g,'\u2067$1 تا $2\u2069').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);if(v!==n.nodeValue)n.nodeValue=v;}}
const uiPolishObserver=new MutationObserver(records=>{for(const x of records){if(x.type==='characterData'){if(x.target.parentElement)polishVisibleText(x.target.parentElement);}else for(const n of x.addedNodes){if(n.nodeType===1)polishVisibleText(n);else if(n.nodeType===3&&n.parentElement)polishVisibleText(n.parentElement);}}});
uiPolishObserver.observe(document.body,{childList:true,subtree:true,characterData:true});
