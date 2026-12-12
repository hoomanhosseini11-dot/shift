import {decoratePlanningFields} from './planning-ui.mjs';
const stateText = {
  pending:'در انتظار پاسخ', accepted:'پذیرفته‌شده', rejected:'ردشده', withdrawn:'پس‌گرفته‌شده',
  declared:'ثبت‌شده با نام', unreported:'کارکرد ثبت نشده', reported:'منتظر بررسی مسئول فنی اصلی',
  approved:'کارکرد بررسی شده', ended:'پایان‌یافته',
};
const noticeText = {
  reject:'پیشنهاد جایگزینی رد شد', withdraw:'جایگزین انصراف داد',
  replaced:'جایگزین شیفت تغییر کرد', take_back:'مسئول فنی شیفت را پس گرفت',
};

export function coverageGapError(start,end,gaps,tehranInput){
  if(!start||!end||end<=start||Date.parse(end+'Z')-Date.parse(start+'Z')>86400000)return 'بازه شروع و پایان معتبر نیست.';
  if(gaps.some(g=>{const a=tehranInput(g.starts_at),b=tehranInput(g.ends_at);return a<end&&b>start&&(a!==start||b!==end);}))return 'این بازه با بازه بدون مسئول دیگری هم‌پوشانی دارد.';
  return '';
}

