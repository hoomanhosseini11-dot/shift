// ---------- پرداخت‌ها ----------
function payCard(){const me=S.me,own=curP().owner_id==me.id,live=curM()&&!curM().ended_at;
 return `${own?'<div class="owner-payment-overview"><h2 class="owner-payment-heading">مانده قابل پرداخت به هر مسئول فنی</h2>':'<div class="cols eq"><div class="c1"><div class="card"><h2>پرداخت‌ها</h2><p class="mu" style="margin-top:-4px">دریافتی را ثبت کنید تا مؤسس پرداخت را تأیید کند. مبلغ پس از تأیید طرف مقابل از مانده کم می‌شود.</p></div></div><div class="c2">'}
${live?`<div class="gc np owner-payment-register"><div class="srow tap add" onclick="openPay()"><span class="plus">+</span><b>${own?'ثبت پرداخت جدید':'ثبت دریافتی'}</b></div></div>`:''}
 ${own?debtCard()+ownerTransferSummary()+'</div>':'</div></div>'}${payList(own)}`}
const pendMe=()=>S.pay.filter(p=>p.status=='pending'&&p.created_by!=S.me.id).length,bdg=n=>n?`<span class="bdg">${pn(n)}</span>`:'';
const pfl=[['all','همه'],['pending','در انتظار تأیید'],['confirmed','تأییدشده'],['void','ردشده و ابطال‌شده']];
function payList(own=false){const v=S.pyf||'all';return `<div class="payment-history-toolbar">${own?'<span class="payment-history-title">سوابق پرداخت‌ها</span>':''}<div class="gc payment-filter-card"><button type="button" class="filter-trigger clean-row" aria-haspopup="true" aria-expanded="false" onclick="openPaymentFilter(this)"><span>وضعیت پرداخت</span><span class="filter-value-wrap"><b id="payment-filter-value" data-status="${v}">${pfl.find(f=>f[0]===v)?.[1]||'همه'}</b>${uiChevron()}</span></button></div></div><div id="pl_rows">${payRows()}</div>`}
function openPaymentFilter(anchor){compactStatusFilter(anchor,'وضعیت پرداخت',pfl,S.pyf||'all',payFil)}
function payFil(v){if(!pfl.some(f=>f[0]===v))return;S.pyf=v;const label=$('#payment-filter-value');if(label){label.textContent=pfl.find(f=>f[0]===v)[1];label.dataset.status=v;}const rows=$('#pl_rows');if(rows)rows.innerHTML=payRows()}
function payF(p){const f=S.pyf||'all';return f=='all'||(f=='void'?(p.status=='rejected'||p.status=='voided'):p.status==f)}
const paymentDetailLabel=open=>`<span>${open?'بستن':'جزئیات'}</span><svg class="payment-detail-chevron" aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;
function setPaymentDetailState(b,open){if(!b)return;b.innerHTML=paymentDetailLabel(open);b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'بستن جزئیات':'مشاهده جزئیات');}
function payRow(p,full,pharmacy=curP(),readOnly=false){const me=S.me,own=pharmacy.owner_id==me.id,z=p.status=='pending'?'p':p.status=='confirmed'?'s':'x';
 const who=own?esc(p.pharmacist_name):(p.created_by==me.id?'ثبت: شما':'ثبت: مؤسس');
 const sub=`${jd(p.paid_date)} · ${own?who+' · ثبت: '+(p.created_by==me.id?'شما':'مسئول فنی'):who}`;
 const live=!readOnly&&curM()&&!curM().ended_at,canOk=live&&p.status=='pending'&&p.created_by!=me.id,canVoid=live&&((p.status=='pending'&&p.created_by==me.id)||(p.status=='confirmed'&&((!curP().owner_id&&p.created_by==me.id)||me.is_admin)));
 return `<div class="sr pr"><div class="pm"><b>${fmt(p.amount)} ${RL()}</b><small>${sub}</small>${p.note?`<small>${esc(p.note)}</small>`:''}${p.reject_reason?`<small>${esc(p.reject_reason)}</small>`:''}${p.void_reason?`<small>${esc(p.void_reason)}</small>`:''}</div>
 <div class="am"><span class="st ${z}" style="display:block">${ST[p.status]||p.status}</span></div>
 ${full?`<div class="fb pa"><button class="payment-detail-toggle" aria-label="مشاهده جزئیات" aria-expanded="false" onclick="pit('${p.id}',this)">${paymentDetailLabel(false)}</button>${canOk?`<button class="p" onclick="okP('${p.id}')">${own?'تأیید':'تأیید دریافت وجه'}</button><button class="d" onclick="noP('${p.id}')">رد</button>`:''}${canVoid?`<button class="d" onclick="voidP('${p.id}')">ابطال</button>`:''}</div><div id="pi_${p.id}" class="mu pit" hidden></div>`:''}</div>`}
function payMo(button,key){S.payMonths??={};S.payMonths[key]=toggleMonth(button)}
function payRows(){const g={};S.pay.filter(payF).slice().sort((a,b)=>a.paid_date<b.paid_date?1:a.paid_date>b.paid_date?-1:0).forEach(p=>{const k=p.paid_date.slice(0,7);(g[k]=g[k]||[]).push(p)});
 const rows=Object.keys(g).map((k,i)=>{const open=S.payMonths?.[k]??i===0;return `<div class="smo ${open?'open':''}">${monthHeader(k,g[k].length,'دریافتی',`تأییدشده: ${fmt(g[k].filter(p=>p.status==='confirmed').reduce((a,p)=>a+p.amount,0))} ${RL()}`,open,`payMo(this,'${k}')`)}<div class="cw ${open?'open':''}" ${open?'':'inert'}><div class="mb">${g[k].map(p=>payRow(p,1)).join('')}</div></div></div>`}).join('');
 return rows||'<div class="card mu">پرداختی برای نمایش نیست.</div>'}
function payForm(own){
 if(!own)return `<div class="receipt-form np">
 <div class="gc"><div class="srow"><span class="k">تاریخ پرداخت</span>${dsel('p_d')}</div>
 <label class="srow"><span class="k">مبلغ کل (${RL()})</span><input id="p_t" aria-label="مبلغ کل" inputmode="numeric" dir="ltr" oninput="this.value=nm(this.value);split()"></label>
 <label class="srow"><span class="k">توضیحات</span><input id="p_n" aria-label="توضیحات" placeholder="اختیاری"></label></div>
 <p class="mu receipt-hint">مبلغ از قدیمی‌ترین شیفت تأییدشده با مانده قابل ثبت تقسیم می‌شود. مبلغ هر شیفت قابل تغییر است.</p>
 <div id="p_rows"></div><div id="p_s" class="receipt-summary"></div>
 <button id="receipt-submit" class="p wide" disabled onclick="savePay()">ثبت دریافتی و ارسال برای تأیید مؤسس</button></div>`;

 const ps=[...new Map(S.shifts.filter(s=>s.status=='confirmed').map(s=>[s.pharmacist_id,s.pharmacist_name])).entries()];
 return `<div id="owner-payment-form" class="owner-pay-form np">
 <section class="owner-pay-section" aria-labelledby="owner-pay-info-title">
  <h3 id="owner-pay-info-title">اطلاعات پرداخت</h3>
  <div class="gc owner-pay-fields">
   <label class="srow owner-pay-field"><span class="k">مسئول فنی</span><select id="p_p" aria-label="مسئول فنی" onchange="split()">${opt(ps,ps[0]?.[0])}</select></label>
   <div class="srow owner-pay-field"><span class="k">تاریخ پرداخت</span>${dsel('p_d')}</div>
   <label class="srow owner-pay-field owner-pay-note"><span class="k">توضیحات</span><input id="p_n" placeholder="اختیاری" aria-label="توضیحات"></label>
  </div>
 </section>
 <section class="owner-pay-section owner-pay-amount" aria-labelledby="owner-pay-amount-title">
  <label id="owner-pay-amount-title" for="p_t">مبلغ کل پرداخت</label>
  <div class="owner-pay-amount-input"><input id="p_t" inputmode="numeric" dir="ltr" placeholder="۰" aria-label="مبلغ کل پرداخت" oninput="this.value=nm(this.value);split()"><span>${RL()}</span></div>
  <div class="owner-pay-available"><span>مانده قابل ثبت برای شیفت‌ها</span><b id="p_available">—</b></div>
 </section>
 <section class="owner-pay-section owner-pay-alloc" aria-labelledby="owner-pay-alloc-title">
  <div class="owner-pay-section-head"><h3 id="owner-pay-alloc-title">تخصیص به شیفت‌ها</h3><span id="p_alloc_meta" class="mu"></span></div>
  <p class="mu owner-pay-hint">مبلغ از قدیمی‌ترین شیفت تأییدشده تقسیم می‌شود. مبلغ هر شیفت قابل تغییر است؛ پرداخت‌های تأییدشده و در انتظار تأیید از مانده کم شده‌اند.</p>
  <div id="p_rows"></div>
 </section>
 <div class="owner-pay-review"><div id="p_s" class="owner-pay-summary"></div>
 <button id="owner-payment-submit" type="button" class="p wide" onclick="savePay()">ثبت پرداخت و ارسال برای تأیید</button>
 <p class="mu owner-pay-caption">پرداخت پس از تأیید مسئول فنی در حساب تسویه منظور می‌شود.</p></div>
 </div>`}

function cand(){const el=$('#p_p'),pid=el?el.value:S.me.id;
 return S.shifts.filter(s=>s.status=='confirmed'&&s.pharmacist_id==pid&&rem(s)>0)
 .sort((a,b)=>a.shift_gdate<b.shift_gdate?-1:a.shift_gdate>b.shift_gdate?1:(a.start_time<b.start_time?-1:1))}
function split(){if(!$('#p_rows'))return;let left=num($('#p_t').value);const c=cand(),ownerForm=!!$('#owner-payment-form');
 if(ownerForm){
  $('#p_available').textContent=fmt(c.reduce((sum,s)=>sum+rem(s),0))+' '+RL();
  $('#p_alloc_meta').textContent=pn(c.length)+' شیفت';
 }
 $('#p_rows').innerHTML=c.length?`${c.map(s=>{const a=Math.min(left,dvr(rem(s)));left-=a;
 const field=`<input class="am" data-id="${s.id}" data-max="${rem(s)}" inputmode="numeric" value="${a?fmtN(a):''}" oninput="this.value=nm(this.value);sumP(1)"${ownerForm?' aria-label="مبلغ تخصیص به شیفت '+esc(s.shift_date)+'" placeholder="۰"':' style="width:120px;text-align:center"'}>`;
 if(ownerForm)return `<div class="owner-pay-shift"><div class="owner-pay-shift-info"><b>${esc(s.shift_date)}</b><small><bdi dir="rtl">${esc(s.start_time)} تا ${esc(s.end_time)}</bdi></small><small>قابل ثبت: <bdi>${fmt(rem(s))} ${RL()}</bdi></small></div><label class="owner-pay-shift-amount"><span>مبلغ تخصیص</span>${field}<small>${RL()}</small></label></div>`;
 return `<div class="sr pr" style="align-items:center"><div class="pm"><b>${s.shift_date}</b><small><bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> · قابل ثبت: <bdi>${fmt(rem(s))} ${RL()}</bdi></small></div>${field}</div>`}).join('')}`
  :'<p class="mu payment-empty">در حال حاضر هیچ شیفت تأییدشده‌ای با مبلغ قابل ثبت وجود ندارد.</p>';
 sumP()}
function sumP(syncTotal){
 const assigned=[...document.querySelectorAll('#p_rows .am')].reduce((sum,input)=>sum+num(input.value),0);
 const totalInput=$('#p_t');
 const receiptSubmit=$('#receipt-submit');if(receiptSubmit)receiptSubmit.disabled=assigned<=0||!document.querySelector('#p_rows .am');
 if(syncTotal)totalInput.value=assigned?fmtN(assigned):'';
 const unassigned=num(totalInput.value)-assigned;
 if($('#owner-payment-form')){
  $('#p_s').innerHTML=`<div class="owner-pay-summary-row"><span>جمع مبلغ تخصیص‌یافته</span><bdi><b>${fmtN(assigned)} ${RL()}</b></bdi></div>${unassigned>0?`<div class="owner-pay-unassigned"><bdi>${fmtN(unassigned)} ${RL()}</bdi> به هیچ شیفتی اختصاص نیافته و ثبت نمی‌شود.</div>`:''}`;
 }else $('#p_s').innerHTML=`جمع مبلغ برای شیفت‌ها: <bdi><b>${fmtN(assigned)} ${RL()}</b></bdi>${unassigned>0?`<div style="color:var(--wa)"><bdi>${fmtN(unassigned)} ${RL()}</bdi> به هیچ شیفتی اختصاص نیافته و ثبت نمی‌شود.</div>`:''}`;
}

async function savePay(){const own=curP().owner_id==S.me.id,pid=own?($('#p_p')||{}).value:S.me.id,inp=[...document.querySelectorAll('#p_rows .am')];
 if(!pid)return msg('مسئول فنی را انتخاب کنید.',1);
 const t=nI($('#p_t').value);
 if(!t)return msg('مبلغ کل را وارد کنید.',1);
 const amt=i=>{const a=nI(i.value),m=+i.dataset.max;return a>m&&a-m<K()?m:a},items=inp.map(i=>({shift_id:i.dataset.id,amount:amt(i)})).filter(x=>x.amount>0);
 if(!items.length)return msg('برای ثبت، مبلغی را به دست‌کم یک شیفت اختصاص دهید.',1);
 if(inp.some(i=>amt(i)>+i.dataset.max))return msg('مبلغ واردشده برای یکی از شیفت‌ها بیشتر از مبلغ قابل ثبت آن است. مبلغ همان ردیف را اصلاح کنید.',1);
 const s=items.reduce((a,x)=>a+x.amount,0);
 if(Math.abs(t-s)>=K()&&!confirm(`مبلغ واردشده ${fmt(t)} ${RL()} است. مبلغی که برای شیفت‌ها ثبت می‌شود ${fmt(s)} ${RL()} است. ثبت شود؟`))return;
 const d=rd('p_d');
 const r=await sb.rpc('create_payment',{p_pharmacy:S.cur,p_pharmacist:pid,p_date:d.j,p_gdate:d.g,p_items:items,p_note:$('#p_n').value});
 if(r.error)return fail(r.error);if($('#receipt-submit'))closeSheet(1);await loadShifts();home();msg(own?'پرداخت ثبت شد و در انتظار تأیید مسئول فنی است.':'دریافتی ثبت شد و در انتظار تأیید مؤسس است.')}
async function okP(id){const r=await sb.rpc('confirm_payment',{p_id:id});if(r.error)return fail(r.error);await loadShifts();home();msg('پرداخت تأیید شد')}
function noP(id){askWhy('رد پرداخت','رد',async t=>{
 const r=await sb.rpc('reject_payment',{p_id:id,p_reason:t});if(r.error)return fail(r.error);quick('پرداخت رد شد',()=>setSt(S.pay,id,'rejected','reject_reason',t))})}
function voidP(id){askWhy('ابطال پرداخت','ابطال',async t=>{
 const r=await sb.rpc('void_payment',{p_id:id,p_reason:t});if(r.error)return fail(r.error);quick('پرداخت ابطال شد',()=>setSt(S.pay,id,'voided','void_reason',t))})}
async function pit(id,b){const c=$('#pi_'+id);if(!c||c.dataset.busy)return;
 if(!c.hidden){c.dataset.busy=1;c.style.height=c.scrollHeight+'px';c.offsetHeight;c.classList.add('cl');c.style.height='0px';setPaymentDetailState(b,false);
  setTimeout(()=>{c.hidden=true;c.classList.remove('cl');c.style.height='';delete c.dataset.busy},380);return}
 c.dataset.busy=1;
 const r=await sb.from('payment_items').select('shift_id,amount').eq('payment_id',id);if(r.error){delete c.dataset.busy;return fail(r.error)}
 const shifts=b?.closest('#ph_history')?.history?.shifts||S.shifts;
 const opening=await sb.rpc('phase1_history_payment_details',{p_payment:id});
 c.innerHTML=[...r.data.map(x=>`${shiftLbl(x.shift_id,shifts)}: <b>${fmt(x.amount)}</b> ${RL()}`),...(opening.data||[]).map(x=>`پرداخت مانده انتقالی: <b>${fmt(Number(x.amount))}</b> ${RL()}`)].map(x=>'<div class="payment-detail-row">'+x+'</div>').join('')||'—';
 c.classList.add('cl');c.style.height='0px';c.hidden=false;c.offsetHeight;c.classList.remove('cl');c.style.height=c.scrollHeight+'px';setPaymentDetailState(b,true);
 setTimeout(()=>{c.style.height='';delete c.dataset.busy},380)}

