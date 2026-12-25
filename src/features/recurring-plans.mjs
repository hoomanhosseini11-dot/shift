import {decoratePlanningFields, planningMonth, planningDayRows} from './planning-ui.mjs';
import {mountPlanningWorkflows,renderDueWorkCards} from './planning-workflows.mjs';
import {expandSeries} from '../domain/scheduling.mjs';

const weekdays = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'];
const digits = new Intl.NumberFormat('fa-IR');
const dayFormat = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  timeZone: 'Asia/Tehran', day: 'numeric', month: 'long', year: 'numeric',
});
const timeFormat = new Intl.DateTimeFormat('fa-IR', {
  timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const formatDate = value => {const parts=Object.fromEntries(dayFormat.formatToParts(new Date(value.length===10?value+'T12:00:00Z':value)).map(p=>[p.type,p.value]));return parts.day+' '+parts.month+' '+parts.year;};
const dateRange=(a,b)=>formatDate(a)+(b==null?' · بدون تاریخ پایان':a===b?'':' تا '+formatDate(b));
const clockRange=(a,b)=>'\u2066'+a+' – '+b+'\u2069';


const localFields = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Tehran', calendar: 'gregory', numberingSystem: 'latn',
  year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
function tehranInput(value) {
  const fields = Object.fromEntries(localFields.formatToParts(new Date(value)).map(({type, value}) => [type, value]));
  return `${fields.year}-${fields.month}-${fields.day}T${fields.hour}:${fields.minute}`;
}

export function mountIncomingSubstitutes(root, rpc, pick, options={}) {
  if(pick&&typeof pick!=='function'){options=pick;pick=options.pick;}
  root.innerHTML = '<p role="status" aria-live="polite"></p><div></div>';
  let incomingBusy=false;const status=root.querySelector('[role="status"]');
  const content=root.querySelector('div');
  const refresh=mountPlanningWorkflows(content,{rpc,run,config:{...options,mode:'substitute',incomingOnly:true,pick},formatDate,tehranInput});
  async function run(action) {
    if (incomingBusy) return;
    incomingBusy=true;
    status.textContent='در حال دریافت پیشنهادها…';
    try {
      const message=await action?.();
      if(message)options.closeForm?.();
      await refresh();
      status.textContent=message||'';
    } catch (error) {
      if (error.code==='PGRST202' && !action) root.hidden=true;
      status.textContent=error.message==='invalid_actual_time'?'زمان کارکرد باید معتبر باشد و زمان پایان آن در آینده نباشد.':error.code==='P0001'&&/^[آ-ی]/u.test(error.message)?error.message:'پیشنهادها به‌روزرسانی نشدند. دوباره تلاش کنید.';
      options.feedback?.(status.textContent,true);
    } finally {
      incomingBusy=false;
    }
  }
  void run().then(()=>{if(options.selectedOccurrence&&root.isConnected){root.querySelector('[data-sub-occurrence="'+options.selectedOccurrence+'"] .planning-request-preview')?.click();options.onOpened?.();}});
}

export function mountRecurringPlans(root, config) {
  const {rpc, pharmacyId, pharmacistId, from, through}=config;
  const money=value=>config.formatMoney?.(Number(value))??digits.format(Number(value))+' ریال';
  const moneyUnit=config.moneyUnit?.()||'ریال';
  root.innerHTML = `
    <div class="planning-dashboard"><section class="card planning-calendar" data-calendar-frame></section>
    <div class="planning-side"><section class="card planning-day-card"><div class="ml" data-selected-title>نوبت‌های روز</div><ul data-calendar></ul></section>
    <section class="card planning-top"><div class="ml">عملیات برنامه‌ریزی</div><div class="planning-actions" data-actions><button class="mr" type="button" data-new-plan>ثبت شیفت ثابت</button></div><p role="status" aria-live="polite"></p><p class="mu" data-no-member hidden>برای ساخت برنامه، ابتدا مسئول فنی را به داروخانه متصل کنید.</p>
      <form data-plan-form hidden>
        <div class="gc recurring-inputs shift-form-group" data-plan-dates>
          <label class="srow shift-form-field"><span class="k">تعیین بازه زمانی (اختیاری)</span><span class="shift-form-switch"><input name="limit_range" type="checkbox" role="switch"><span class="ios" aria-hidden="true"></span></span></label>
          <p class="mu" data-range-note>برنامه از امروز تا زمان پایان دادن به آن ادامه دارد.</p>
          <label data-range-field hidden style="display:none">از تاریخ <input name="from" type="date" required disabled></label>
          <label data-range-field hidden style="display:none">تا تاریخ <input name="through" type="date" required disabled></label>
        </div>
        <div class="gc recurring-inputs shift-form-group" data-plan-hours>
          <label>ساعت شروع <input name="start" type="time" value="09:00" required></label>
          <label>ساعت پایان <input name="end" type="time" value="13:00" required></label>
        </div>
        <div class="gc recurring-inputs shift-form-group">
          <label class="srow planning-rate-line shift-form-field"><span class="k">نرخ ساعتی (${moneyUnit})</span><input name="rate" placeholder="وارد کنید" dir="ltr" inputmode="numeric" type="text" required></label>
        </div>
        <div class="planning-head"><b>انتخاب روزها</b><button class="c" type="button" data-select-days>انتخاب همه</button></div><fieldset class="planning-days"><legend class="planning-sr">روزهای هفته</legend>
          ${weekdays.map((day, i) => `<label title="${day}"><input type="checkbox" name="weekday" value="${i}" aria-label="${day}"><span>${["ش","ی","د","س","چ","پ","ج"][i]}</span></label>`).join(' ')}
        </fieldset><p class="mu" data-day-count aria-live="polite">۰ روز انتخاب شده</p>
        <div class="gc recurring-inputs shift-form-group">
          <label class="srow shift-form-field"><span class="k">تعیین ساعت جداگانه برای هر روز</span><span class="shift-form-switch"><input name="separate_hours" type="checkbox" role="switch"><span class="ios" aria-hidden="true"></span></span></label>
          <div data-day-head hidden class="planning-day-head"><span>روز هفته</span><span>شروع</span><span>پایان</span></div>
          <div data-day-hours hidden></div><p data-weekly-duration class="mu" hidden></p>
        </div>
        <div class="pv shift-form-preview">
          <p class="mu" data-shift-duration aria-live="polite"></p>
          <p data-rate-preview class="mu" aria-live="polite" hidden></p><p data-preview aria-live="polite"></p>
        </div>
        <p data-hours-warning role="status" hidden>بخشی از برنامه خارج از ساعات کاری داروخانه است. می‌توانید ارسال را ادامه دهید.</p>
        <p class="mu" data-conflict-warning role="status" hidden>بخشی از برنامه با نوبتی در داروخانهٔ انتخاب‌شده هم‌پوشانی دارد.</p>
        <button class="p wide" type="submit" disabled>ارسال برنامه</button><p data-modal-status role="status" class="planning-modal-status"></p>
      </form>
    </section></div><section class="card"><div class="planning-head"><div class="ml">درخواست‌ها</div><span class="planning-request-count" data-pending-count>۰</span></div><div data-request-group><h3>درخواست‌های برنامه</h3><ul data-requests></ul></div>
      <div data-request-group data-time-changes hidden><h3>درخواست‌های تغییر ساعت</h3><ul></ul></div></section>
      <section class="card"><div class="ml">برنامه‌های فعال</div><ul data-active-plans></ul></section><div data-workflows></div></div>`;

  const form = root.querySelector('form');
  const submit = form.querySelector('button[type="submit"]');
  const status = root.querySelector('section > [role="status"]');
  const newButton=root.querySelector('[data-new-plan]');
  const frame=root.querySelector('[data-calendar-frame]');
  const monthButtons=()=>[...frame.querySelectorAll('[data-month-move]')];
  if(config.actionContent)newButton.innerHTML=config.actionContent('calendar','ثبت شیفت ثابت','');
  let busy = false, lastDraft, activeModal;
  let timeEditsAvailable = false;
  let selectedDay=config.selectedDay||from, month=planningMonth(selectedDay), calendarRows=[];
  form.elements.from.value = from;
  form.elements.through.value = through;
  const members=config.founderMembers||[];
  const pharmacies=config.creationPharmacies?.length?config.creationPharmacies:[{
    id:pharmacyId,name:config.pharmacyName||'داروخانهٔ فعلی',mode:config.mode,
    agreementRate:config.agreementRate,outsideHours:config.outsideHours,
  }];
  const pharmacyById=new Map(pharmacies.map(p=>[p.id,p]));
  if(members.length){
    const label=document.createElement('label');label.className='srow shift-form-field';
    const caption=document.createElement('span');caption.className='k';caption.textContent='مسئول فنی';
    const select=document.createElement('select');select.name='person';select.required=true;
    for(const m of members){const option=document.createElement('option');option.value=m.id;option.textContent=m.name;select.append(option);}
    label.append(caption,select);form.querySelector('[data-plan-dates]').prepend(label);
  }
  const pharmacyRow=el('div','srow shift-form-field shift-pharmacy-row');
  pharmacyRow.append(el('span','k','داروخانه'));
  let pharmacySelect;
  if(pharmacies.length>1){
    pharmacySelect=document.createElement('select');pharmacySelect.name='pharmacy';pharmacySelect.required=true;
    for(const pharmacy of pharmacies){
      const option=document.createElement('option');option.value=pharmacy.id;option.textContent=pharmacy.name;pharmacySelect.append(option);
    }
    if(pharmacyById.has(pharmacyId))pharmacySelect.value=pharmacyId;
    if(config.pickPharmacy){
      pharmacySelect.hidden=true;
      const readout=el('b','v',pharmacySelect.selectedOptions[0]?.textContent||'');
      pharmacyRow.classList.add('tap');pharmacyRow.setAttribute('role','button');pharmacyRow.tabIndex=0;pharmacyRow.setAttribute('aria-haspopup','dialog');
      pharmacyRow.append(readout,pharmacySelect);
      pharmacyRow.addEventListener('click',()=>{if(!pharmacySelect.disabled)config.pickPharmacy(pharmacySelect,readout)});
      pharmacyRow.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();pharmacyRow.click()}});
      pharmacySelect.addEventListener('change',()=>{readout.textContent=pharmacySelect.selectedOptions[0]?.textContent||''});
    }else pharmacyRow.append(pharmacySelect);
  }else pharmacyRow.append(el('b','v',pharmacies[0].name));
  form.querySelector('[data-plan-dates]').prepend(pharmacyRow);
  const selectedPharmacy=()=>pharmacySelect?pharmacyById.get(pharmacySelect.value):pharmacies[0];
  const canCreate=!!pharmacistId||members.length>0;
  form.hidden=!canCreate||!!config.openForm;newButton.hidden=!canCreate;root.querySelector('[data-no-member]').hidden=canCreate;
  newButton.addEventListener('click',()=>{if(busy)return;if(config.openForm)config.openForm('ثبت شیفت ثابت',form);else form.hidden=!form.hidden;activeModal=form;});
  decoratePlanningFields(form,config.pick);
  const refreshWorkflows=mountPlanningWorkflows(root.querySelector('[data-workflows]'),{rpc,run,config:{...config,actions:root.querySelector('[data-actions]'),getRange:()=>month},formatDate,tehranInput});

  let menu;
  if(config.openCategory){
    const dashboard=root.querySelector('.planning-dashboard');
    dashboard.classList.add('planning-source-hidden');
    menu=el('div','planning-menu');root.prepend(menu);
    const add=(title,icon,sub,fn)=>{const b=actionButton('','mr');b.innerHTML=config.actionContent(icon,title,sub);b.dataset.menuIcon=icon;b.onclick=()=>{if(!busy)fn()};menu.append(b);return b;};
    const section=selector=>root.querySelector(selector)?.closest('section');
    const workflow=title=>[...root.querySelector('[data-workflows]').children].filter(n=>n.querySelector('h3')?.textContent===title);
    const open=(title,nodes)=>config.openCategory(title,nodes.filter(Boolean));
    if(canCreate){const register=add('ثبت شیفت ثابت','plus','',()=>newButton.click());register.classList.add('planning-register-row');register.innerHTML='<span class="plus">+</span><b>ثبت شیفت ثابت</b>';}
    add('شیفت‌های ثابت فعال','calendar','مشاهده و مدیریت برنامه‌ها',()=>open('شیفت‌های ثابت فعال',[section('[data-active-plans]'),]));
    add('درخواست‌ها','doc','ثبت و تغییر ساعت',()=>open('درخواست‌ها',[section('[data-pending-count]')])).dataset.requestMenu='';
    if(config.mode!=='founder')add('مدیریت جایگزین‌ها','users','معرفی و واگذاری شیفت‌ها',()=>open('مدیریت جایگزین‌ها',workflow('جایگزینی')));
    add('سوابق','clock','درخواست‌ها و برنامه‌های گذشته',()=>open('سوابق',[section('[data-pending-count]'),...workflow('پایان شیفت ثابت')]));
    add('تقویم شیفت‌های ثابت','calendar','مدیریت نوبت‌ها',()=>open('تقویم شیفت‌های ثابت',[frame,section('[data-calendar]')]));
    add('تطبیق سوابق','swap','بررسی سوابق شخصی و مشترک',()=>config.openReconciliationHistory?config.openReconciliationHistory():open('تطبیق سوابق',workflow('تطبیق دفتر شخصی و مشترک')));
    if(config.mode!=='founder')add('شیفت‌های نیازمند ثبت کارکرد','check','پیگیری شیفت‌های گذشته',()=>open('شیفت‌های نیازمند ثبت کارکرد',workflow('یادآوری ثبت کارکرد')));
    else add('بازه‌های بدون مسئول','clock','مدیریت پوشش داروخانه',()=>open('بازه‌های بدون مسئول',[...workflow('بازه‌های بدون مسئول'),...workflow('حضور اختیاری مؤسس')]));
  }
  const normalizeRate=value=>{const raw=String(value??'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,٬\s]/g,'');return /^\d+$/.test(raw)&&Number.isSafeInteger(Number(raw))?raw:'';};
  const dayTimes=new Map();
  const dayHours=form.querySelector('[data-day-hours]');
  function syncDayHours(){
    const separate=form.elements.separate_hours.checked;
    const chosen=[...form.querySelectorAll('input[name=weekday]:checked')].map(x=>Number(x.value));
    for(const row of [...dayHours.children]){const day=Number(row.dataset.day);if(!chosen.includes(day)){dayTimes.set(day,[row.querySelector('[data-start]').value,row.querySelector('[data-end]').value]);row.remove();}}
    if(separate)for(const day of chosen){if([...dayHours.children].some(x=>Number(x.dataset.day)===day))continue;
      const row=document.createElement('div');row.className='planning-day-row';row.dataset.day=day;
      row.innerHTML='<b class="planning-day-name">'+weekdays[day]+'</b><label>ساعت شروع <input type="time" data-start required></label><label>ساعت پایان <input type="time" data-end required></label>';
      const times=dayTimes.get(day)||[form.elements.start.value,form.elements.end.value];
      row.querySelector('[data-start]').value=times[0];row.querySelector('[data-end]').value=times[1];dayHours.append(row);
      decoratePlanningFields(row,config.pick);
      row.querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-label',weekdays[day]+'، '+(i?'ساعت پایان':'ساعت شروع')));
    }
    dayHours.hidden=!separate;dayHours.style.display=separate?'':'none';form.querySelector('[data-day-head]').hidden=!separate;form.querySelector('[data-weekly-duration]').hidden=!separate;
    for(const row of dayHours.children){row.querySelectorAll('input,button').forEach(el=>el.disabled=!separate);}
    form.querySelector('[data-plan-hours]').hidden=separate;
    for(const control of [form.elements.start,form.elements.end]){const label=control.closest('label');label.hidden=separate;label.style.display=separate?'none':'';control.disabled=separate;label.querySelectorAll('button').forEach(b=>b.disabled=separate);}
  }
  function readDraft() {
    const fields = new FormData(form);
    const pharmacy=selectedPharmacy();
    const fromDate=fields.has('limit_range')?fields.get('from'):from;
    const person=fields.get('person')||pharmacistId;
    const raw=normalizeRate(fields.get('rate'));const rate=pharmacy?.agreementRate?pharmacy.agreementRate(person,fromDate):(raw===''?0:config.toRials?.(raw)??Number(raw));
    return {
      from: fromDate,
      through: fields.has('limit_range')?fields.get('through'):null,
      rate,person,pharmacyId:pharmacy?.id,
      rules: fields.getAll('weekday').map(value => {
        const row=fields.has('separate_hours')?dayHours.querySelector('[data-day="'+value+'"]'):null;
        const start=row?.querySelector('[data-start]').value??fields.get('start'),end=row?.querySelector('[data-end]').value??fields.get('end');
        return {weekday:Number(value),start,end,offset:end<start?1:0};
      }),
    };
  }

  function updatePreview() {
    let occurrences = [];
    const limited=form.elements.limit_range.checked;
    for(const label of form.querySelectorAll('[data-range-field]')){label.hidden=!limited;label.style.display=limited?'':'none';label.querySelector('input').disabled=!limited;label.querySelectorAll('button').forEach(b=>b.disabled=!limited);}
    form.querySelector('[data-range-note]').hidden=limited;
    syncDayHours();
    const draft = readDraft();
    const pharmacy=selectedPharmacy();
    form.querySelector('[data-day-count]').textContent=digits.format(draft.rules.length)+' روز انتخاب شده';
    form.querySelector('[data-select-days]').textContent=draft.rules.length===7?'لغو انتخاب همه':'انتخاب همه';
    try {
      occurrences = expandSeries({
        id: 'preview', from: draft.from, through: draft.through??new Date(new Date(draft.from+'T12:00:00Z').getTime()+6*86400000).toISOString().slice(0,10),
        rules: draft.rules.map(rule => ({...rule, id: String(rule.weekday), endDayOffset: rule.offset})),
      });
    } catch {}
    form.elements.rate.readOnly=!!pharmacy?.agreementRate;
    if(pharmacy?.agreementRate)form.elements.rate.value=draft.rate?digits.format(config.fromMoney?.(draft.rate)??draft.rate):'';
    const minutes=value=>{const [h,m]=value.split(':').map(Number);return h*60+m;};
    const duration=(start,end)=>start&&end&&start!==end?(minutes(end)-minutes(start)+1440)%1440:0;
    const describe=(start,end)=>{const d=duration(start,end);return d?'مدت هر شیفت: '+digits.format(Math.floor(d/60))+' ساعت'+(d%60?' و '+digits.format(d%60)+' دقیقه':'')+(end<start?' · پایان در روز بعد':''):'ساعت شروع و پایان باید متفاوت باشند.';};
    const separate=form.elements.separate_hours.checked;
    const common=form.querySelector('[data-shift-duration]');common.hidden=separate;common.textContent=describe(form.elements.start.value,form.elements.end.value);
    const total=draft.rules.reduce((sum,r)=>sum+duration(r.start,r.end),0);const weekly=form.querySelector('[data-weekly-duration]');weekly.textContent='مجموع زمان هفتگی: '+digits.format(Math.floor(total/60))+' ساعت'+(total%60?' و '+digits.format(total%60)+' دقیقه':'');
    for(const row of dayHours.children){const start=row.querySelector('[data-start]').value,end=row.querySelector('[data-end]').value;const finalButton=row.querySelector('[data-end]').parentElement.querySelector('button');if(finalButton){finalButton.title=describe(start,end);finalButton.classList.toggle('planning-next-day',end<start);}}
    const ratePreview=form.querySelector('[data-rate-preview]');ratePreview.hidden=!(draft.rate>0);ratePreview.textContent=draft.rate>0?'نرخ قابل ثبت: '+money(draft.rate)+' در ساعت':'';
    const count = draft.rules.every(r=>duration(r.start,r.end)>0)?occurrences.length:0;
    form.querySelector('[data-hours-warning]').hidden = !occurrences.some(o => pharmacy?.outsideHours?.(o.date, o.start, o.end));
    form.querySelector('[data-conflict-warning]').hidden = !config.draftConflicts?.(draft.pharmacyId,draft.person,occurrences);
    form.querySelector('[data-preview]').textContent = count ? (draft.through==null?`${digits.format(count)} نوبت در هفته · بدون تاریخ پایان`:`${digits.format(count)} نوبت`) : 'ساعت، بازه و روزهای هفته را بررسی کنید.';
    submit.textContent=pharmacy?`ارسال برنامه برای «${pharmacy.name}»`:'ارسال برنامه';
    if(pharmacySelect)pharmacySelect.disabled=busy;
    submit.disabled = busy || !pharmacy || !count || !Number.isSafeInteger(draft.rate) || draft.rate < 1 || !form.checkValidity();
  }

  function item(text,empty=false) {
    const element = document.createElement('li');
    element.textContent = text;if(empty)element.className='planning-empty';
    return element;
  }

  function el(tag,cls,text) {
    const node=document.createElement(tag);
    if(cls)node.className=cls;
    if(text!=null)node.textContent=text;
    return node;
  }
  function badge(state,label){
    return el('span','planning-status planning-status--'+(['pending','accepted','rejected'].includes(state)?state:'neutral')+' st '+(state==='pending'?'p':state==='accepted'?'s':state==='rejected'?'x':''),label);
  }
  function actionButton(label,cls='c'){
    const button=el('button',cls,label);button.type='button';return button;
  }
  function summaryRows(parent, pairs){
    const table=el('div','gc planning-summary-rows');
    for(const [key,value] of pairs){
      const row=el('div','srow planning-summary-row');
      const label=el('span','k',key),detail=el('b','v',value);
      row.append(label,detail);table.append(row);
    }
    parent.append(table);return table;
  }
  function personName(id){
    const supplied=config.personName?.(id);
    return supplied||members.find(m=>m.id===id)?.name||(id===pharmacistId?'شما':'مسئول فنی');
  }
  function planDetails(parent,request){
    const rules=request.rules||[];
    const states={pending:'در انتظار پذیرش',accepted:'پذیرفته‌شده',rejected:'ردشده',ended:'پایان‌یافته'};
    parent.append(badge(request.status,states[request.status]||'وضعیت برنامه'));
    let count;
    try {if(request.ends_on!=null)count=expandSeries({id:'preview',from:request.starts_on,through:request.ends_on,
      rules:rules.map((rule,i)=>({id:String(i),weekday:rule.weekday,start:rule.start_time.slice(0,5),end:rule.end_time.slice(0,5),endDayOffset:rule.end_day_offset||0}))}).length;} catch {}
    const pairs=[['مسئول فنی',personName(request.pharmacist_id)],['بازه',dateRange(request.starts_on,request.ends_on)]];
    if(count!=null)pairs.push(['تعداد نوبت',digits.format(count)]);
    const rates=[...new Set(rules.map(r=>Number(r.hourly_rate)).filter(Number.isFinite))];
    if(rates.length===1)pairs.push(['نرخ ساعتی',money(rates[0])]);
    summaryRows(parent,pairs);
    if(rules.length){
      summaryRows(parent,rules.map(r=>[weekdays[r.weekday]||'روز کاری',clockRange(r.start_time.slice(0,5),r.end_time.slice(0,5))+(r.end_day_offset?' (روز بعد)':'')+(rates.length!==1?' · '+money(r.hourly_rate):'')]));
    }
    if(request.reason)summaryRows(parent,[['دلیل',request.reason]]);
  }
  function modalAction(parent,title,form,label=title){
    const button=actionButton(label,'c wide');
    button.classList.add('planning-modal-action');
    form.hidden=true;
    if(!form.querySelector('[data-modal-status]')){
      const response=el('p','planning-modal-status');response.setAttribute('role','status');response.dataset.modalStatus='';
      form.append(response);
    }
    parent.append(button,form);
    button.addEventListener('click',()=>{
      if(busy)return;
      if(config.openForm)config.openForm(title,form);
      else form.hidden=!form.hidden;
      activeModal=form;
    });
    return button;
  }
  function compactRequest(row,title,subtitle,status,count){
    if(!config.openCategory)return row;
    const detail=el('div','planning-request-detail');detail.hidden=true;
    while(row.firstChild)detail.append(row.firstChild);
    row.dataset.requestStatus=status;const preview=actionButton('','planning-request-preview');
    const main=el('span','');main.append(el('b','',title),el('span','mu',subtitle));
    const meta=el('span','');if(count!=null)meta.append(el('b','',digits.format(count)+' شیفت'));
    meta.append(badge(status,({pending:'در انتظار تأیید',accepted:'پذیرفته‌شده',rejected:'ردشده',superseded:'پایان اعتبار',ended:'پایان‌یافته'})[status]||status));
    preview.append(main,meta,el('span','planning-chevron',''));row.append(preview,detail);preview.onclick=()=>config.openForm('جزئیات '+title,detail);return row;
  }
  function requestCard(request,active=false) {
    const row=item('');
    row.className='planning-request-card';
    row.dataset.planRequest=request.series_id;
    planDetails(row,request);
    if(request.can_respond){
      const review=el('form','planning-review-form');
      planDetails(review,request);
      const actions=el('div','planning-card-actions');
      const accept=actionButton('پذیرش نهایی','p wide');
      const reject=actionButton('رد برنامه','d wide');
      const reason=el('label','planning-reject-reason');
      const reasonInput=document.createElement('input');reasonInput.name='reason';reasonInput.maxLength=300;
      reason.append(el('span','k','دلیل رد'),reasonInput);reason.hidden=true;
      actions.append(accept,reject);review.append(reason,actions);
      review.addEventListener('submit',event=>event.preventDefault());
      accept.addEventListener('click',()=>{if(busy)return;void run(async()=>{
        await rpc('respond_plan',{p_request:request.request_id,p_version:request.base_version,p_accept:true});
        selectedDay=request.starts_on;month=planningMonth(selectedDay);
        return 'برنامه پذیرفته شد.';
      });});
      reject.addEventListener('click',()=>{if(busy)return;if(reason.hidden){reason.hidden=false;reasonInput.focus();reject.textContent='تأیید رد برنامه';return;}
        const text=reasonInput.value.trim();if(!text){review.querySelector('[data-modal-status]').textContent='دلیل رد را بنویسید.';reasonInput.focus();return;}
        void run(async()=>{await rpc('respond_plan',{p_request:request.request_id,p_version:request.base_version,p_accept:false,p_reason:text});return 'درخواست برنامه رد شد.'});
      });
      modalAction(row,'بررسی درخواست برنامه',review,'بررسی و پاسخ به درخواست');
    }
    return compactRequest(row,active?'شیفت ثابت':'درخواست ثبت شیفت ثابت',dateRange(request.starts_on,request.ends_on)+(config.mode==='founder'?' · '+personName(request.pharmacist_id):''),request.status,(()=>{try{if(request.ends_on==null)return null;return expandSeries({id:'preview',from:request.starts_on,through:request.ends_on,rules:(request.rules||[]).map((r,i)=>({id:String(i),weekday:r.weekday,start:r.start_time.slice(0,5),end:r.end_time.slice(0,5),endDayOffset:r.end_day_offset||0}))}).length}catch{return null}})());
  }
  function changeDetails(parent,request){
    const states={pending:'در انتظار پذیرش',accepted:'پذیرفته‌شده',rejected:'ردشده',superseded:'اعتبار درخواست پایان یافت'};
    parent.append(badge(request.status,states[request.status]||'وضعیت درخواست'));
    const changes=[...(request.changes||[])].sort((a,b)=>String(a.old_start).localeCompare(String(b.old_start)));
    const hours=(start,end)=>clockRange(timeFormat.format(new Date(start)),timeFormat.format(new Date(end)));
    if(changes.length>1){
      const first=changes[0],last=changes.at(-1);
      summaryRows(parent,[['تعداد نوبت',digits.format(changes.length)],['بازه',formatDate(first.old_start)+' تا '+formatDate(last.old_start)]]);
    }
    const list=el('div','planning-compact-list');
    changes.forEach(change=>summaryRows(list,[['تاریخ',formatDate(change.old_start)],['ساعت قبلی',hours(change.old_start,change.old_end)],['ساعت پیشنهادی',hours(change.start,change.end)]]));
    if(changes.length>1){
      const details=el('details','planning-change-details');
      details.append(el('summary','','مشاهده جزئیات '+digits.format(changes.length)+' نوبت'),list);
      parent.append(details);
    }else parent.append(list);
  }
  function timeChangeCard(request){
    const row=item('');row.className='planning-request-card';
    changeDetails(row,request);
    if(request.can_decide){
      const review=el('form','planning-review-form');
      changeDetails(review,request);
      review.querySelector('details')?.setAttribute('open','');
      const actions=el('div','planning-card-actions');
      for(const [accept,label,cls] of [[true,'پذیرش تغییر ساعت','p wide'],[false,'رد تغییر ساعت','d wide']]){
        const button=actionButton(label,cls);
        button.addEventListener('click',()=>{if(busy)return;void run(async()=>{
          await rpc('decide_time_change',{p_request:request.id,p_accept:accept});
          return accept?'تغییر ساعت پذیرفته شد.':'درخواست تغییر ساعت رد شد.';
        });});
        actions.append(button);
      }
      review.append(actions);review.addEventListener('submit',event=>event.preventDefault());
      modalAction(row,'بررسی تغییر ساعت',review,'بررسی و پاسخ به تغییر ساعت');
    }
    const changes=request.changes||[];return compactRequest(row,'تغییر ساعت شیفت',changes.length?formatDate(changes[0].old_start)+' تا '+formatDate(changes.at(-1).old_start):'',request.status,changes.length);
  }

  function appendTimeChangeForm(element, row, version) {
    const entry = document.createElement('div');
    entry.innerHTML = `
      <form>
        <div class="planning-scope-title" >نوبت‌های مشمول تغییر</div><fieldset class="planning-segment planning-scope-segment" aria-label="نوبت‌های مشمول تغییر">
          <label><input type="radio" name="scope" value="one" checked><span>فقط همین نوبت</span></label>
          <label><input type="radio" name="scope" value="following"><span>همین نوبت و نوبت‌های بعدی</span></label>
        </fieldset>
        <div class="gc recurring-inputs shift-form-group">
          <label>ساعت شروع پیشنهادی <input name="start" type="time" required></label>
          <label>ساعت پایان پیشنهادی <input name="end" type="time" required></label>
        </div>
        <p>ساعت تهران · اگر پایان زودتر از شروع باشد، پایان در روز بعد است.</p>
        <button class="p" type="submit">ارسال درخواست تغییر ساعت</button>
        <p data-time-change-status role="status"></p>
      </form>`;
    const edit = entry.querySelector('form');
    edit.elements.start.value = tehranInput(row.starts_at).slice(11);
    edit.elements.end.value = tehranInput(row.ends_at).slice(11);
    edit.addEventListener('submit', event => {
      event.preventDefault();
      void run(async () => {
        const response = edit.querySelector('[data-time-change-status]');
        response.textContent = '';
        try {
          await rpc(config.mode==='personal'?'change_personal_time':'request_time_change', {...version, p_following: edit.elements.scope.value === 'following',
            p_start: edit.elements.start.value, p_end: edit.elements.end.value});
        } catch (error) {
          response.textContent = error.code === 'P0001' ? error.message : 'درخواست ذخیره نشد. وضعیت نوبت را بررسی کنید.';
          throw error;
        }
        return config.mode==='personal'?'ساعت برنامه تغییر کرد.':'درخواست تغییر ساعت برای طرف مقابل ارسال شد.';
      });
    });
    modalAction(element,'تغییر ساعت برنامه',edit);
  }

  function calendarCard(row) {
    const states = {unreported: 'در انتظار ثبت کارکرد', submitted: 'در انتظار تأیید کارکرد', rejected: 'کارکرد رد شد', not_performed: 'انجام نشد'};
    const ledgerStates = {voided: 'کارکرد باطل شد', confirmed: 'کارکرد تأیید شد',
      pending: 'اصلاح کارکرد در انتظار تأیید', rejected: 'اصلاح کارکرد رد شد'};
    const future=new Date(row.ends_at)>new Date();
    const workStatus = future&&row.completion_state==='unreported'?'برنامه‌ریزی‌شده':ledgerStates[row.shift_status] ?? states[row.completion_state];
    const element=item('');element.className='planning-occurrence-card';
    element.append(badge(row.shift_status==='confirmed'?'accepted':row.shift_status==='rejected'?'rejected':'pending',workStatus||'نوبت برنامه'));
    const pairs=[['تاریخ',formatDate(row.starts_at)],['ساعت',clockRange(timeFormat.format(new Date(row.starts_at)),timeFormat.format(new Date(row.ends_at)))]];
    if(config.mode==='founder')pairs.unshift(['مسئول فنی',personName(row.pharmacist_id)]);
    if(row.amount!=null)pairs.push(['مبلغ',money(row.amount)]);
    summaryRows(element,pairs);
    element.dataset.occurrence = row.occurrence_id;
    const version = {p_occurrence: row.occurrence_id, p_version: row.version};

    if (timeEditsAvailable && row.series_id && !row.shift_id && row.completion_state === 'unreported' && new Date(row.starts_at).getTime() > Date.now()) {
      appendTimeChangeForm(element, row, version);
    }

    if (row.work_rejection_reason) {
      const reason = document.createElement('p');
      reason.textContent = 'دلیل رد: ' + row.work_rejection_reason;
      element.append(reason);
    }

    if (row.can_report && !future) {
      const entry = document.createElement('div');
      entry.innerHTML = `
        <form data-work-form>
          <div class="gc recurring-inputs shift-form-group">
            <label>شروع واقعی <input name="start" type="datetime-local" required></label>
            <label>پایان واقعی <input name="end" type="datetime-local" required></label>
          </div>
          <p>ساعت تهران · نرخ ساعتی ${money(row.hourly_rate)}</p>
          <button class="p" type="submit">${config.mode==='personal'?'ثبت کارکرد':'ارسال کارکرد'}</button>
        </form>`;
      const workForm = entry.querySelector('form');
      workForm.elements.start.value = tehranInput(row.starts_at);
      workForm.elements.end.value = tehranInput(row.ends_at);
      workForm.addEventListener('submit', event => {
        event.preventDefault();
        const data = new FormData(workForm);
        void run(async () => {
          await rpc('report_work_tehran', {...version, p_start: data.get('start'), p_end: data.get('end')});
          return config.mode==='personal'?'کارکرد ثبت شد.':'کارکرد برای مؤسس ارسال شد.';
        });
      });
      modalAction(element,row.completion_state==='unreported'?'ثبت ساعت واقعی':'اصلاح ساعت واقعی',workForm);
    }

    if (row.can_decide) {
      const review = document.createElement('form');
      review.dataset.reviewForm = '';
      review.innerHTML = `
        <button class="p" type="button">تأیید کارکرد</button>
        <label>دلیل رد کارکرد <input name="reason" required maxlength="300"></label>
        <button type="submit" class="c">رد کارکرد</button>`;
      review.querySelector('button[type="button"]').addEventListener('click', () => {
        void run(async () => {
          await rpc('confirm_work', version);
          return 'کارکرد تأیید شد.';
        });
      });
      review.addEventListener('submit', event => {
        event.preventDefault();
        const reason = review.elements.reason.value.trim();
        if (!reason) {
          const error=review.querySelector('[data-modal-status]');
          if(error)error.textContent='دلیل رد را بنویسید.';
          status.textContent = 'دلیل رد را بنویسید.';
          return;
        }
        void run(async () => {
          await rpc('reject_work', {...version, p_reason: reason});
          return 'کارکرد برای اصلاح برگردانده شد.';
        });
      });
      modalAction(element,'بررسی کارکرد',review);
    }
    if(config.openCategory&&config.mode!=='founder'){
      const sub=root.querySelector('[data-sub-occurrence="'+row.occurrence_id+'"] .planning-request-detail');
      if(sub){const manage=actionButton('مدیریت جایگزین','c wide');manage.onclick=()=>config.openForm('جزئیات جایگزینی',sub);element.append(manage);}
    }
    if (row.shift_status === 'confirmed') appendFinancialActions(element, row);
    if(config.openCategory){
      const detail=el('div','planning-request-detail');detail.hidden=true;
      while(element.firstChild)detail.append(element.firstChild);
      const preview=actionButton('','planning-request-preview');
      const main=el('span','');main.append(el('b','',clockRange(timeFormat.format(new Date(row.starts_at)),timeFormat.format(new Date(row.ends_at)))),el('span','mu',formatDate(row.starts_at)));
      const meta=el('span','');meta.append(badge(row.shift_status==='confirmed'?'accepted':row.shift_status==='rejected'?'rejected':'pending',workStatus||'نوبت برنامه'));
      preview.append(main,meta,el('span','planning-chevron',''));element.append(preview,detail);
      preview.onclick=()=>config.openForm('جزئیات نوبت',detail);
    }
    return element;
  }

  function appendFinancialActions(element, row) {
    const confirmed = Number(row.paid_confirmed);
    const pending = Number(row.paid_pending);
    const remaining = Number(row.amount) - confirmed - pending;
    const summary = document.createElement('p');
    summary.textContent = `تأییدشده: ${money(confirmed)} · در انتظار: ${money(pending)} · مانده: ${money(Number(row.amount) - confirmed)}`;
    element.append(summary);
    const request = row.cancellation_request;

    if (request) {
      const message = document.createElement('p');
      message.textContent = 'ابطال در انتظار پاسخ · ' + request.reason;
      element.append(message);
      if (request.can_decide) {
        for (const [accept, label] of [[true, 'پذیرش ابطال'], [false, 'رد ابطال']]) {
          addAction(element, label, 'decide_work_cancellation', {p_request: request.id, p_accept: accept},
            accept ? 'کارکرد باطل شد.' : 'درخواست ابطال رد شد.');
        }
      }
    } else if (row.can_request_cancellation) {
      const cancel = document.createElement('form');
      cancel.innerHTML = '<label>دلیل ابطال <input name="reason" required maxlength="300"></label> <button class="c">درخواست ابطال</button>';
      cancel.addEventListener('submit', event => {
        event.preventDefault();
        const reason = cancel.elements.reason.value.trim();
        if (!reason) { status.textContent = 'دلیل ابطال را بنویسید.'; return; }
        void run(async () => {
          await rpc('request_work_cancellation', {p_occurrence: row.occurrence_id, p_reason: reason});
          return 'درخواست ابطال ارسال شد.';
        });
      });
      element.append(cancel);
    }

    if (row.can_pay) {
      const payment = document.createElement('form');
      payment.innerHTML = '<label>مبلغ پرداخت (ریال) <input name="amount" type="number" min="1" step="1" required></label> <button class="c">ثبت پرداخت</button>';
      payment.elements.amount.max = remaining;
      const attempts = new Map();
      payment.addEventListener('submit', event => {
        event.preventDefault();
        const amount = Number(payment.elements.amount.value);
        if (!Number.isSafeInteger(amount) || amount < 1 || amount > remaining) return;
        if (busy) return;
        if (!attempts.has(amount)) attempts.set(amount, crypto.randomUUID());
        void run(async () => {
          await rpc('create_work_payment', {p_shift: row.shift_id, p_amount: amount, p_operation: attempts.get(amount)});
          return 'پرداخت برای تأیید مسئول فنی ثبت شد.';
        });
      });
      element.append(payment);
    }
    for (const payment of row.pending_payments) {
      if (!payment.can_decide) continue;
      const pendingPayment = document.createElement('p');
      pendingPayment.textContent = `پرداخت ${money(payment.amount)}`;
      addAction(pendingPayment, 'تأیید دریافت', 'decide_work_payment',
        {p_payment: payment.id, p_accept: true}, 'دریافت تأیید شد.');
      addAction(pendingPayment, 'رد دریافت', 'decide_work_payment',
        {p_payment: payment.id, p_accept: false}, 'دریافت رد شد.');
      element.append(pendingPayment);
    }
  }

  function addAction(container, label, method, params, message) {
    const control = document.createElement('button');
    control.type = 'button';
    control.className = 'c';
    control.textContent = label;
    control.addEventListener('click', () => void run(async () => {
      await rpc(method, params);
      return message;
    }));
    container.append(control);
  }

  function renderCalendar(){
    const counts=new Map();for(const r of calendarRows){const d=tehranInput(r.starts_at).slice(0,10);counts.set(d,(counts.get(d)||0)+1);}
    const days=month.days.map((iso,i)=>({day:i+1,cls:[counts.has(iso)?'n':'',iso===selectedDay?'sel':'',iso===from?'tdy':'',iso<from?'pst':''].filter(Boolean).join(' '),
      attrs:`data-calendar-day="${iso}" role="button" tabindex="0" aria-label="${formatDate(iso)}" aria-pressed="${iso===selectedDay}"`,
      mark:counts.has(iso)?'<span class="cdt"><u style="background:var(--pr)"></u></span>':''}));
    frame.innerHTML=config.calendarFrame({title:'تقویم برنامه‌ریزی',month:month.monthName,year:month.year,cells:config.calendarDayGrid(month.offset,days),previous:'data-month-move="-1"',next:'data-month-move="1"',legend:'<span><i style="border:2px dashed var(--pr);width:6px;height:6px"></i>برنامه‌ریزی‌شده</span>'});
    monthButtons().forEach(b=>{b.disabled=busy;b.addEventListener('click',()=>{if(busy)return;month=planningMonth(Number(b.dataset.monthMove)<0?month.previous:month.next);selectedDay=month.start;calendarRows=[];renderCalendar();void run();});});
    frame.querySelectorAll('[data-calendar-day]').forEach(b=>{const choose=()=>{if(busy)return;selectedDay=b.dataset.calendarDay;for(const cell of frame.querySelectorAll('[data-calendar-day]')){const active=cell.dataset.calendarDay===selectedDay;cell.classList.toggle('sel',active);cell.setAttribute('aria-pressed',String(active));}renderSelectedDay();};b.addEventListener('click',choose);b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();frame.querySelector('[data-calendar-day="'+selectedDay+'"]')?.focus();}});});
    renderSelectedDay();
  }
  function renderSelectedDay(){
    (root.querySelector('[data-selected-title]')||document.querySelector('[data-selected-title]')).textContent='نوبت‌های '+formatDate(selectedDay);
    const rows=planningDayRows(calendarRows,selectedDay,v=>tehranInput(v).slice(0,10));
    (root.querySelector('[data-calendar]')||document.querySelector('[data-calendar]')).replaceChildren(...(rows.length?rows.map(calendarCard):[item('برای این روز نوبتی ثبت نشده است.',true)]));
    decoratePlanningFields(root,config.pick);
    root.dispatchEvent(new CustomEvent('planning-day-changed',{bubbles:true,detail:{day:selectedDay}}));
  }

  async function load() {
    const [requests, calendar, changes, workflow] = await Promise.all([
      rpc('schedule_plan_requests', {p_pharmacy: pharmacyId}),
      rpc('schedule_calendar', {p_pharmacy: pharmacyId, p_from: month.start, p_through: month.end}),
      config.mode==='personal'&&config.timeChanges ? Promise.resolve([]) : config.timeChanges ? rpc('time_change_requests', {p_pharmacy: pharmacyId}).catch(error => {
        if (error.code !== 'PGRST202') throw error;
        return null;
      }) : null,
      refreshWorkflows(),
    ]);
    timeEditsAvailable = changes !== null;
    const changeSection = root.querySelector('[data-time-changes]');
    changeSection.hidden = !timeEditsAvailable;
    changeSection.querySelector('ul').replaceChildren(...(changes?.length ? changes.slice().sort((a,b)=>Number(b.status==='pending')-Number(a.status==='pending')).map(timeChangeCard) : [item('درخواستی وجود ندارد.',true)]));
    const visibleRequests=requests.slice().sort((a,b)=>Number(b.status==='pending')-Number(a.status==='pending'));
    root.querySelector('[data-requests]').replaceChildren(...(visibleRequests.length ? visibleRequests.map(requestCard) : [item('درخواستی وجود ندارد.',true)]));
    const active=(workflow?.series||[]).filter(r=>(r.state==='accepted'||(r.state==='ended'&&r.last_attendance_on>=from))&&(r.ends_on==null||r.ends_on>=from));
    const acceptedById=new Map(requests.filter(r=>r.status==='accepted').map(r=>[r.series_id,r]));
    root.querySelector('[data-active-plans]').replaceChildren(...(active.length?active.map(r=>acceptedById.has(r.id)?requestCard({...acceptedById.get(r.id),status:r.state==='ended'?'ended':'accepted'},true):requestCard({...r,series_id:r.id,status:r.state==='ended'?'ended':'accepted',rules:r.rules||[],pharmacist_id:r.pharmacist_id||pharmacistId},true)):[item('برنامه فعالی ثبت نشده است.',true)]));
    for(const r of active){const detail=root.querySelector('[data-active-plans] [data-plan-request="'+r.id+'"] .planning-request-detail');const action=root.querySelector('[data-series-end="'+r.id+'"]');if(detail&&action){const heading=el('h3','planning-detail-heading','مدیریت برنامه');detail.append(heading,action);}}
    root.querySelector('[data-pending-count]').textContent=digits.format(requests.filter(r=>r.status==='pending').length+(changes||[]).filter(r=>r.status==='pending').length)+' در انتظار';
    if(menu){const b=menu.querySelector('[data-request-menu]');b.querySelector('.planning-menu-count')?.remove();const n=requests.filter(r=>r.status==='pending').length+(changes||[]).filter(r=>r.status==='pending').length;if(n){const c=el('span','planning-menu-count',digits.format(n));b.append(c);}}
    calendarRows=calendar;renderCalendar();
    for(const group of config.openCategory?[]:root.querySelectorAll('[data-request-group]')){const list=group.querySelector('ul');if(!list||list.parentElement.tagName==='DETAILS')continue;const details=el('details','planning-history-fold');details.append(el('summary','','مشاهده درخواست‌ها'));details.open=!!group.querySelector('.planning-status.pending');list.before(details);details.append(list);}
  }

  async function run(action) {
    if (busy) return;
    busy = true;
    newButton.disabled=true;monthButtons().forEach(b=>b.disabled=true);
    updatePreview();
    status.textContent = 'در حال دریافت اطلاعات…';
    const modalStatus=!activeModal?.hidden&&activeModal?.isConnected?activeModal.querySelector('[data-modal-status]'):null;
    if(modalStatus)modalStatus.textContent='';
    let message;
    try {
      message = await action?.();
      if (message){status.textContent=message;config.closeForm?.();}
      config.closeCategory?.();await load();
      if (!message) status.textContent = '';else{config.onComplete?.();config.feedback?.(message);}
      return true;
    } catch (error) {
      const detail = error.code === 'P0001' && /^[آ-ی]/u.test(error.message) ? error.message : '';
      status.textContent = message
        ? message + ' به‌روزرسانی صفحه کامل نشد.'
        : detail || 'عملیات کامل نشد. بازه یا آخرین وضعیت برنامه را بررسی کنید و دوباره تلاش کنید.';
      if(modalStatus)modalStatus.textContent=status.textContent;
      config.feedback?.(status.textContent,true);
      return false;
    } finally {
      busy = false;
      newButton.disabled=false;monthButtons().forEach(b=>b.disabled=false);
      updatePreview();
    }
  }

  form.querySelector('[data-select-days]').addEventListener('click',()=>{const days=[...form.querySelectorAll('input[name=weekday]')],select=days.some(d=>!d.checked);days.forEach(d=>d.checked=select);updatePreview();});
  let previewQueued=false;const queuePreview=()=>{if(previewQueued)return;previewQueued=true;queueMicrotask(()=>{previewQueued=false;updatePreview();});};
  form.elements.rate.addEventListener('input',()=>{const raw=normalizeRate(form.elements.rate.value);form.elements.rate.value=raw?digits.format(Number(raw)):'';});
  pharmacySelect?.addEventListener('change',()=>{form.elements.rate.value='';updatePreview();});
  form.addEventListener('input', queuePreview);
  form.addEventListener('change', queuePreview);
  form.addEventListener('submit', event => {
    event.preventDefault();
    updatePreview();
    if (submit.disabled) return;
    const draft = readDraft();
    const pharmacy=selectedPharmacy();
    const key = JSON.stringify(draft);
    if (lastDraft?.key !== key) lastDraft = {key, operation: crypto.randomUUID()};
    void run(async () => {
      await rpc('create_series', {
        p_pharmacy: draft.pharmacyId, p_person: draft.person, p_from: draft.from,
        p_through: draft.through, p_rate: draft.rate, p_rules: draft.rules, p_operation: lastDraft.operation,
      });
      selectedDay=draft.from;month=planningMonth(selectedDay);
      return pharmacy.mode==='personal'?'برنامه ثبت شد.':'برنامه برای پذیرش ارسال شد.';
    });
  });
  root.planningRefresh=()=>run();
  renderCalendar();void run().then(ok=>{if(!ok){config.onInitialError?.();return;}if(root.isConnected&&config.selectedDay&&config.openCategory){config.openCategory('نوبت‌های '+formatDate(selectedDay),[root.querySelector('.planning-day-card')]);if(config.selectedOccurrence)document.querySelector('[data-occurrence="'+config.selectedOccurrence+'"] .planning-request-preview')?.click();}});
}

