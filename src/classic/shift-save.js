function canResubmitShift(s){
 if(!s||S.me?.role!=='pharmacist'||s.pharmacist_id!==S.me.id||s.pharmacy_id!==S.cur||s.status!=='rejected'||s.incoming||curM()?.ended_at||!curM()||historyMoved(s)>0)return false;
 const b=bal(s);return !(Number(b.paid_confirmed)>0||Number(b.paid_pending)>0);
}
function openRejectedShift(id){
 const shift=S.shifts.find(s=>s.id===id);
 if(!canResubmitShift(shift))return msg('این شیفت قابل اصلاح نیست',1);
 openShift(shift);
}
function editShiftRate(shift,pharmacy,date){return shift?.uses_pharmacy_rate&&shift.shift_gdate===date?Number(shift.rate):phRate(pharmacy,date)}
async function saveShift(button){
 if(SVBUSY)return;
 const editId=$('#f_edit_id')?.value||null,editing=editId?S.shifts.find(s=>s.id===editId):null;
 if(editId&&!canResubmitShift(editing))return msg('این شیفت قابل اصلاح نیست',1);
 const pharmacy=editing?.pharmacy_id||shiftFormPharmacy(),pharmacyField=$('#f_pharmacy');
 const membership=S.ms.find(m=>m.pharmacy_id===pharmacy&&!m.ended_at),userId=S.me.id;
 if(!membership)return msg('داروخانهٔ انتخاب‌شده فعال نیست.',1);
 const {jalali:date,gregorian:gdate}=shiftFormDate();
 const mode=$('#f_m').value,locked=phLock(pharmacy,gdate),lockedRate=locked?editShiftRate(editing,pharmacy,gdate):0,value=locked?lockedRate:shiftManualRate($('#f_r').value,mode,editing);
 const start=$('#f_s').value,end=$('#f_e').value,substitute=$('#f_o').value,note=$('#f_n').value;
 if((S.offlineOnly||!navigator.onLine)&&(editId||S.me.role!=='pharmacist'||membership.pharmacies.owner_id||substitute.trim()))return msg('در حالت آفلاین فقط ثبت شیفت شخصی بدون جایگزین امکان‌پذیر است.',1);
 if(S.sub.some(x=>endedSub(x)&&subKey(x.name)===subKey(substitute)))return msg('همکاری با این جایگزین پایان یافته است',1);
 if(!Number.isSafeInteger(value)||value<1)return msg(locked?'نرخ توافقی برای این تاریخ تعیین نشده است':'مبلغ را وارد کنید',1);
 if(!start||!end)return msg('ساعت‌ها را وارد کنید',1);
 if(S.shifts.concat(S.plan||[],S.calAll||[]).some(x=>x.pharmacy_id==pharmacy&&x.pharmacist_id==S.me.id&&shiftMinute(x.shift_gdate,x.start_time)==shiftMinute(gdate,start)&&x.status!='voided'&&x.status!='rejected'))return msg('این شیفت (همین تاریخ و ساعت شروع) قبلاً ثبت شده است',1);
 const future=shiftMinute(gdate,start)>tehranMinute(),requestedPlan=$('#f_k').value=='plan',planned=requestedPlan||future;
 if(editId&&planned)return msg('کارکرد ردشده باید در زمان گذشته یا شروع‌شده ثبت شود.',1);
 const formStillCurrent=()=>button.isConnected&&$('#sh1')?.classList.contains('on')&&S.me?.id===userId&&shiftFormPharmacy()===pharmacy&&S.ms.some(m=>m.pharmacy_id===pharmacy&&!m.ended_at)&&(!editId||canResubmitShift(editing));
 SVBUSY=true;button.disabled=true;if(pharmacyField)pharmacyField.disabled=true;
 try{
  if(!editId&&!membership.pharmacies.owner_id&&S.me.role==='pharmacist'&&!substitute.trim()){
   const draft={p_pharmacy:pharmacy,p_date:date,p_gdate:gdate,p_start:start,p_end:end,p_substitute:'',p_note:note,planned,mode,value};
   const operation=enqueuePrivateShift(draft);
   closeSheet(1);home();msg(navigator.onLine?'شیفت در صف ثبت قرار گرفت':'شیفت ذخیره شد؛ در انتظار اینترنت');
   void syncPrivateShifts();
   return;
  }
  const draft={pharmacy_id:pharmacy,shift_gdate:gdate,start_time:start,end_time:end};
  const range=shiftInterval(draft);
  const overlaps=(await existingShiftIntervals([draft])).filter(s=>intervalsOverlap(range,s));
  if(!formStillCurrent())return;
  const same=overlaps.filter(s=>s.pharmacy_id===pharmacy);
  if(same.some(s=>s.start===range.start))return msg('این شیفت (همین تاریخ و ساعت شروع) قبلاً ثبت شده است',1);
  if(same.length)return msg('این شیفت با یک شیفت دیگر در همین داروخانه هم‌پوشانی دارد',1);
  const other=overlaps.find(s=>s.pharmacy_id!==pharmacy);
  if(other){
   const label=esc(phNm(other.pharmacy_id)||'داروخانهٔ دیگر');
   const approved=await confirmShiftWarning(`این شیفت با شیفت ${esc(jd(other.shift_date))}، <bdi dir="ltr">${esc(other.start_time.slice(0,5))}–${esc(other.end_time.slice(0,5))}</bdi> در «${label}» هم‌پوشانی دارد.`);
   if(!approved||!formStillCurrent())return;
  }
  const params={p_pharmacy:pharmacy,p_date:date,p_gdate:gdate,p_start:start,p_end:end,p_substitute:substitute,p_note:note};
  const r=editId?await sb.rpc('phase1_save_legacy_shift',{...params,p_id:editId,p_mode:lockedRate?'hourly':mode,p_value:value,p_planned:false}):await registerPharmacyShift(params,planned,lockedRate?'hourly':mode,value,!!lockedRate);
  if(r.error){if(r.error.message==='use_substitute_assignment_workflow')return msg('جایگزین متصل باید از مسیر درخواست جایگزینی برنامه انتخاب و تأیید شود.',1);return fail(r.error);}
  closeSheet(1);
  await loadShifts();
  if(substitute.trim()){
   if(planned)await syncSubNames();
   else{const saved=S.shifts.concat(S.calAll||[]).find(x=>x.pharmacy_id===pharmacy&&x.id==r.data);if(saved)await autoOwed([saved])}
  }
  home();
  msg(editId?'شیفت اصلاح و مجدداً برای تأیید ارسال شد':planned?(future&&!requestedPlan?'این شیفت برای آینده بود؛ به «شیفت‌های آینده» منتقل شد':'برنامه‌ی شیفت ثبت شد'):membership.pharmacies.owner_id?'شیفت ثبت شد و در انتظار تأیید مؤسس است':'شیفت ثبت شد');
 }catch(e){fail(e)}
 finally{SVBUSY=false;button.disabled=false;if(pharmacyField)pharmacyField.disabled=false}
}

