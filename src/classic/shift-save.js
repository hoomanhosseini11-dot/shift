function ownEditableShift(id){return [...(S.shifts||[]),...(S.plan||[]),...(S.calAll||[])].find(s=>s.id===id&&s.pharmacist_id===S.me?.id)}
function canResubmitShift(s){
 if(!s||S.me?.role!=='pharmacist'||s.pharmacist_id!==S.me.id||s.incoming||s.planning||S.offlineOnly||!navigator.onLine)return false;
 const member=S.ms.find(m=>m.pharmacy_id===s.pharmacy_id&&!m.ended_at);
 if(!member||!['rejected','pending','confirmed','planned'].includes(s.status)||(s.status==='confirmed'&&member.pharmacies.owner_id)||historyMoved(s)>0||S.voidRequests?.get(s.id)?.status==='pending')return false;
 const b=bal(s);return !(Number(b.paid_confirmed)>0||Number(b.paid_pending)>0||(S.ent||[]).some(e=>e.shift_id===s.id&&['pending','confirmed'].includes(e.status||'confirmed')));
}
function openRejectedShift(id){
 const shift=ownEditableShift(id);
 if(!canResubmitShift(shift))return msg('این شیفت قابل اصلاح نیست',1);
 openShift(shift);
}
function editShiftRate(shift,pharmacy,date){return shift?.uses_pharmacy_rate&&shift.pharmacy_id===pharmacy&&shift.shift_gdate===date?Number(shift.rate):phRate(pharmacy,date)}
const editErrors={shift_changed_refresh:'شیفت تغییر کرده است. صفحه را تازه کنید و دوباره تلاش کنید.',shift_not_editable:'این شیفت دیگر قابل اصلاح نیست.',payment_locked:'برای این شیفت پرداخت ثبت شده است.',resolve_substitute_financial_commitment:'ابتدا تعهد مالی جایگزین را تعیین تکلیف کنید.',history_transferred:'سابقهٔ مالی این شیفت منتقل شده است.',cancellation_pending:'درخواست ابطال این شیفت در انتظار پاسخ است.',shift_overlap:'زمان این شیفت با شیفت دیگری تداخل دارد.',planning_overlap:'زمان این شیفت با یک برنامهٔ ثبت‌شده تداخل دارد.',agreement_rate_required:'برای این تاریخ نرخ توافقی تعیین نشده است.',use_planning_workflow:'این شیفت باید از مسیر مدیریت برنامه اصلاح شود.',shift_not_started:'تاریخ کارکرد نمی‌تواند در آینده باشد.',unauthorized:'دسترسی به داروخانه یا شیفت مجاز نیست.'};
function conflictDetails(row){
 const label=esc(row.pharmacy_name||phNm(row.pharmacy_id)||'داروخانهٔ دیگر');
 return `داروخانه: <b>${label}</b><br>تاریخ: ${esc(jd(row.shift_date))}<br>ساعت: <bdi dir="ltr">${esc(row.start_time.slice(0,5))}–${esc(row.end_time.slice(0,5))}</bdi><br>مدت تداخل: ${pn(row.overlap_minutes)} دقیقه`;
}
function showBlockingShiftConflict(row){openSheet('تداخل ساعت شیفت',`<p class="mu" style="line-height:2">این شیفت با برنامهٔ زیر تداخل دارد:<br>${conflictDetails(row)}</p><button class="wide" type="button" onclick="closeSheet(3)">اصلاح ساعت</button>`,3)}
async function saveShift(button){
 if(SVBUSY)return;
 const editId=$('#f_edit_id')?.value||null,editing=editId?ownEditableShift(editId):null;
 if(editId&&!canResubmitShift(editing))return msg('این شیفت قابل اصلاح نیست',1);
 const pharmacy=shiftFormPharmacy(),pharmacyField=$('#f_pharmacy');
 const membership=S.ms.find(m=>m.pharmacy_id===pharmacy&&!m.ended_at),userId=S.me.id;
 if(!membership)return msg('داروخانهٔ انتخاب‌شده فعال نیست.',1);
 const {jalali:date,gregorian:gdate}=shiftFormDate();
 const mode=$('#f_m').value,locked=phLock(pharmacy,gdate),lockedRate=locked?editShiftRate(editing,pharmacy,gdate):0,value=locked?lockedRate:shiftManualRate($('#f_r').value,mode,editing);
 const start=$('#f_s').value,end=$('#f_e').value,substitute=$('#f_o').value,note=$('#f_n').value;
 if((S.offlineOnly||!navigator.onLine)&&(editId||S.me.role!=='pharmacist'||membership.pharmacies.owner_id||substitute.trim()))return msg('در حالت آفلاین فقط ثبت شیفت شخصی بدون جایگزین امکان‌پذیر است.',1);
 if(S.sub.some(x=>endedSub(x)&&subKey(x.name)===subKey(substitute)))return msg('همکاری با این جایگزین پایان یافته است',1);
 if(!Number.isSafeInteger(value)||value<1)return msg(locked?'نرخ توافقی برای این تاریخ تعیین نشده است':'مبلغ را وارد کنید',1);
 if(!start||!end)return msg('ساعت‌ها را وارد کنید',1);
 if(S.shifts.concat(S.plan||[],S.calAll||[]).some(x=>x.id!==editId&&x.pharmacy_id==pharmacy&&x.pharmacist_id==S.me.id&&shiftMinute(x.shift_gdate,x.start_time)==shiftMinute(gdate,start)&&x.status!='voided'&&x.status!='rejected'))return msg('این شیفت (همین تاریخ و ساعت شروع) قبلاً ثبت شده است',1);
 const future=shiftMinute(gdate,start)>tehranMinute(),requestedPlan=$('#f_k').value=='plan',planned=requestedPlan||future;
 if(editId&&editing.status!=='planned'&&planned)return msg('کارکرد باید در زمان گذشته یا شروع‌شده ثبت شود.',1);
 const formStillCurrent=()=>button.isConnected&&$('#sh1')?.classList.contains('on')&&S.me?.id===userId&&shiftFormPharmacy()===pharmacy&&S.ms.some(m=>m.pharmacy_id===pharmacy&&!m.ended_at)&&(!editId||canResubmitShift(editing));
 SVBUSY=true;button.disabled=true;if(pharmacyField)pharmacyField.disabled=true;
 try{
  // The server's own-conflict query covers legacy and accepted modern work; offline retains the idempotent queue.
  if(!S.offlineOnly&&navigator.onLine){
   const {data,error}=await sb.rpc('phase1_shift_conflicts',{p_day:gdate,p_start:start,p_end:end,p_exclude:editId});
   if(!formStillCurrent())return;
   if(error)throw error;
   const overlaps=data||[],same=overlaps.find(s=>s.pharmacy_id===pharmacy),other=overlaps.find(s=>s.pharmacy_id!==pharmacy);
   // Existing unchanged intervals may be kept; edits must not conflict with themselves.
   const unchanged=editing&&editing.pharmacy_id===pharmacy&&editing.shift_gdate===gdate&&String(editing.start_time).slice(0,5)===start&&String(editing.end_time).slice(0,5)===end;
   if(!unchanged){
    if(same||(!membership.pharmacies.owner_id&&other)){showBlockingShiftConflict(same||other);return;}
    if(other&&!await confirmShiftWarning('این شیفت با برنامهٔ زیر هم‌پوشانی دارد:<br>'+conflictDetails(other)))return;
    if(!formStillCurrent())return;
   }
  }
  if(!editId&&!membership.pharmacies.owner_id&&S.me.role==='pharmacist'&&!substitute.trim()){
   const draft={p_pharmacy:pharmacy,p_date:date,p_gdate:gdate,p_start:start,p_end:end,p_substitute:'',p_note:note,planned,mode,value};
   const operation=enqueuePrivateShift(draft);
   closeSheet(1);home();msg(navigator.onLine?'شیفت در صف ثبت قرار گرفت':'شیفت ذخیره شد؛ در انتظار اینترنت');
   void syncPrivateShifts();
   return;
  }
  const params={p_pharmacy:pharmacy,p_date:date,p_gdate:gdate,p_start:start,p_end:end,p_substitute:substitute,p_note:note};
  const r=editId?await sb.rpc('phase1_edit_legacy_shift',{...params,p_id:editId,p_expected_updated_at:editing.updated_at,p_mode:lockedRate?'hourly':mode,p_value:value}):await registerPharmacyShift(params,planned,lockedRate?'hourly':mode,value,!!lockedRate);
  if(r.error){if(editErrors[r.error.message])return msg(editErrors[r.error.message],1);if(r.error.message==='use_substitute_assignment_workflow')return msg('جایگزین متصل باید از مسیر درخواست جایگزینی برنامه انتخاب و تأیید شود.',1);return fail(r.error);}
  closeSheet(1);
  await loadShifts();
  if(substitute.trim()){
   if(planned)await syncSubNames();
   else{const saved=S.shifts.concat(S.calAll||[]).find(x=>x.pharmacy_id===pharmacy&&x.id==r.data);if(saved)await autoOwed([saved])}
  }
  home();
  msg(editId?(editing.status==='planned'?'برنامه اصلاح شد':membership.pharmacies.owner_id?'شیفت اصلاح شد و منتظر تأیید مؤسس است':'شیفت اصلاح شد'):planned?(future&&!requestedPlan?'این شیفت برای آینده بود؛ به «شیفت‌های آینده» منتقل شد':'برنامه‌ی شیفت ثبت شد'):membership.pharmacies.owner_id?'شیفت ثبت شد و در انتظار تأیید مؤسس است':'شیفت ثبت شد');
 }catch(e){fail(e)}
 finally{SVBUSY=false;button.disabled=false;if(pharmacyField)pharmacyField.disabled=false}
}

