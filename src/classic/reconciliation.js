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