export async function mountHomeDueWork(root,config){
  let busy=false;
  const run=async action=>{
    if(busy)return;busy=true;
    try{const message=await action();config.closeForm?.();await config.onComplete?.(message);}
    catch(error){config.feedback?.(error.message==='invalid_actual_time'?'زمان واقعی پایان باید گذشته و بعد از شروع باشد.':'عملیات انجام نشد؛ وضعیت شیفت را بررسی کنید.',true);}
    finally{busy=false;}
  };
  try{
    const [due,slots,incoming]=await Promise.all([config.rpc('due_work_results',{}),config.rpc('substitute_work_cards',{p_pharmacy:config.pharmacyId}),config.rpc('incoming_substitute_cards',{}).catch(()=>[])]);
    const unique=[...slots,...incoming.filter(s=>s.recipient&&!slots.some(x=>x.occurrence_id===s.occurrence_id))];
    const matching=unique.filter(s=>due.some(d=>d.occurrence_id===s.occurrence_id)&&(!config.occurrenceId||s.occurrence_id===config.occurrenceId));
    if(!root.isConnected)return;
    if(!matching.length){if(config.occurrenceId){root.hidden=false;root.textContent="این نوبت دیگر نیازمند ثبت کارکرد نیست یا در دسترس نیست.";}else root.hidden=true;return;}
    const title=document.createElement('div');title.className='gt';title.textContent='شیفت‌های نیازمند ثبت کارکرد';
    root.replaceChildren(title);root.hidden=false;
    await renderDueWorkCards(root,due,matching,{config,run,rpc:config.rpc,formatDate,tehranInput});
    if(root.isConnected)config.compactPreview?.(root);
  }catch{if(root.isConnected){root.hidden=false;root.textContent='یادآوری‌های ثبت کارکرد قابل دریافت نیستند.';root.className='card mu';}}
}
