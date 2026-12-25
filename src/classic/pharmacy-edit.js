// ---------- edit / delete pharmacy ----------
const canEditPh=p=>!!p&&(p.owner_id?p.owner_id==S.me.id:true);
// نرخ ساعتی ثابت داروخانه (ریال در دیتابیس)؛ در داروخانهٔ دارای مؤسس فقط مؤسس می‌تواند آن را عوض کند
const membershipPh=id=>S.ms.find(m=>m.pharmacy_id===id)?.pharmacies;
const phRate=(id,day=tehranMinute().slice(0,10))=>{
 const p=membershipPh(id);
 const membership=S.ms.find(m=>m.pharmacy_id===id&&!m.ended_at);
 const base=Number(p?.hourly_rate)||0;
 if(p?.owner_id&&Array.isArray(membership?.membership_rate_periods))return workingRules?.rateEffectiveOn(membership.membership_rate_periods,day,0)||0;
 return workingRules?.rateEffectiveOn(p?.pharmacy_rate_periods,day,base)??base;
};
const phLock=(id,day)=>!!(membershipPh(id)?.owner_id&&membershipPh(id).owner_id!==S.me.id);
const hasDatedSettings=id=>Array.isArray(membershipPh(id)?.pharmacy_rate_periods);
const shiftOutsideHours=(id,day,start,end)=>{
 const p=membershipPh(id);
 return !!(p?.owner_id&&p.kind!=='24h'&&workingRules?.isOutsideWorkingHours(p.pharmacy_hours?.weekly,day,start,end));
};
function registerPharmacyShift(params,planned,mode,value,usesRate){
 if(membershipPh(params.p_pharmacy)?.owner_id&&S.me.role==='pharmacist')return sb.rpc('register_dated_shift',{...params,p_planned:planned});
 return sb.rpc('phase1_save_legacy_shift',{...params,p_id:null,p_mode:mode,p_value:value,p_planned:planned});
}
// Preserve an existing exact rate when the user has not edited the field.
function setHourlyRateField(e,rate){e.value=rate?fmtN(dvr(rate)):'';e.dataset.originalRate=rate?String(rate):'';e.dataset.originalDisplay=e.value;hourlyRatePreview(e);}
function hourlyRateField(e){if(!e||!e.value.trim())return null;return e.dataset.originalRate&&e.value===e.dataset.originalDisplay?Number(e.dataset.originalRate):rateI(e.value,'hourly');}
function hourlyRatePreview(e){const hint=document.getElementById(e.id+'_preview');if(hint){const rate=hourlyRateField(e);hint.textContent=rate>0?'نرخ قابل ثبت: '+fmt(rate)+' '+RL()+' در ساعت':'';hint.hidden=!(rate>0);}}
function hourlyRateInput(e){delete e.dataset.originalRate;delete e.dataset.originalDisplay;e.value=e.value?fmtN(num(e.value)):'';hourlyRatePreview(e);}
const rateRow=(p,v,required=S.me?.role==='owner')=>`<div class="srow"><span class="k">نرخ ساعتی (${RL()}) ${required?'*':'(اختیاری)'}</span><input id="${p}_hr" ${required?'required':''} inputmode="numeric" dir="ltr" placeholder="${required?'الزامی':'اختیاری'}" value="${v?fmtN(dvr(v)):''}" data-original-rate="${v||''}" data-original-display="${v?fmtN(dvr(v)):''}" oninput="hourlyRateInput(this)"></div><p class="mu" id="${p}_hr_preview" aria-live="polite" style="margin:4px 12px;font-size:12px" ${v?'':'hidden'}>${v?'نرخ قابل ثبت: '+fmt(v)+' '+RL()+' در ساعت':''}</p>`;
const rateVal=p=>hourlyRateField($('#'+p+'_hr'))||0;
const rateFail=e=>/Could not find the function|PGRST202|hourly_rate/.test((e.message||'')+(e.code||''))?msg('ابتدا فایل SQL مربوط به نرخ ساعتی (pharmacy_rate.sql) را در Supabase اجرا کنید',1):fail(e);
const rpcFail=e=>/Could not find the function|PGRST202/.test((e.message||'')+(e.code||''))?msg('ابتدا فایل SQL مربوط به این بخش (pharmacy_address_v2.sql) را در Supabase اجرا کنید',1):fail(e);
function editPh(id){const x=S.ms.find(m=>m.pharmacy_id==id);if(!x)return;S.epk=x.pharmacies.kind||'daily';
 openSheet('ویرایش داروخانه',`<div class="gc"><div class="srow"><span class="k">نام</span><input id="ep_n" value="${esc(x.pharmacies.name)}"></div>
 ${KROW(S.epk,'epKind')}${locRows('ep',x.pharmacies)}${rateRow('ep',x.pharmacies.base_hourly_rate||x.pharmacies.hourly_rate,!!x.pharmacies.owner_id)}</div>${colBlock(id,phCol(id),'setPhCol')}${hoursFields(x.pharmacies.pharmacy_hours?.weekly||{},S.epk,!!x.pharmacies.owner_id)}${pharmacyNoteField('phase1_note',S.privateNotes?.[id]||'')}
 ${x.pharmacies.owner_id===S.me.id&&hasDatedSettings(id)?`<button class="wide" type="button" onclick="editDatedRate('${id}')">تنظیم نرخ از تاریخ مشخص</button>`:''}
 <button class="wide shw2" onclick="shareTxt('${id}')"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg><span>اشتراک‌گذاری آدرس</span></button>
 <button class="p wide" style="margin-top:8px" id="phase1_save" onclick="phase1SavePh('ep','${id}')">ذخیره</button><button class="d wide" style="margin-top:8px" onclick="delPh('${id}')">حذف داروخانه</button>
 <p class="mu" style="font-size:12px;margin:10px 6px 0">حذف فقط وقتی ممکن است که شیفت یا پرداختی ثبت نشده باشد. در غیر این صورت، داروخانه را از کارت همکاری‌ها بایگانی کنید.</p>`)}