export function mountPlanningWorkflows(root, {rpc, run, config, formatDate, tehranInput}) {
  const {mode, pharmacyId, personalId, sharedId, sharedPharmacistId}=config;
  const founder=mode==='founder', pharmacist=['pharmacist','personal'].includes(mode);
  const shared=pharmacyId===sharedId;
  const reconcile=config.reconciliationEnabled!==false;
  const money=amount=>config.formatMoney?.(amount)??(Number(amount).toLocaleString('fa-IR')+' ریال');
  const unit=()=>typeof config.moneyUnit==='function'?config.moneyUnit():config.moneyUnit||'ریال';
  const rawRate=value=>{const raw=String(value??'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,٬\s]/g,'');return /^\d+$/.test(raw)&&Number.isSafeInteger(Number(raw))?raw:'';};
  const rateValue=value=>{const raw=rawRate(value);return raw?(config.toRials?.(raw)??Number(raw)):null;};
  const fmtNumber=value=>Number(value).toLocaleString('fa-IR');
  let selectedDay=config.getSelectedDay?.()||'', filterSubstitutes=()=>{};
  root.closest?.('#recurring-plans')?.addEventListener('planning-day-changed',event=>{
    selectedDay=event.detail?.day||'';filterSubstitutes();
  });
  const period=(start,end)=>formatDate(start)+' · '+clockRange(start,end,tehranInput);

  function node(parent, tag, text) {
    const element=document.createElement(tag);
    if (text!=null) element.textContent=text;
    parent.append(element);
    return element;
  }
  function section(title) {
    const element=node(root,'section');
    element.className='card';
    node(element,'h3',title);
    return element;
  }
  function detailLine(parent,label,value){
    const line=node(parent,'div');line.className='planning-detail-row';
    node(line,'span',label);node(line,'b',value==null?'—':String(value));return line;
  }
  function stateBadge(parent,key){
    const badge=node(parent,'span',key==='neutral'?'بدون جایگزین':stateText[key]||key||'بدون جایگزین');
    badge.className='planning-status '+(['accepted','approved','declared'].includes(key)?'ok':key==='pending'?'pending':['rejected','withdrawn'].includes(key)?'bad':'neutral');
    return badge;
  }
  function slotSummary(parent,slot){
    const box=node(parent,'div');box.className='planning-slot-summary';
    detailLine(box,'تاریخ و ساعت',period(slot.starts_at,slot.ends_at));
    if(slot.name)detailLine(box,'جایگزین',slot.name);
    if(slot.rate!=null)detailLine(box,'نرخ هر ساعت',money(slot.rate));
    return box;
  }
  function actionButton(parent,label,kind='neutral'){
    const btn=node(parent,'button',label);btn.type='button';
    btn.className=kind==='accept'?'p planning-btn-accept':kind==='reject'?'d planning-btn-reject':'c planning-btn-neutral';
    return btn;
  }
  function modal(parent,element,title,buttonLabel=title,kind='neutral'){
    element.classList.add('planning-fields');
    if(!config.openForm)return;
    element.hidden=true;
    const control=actionButton(parent,buttonLabel,kind);
    control.onclick=()=>config.openForm(title,element);
    return control;
  }
  function modalDecision(parent,label,method,params,message,kind='neutral',summary){
    const {element,submit}=form(parent,label,()=>perform(method,params,message));
    if(summary)summary(element);
    submit.className=kind==='reject'?'d planning-btn-reject':'p';
    element.append(submit);modal(parent,element,label,label,kind);
  }
  function choiceControl(parent,label,name,choices,onchange=()=>{}){
    const wrapper=node(parent,'div');wrapper.className='planning-choice-field';
    if(label)node(wrapper,'b',label).className='mu';
    const control=node(wrapper,'input');control.type='hidden';if(name)control.name=name;
    const list=node(wrapper,'div');list.className='planning-choice-list';
    let buttons=[];
    const select=value=>{
      control.value=value;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.choiceValue===value)));
      onchange(value);
    };
    for(const choice of choices){
      const btn=actionButton(list,choice.label);btn.dataset.choiceValue=String(choice.value);
      btn.className='planning-choice';btn.onclick=()=>select(String(choice.value));buttons.push(btn);
    }
    control.value=String(choices[0]?.value??'');
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.choiceValue===control.value)));
    return control;
  }
  function substituteFields(element,choices,batch=false){
    const kind=node(element,'div');kind.className='planning-fields';
    const nameArea=node(kind,'div');nameArea.className='planning-fields';
    const name=input(nameArea,'نام جایگزین','name','text',{maxLength:80});
    const confirm=input(nameArea,'نام واردشده را بررسی کردم','confirmed','checkbox');
    const rateGroup=node(element,'div');rateGroup.className='gc shift-form-group';
    const rate=input(rateGroup,'نرخ توافقی جایگزین ('+unit()+')','rate','text',{required:false});
    rate.inputMode='numeric';const rateHint=node(element,'p','');rateHint.className='mu';rateHint.hidden=true;rateHint.setAttribute('aria-live','polite');rate.addEventListener('input',()=>{const raw=rawRate(rate.value);rate.value=raw?fmtNumber(Number(raw)):'';const interpreted=rateValue(rate.value);rateHint.hidden=!(interpreted>0);rateHint.textContent=interpreted>0?'نرخ قابل ثبت: '+money(interpreted)+' در ساعت':'';});
    rate.placeholder=batch?'اختیاری':'نرخ توافقی شیفت (پیش‌فرض)';
    nameArea.classList.add('gc','shift-form-group');
    if(batch)name.placeholder='نام و نام خانوادگی';

    const choose=choiceControl(kind,'نوع جایگزین','choice',[{value:'',label:'ثبت با نام'},...choices.map(c=>({value:c.id,label:c.name}))],value=>{
      name.disabled=confirm.disabled=Boolean(value);nameArea.hidden=Boolean(value);
    });
    kind.insertBefore(choose.parentElement,nameArea);
    if(batch){
      choose.parentElement.classList.add('batch-type-field');
      if(!choices.length)choose.parentElement.classList.add('batch-type-single');
      node(element,'p','اگر نرخ وارد نشود، نرخ توافقی هر شیفت استفاده می‌شود.').className='batch-rate-note mu';
    }
  }
  function card(parent,text) {
    const element=node(parent,'div');
    element.className='recurring-workflow-row';
    if(text)node(element,'p',text);
    return element;
  }
  function perform(method,params,message) {
    void run(async()=>{
      await rpc(method,params);
      return message;
    });
  }
  function button(parent,label,method,params,message) {
    const control=node(parent,'button',label);
    control.type='button';
    control.className='c';
    control.addEventListener('click',()=>perform(method,params,message));
  }
  function input(parent,label,name,type,options={}) {
    const wrapper=node(parent,'label',label+' ');
    wrapper.className='shift-form-field';
    const control=node(wrapper,'input');
    Object.assign(control,{name,type,required:true,...options});
    return control;
  }
  function form(parent,label,onSubmit) {
    const element=node(parent,'form');
    const submit=node(element,'button',label);
    submit.className='p';
    submit.type='submit';
    element.addEventListener('submit',event=>{
      event.preventDefault();
      onSubmit(new FormData(element));
    });
    return {element,submit};
  }
  function decision(row,method,id,acceptLabel,rejectLabel) {
    button(row,acceptLabel,method,{p_request:id,p_accept:true},'درخواست پذیرفته شد.');
    button(row,rejectLabel,method,{p_request:id,p_accept:false},'درخواست رد شد.');
  }

  async function reminders(due, slots) {
    if (!due.length) return;
    const area=section('یادآوری ثبت کارکرد');area.classList.add('planning-due-section');
    await renderDueWorkCards(area,due,slots,{config,run,rpc,formatDate,tehranInput});
    if (area.children.length===1) area.remove();
  }

  function previousDay(date){const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-1);return d.toISOString().slice(0,10);}
  function endDateLabel(item,date){return date<item.starts_on?'لغو کامل پیش از شروع':formatDate(date);}
  function seriesList(series) {
    if (!series.length) return;
    const area=section('پایان شیفت ثابت');
    for (const item of series) {
      const row=card(area,'');row.classList.add('planning-sub-row');row.dataset.seriesEnd=item.id;row.dataset.endStatus=item.request?'pending':item.state;
      detailLine(row,'بازه برنامه',formatDate(item.starts_on)+(item.ends_on==null?' · بدون تاریخ پایان':item.starts_on===item.ends_on?'':' تا '+formatDate(item.ends_on)));
      if (item.state==='ended') {
        node(row,'p',`آخرین روز حضور: ${endDateLabel(item,item.last_attendance_on)}`);
      } else if (item.request) {
        stateBadge(row,'pending');detailLine(row,'آخرین روز حضور',endDateLabel(item,item.request.date));
        if(item.request.reason)detailLine(row,'دلیل',item.request.reason);
        if (item.request.can_decide){
          for(const accept of [true,false]){
            const label=accept?'پذیرش پایان برنامه':'رد پایان برنامه';
            modalDecision(row,label,'decide_series_end',{p_request:item.request.id,p_accept:accept},accept?'درخواست پذیرفته شد.':'درخواست رد شد.',accept?'accept':'reject',element=>{
              detailLine(element,'آخرین روز حضور',endDateLabel(item,item.request.date));if(item.request.reason)detailLine(element,'دلیل',item.request.reason);
            });
          }
        }
      } else if(item.ends_on==null||item.ends_on>=tehranInput(new Date().toISOString()).slice(0,10)) {
        const {element,submit}=form(row,shared?'درخواست پایان برنامه':'پایان برنامه',data=>{
          perform('request_series_end',{p_series:item.id,p_version:item.version,
            p_last_attendance:data.has('cancel_before_start')?previousDay(item.starts_on):data.get('date'),p_reason:data.get('reason')},shared?'درخواست پایان ارسال شد.':'برنامه پایان یافت.');
        });
        const firstDay=tehranInput(new Date().toISOString()).slice(0,10);
        const date=input(element,'آخرین روز حضور','date','date',{min:item.starts_on,...(item.ends_on?{max:item.ends_on}:{}),value:item.starts_on>firstDay?item.starts_on:!item.ends_on||firstDay<item.ends_on?firstDay:item.ends_on});
        if(item.starts_on>=firstDay){
          const cancel=input(element,'لغو کامل برنامه پیش از شروع','cancel_before_start','checkbox',{required:false});
          cancel.addEventListener('change',()=>{date.disabled=cancel.checked;date.required=!cancel.checked;});
          node(element,'p','با انتخاب لغو کامل، بعد از پذیرش طرف مقابل تمام نوبت‌های این برنامه لغو می‌شوند.').className='mu';
        }
        if (shared) input(element,'دلیل پایان','reason','text',{maxLength:300});
        element.append(submit);
        modal(row,element,shared?'درخواست پایان برنامه':'پایان برنامه',shared?'درخواست پایان برنامه':'پایان برنامه','reject');
      }
    }
  }

  const pairFormat=pair=>`شخصی: ${period(pair.personal_start,pair.personal_end)} · ${money(pair.personal_rate)} در ساعت؛ مشترک: ${period(pair.shared_start,pair.shared_end)} · ${money(pair.shared_rate)} در ساعت${pair.substitute_differs?' · جایگزین متفاوت':''}`;
  function reconciliation(candidates,imports,matches,requests,opening,personalBalance) {
    if (!shared || (!founder&&!pharmacist)) return;
    const area=section('تطبیق دفتر شخصی و مشترک');
    node(area,'p',`ماندهٔ منتقل‌شده به دفتر مشترک: ${money(opening)}`);
    if (pharmacist) node(area,'p',`ماندهٔ دفتر شخصی: ${money(personalBalance)}`);
    if (candidates.length) {
      const {element,submit}=form(area,'ارسال سوابق انتخاب‌شده',data=>{
        const shifts=data.getAll('shift');
        if (shifts.length) perform('propose_history_import',
          {p_source:personalId,p_shared:sharedId,p_shifts:shifts},'سوابق برای مؤسس ارسال شد.');
      });
      const options=node(element,'fieldset');
      node(options,'legend','سوابق قابل تطبیق');
      for (const item of candidates) input(options,`${formatDate(item.ends_at)} · مانده ${money(item.balance)}`,
        'shift','checkbox',{value:item.id,required:false});
      element.append(submit);
    }
    for (const request of imports) {
      const row=card(area,`تطبیق سوابق · ${stateText[request.status]}`);
      for (const entry of request.items) node(row,'p',`کارکرد ${money(entry.amount)} · پرداخت ${money(entry.paid)} · مانده ${money(entry.balance)}`);
      if (request.reason) node(row,'p',request.reason);
      if (request.can_decide) {
        button(row,'تأیید سوابق','decide_history_import',{p_request:request.id,p_accept:true},'سوابق تأیید شد.');
        const {element,submit}=form(row,'رد سوابق',data=>perform('decide_history_import',
          {p_request:request.id,p_accept:false,p_reason:data.get('reason')},'سوابق رد شد.'));
        input(element,'دلیل رد سوابق','reason','text',{maxLength:300});
        element.append(submit);
      }
      if (request.can_withdraw) button(row,'پس‌گرفتن درخواست سوابق','withdraw_history_import',{p_request:request.id},'درخواست پس گرفته شد.');
    }
    const pending=new Set(requests.filter(item=>item.status==='pending').map(item=>item.details.personal_id));
    for (const pair of matches.filter(item=>!pending.has(item.personal_id))) {
      const row=card(area,pairFormat(pair));
      button(row,'پیشنهاد نگه‌داشتن نوبت مشترک','propose_schedule_match',{
        p_personal:pair.personal_id,p_shared:pair.shared_id,p_personal_version:pair.personal_version,p_shared_version:pair.shared_version,
      },'درخواست تطبیق ارسال شد.');
    }
    for (const request of requests) {
      const row=card(area,`تطبیق نوبت · ${stateText[request.status]} · ${pairFormat(request.details)}`);
      if (request.can_decide) decision(row,'decide_schedule_match',request.id,'پذیرش تطبیق','رد تطبیق');
      if (request.can_withdraw) button(row,'پس‌گرفتن درخواست تطبیق','withdraw_schedule_match',{p_request:request.id},'درخواست پس گرفته شد.');
    }
  }

  function offerControls(row,slot,choices) {
    const version={p_occurrence:slot.occurrence_id,p_version:slot.occurrence_version};
    const title=slot.id?'تغییر جایگزین':'معرفی جایگزین';
    const {element,submit}=form(row,'ثبت جایگزین',data=>{
      const choice=data.get('choice');
      const rate=rateValue(data.get('rate'));
      if (choice) perform('assign_substitute',{...version,p_substitute:choice,p_rate:rate},'پیشنهاد برای جایگزین ارسال شد.');
      else perform('declare_named_substitute',{...version,p_name:String(data.get('name')).trim(),
        p_confirmed:data.has('confirmed'),p_rate:rate},'نام جایگزین ثبت شد.');
    });
    slotSummary(element,slot);substituteFields(element,choices);element.append(submit);
    modal(row,element,title,title,'accept');
    if (slot.id) modalDecision(row,'انجام شخصی','take_back_work',version,'شیفت به مسئول فنی برگشت.','neutral',f=>slotSummary(f,slot));
  }

  function substituteList(slots,choices,notices,metadata=[]) {
    if (founder || (!slots.length&&!notices.length&&!config.incomingOnly))return;
    const area=section(config.incomingOnly?'درخواست‌های جایگزینی دریافتی':'جایگزینی');area.classList.add('planning-substitute-section');
    const visibleSlots=slots.filter(item=>item.id||item.can_offer);
    if (!visibleSlots.length && config.incomingOnly){node(area,'p','پیشنهاد جایگزینی فعالی ندارید.').className='planning-empty';area.classList.add('planning-incoming-empty');}
    if(notices.length){
      const history=node(area,'details');history.className='planning-notices';
      node(history,'summary','سوابق پاسخ‌ها ('+fmtNumber(notices.length)+')');
      for (const notice of notices) node(history,'p',`${noticeText[notice.action]||notice.action}${notice.reason?' · '+notice.reason:''}`);
    }
    if(config.batchOffers&&!config.incomingOnly){
      const eligible=slots.filter(s=>s.can_offer&&new Date(s.starts_at)>new Date());
      if(eligible.length){
        const {element,submit}=form(area,'ارسال مجموعهٔ نوبت‌ها',data=>{
          const selected=new Set(data.getAll('slot'));
          if(!selected.size)return;
          perform('offer_substitute_batch',{
            p_slots:eligible.filter(s=>selected.has(s.occurrence_id)).map(s=>({id:s.occurrence_id,version:s.occurrence_version})),
            p_substitute:data.get('choice')||null,p_name:data.get('name')||null,
            p_confirmed:data.has('confirmed'),p_rate:rateValue(data.get('rate'))
          },'پیشنهادهای جایگزینی ثبت شدند؛ هر نوبت جداگانه قابل پذیرش است.');
        });
        const count=node(element,'p','۰ نوبت انتخاب‌شده');count.className='planning-status neutral';count.setAttribute('aria-live','polite');
        const selection=node(element,'div');selection.className='planning-slot-checks batch-card-list';node(selection,'h3','انتخاب دستی نوبت‌ها');
        const byId=new Map(metadata.map(m=>[m.occurrence_id,m]));
        function summary(parent,slot,type,name){
          const label=node(parent,'label');label.className='batch-slot-card';
          const main=node(label,'span');node(main,'b',formatDate(slot.starts_at));node(main,'small',clockRange(slot.starts_at,slot.ends_at,tehranInput)+' · '+fmtNumber(Math.round((Date.parse(slot.ends_at)-Date.parse(slot.starts_at))/60000)/60)+' ساعت');
          const check=node(label,'input');Object.assign(check,{type,name,value:slot.occurrence_id,required:false});return check;
        }
        const controls=eligible.map(s=>({slot:s,input:summary(selection,s,'checkbox','slot')}));
        let next;
        function updateCount(){
          const selected=controls.filter(c=>c.input.checked).length;
          count.textContent=fmtNumber(selected)+' نوبت انتخاب‌شده';submit.disabled=!selected;if(next)next.disabled=!selected;
        }
        controls.forEach(c=>c.input.addEventListener('change',updateCount));updateCount();
        const filter=node(element,'details');filter.className='planning-filter-box';node(filter,'summary','انتخاب بر اساس تاریخ و روز هفته');
        const dates=node(filter,'div');dates.className='gc recurring-inputs shift-form-group';
        const from=input(dates,'از تاریخ','filter_from','date',{required:false}),to=input(dates,'تا تاریخ','filter_to','date',{required:false});
        const dayHead=node(filter,'div');dayHead.className='planning-head';node(dayHead,'b','روزهای هفته');
        const allDays=actionButton(dayHead,'لغو انتخاب همه');allDays.className='chipb';
        const days=node(filter,'fieldset');days.className='planning-days batch-weekdays';
        const weekdays=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'];
        const dayChecks=weekdays.map((d,i)=>{const label=node(days,'label');const c=node(label,'input');Object.assign(c,{type:'checkbox',value:String((i+6)%7),checked:true});c.setAttribute('aria-label',d);node(label,'span',['ش','ی','د','س','چ','پ','ج'][i]);return c;});
        const syncDays=()=>{allDays.textContent=dayChecks.every(c=>c.checked)?'لغو انتخاب همه':'انتخاب همه';};
        dayChecks.forEach(c=>c.addEventListener('change',syncDays));allDays.onclick=()=>{const yes=!dayChecks.every(c=>c.checked);dayChecks.forEach(c=>c.checked=yes);syncDays();};
        const apply=actionButton(filter,'انتخاب بازه');apply.classList.add('batch-filter-apply');apply.onclick=()=>{
          const chosen=new Set(dayChecks.filter(c=>c.checked).map(c=>Number(c.value)));
          controls.forEach(c=>{const d=byId.get(c.slot.occurrence_id)?.local_day;c.input.checked=!!d&&(!from.value||d>=from.value)&&(!to.value||d<=to.value)&&chosen.has(new Date(d+'T12:00Z').getUTCDay());});
          updateCount();
        };
        const seriesArea=node(element,'details');seriesArea.className='planning-filter-box';node(seriesArea,'summary','همین نوبت و نوبت‌های بعدی همان برنامه');
        let startId='';
        const seriesSlots=eligible.filter(s=>byId.get(s.occurrence_id)?.series_id);
        const startRow=actionButton(seriesArea,'');startRow.className='batch-start-row clean-row';
        node(startRow,'span','نوبت شروع');const startValue=node(startRow,'span','انتخاب نوبت');startValue.className='batch-start-value';node(startRow,'span').className='planning-chevron';
        const preview=node(seriesArea,'p','نوبت شروع را انتخاب کنید.');preview.className='mu batch-series-count';
        const matching=()=>{const start=eligible.find(s=>s.occurrence_id===startId),m=byId.get(startId);return start&&m?.series_id?controls.filter(c=>byId.get(c.slot.occurrence_id)?.series_id===m.series_id&&Date.parse(c.slot.starts_at)>=Date.parse(start.starts_at)):[];};
        const follow=actionButton(seriesArea,'انتخاب نوبت‌های بعدی');follow.classList.add('batch-filter-apply');follow.disabled=true;
        const selectStart=id=>{startId=id;const slot=seriesSlots.find(s=>s.occurrence_id===id);startValue.textContent=slot?period(slot.starts_at,slot.ends_at):'انتخاب نوبت';preview.textContent=fmtNumber(matching().length)+' نوبت از همین برنامه';follow.disabled=!matching().length;};
        startRow.disabled=!seriesSlots.length||!config.pickOccurrence;startRow.onclick=()=>config.pickOccurrence?.(seriesSlots,startId,selectStart);
        follow.onclick=()=>{const ids=new Set(matching().map(c=>c.slot.occurrence_id));if(!ids.size)return;controls.forEach(c=>c.input.checked=ids.has(c.slot.occurrence_id));updateCount();};
        if(config.openCategory){
          const first=node(element,'div');first.className='planning-batch-stage batch-selection';first.append(count,selection,filter,seriesArea);
          next=actionButton(first,'ادامه','accept');next.classList.add('batch-next');
          const second=node(element,'div');second.className='planning-batch-stage batch-details';second.hidden=true;
          substituteFields(second,choices,true);submit.classList.add('batch-submit');second.append(submit);
          next.onclick=()=>{if(!controls.some(c=>c.input.checked))return;first.hidden=true;second.hidden=false;};
          element.planningStepBack=()=>{if(second.hidden)return false;second.hidden=true;first.hidden=false;return true;};
          updateCount();
        }else{substituteFields(element,choices);element.append(submit);}
        modal(area,element,'واگذاری چند نوبت آینده','واگذاری چند نوبت آینده','accept');
      }
    }
    const list=node(area,'div');list.className='planning-sub-list';
    const entries=[];
    for (const slot of visibleSlots) {
      const row=card(list,'');row.classList.add('planning-sub-row');row.dataset.subOccurrence=slot.occurrence_id;entries.push({slot,row});
      const head=node(row,'div');head.className='planning-head';
      node(head,'b',formatDate(slot.starts_at));stateBadge(head,slot.id?slot.state:'neutral');
      detailLine(row,'ساعت نوبت',clockRange(slot.starts_at,slot.ends_at,tehranInput));
      if (slot.id) {
        // The read model supplies the substitute display name, not the sender or conflicting pharmacy.
        if(slot.name)detailLine(row,'جایگزین',slot.name);
        if(slot.rate!=null)detailLine(row,'نرخ هر ساعت',money(slot.rate));
        if(slot.debt!=null)detailLine(row,'بدهی ثبت‌شده',money(slot.debt));
        if (slot.completion_state!=='unreported')stateBadge(row,slot.completion_state);
        if (slot.reason)detailLine(row,'دلیل',slot.reason);
      }
      if (slot.time_conflict){
        const warning=node(row,'div');warning.className='planning-warning';warning.setAttribute('role','status');
        node(warning,'b','تداخل زمانی');node(warning,'p',slot.recipient&&slot.state==='pending'?'این نوبت با برنامهٔ دیگری هم‌پوشانی دارد. به همین دلیل پذیرش آن ممکن نیست.':'برای انجام‌دهندهٔ نوبت، تداخل زمانی وجود دارد.');
        // Only current user's locally authorized overlap summaries supplied by app.
        const conflicts=slot.recipient?config.conflictsFor?.(slot):null;
        if(Array.isArray(conflicts))for(const conflict of conflicts){
          const label=[conflict.date,conflict.time].filter(Boolean).join(' · ');
          detailLine(warning,conflict.name||'نوبت متداخل',label);
        }
      }
      const actions=node(row,'div');actions.className='planning-row-actions';
      if (slot.can_offer) offerControls(actions,slot,choices);
      if (!slot.id||slot.settled) continue;
      const assignment={p_assignment:slot.id,p_version:slot.version};
      if (slot.recipient) {
        if (slot.state==='pending'&&!slot.time_conflict)modalDecision(actions,'پذیرش جایگزینی',config.incomingOnly?'incoming_substitute_respond':'respond_assignment',
          {...assignment,p_action:'accept'},'پیشنهاد پذیرفته شد.','accept',f=>slotSummary(f,slot));
        const action=slot.state==='pending'?'reject':'withdraw';
        if (slot.completion_state==='unreported') {
          const title=action==='reject'?'رد جایگزینی':'انصراف از جایگزینی';
          const {element,submit}=form(actions,title,data=>perform(
            config.incomingOnly?'incoming_substitute_respond':'respond_assignment',{...assignment,p_action:action,p_reason:data.get('reason')},'پاسخ جایگزینی ثبت شد.'));
          slotSummary(element,slot);input(element,'دلیل رد یا انصراف','reason','text',{maxLength:300});
          submit.className='d planning-btn-reject';element.append(submit);modal(actions,element,title,title,'reject');
        }
        if (slot.state==='accepted'&&['unreported','rejected'].includes(slot.completion_state)) {
          const {element,submit}=form(actions,'ارسال کارکرد جایگزین',data=>perform(config.incomingOnly?'incoming_substitute_report':'report_work_tehran',{
            ...(config.incomingOnly?{p_assignment:slot.id}:{p_occurrence:slot.occurrence_id}),
            p_version:slot.occurrence_version,p_start:data.get('start'),p_end:data.get('end'),
          },'کارکرد برای مسئول فنی اصلی ارسال شد.'));
          slotSummary(element,slot);
          const hours=node(element,'div');hours.className='gc recurring-inputs shift-form-group';
          input(hours,'شروع واقعی جایگزین','start','datetime-local',{value:tehranInput(slot.actual_start||slot.starts_at)});
          input(hours,'پایان واقعی جایگزین','end','datetime-local',{value:tehranInput(slot.actual_end||slot.ends_at)});
          element.append(submit);
          const control=modal(actions,element,'ثبت کارکرد جایگزین','ثبت کارکرد','accept');
          if(new Date(slot.starts_at).getTime()>Date.now()){
            if(control)control.disabled=true;
            submit.disabled=true;
            node(actions,'p','هنوز زمان انجام این شیفت نرسیده است و امکان ثبت کارکرد وجود ندارد.').className='mu';
          }
        }
      } else if (slot.completion_state==='reported') {
        detailLine(row,'کارکرد ارسالی',period(slot.actual_start,slot.actual_end));
        modalDecision(actions,'تأیید کارکرد جایگزین','review_substitute_work',{...assignment,p_accept:true},'کارکرد جایگزین بررسی شد.','accept',f=>slotSummary(f,slot));
        const {element,submit}=form(actions,'رد کارکرد جایگزین',data=>perform('review_substitute_work',
          {...assignment,p_accept:false,p_reason:data.get('reason')},'کارکرد برای اصلاح برگشت.'));
        slotSummary(element,slot);input(element,'دلیل رد کارکرد جایگزین','reason','text',{maxLength:300});
        submit.className='d planning-btn-reject';element.append(submit);modal(actions,element,'رد کارکرد جایگزین','رد کارکرد','reject');
      }
    }
    if(config.openCategory||config.incomingOnly&&config.selectedOccurrence&&config.openForm){
      for(const {slot,row} of entries){
        const detail=document.createElement('div');detail.className='planning-request-detail';detail.hidden=true;
        while(row.firstChild)detail.append(row.firstChild);
        const preview=actionButton(row,'');preview.className='planning-request-preview';
        const main=node(preview,'span');node(main,'b',formatDate(slot.starts_at));node(main,'span',clockRange(slot.starts_at,slot.ends_at,tehranInput)+(slot.name?' · '+slot.name:'' )).className='mu';
        const meta=node(preview,'span');stateBadge(meta,slot.id?slot.state:'neutral');node(preview,'span').className='planning-chevron';
        row.append(detail);preview.onclick=()=>config.openForm('جزئیات جایگزینی',detail);
      }
    }
    if(!config.incomingOnly&&entries.length){
      let showAll=false;
      const tools=node(area,'div');tools.className='planning-head planning-sub-filter';area.insertBefore(tools,list);
      const tabs=node(tools,'div');tabs.className='planning-sub-tabs';
      const heading=node(tools,'span');heading.className='mu';
      const dayTab=actionButton(tabs,'روز انتخاب‌شده'),allTab=actionButton(tabs,'همهٔ نوبت‌ها');
      dayTab.onclick=()=>{showAll=false;filterSubstitutes();};allTab.onclick=()=>{showAll=true;filterSubstitutes();};
      const emptyMessage=node(list,'p','برای روز انتخاب‌شده نوبت قابل واگذاری نیست.');emptyMessage.className='planning-empty';
      filterSubstitutes=()=>{
        const day=selectedDay||config.getSelectedDay?.()||'';
        const all=showAll||!day;
        let n=0;
        entries.forEach(({slot,row})=>{const matches=all||tehranInput(slot.starts_at).slice(0,10)===day;row.hidden=!matches;if(matches)n++;});
        heading.textContent=all?fmtNumber(n)+' نوبت':formatDate(day)+' · '+fmtNumber(n)+' نوبت';
        tabs.hidden=!day;dayTab.setAttribute('aria-pressed',String(!all));allTab.setAttribute('aria-pressed',String(all));
        emptyMessage.hidden=n>0;emptyMessage.textContent=all?'نوبتی برای نمایش نیست.':'برای روز انتخاب‌شده نوبت قابل واگذاری نیست.';
      };
      filterSubstitutes();
    }
  }

  function exposeAction(area,element,title){
    if(!config.openForm||!config.actions)return;
    element.hidden=true;
    const action=node(config.actions,'button',title);action.type='button';action.className='mr';if(config.actionContent)action.innerHTML=config.actionContent(title==='ثبت حضور مؤسس'?'user':'clock',title,'');action.dataset.workflowAction='1';
    action.onclick=()=>config.openForm(title,element);
  }

  function ownerPresence(records) {
    if (!founder) return;
    const area=section('حضور اختیاری مؤسس');
    const {element,submit}=form(area,'ثبت حضور مؤسس',data=>perform('record_owner_presence_tehran',
      {p_pharmacy:pharmacyId,p_start:data.get('start'),p_end:data.get('end')},'حضور ثبت شد.'));
    input(element,'شروع حضور مؤسس','start','datetime-local');
    input(element,'پایان حضور مؤسس','end','datetime-local');
    element.append(submit);exposeAction(area,element,'ثبت حضور مؤسس');
    if(!records.length)node(area,'p','حضوری ثبت نشده است.').className='planning-empty';
    for (const item of records) node(area,'p',period(item.starts_at,item.ends_at));
  }

  return async function refresh() {
    if (config.incomingOnly) {
      const [slots,notices]=await Promise.all([rpc('incoming_substitute_cards',{}),rpc('incoming_substitute_notices',{})]);
      root.replaceChildren();
      substituteList(slots,[],notices);
      decoratePlanningFields(root,config.pick);
      return;
    }
    const read=(method,args={},enabled=true,fallback=[])=>enabled?rpc(method,args):Promise.resolve(fallback);
    const target={p_pharmacy:pharmacyId};
    const pair={p_source:personalId,p_shared:sharedId};
    const [due, series, candidates, imports, matches, requests, opening, personalBalance, slots, choices, notices, presence, metadata, gaps]=await Promise.all([
      read('due_work_results',{},!founder),read('series_end_cards',target,mode!=='substitute'),
      read('history_import_candidates',pair,reconcile&&mode==='pharmacist'&&!!personalId),read('history_import_cards',{p_shared:sharedId},reconcile&&shared&&mode!=='substitute'),
      read('preview_schedule_matches',pair,reconcile&&mode==='pharmacist'&&!!personalId),read('schedule_match_cards',{p_shared:sharedId},reconcile&&shared&&mode!=='substitute'),
      read('history_opening_balance',{p_shared:sharedId,p_pharmacist:sharedPharmacistId},reconcile&&shared&&mode!=='substitute'&&!!sharedPharmacistId,0),
      read('personal_history_balance',{p_source:personalId},reconcile&&mode==='pharmacist'&&!!personalId,0),
      read('substitute_work_cards',target,!founder),read('substitute_choices',{},pharmacist),read('assignment_notices',{},!founder),
      read('owner_presence_log',target,founder),
      read('batch_slot_metadata',target,config.batchOffers&&!founder),
      read('coverage_gaps',{...target,p_from:(config.getRange?.()||{start:config.from}).start,p_through:(config.getRange?.()||{end:config.through}).end},founder&&config.batchOffers),
    ]);
    filterSubstitutes=()=>{};root.replaceChildren();
    config.actions?.querySelectorAll('[data-workflow-action]').forEach(b=>b.remove());
    const reminderRender=reminders(due,slots);
    seriesList(series);
    if(reconcile)reconciliation(candidates,imports,matches,requests,opening,personalBalance);
    substituteList(config.separateIncoming?slots.filter(s=>!s.recipient):slots,choices,notices,metadata);
    if(founder&&config.batchOffers){
      const area=section('بازه‌های بدون مسئول');
      const {element,submit}=form(area,'ذخیره بازهٔ بدون مسئول',data=>{
        const start=data.get('start'),end=data.get('end');
        const error=coverageGapError(start,end,gaps,tehranInput);
        if(error)return void run(async()=>{throw {code:'P0001',message:error};});
        perform('save_coverage_gap',{...target,p_start:start,p_end:end},'بازه ذخیره شد؛ کارکرد یا بدهی ایجاد نشد.');
      });
      input(element,'شروع','start','datetime-local');input(element,'پایان','end','datetime-local');element.append(submit);exposeAction(area,element,'ثبت بازه بدون مسئول');
      if(!gaps.length)node(area,'p','بازه‌ای برای این ماه ثبت نشده است.').className='planning-empty';
      for(const gap of gaps){const row=card(area,period(gap.starts_at,gap.ends_at));button(row,'حذف بازه','remove_coverage_gap',{p_id:gap.id},'بازه حذف شد.');}
    }
    ownerPresence(presence);
    await reminderRender;
    decoratePlanningFields(root,config.pick);
    if(config.compactSections&&!config.incomingOnly&&!config.openCategory){
      for(const section of [...root.children]){
        const title=section.querySelector('h3');if(!title)continue;
        const fold=document.createElement('details');fold.className='planning-category';
        const summary=document.createElement('summary');summary.textContent=title.textContent;fold.append(summary);
        title.remove();while(section.firstChild)fold.append(section.firstChild);section.append(fold);
        if(summary.textContent==='یادآوری ثبت کارکرد')fold.open=true;
      }
    }
    return {series};
  };
}

