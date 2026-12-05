// ---------- به‌روزرسانی لحظه‌ای (Supabase Realtime) ----------
const RT={ch:null,pid:null,d:null,t:null,run:0,ms:false,data:false,render:false};
const uiBusy=()=>{const a=document.activeElement;return !!document.querySelector('.shw')||!$('#pa').hidden||!!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))};
async function softRefresh(){
 clearTimeout(RT.t);
 if(!S.me)return;
 if(uiBusy()||RT.run){RT.t=setTimeout(softRefresh,3000);return}
 RT.run=1;
 try{
  const syncMemberships=RT.ms,syncData=RT.data||(!RT.ms&&!RT.render);
  RT.ms=false;RT.data=false;
  if(syncMemberships&&await loadMs(true))RT.render=true;
  if(syncData){await loadShifts();RT.render=true}
  if(RT.sub){RT.sub=0;await Promise.all([loadSub(),loadCr()]);RT.render=true}
  if(uiBusy()){RT.t=setTimeout(softRefresh,3000);return}
  if(RT.render){RT.render=false;home();if(S.pg==='pln')await $('#recurring-plans')?.planningRefresh?.();}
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
 if(!document.hidden&&S.me){rtStart(true);refreshMemberships()}
});
setInterval(()=>{if(!document.hidden)refreshMemberships()},25000);
