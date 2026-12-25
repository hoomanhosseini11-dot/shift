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
