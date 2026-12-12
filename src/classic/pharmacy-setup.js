function npKind(v){S.npk=v;segSet($('#seg_pk'),v=='daily'?0:1);togglePhase1Hours(v)}
function epKind(v){S.epk=v;segSet($('#seg_pk'),v=='daily'?0:1);togglePhase1Hours(v)}
function pharmacyNoteField(id,value=''){return `<div class="gt">یادداشت شخصی</div><div class="gc ph-note"><label for="${id}" class="mu">توضیحات (اختیاری)</label><textarea id="${id}" maxlength="2000" rows="3" placeholder="یادداشت خود را وارد کنید…">${esc(value)}</textarea></div>`;}
const hoursDays=[6,0,1,2,3,4,5],hoursLetters=['ش','ی','د','س','چ','پ','ج'];
function hoursTimeField(key,label,value=''){
 const v=value==='24:00'?'00:00':value;
 return `<div class="hours-time-field"><span class="hours-time-label">${label}</span><div class="hours-time-control"><input type="hidden" data-${key} value="${esc(v)}"><button type="button" class="hours-time-pick" aria-label="${label}" onclick="hoursPickTime(this)"><span dir="ltr">${esc(v||'--:--')}</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg></button></div></div>`;
}
function hoursSetTime(input,value){input.value=value;input.nextElementSibling.querySelector('span').textContent=value||'--:--';}
function hoursPickTime(button){
 const input=button.previousElementSibling,[h,m]=(input.value||'09:00').split(':');
 const options=n=>Array.from({length:n},(_,i)=>{const v=String(i).padStart(2,'0');return [v,v]});
 wheel(button.getAttribute('aria-label'),[{it:options(24),v:h},{it:options(60),v:m}],v=>{if(input.isConnected)hoursSetTime(input,v.join(':'));},true,true);
}
function hoursFields(weekly={},kind='daily',required=S.me?.role==='owner'){
 const week=Object.fromEntries(hoursDays.map(d=>[d,weekly?.[d]||[]]));
 return `<div id="phase1_hours" data-week="${esc(JSON.stringify(week))}" ${kind==='24h'?'hidden':''}>
 <div class="gt">ساعات کاری داروخانه ${required?"*":"(اختیاری)"}</div><div class="gc hours-picker">
 <div class="hours-heading"><b>روزهای کاری</b><button type="button" class="hours-link" onclick="hoursSelectAll(this)">انتخاب همه</button></div>
 <div class="hours-days" role="group" aria-label="روزهای کاری">${hoursDays.map((d,i)=>`<button type="button" data-pick-day="${d}" aria-label="${workingDayNames[d]}" aria-pressed="false" onclick="hoursToggle(this)">${hoursLetters[i]}</button>`).join('')}</div>
 <p class="mu hours-count" data-hours-count aria-live="polite">۰ روز انتخاب شده</p>
 <div class="hours-time">${hoursTimeField('bulk-start','ساعت شروع')}${hoursTimeField('bulk-end','ساعت پایان')}</div>
 <p class="mu hours-hint">پایان قبل از شروع، یعنی روز بعد.</p>
 <button type="button" class="p wide" onclick="hoursApply(this)">اعمال به روزهای انتخاب‌شده</button></div>
 <div class="gt">خلاصه ساعات کاری هفته</div><div class="gc hours-summary" data-hours-summary>${hoursSummary(week)}</div></div>`;
}
function hoursSummary(week){return hoursDays.map(d=>`<div class="hours-summary-row" data-summary-day="${d}"><b>${workingDayNames[d]}</b><span class="${week[d]?.length?'hours-value':'mu'}">${week[d]?.length?week[d].map(([a,b])=>`<span dir="ltr">${esc(a)} – ${esc(b)}</span>`).join(''):'تعطیل'}</span><button type="button" class="hours-pencil" aria-label="ویرایش ${workingDayNames[d]}" onclick="hoursEdit(this,${d})"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5 4 4M4 20l4.5-1 12-12-3.5-3.5-12 12z"/></svg></button></div>`).join('');}
function hoursState(panel){return JSON.parse(panel.dataset.week);}
function hoursRefresh(panel,week){panel.dataset.week=JSON.stringify(week);panel.querySelector('[data-hours-summary]').innerHTML=hoursSummary(week);}
function hoursSelection(panel){return [...panel.querySelectorAll('[data-pick-day][aria-pressed="true"]')].map(b=>Number(b.dataset.pickDay));}
function hoursCount(panel){const n=hoursSelection(panel).length;panel.querySelector('[data-hours-count]').textContent=pn(n)+' روز انتخاب شده';panel.querySelector('.hours-link').textContent=n===7?'لغو انتخاب همه':'انتخاب همه';}
function hoursToggle(button){button.setAttribute('aria-pressed',button.getAttribute('aria-pressed')!=='true');hoursCount(button.closest('#phase1_hours'));}
function hoursSelectAll(button){const panel=button.closest('#phase1_hours'),select=hoursSelection(panel).length!==7;panel.querySelectorAll('[data-pick-day]').forEach(b=>b.setAttribute('aria-pressed',select));hoursCount(panel);}
function hoursRange(a,b){return /^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(a)&&/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(b)&&a!==b?[a,b==='00:00'?'24:00':b]:null;}
function hoursApply(button){const panel=button.closest('#phase1_hours');if(panel.querySelector('[data-hours-edit]'))return msg('ابتدا ویرایش روز را اعمال یا لغو کنید',1);const days=hoursSelection(panel),start=panel.querySelector('[data-bulk-start]'),end=panel.querySelector('[data-bulk-end]'),range=hoursRange(start.value,end.value);if(!days.length)return msg('حداقل یک روز را انتخاب کنید',1);if(!range)return msg('ساعت شروع و پایان معتبر و متفاوت وارد کنید',1);const week=hoursState(panel);if(days.some(d=>week[d]?.length>1)&&!confirm('بازه‌های قبلی روزهای انتخاب‌شده با یک بازه جایگزین شوند؟'))return;days.forEach(d=>week[d]=[range.slice()]);hoursRefresh(panel,week);hoursSetTime(start,'');hoursSetTime(end,'');panel.querySelectorAll('[data-pick-day]').forEach(b=>b.setAttribute('aria-pressed','false'));hoursCount(panel);msg('ساعات کاری اعمال شد');}
function hoursEdit(button,day){const panel=button.closest('#phase1_hours'),week=hoursState(panel),row=button.closest('[data-summary-day]');if(panel.querySelector('[data-hours-edit]'))return msg('ابتدا ویرایش روز قبلی را اعمال یا لغو کنید',1);const [a,b]=week[day]?.[0]||['',''];row.insertAdjacentHTML('afterend',`<div class="hours-edit" data-hours-edit><b>ویرایش ${workingDayNames[day]}</b>${week[day]?.length>1?'<p class="mu">با ذخیره، بازه‌های قبلی این روز با یک بازه جایگزین می‌شوند.</p>':''}<div class="hours-time">${hoursTimeField('edit-start','ساعت شروع',a)}${hoursTimeField('edit-end','ساعت پایان',b)}</div><div class="hours-actions"><button type="button" class="p" onclick="hoursSaveDay(this,${day},false)">اعمال</button><button type="button" onclick="hoursSaveDay(this,${day},true)">تعطیل</button><button type="button" class="hours-link" onclick="this.closest('[data-hours-edit]').remove()">انصراف</button></div></div>`);}
function hoursSaveDay(button,day,closed){const panel=button.closest('#phase1_hours'),edit=button.closest('[data-hours-edit]'),week=hoursState(panel),range=closed?null:hoursRange(edit.querySelector('[data-edit-start]').value,edit.querySelector('[data-edit-end]').value);if(!closed&&!range)return msg('ساعت شروع و پایان معتبر و متفاوت وارد کنید',1);week[day]=closed?[]:[range];hoursRefresh(panel,week);}
function getPhase1Hours(kind){if(kind==='24h')return {};const panel=$('#phase1_hours');if(!panel)return undefined;if(panel.querySelector('[data-hours-edit]')||panel.querySelector('[data-bulk-start]').value||panel.querySelector('[data-bulk-end]').value)return undefined;const week=hoursState(panel);return Object.values(week).some(r=>r.length)?week:null;}
function togglePhase1Hours(kind){const panel=$('#phase1_hours');if(panel)panel.hidden=kind==='24h';}
async function phase1SavePh(prefix,id=null){
 const n=$(prefix==='np'?'#np':'#ep_n').value.trim(),kind=prefix==='np'?S.npk:S.epk,raw=$('#'+prefix+'_hr').value.trim(),rate=raw?hourlyRateField($('#'+prefix+'_hr')):null,v=locVals(prefix),required=id?!!membershipPh(id)?.owner_id:S.me.role==='owner';
 if(!n||!kind||!v)return msg('نام و نوع داروخانه را وارد کنید',1);
 if((required&&rate===null)||(rate!==null&&(!Number.isSafeInteger(rate)||rate<1||rate>1000000000000)))return msg('نرخ پایه معتبر را وارد کنید',1);
 const hours=getPhase1Hours(kind);if(hours===undefined||(required&&hours===null))return msg('ساعات فعالیت را تکمیل و تغییرات را اعمال کنید',1);
 if(id&&S.privateNotes===null)return msg('یادداشت‌های شخصی بارگذاری نشده‌اند؛ دوباره تلاش کنید',1);
 const button=$('#phase1_save');if(!button||button.disabled)return;button.disabled=true;
 try{const r=await sb.rpc('phase1_save_pharmacy',{p_pharmacy:id,p_name:n,p_kind:kind,p_weekly:hours,p_rate:rate,p_note:$('#phase1_note').value,p_color:id?phCol(id):(S.npc||phDef()),...v});if(r.error)return fail(r.error);
 if(!id)S.cur=r.data;closeSheet(1);await loadMs();home();msg('اطلاعات داروخانه ذخیره شد');
 }catch(e){fail(e)}finally{button.disabled=false;}
}
async function newPh(){return phase1SavePh('np');}
function openPrivateNote(id){
 if(S.privateNotes===null)return msg('یادداشت بارگذاری نشده است؛ دوباره تلاش کنید',1);
 openSheet('یادداشت شخصی',pharmacyNoteField('private_note',S.privateNotes?.[id]||'')+`<button class="p wide" onclick="savePrivateNote('${id}',this)">ذخیره</button>`);
}
async function savePrivateNote(id,button){button.disabled=true;try{let r=await sb.rpc('set_my_pharmacy_note',{p_pharmacy:id,p_note:$('#private_note').value});if(r.error)return fail(r.error);S.privateNotes=S.privateNotes||{};S.privateNotes[id]=$('#private_note').value;closeSheet(1);msg('یادداشت ذخیره شد');}finally{button.disabled=false}}
function normalizeInviteCode(value){return String(value??'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[\s\-–—\u200e\u200f]/g,'').toUpperCase()}
function validInviteCode(value){return /^(?:[2-9A-HJ-NP-Z]{16}|[0-9A-F]{32})$/.test(value)}
function inviteGroups(value){return value.match(/.{1,4}/g)||[]}
async function joinPh(){const c=normalizeInviteCode($('#ic').value);if(!c)return msg('کد را وارد کنید',1);if(!validInviteCode(c))return msg('کد دعوت معتبر را وارد کنید.',1);
 let r;if(S.me.role==='owner'){const rate=hourlyRateField($('#join_hr')),kind=S.npk,hours=getPhase1Hours(kind);if(!kind||!Number.isSafeInteger(rate)||rate<1||rate>1000000000000||!hours)return msg('نوع، نرخ پایه و ساعات کاری را تکمیل کنید',1);r=await sb.rpc('accept_owner_invite',{p_code:c,p_rate:rate,p_kind:kind,p_weekly:hours});}else r=await sb.rpc('accept_invite',{p_code:c});if(r.error)return r.error.message==='invalid_invite'?msg('کد دعوت معتبر نیست، منقضی شده یا قبلاً استفاده شده است.',1):fail(r.error);S.cur=r.data;closeSheet(1);await loadMs();home();window.scrollTo(0,0);msg(S.me.role==='owner'?'به داروخانه پیوستید؛ نرخ توافقی همکاری را تنظیم کنید':'به داروخانه پیوستید')}
function mkInv(){const role=$('#ir').value;if(role==='owner')return askYes('دعوت مؤسس','با پذیرش دعوت، دفتر مشترک جداگانه ساخته می‌شود؛ سوابق دفتر شخصی بدون انتخاب و توافق منتقل نمی‌شوند.','ساخت دعوت',()=>mkInv2(role));return mkInv2(role)}
async function mkInv2(role){
 const panel=$('#invo'),uid=S.me?.id,pharmacy=S.cur;
 if(!panel||panel.dataset.busy||!uid||!pharmacy)return;
 panel.dataset.busy='1';
 try{
  const r=await sb.rpc('create_invite',{p_pharmacy:pharmacy,p_role:role});
  if(!panel.isConnected||S.me?.id!==uid||S.cur!==pharmacy||$('#ir')?.value!==role)return;
  if(r.error)return fail(r.error);
  const code=normalizeInviteCode(r.data);
  if(!validInviteCode(code))return msg('کد دعوت قابل نمایش نیست. دوباره تلاش کنید.',1);
  panel.innerHTML='<div class="invite-result"><div class="invite-result-title">کد دعوت آماده است</div><div class="invite-code latin" dir="ltr" aria-label="'+esc(code)+'">'+inviteGroups(code).map(group=>'<span>'+esc(group)+'</span>').join('')+'</div><button type="button" class="p wide invite-copy">کپی کد دعوت</button><div class="invite-meta mu"><span>۷ روز اعتبار</span><span aria-hidden="true">·</span><span>یک‌بار مصرف</span></div></div>';
  panel.querySelector('.invite-copy').onclick=function(){cpCode(this,code)};
 }finally{delete panel.dataset.busy}
}
