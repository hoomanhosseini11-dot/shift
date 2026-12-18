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
