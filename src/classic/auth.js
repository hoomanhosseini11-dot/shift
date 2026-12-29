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

