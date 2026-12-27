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
