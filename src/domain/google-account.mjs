// UI guard only. Provider-side identity linking MUST be verified separately.
export function parseGoogleIntent(raw,now=Date.now()){
 try{
  const x=JSON.parse(raw||'null');
  if(!x||!['login','signup','link'].includes(x.kind)||!Number.isFinite(x.at)||x.at>now||now-x.at>900000)return null;
  if(x.kind==='link'&&(typeof x.uid!=='string'||!x.uid))return null;
  return x;
 }catch{return null}
}
export function hasGoogleIdentity(user){return !!user?.identities?.some(i=>i.provider==='google')}
export function googleCallbackDecision(intent,user){
 if(!intent)return 'none';
 if(!user?.id||!hasGoogleIdentity(user))return 'unverified';
 if(intent.kind==='link'&&intent.uid!==user.id)return 'different_account';
 return intent.kind==='link'?'linked':'authenticated';
}
export function needsNewGoogleConfirmation(user,profile,approvedUid){
 return (!profile||profile.setup_done===false)&&(hasGoogleIdentity(user)||user?.app_metadata?.provider==='google')&&approvedUid!==user.id;
}