function clockRange(start,end,local){
  const a=local(start),b=local(end);
  return '\u2066'+a.slice(11)+' – '+b.slice(11)+'\u2069'+(a.slice(0,10)!==b.slice(0,10)?' (روز بعد)':'');
}

export async function renderDueWorkCards(parent,due,slots,{config,run,rpc,formatDate,tehranInput}){
  const n=(parent,tag,text,cls)=>{const el=document.createElement(tag);if(text)el.textContent=text;if(cls)el.className=cls;parent.append(el);return el;};
  const byId=new Map(slots.map(s=>[s.occurrence_id,s]));
  const match=due.map(d=>({d,slot:byId.get(d.occurrence_id)})).filter(x=>x.slot);
  const byDay=new Map();
  for(const {slot} of match){
    if(slot.recipient)continue;
    const day=tehranInput(slot.starts_at).slice(0,10);
    if(!byDay.has(day))byDay.set(day,rpc('schedule_calendar',{p_pharmacy:config.pharmacyId,p_from:day,p_through:day}));
  }
  await Promise.all([...byDay].map(async ([day,request])=>byDay.set(day,await request)));
  for(const {d,slot} of match){
    const actual=byDay.get(tehranInput(slot.starts_at).slice(0,10))?.find(x=>x.occurrence_id===d.occurrence_id);
    const row=n(parent,'div','','planning-due-card');
    const head=n(row,'div','','planning-due-head');n(head,'b',formatDate(slot.starts_at));n(head,'span','در انتظار ثبت کارکرد','planning-due-state');
    n(row,'div',clockRange(slot.starts_at,slot.ends_at,tehranInput),'mu');
    const actions=n(row,'div','','planning-row-actions');
    const eligible=slot.recipient?slot.state==='accepted'&&['unreported','rejected'].includes(slot.completion_state):actual?.can_report;
    if(eligible){
      const work=n(row,'form','','planning-fields');work.hidden=!!config.openForm;
      const inputs=n(work,'div','','gc recurring-inputs shift-form-group');
      for(const [name,label,value] of [['start','شروع واقعی',slot.actual_start||slot.starts_at],['end','پایان واقعی',slot.actual_end||slot.ends_at]]){
        const l=n(inputs,'label',label);const input=n(l,'input');input.type='datetime-local';input.name=name;input.required=true;input.value=tehranInput(value);
      }
      const title=slot.recipient?'ثبت کارکرد جایگزین':'ثبت کارکرد';
      const submit=n(work,'button',slot.recipient||config.mode!=='personal'?'ارسال کارکرد':'ثبت کارکرد','p wide');submit.type='submit';
      work.onsubmit=e=>{e.preventDefault();void run(async()=>{
        const data=new FormData(work);
        if(data.get('end')<=data.get('start')||data.get('end')>tehranInput(new Date().toISOString()))throw {message:'invalid_actual_time'};
        const method=slot.recipient?'incoming_substitute_report':'report_work_tehran';
        const ids=slot.recipient?{p_assignment:slot.id,p_version:slot.occurrence_version}:{p_occurrence:d.occurrence_id,p_version:actual.version};
        await rpc(method,{...ids,p_start:data.get('start'),p_end:data.get('end')});
        return slot.recipient?'کارکرد برای مسئول فنی اصلی ارسال شد.':config.mode==='personal'?'کارکرد ثبت شد.':'کارکرد برای مؤسس ارسال شد.';
      });};
      decoratePlanningFields(work,config.pick);
      if(config.openForm){const btn=n(actions,'button',title,'p');btn.type='button';btn.onclick=()=>config.openForm(title,work);}
    }
    if(!slot.recipient&&!slot.id&&slot.can_offer&&actual?.completion_state==='unreported'){
      const btn=n(actions,'button','انجام نشد','c');btn.type='button';btn.onclick=()=>{
        const apply=()=>void run(async()=>{await rpc('mark_work_not_performed',{p_occurrence:d.occurrence_id,p_version:d.version});return 'انجام‌نشدن شیفت ثبت شد.';});
        if(config.confirmNotPerformed)config.confirmNotPerformed(apply);else apply();
      };
    }
    if(!eligible){n(row,'p','برای تعیین تکلیف، وضعیت جایگزینی این نوبت را بررسی کنید.','mu');if(config.manageDue){const btn=n(actions,'button','مدیریت نوبت','c');btn.type='button';btn.onclick=()=>config.manageDue(slot);}}
  }
}
