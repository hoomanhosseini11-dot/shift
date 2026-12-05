// ================= بخش ۲ =================
const bal=s=>(s.pharmacy_id!==S.cur?S.calBal?.[s.id]:S.bal[s.id])||{paid_confirmed:0,paid_pending:0};
const rem=s=>Math.max(0,s.amount-bal(s).paid_confirmed-bal(s).paid_pending-historyMoved(s));
const dsel=id=>{const[y,mo,d]=tj(),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,i]);
 return `<div class="dt dw" id="${id}"><select>${opt(ys,y)}</select><select>${opt(MN.map((n,i)=>[i+1,n]),mo)}</select><select>${opt([...Array(31)].map((_,i)=>[i+1,i+1]),d)}</select><button type="button" class="dbtn" onclick="pickD('${id}')">${dTx(y,mo,d)}</button></div>`};
const rd=id=>{const s=document.querySelectorAll('#'+id+' select'),jy=+s[0].value,jm=+s[1].value,jd=+s[2].value,[gy,gm,gd]=j2g(jy,jm,jd);
 return{j:`${jy}/${pad(jm)}/${pad(jd)}`,g:`${gy}-${pad(gm)}-${pad(gd)}`}};
const shiftLbl=(id,shifts=S.shifts)=>{const s=shifts.find(x=>x.id==id);return s?`${s.shift_date} <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi>`:'—'};
const nm=v=>v?fmtN(num(v)):'';

// ---------- صف تأیید شیفت (مؤسس) ----------
function approvalQueueRows(){return S.shifts.filter(s=>s.status==='pending')}
function approvalQueueCard(s){return `<div class="lr" data-notification-shift="${esc(s.id)}" tabindex="-1"><div class="lt"><b>${esc(s.pharmacist_name)}</b><span>${fmt(s.amount)} ${RL()}</span></div>
 <small class="mu">${s.shift_date} · <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> · ${fh(s.hours)}${s.substitute_name?' · جایگزین: '+esc(s.substitute_name):''}</small>${s.note?`<div class="mu">${esc(s.note)}</div>`:''}
 <div class="fb"><button class="p" onclick="okS('${s.id}')">تأیید</button><button class="d" onclick="noS('${s.id}')">رد</button></div></div>`;}
function queue(){const q=approvalQueueRows();
 return `<section class="approval-queue"><div class="gt">صف تأیید شیفت‌ها <span class="mu" style="font-weight:400">(${pn(q.length)} مورد)</span></div>
 ${q.length?`<div class="approval-queue-grid gc g2" style="padding:0 16px">${q.map(approvalQueueCard).join('')}</div>${q.length>3?`<div class="gc approval-queue-more"><button type="button" class="clean-row" onclick="openApprovalQueue()"><span>مشاهده همه شیفت‌های در انتظار تأیید (${pn(q.length)})</span><span class="row-chevron">${uiChevron()}</span></button></div>`:''}`:
 '<div class="gc approval-queue-empty"><p class="mu" style="padding:14px 0;margin:0;text-align:center">شیفتی در انتظار تأیید نیست.</p></div>'}</section>`}
function openApprovalQueue(){const q=approvalQueueRows();const sheet=openSheet('صف تأیید شیفت‌ها ('+pn(q.length)+')',`<div class="gc" style="padding:0 16px">${q.map(approvalQueueCard).join('')}</div>`);sheet.dataset.approvalQueue='1';return sheet}
function closeApprovalQueue(){if($('#sh1')?.dataset.approvalQueue)closeSheet(1,true)}
async function okS(id){
 const shift=S.shifts.find(s=>s.id===id);
 const r=shift?.uses_pharmacy_rate
  ? await sb.rpc('confirm_dated_shift',{p_id:id,p_amount:shift.amount})
  : await sb.rpc('phase1_confirm_legacy_shift',{p_id:id,p_amount:shift?.amount});
 if(r.error){if(shift?.uses_pharmacy_rate){await loadShifts();home()}return fail(r.error)}
 closeApprovalQueue();quick('شیفت تأیید شد',()=>setSt(S.shifts,id,'confirmed'));
}
function noS(id){askWhy('رد شیفت','رد',async t=>{
 const r=await sb.rpc('reject_shift',{p_id:id,p_reason:t});if(r.error)return fail(r.error);closeApprovalQueue();quick('شیفت رد شد',()=>setSt(S.shifts,id,'rejected','reject_reason',t))})}