async function savePhN(id){return phase1SavePh('ep',id)}
const workingDayNames=['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه'];
function editWorkingHours(id){
 const p=membershipPh(id);if(p?.owner_id!==S.me.id)return;
 const weekly=p.pharmacy_hours?.weekly;
 if(p.kind==='24h')return msg('داروخانه شبانه‌روزی است');
 openSheet('ساعات کاری داروخانه',hoursFields(weekly||{},p.kind,true)+`<button type="button" class="p wide" onclick="saveWorkingHours('${id}',this)">ذخیره ساعات کاری</button>`);
}
async function saveWorkingHours(id,button){
 const payload=getPhase1Hours('daily');if(!payload)return msg('ساعات فعالیت را تکمیل و تغییرات را اعمال کنید',1);
 button.disabled=true;try{const r=await sb.rpc('set_pharmacy_hours',{p_pharmacy:id,p_weekly:payload});if(r.error)return fail(r.error);closeSheet(1);await loadMs();home();msg('ساعات کاری ذخیره شد');}catch(e){fail(e)}finally{button.disabled=false}
}
async function editDatedRate(id){
 if(membershipPh(id)?.owner_id!==S.me.id)return;
 const result=await sb.from('memberships').select('id,user_id,membership_rate_periods(effective_on,hourly_rate)').eq('pharmacy_id',id).eq('role','pharmacist').is('ended_at',null);
 if(result.error)return fail(result.error);
 const members=result.data||[];if(!members.length)return msg('ابتدا مسئول فنی را به داروخانه متصل کنید',1);
 const profiles=await sb.from('profiles').select('id,full_name').in('id',members.map(m=>m.user_id));
 if(profiles.error)return fail(profiles.error);
 const names=new Map(profiles.data.map(p=>[p.id,p.full_name]));
 openSheet('نرخ توافقی همکاری',`<div class="gc"><label class="srow">مسئول فنی <select id="dated_rate_member">${members.map(m=>`<option value="${esc(m.id)}">${esc(names.get(m.user_id)||'مسئول فنی')}</option>`).join('')}</select></label>
 <label class="srow">تاریخ شروع <input id="dated_rate_day" type="date" min="${tehranMinute().slice(0,10)}" value="${tehranMinute().slice(0,10)}"></label>
 <label class="srow">نرخ ساعتی (${RL()}) <input id="dated_rate_value" inputmode="numeric" dir="ltr" oninput="hourlyRateInput(this)"></label><p id="dated_rate_value_preview" class="mu" aria-live="polite" style="margin:4px 12px;font-size:12px" hidden></p>
 <div id="dated_rate_history"></div><p class="mu">تا تأیید مسئول فنی، نرخ فعلی حفظ می‌شود. پیشنهاد تا پایان روز شروع معتبر است و فقط روی نوبت‌های آینده اثر دارد. پیشنهاد تازه برای همان تاریخ جایگزین پیشنهاد قبلی می‌شود.</p>
 <button type="button" class="p wide" onclick="saveDatedRate('${id}',this)">ارسال پیشنهاد نرخ</button></div>`);
 const update=()=>{const m=members.find(m=>m.id===$('#dated_rate_member').value);const rates=m?.membership_rate_periods||[],day=$('#dated_rate_day').value;const rate=workingRules?.rateEffectiveOn(rates,day,0)||0;setHourlyRateField($('#dated_rate_value'),rate);
 $('#dated_rate_history').innerHTML=[...rates].sort((a,b)=>b.effective_on.localeCompare(a.effective_on)).map(r=>`<div class="srow">${esc(rateDateLabel(r.effective_on))} <b>${fmt(Number(r.hourly_rate))} ${RL()}</b></div>`).join('');};
 $('#dated_rate_member').onchange=update;$('#dated_rate_day').onchange=update;update();
}
async function saveDatedRate(id,button){
 const day=$('#dated_rate_day').value,rate=hourlyRateField($('#dated_rate_value')),member=$('#dated_rate_member').value;
 if(!member||!day||!Number.isSafeInteger(rate)||rate<1||rate>1000000000000)return msg('تاریخ و نرخ معتبر وارد کنید',1);
 button.disabled=true;
 try{const r=await sb.rpc('propose_membership_rate',{p_membership:member,p_day:day,p_rate:rate});if(r.error)return fail(r.error);closeSheet(1);await loadNt();home();msg('پیشنهاد برای مسئول فنی ارسال شد');}catch(e){fail(e)}finally{button.disabled=false}
}
function delPh(id){askYes('حذف داروخانه','این داروخانه برای همیشه حذف شود؟ این کار برگشت ندارد.','حذف',async()=>{
 const r=await sb.rpc('delete_pharmacy',{p_pharmacy:String(id)});if(r.error)return rpcFail(r.error);await loadMs();home();msg('داروخانه حذف شد')})}


