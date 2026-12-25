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
