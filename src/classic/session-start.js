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
 if(!uid){
  // A stale INITIAL_SESSION callback must not overwrite an in-flight sign-in.
  if(ev!=='SIGNED_OUT'&&loginPending)return;
  authBootController?.abort();authEpoch++;authBootUid=null;finishLogin();clearProfileAvatar();
  S={me:null,ms:[],cur:null,shifts:[],pay:[],bal:{},sub:[],ent:[],cr:[],tab:'login',wel:1};
  if(window.__URLERR){bootErr(window.__URLERR);window.__URLERR=null}else authView();
  return;
 }
 if(authBootUid===uid)return;
 authBootController?.abort();
 const epoch=++authEpoch, controller=new AbortController();
 authBootUid=uid;authBootController=controller;
 setTimeout(async()=>{
  try{
   if(epoch!==authEpoch)return;
   const live=await sb.auth.getSession();
   if(epoch!==authEpoch)return;
   if(live.error||live.data?.session?.user?.id!==uid){
    authBootUid=null;return bootErr('نشست ورود برقرار نشد. دوباره وارد شوید.');
   }
   await boot(live.data.session.user,undefined,controller.signal);
  }catch(error){
   if(epoch===authEpoch&&!controller.signal.aborted){authBootUid=null;bootErr(error?.message||'خطا در بارگذاری حساب');}
  }finally{if(epoch===authEpoch)finishLogin()}
 },0);
});

