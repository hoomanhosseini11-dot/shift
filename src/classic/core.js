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


