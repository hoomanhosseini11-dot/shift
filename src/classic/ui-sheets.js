// ---------- bottom sheets / wheels / drag-switch ----------
const fdg=s=>String(s).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
function openSheet(title,html,lv){lv=lv||1;const replacing=$('#sh'+lv)?.classList.contains('on');closeSheet(lv,1);const w=document.createElement('div');w.className='shw';w.id='sh'+lv;w.style.zIndex=40+lv;
 w.innerHTML=`<div class="shb"></div><div class="shp"><div class="shh"><div class="shg"></div><div class="sht">${title}</div><button type="button" class="shx" aria-label="بستن"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="stoast"></div><div class="shc">${html}</div></div>`;
 if(replacing)w.classList.add('on');document.body.appendChild(w);if(!replacing)requestAnimationFrame(()=>{if(w.isConnected&&!w.dataset.closing)w.classList.add('on');});
 w.querySelector('.shb').onclick=()=>closeSheet(lv);const xb=w.querySelector('.shx');xb.onclick=()=>closeSheet(lv);xb.addEventListener('pointerdown',e=>e.stopPropagation());
 const p=w.querySelector('.shp'),h=w.querySelector('.shh');let y0=null,dy=0;
 h.addEventListener('pointerdown',e=>{y0=e.clientY;dy=0;p.classList.add('dg');h.setPointerCapture(e.pointerId)});
 h.addEventListener('pointermove',e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);p.style.transform=`translateY(${dy}px)`});
 const up=()=>{if(y0==null)return;y0=null;p.classList.remove('dg');p.style.transform='';if(dy>90)closeSheet(lv)};
 h.addEventListener('pointerup',up);h.addEventListener('pointercancel',()=>{y0=null;dy=0;p.classList.remove('dg');p.style.transform='';});return w}
function closeSheet(lv,now){const w=$('#sh'+lv);if(!w)return;if(w.dataset.closing&&!now)return;w.onSheetClose?.();w.onSheetClose=null;if(now)w.remove();else{w.dataset.closing='';w.classList.remove('on');setTimeout(()=>w.remove(),400)}}
const _home=home;home=function(){[2,1].forEach(l=>{const w=$('#sh'+l);if(w&&w.classList.contains('on'))closeSheet(l)});return _home.apply(this,arguments)};


function wheel(title,cols,ok,ltr,instant=false,dateMode=false){const h=40;
 openSheet(title,`<div class="wh" ${ltr?'dir="ltr"':''}><div class="wband"></div>${cols.map(c=>`<div class="wc">${c.it.map(x=>`<div>${x[1]}</div>`).join('')}</div>`).join('')}</div><button class="p wide" id="wok">تأیید</button>`,2);
 const E=[...document.querySelectorAll('#sh2 .wc')];
 const value=(el,i)=>cols[i].it[Math.min(cols[i].it.length-1,Math.max(0,Math.round(el.scrollTop/h)))][0];
 const bind=el=>[...el.children].forEach((c,k)=>c.onclick=()=>{el.style.scrollBehavior=instant||dateMode?'auto':'smooth';el.scrollTop=k*h});
 const syncDays=()=>{if(!dateMode)return;const n=jalaliMonthDays(Number(value(E[0],0)),Number(value(E[1],1)));if(cols[2].it.length===n)return;const d=Math.min(n,Number(value(E[2],2)));cols[2].it=jalaliDays(n);E[2].innerHTML=cols[2].it.map(x=>'<div>'+x[1]+'</div>').join('');bind(E[2]);E[2].style.scrollBehavior='auto';E[2].scrollTop=(d-1)*h;};
 const init=()=>{E.forEach((el,i)=>{el.style.scrollBehavior='auto';el.scrollTop=Math.max(0,cols[i].it.findIndex(x=>x[0]==cols[i].v))*h});syncDays()};if(instant)init();else setTimeout(init,30);
 E.forEach(bind);if(dateMode)E.slice(0,2).forEach(el=>el.addEventListener('scroll',syncDays,{passive:true}));
 $('#wok').onclick=()=>{syncDays();const v=E.map(value);closeSheet(2);ok(v)}}

function planningPickOccurrence(slots,selected,done){
 const date=v=>new Date(v).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran',year:'numeric',month:'long',day:'numeric'});
 const time=v=>new Date(v).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hour12:false});
 const sheet=openSheet('انتخاب نوبت شروع','<div class="batch-card-list start-picker">'+slots.map(s=>`<label class="batch-slot-card"><span><b>${esc(date(s.starts_at))}</b><small><bdi dir="ltr">${esc(time(s.starts_at))} – ${esc(time(s.ends_at))}</bdi></small></span><input type="radio" name="batch_start" value="${esc(s.occurrence_id)}" ${s.occurrence_id===selected?'checked':''}></label>`).join('')+'<button type="button" class="p wide" id="batch_start_confirm">تأیید نوبت شروع</button></div>',2);
 const button=sheet.querySelector('#batch_start_confirm');button.disabled=!sheet.querySelector('input:checked');
 sheet.querySelectorAll('input[name=batch_start]').forEach(c=>c.onchange=()=>{button.disabled=false;});
 button.onclick=()=>{const value=sheet.querySelector('input:checked')?.value;if(value&&slots.some(s=>s.occurrence_id===value)){done(value);closeSheet(2);}};
}
function planningOpenForm(title,form){
 if(!form?.isConnected)return;
 const previous=$('#sh1'),back=previous?.planningBack,scroll=previous?.querySelector('.shc')?.scrollTop||0;
 const anchor=document.createComment('planning-form');form.before(anchor);
 const sheet=openSheet(title,'<div class="recurring-plans planning-modal"></div>',1);
 sheet.dataset.planningForm='1';sheet.querySelector('.planning-modal').append(form);form.hidden=false;
 if(form.matches('form'))form.classList.add('shift-form');
 sheet.onSheetClose=()=>{form.hidden=true;if(anchor.isConnected)anchor.replaceWith(form);else form.remove();};
 sheet.planningBack=()=>planningOpenForm(title,form);if(back||form.planningStepBack){const btn=document.createElement('button');btn.type='button';btn.className='planning-back';btn.innerHTML=uiChevron(true);btn.setAttribute('aria-label','بازگشت');btn.addEventListener('pointerdown',e=>e.stopPropagation());btn.onclick=()=>{if(form.planningStepBack?.()){sheet.querySelector('.shc').scrollTop=0;return;}closeSheet(1,true);back?.();const sc=$('#sh1 .shc');if(sc)sc.scrollTop=scroll};sheet.querySelector('.shh').append(btn);}
}
function planningCloseForm(){if($('#sh1')?.dataset.planningForm||$('#sh1')?.dataset.planningCategory)closeSheet(1,true);}
function planningCategory(title,sections){
 const nodes=sections.filter(x=>x?.isConnected);if(!nodes.length)return openSheet(title,'<div class="card mu">موردی برای نمایش نیست.</div>');
 const anchors=nodes.map(n=>{const a=document.createComment('planning-category');n.before(a);return a});
 const sheet=openSheet(title,'<div class="recurring-plans planning-category-view"></div>',1);
 sheet.dataset.planningCategory='1';sheet.dataset.categoryTitle=title;sheet.planningBack=()=>planningCategory(title,nodes);
 nodes.forEach(n=>{n.classList.remove('planning-source-hidden');sheet.querySelector('.planning-category-view').append(n)});
 if(title==='درخواست‌ها'||title==='سوابق'){
  const state=title==='درخواست‌ها'?'pending':'history';
  let count=0;for(const group of sheet.querySelectorAll('[data-request-group]')){
   const visible=[...group.querySelectorAll('[data-request-status]')].filter(n=>state==='pending'?n.dataset.requestStatus==='pending':n.dataset.requestStatus!=='pending');
   count+=visible.length;group.classList.toggle('planning-group-empty',!visible.length);
  }
  if(!count){const empty=document.createElement('div');empty.className='planning-empty-card';empty.textContent=state==='pending'?'درخواست در انتظار پاسخ ندارید.':'سابقه‌ای برای نمایش وجود ندارد.';sheet.querySelector('.planning-category-view').prepend(empty);}
 }
 sheet.onSheetClose=()=>{nodes.forEach(n=>n.querySelectorAll('.planning-group-empty').forEach(g=>g.classList.remove('planning-group-empty')));nodes.forEach((n,i)=>{if(anchors[i].isConnected)anchors[i].replaceWith(n)});};
}
function jalaliMonthDays(y,m){if(m<=6)return 31;if(m<=11)return 30;const [gy,gm,gd]=j2g(y+1,1,1);const last=new Date(Date.UTC(gy,gm-1,gd-1));return Number(new Intl.DateTimeFormat('en-u-ca-persian',{timeZone:'UTC',day:'numeric'}).format(last));}
const jalaliDays=n=>Array.from({length:n},(_,i)=>[i+1,fdg(i+1)]);
function dateWheel(title,ys,y,m,d,done){return wheel(title,[{it:ys,v:y},{it:MN.map((n,i)=>[i+1,n]),v:m},{it:jalaliDays(jalaliMonthDays(y,m)),v:Math.min(d,jalaliMonthDays(y,m))}],done,false,true,true)}
function planningPick(kind,value,done){
 const options=n=>Array.from({length:n},(_,i)=>[pad(i),fdg(pad(i))]);
 if(kind==='time'){const raw=String(value||'').split('T').at(-1),[h,m]=/^\d{2}:\d{2}/.test(raw)?raw.slice(0,5).split(':'):['09','00'];
  return wheel('انتخاب ساعت',[{it:options(24),v:h},{it:options(60),v:m}],v=>done(v.join(':')),true,true);}
 const raw=String(value||'').split('T')[0],date=/^\d{4}-\d{2}-\d{2}$/.test(raw)?new Date(raw+'T12:00:00Z'):new Date();
 const parts=d=>{const p=new Intl.DateTimeFormat('en-u-ca-persian',{timeZone:'Asia/Tehran',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(d);return ['year','month','day'].map(k=>Number(p.find(x=>x.type===k).value));};
 const [y,m,d]=parts(date),base=tj('Asia/Tehran')[0],years=[];for(let i=Math.min(y,base-5);i<=Math.max(y,base+10);i++)years.push([i,fdg(i)]);
 dateWheel('انتخاب تاریخ شمسی',years,y,m,d,v=>{
  const [gy,gm,gd]=j2g(...v.map(Number)),iso=gy+'-'+pad(gm)+'-'+pad(gd);
  if(parts(new Date(iso+'T12:00:00Z')).join()!==v.map(Number).join())return msg('روز انتخاب‌شده در این ماه معتبر نیست',1);
  done(iso);
 });
}
function dateTxt(){const s=document.querySelectorAll('#f_d select');return `${fdg(s[2].value)} ${MN[s[1].value-1]} ${fdg(s[0].value)}`}
function pickDate(){const s=document.querySelectorAll('#f_d select'),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,fdg(i)]);
 dateWheel('تاریخ شیفت',ys,+s[0].value,+s[1].value,+s[2].value,v=>{v.forEach((x,i)=>s[i].value=x);$('#v_d').textContent=dateTxt();prev()})}
function pickTime(id){const cur=($('#'+id).value||'09:00').split(':'),H=[...Array(24)].map((_,i)=>[pad(i),pad(i)]),M=[...Array(60)].map((_,i)=>[pad(i),pad(i)]);
 wheel(id=='f_s'?'ساعت شروع':'ساعت پایان',[{it:H,v:cur[0]},{it:M,v:cur[1]}],v=>{$('#'+id).value=v[0]+':'+v[1];$('#v_'+id).textContent=v[0]+':'+v[1];prev()},true)}
function fkGo(v){$('#f_k').value=v;segSet($('#seg_fk'),v=='done'?0:1)}
function fmGo(v){$('#f_m').value=v;segSet($('#seg_fm'),v=='total'?0:1);prev()}

function fixedRegisterRow(){return '<div class="srow tap add" onclick="openFixedShift()"><span class="plus">+</span><b>ثبت شیفت ثابت</b></div>'}
function planningLinks(create=true){return (create?'<div class="gc np">'+fixedRegisterRow()+'</div>':'')+`<div class="gc np"><button type="button" class="clean-row manage-shifts" onclick="goPg('pln')"><span>مدیریت شیفت‌های ثابت و جایگزینی</span><span class="row-chevron">${uiChevron()}</span></button></div>`;}
function openPlanningDay(day,id){S.openPlanDay=day;S.openPlanOccurrence=id||null;goPg('pln')}
async function openUpcomingPlanning(id,day,pharmacy,incoming){
 if(incoming){S.openIncomingOccurrence=id;goPg('pln');return;}
 if(S.cur!==pharmacy)await selectActivePharmacy(pharmacy);
 if(S.cur!==pharmacy)return;
 if(S.pg!=='home')return openPlanningDay(day,id);
 closeSheet(1,true);
 const host=document.createElement('div');host.className='recurring-plans';host.hidden=true;host.id='home-planning-detail';$('#home-planning-detail')?.remove();$('#app').append(host);
 const cfg=planningPilotConfig();
 if(!cfg){host.remove();msg('جزئیات نوبت قابل دریافت نیست.',1);return;}
 const loading=openSheet('جزئیات نوبت','<div class="planning-empty-card mu" role="status">در حال دریافت جزئیات…</div>');
 let ready=false;loading.onSheetClose=()=>{if(!ready)host.remove();};
 try{
  const {mountRecurringPlans}=await import('./src/features/recurring-plans.mjs');
  if(!host.isConnected)return;
  mountRecurringPlans(host,{...cfg,selectedDay:day,selectedOccurrence:id,compactSections:true,onInitialError:()=>{if(loading.isConnected)closeSheet(1,true);},openCategory:(title,sections)=>{ready=true;planningCategory(title,sections)},closeCategory:()=>{if($('#sh1')?.dataset.planningCategory)closeSheet(1,true)},pick:planningPick,pickPharmacy:pickShiftPharmacy,pickOccurrence:planningPickOccurrence,openForm:planningOpenForm,closeForm:planningCloseForm,feedback:msg,onComplete:()=>home(),confirmNotPerformed:confirmPlanningNotPerformed,calendarFrame,calendarDayGrid,actionContent:menuRowContent,openReconciliationHistory:S.me?.role==='owner'?openOwnerReconciliationHistory:null,formatMoney:amount=>fmt(amount)+' '+RL(),moneyUnit:()=>RL(),toRials:value=>rateI(value,'hourly'),fromMoney:amount=>dvr(amount),conflictsFor:myPlanningConflicts,personName:id=>id===S.me?.id?S.me.full_name:MB.find(m=>m.user_id===id)?.name||''});
 }catch(e){host.remove();if(loading.isConnected)closeSheet(1,true);msg('جزئیات نوبت قابل دریافت نیست.',1);}
}
function confirmPlanningNotPerformed(apply){askYes('انجام نشد','این شیفت انجام نشده است؟','ثبت انجام‌نشدن',apply);}

function openFixedShift(){S.openFixed=true;goPg('pln');}
const addRows=()=>{const settle=stRow();return `<div class="ph-shift-actions"><div class="gc np ph-shift-register">${fixedRegisterRow()}<div class="srow tap add" onclick="openShift()"><span class="plus">+</span><b>ثبت شیفت</b></div><div class="srow tap add" onclick="openImp()"><span class="plus">+</span><b>ثبت گروهی شیفت‌ها</b></div></div>`+planningLinks(false)+'</div>'+(settle?'<div class="gc np">'+settle+'</div>':'')};
function openImp(){openSheet('ثبت گروهی شیفت‌ها',impCard())}
function pickShiftPharmacy(select,readout){
 if(!select||select.disabled)return;
 const level=select.closest('#sh1')?2:1;
 const options=[...select.options].map(option=>orow(option,select)).join('');
 const sheet=openSheet('انتخاب داروخانه','<div class="gc">'+options+'</div>',level);
 if(S.offlineOnly)sheet.dataset.offlineLocalSheet='1';
 sheet.querySelectorAll('.srow[data-v]').forEach(row=>row.onclick=()=>{
  closeSheet(level);
  if(!select.isConnected||select.disabled||select.value===row.dataset.v)return;
  select.value=row.dataset.v;
  readout.textContent=select.selectedOptions[0]?.textContent||'';
  select.dispatchEvent(new Event('change',{bubbles:true}));
 });
 return sheet;
}
function pharmacyPickerRow(id,choices,selected,onchange){
 const label=choices.find(x=>String(x[0])===String(selected))?.[1]||choices[0]?.[1]||'';
 return `<div class="srow tap shift-pharmacy-row" role="button" tabindex="0" aria-haspopup="dialog" onclick="pickShiftPharmacy(this.querySelector('select'),this.querySelector('b'))" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click()}"><span class="k">داروخانه</span><b class="v" id="v_${id}">${esc(label)}</b><select hidden id="${id}" onchange="${onchange}">${opt(choices,selected)}</select></div>`;
}

function openShift(editing=null){if((S.offlineOnly||!navigator.onLine)&&(editing||!offlinePrivateAuthoring()))return msg('در حالت آفلاین فقط ثبت شیفت شخصی امکان‌پذیر است.',1);const[y,mo,d]=editing?editing.shift_date.split('/').map(Number):tj(TEHRAN),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,i]);
 const active=S.ms.filter(m=>!m.ended_at);
 const pharmacies=S.offlineOnly||!navigator.onLine?active.filter(m=>!m.pharmacies.owner_id):active;
 const pharmacy=editing?.pharmacy_id||(pharmacies.some(m=>m.pharmacy_id===S.cur)?S.cur:pharmacies[0]?.pharmacy_id);
 if(!pharmacy)return msg('داروخانهٔ فعالی برای ثبت شیفت وجود ندارد.',1);
 const pharmacyRow=pharmacies.length>1
  ?pharmacyPickerRow('f_pharmacy',pharmacies.map(m=>[m.pharmacy_id,m.pharmacies.name]),pharmacy,'shiftPharmacyChanged()')
  :`<div class="srow shift-pharmacy-row"><span class="k">داروخانه</span><b class="v">${esc(phNm(pharmacy))}</b><input type="hidden" id="f_pharmacy" value="${esc(pharmacy)}"></div>`;
 const hr=phRate(pharmacy);
 const amtBlk=`<div id="f_locked" hidden><div class="gc"><div class="srow"><span class="k">نرخ ساعتی داروخانه برای این تاریخ</span><b id="f_hourly_rate"></b></div></div></div>
 <div id="f_manual"><div class="gc"><div class="srow sg">${segHtml('seg_fm',[['total','مبلغ کل شیفت'],['hourly','نرخ هر ساعت']],hr?'hourly':'total','fmGo')}</div>
 <div class="srow"><span class="k">مبلغ (${RL()})</span><input id="f_r" inputmode="numeric" dir="ltr" oninput="this.value=this.value?fmtN(num(this.value)):'';prev()"></div></div></div>`;
 openSheet(editing?'اصلاح شیفت':'ثبت شیفت',`<div class="np"><input type="hidden" id="f_edit_id" value="${esc(editing?.id||'')}">
 <select id="f_k" hidden><option value="done">done</option><option value="plan">plan</option></select>
 <select id="f_m" hidden><option value="total">total</option><option value="hourly">hourly</option></select>
 <div id="f_d" hidden><select>${opt(ys,y)}</select><select>${opt(MN.map((n,i)=>[i+1,n]),mo)}</select><select>${opt([...Array(31)].map((_,i)=>[i+1,i+1]),d)}</select></div>
 <input type="hidden" id="f_s" value="16:00"><input type="hidden" id="f_e" value="00:00">
 <div class="gc">${pharmacyRow}${editing?(editing.status==='rejected'?`<div class="srow"><span class="k">دلیل رد</span><b>${esc(editing.reject_reason||'—')}</b></div>`:''):`<div class="srow sg">${segHtml('seg_fk',[['done','شیفت انجام‌شده'],['plan','برنامهٔ شیفت آینده']],'done','fkGo')}</div>`}
  <div class="srow tap" onclick="pickDate()"><span class="k">تاریخ</span><b class="v" id="v_d" style="direction:rtl">${fdg(d)} ${MN[mo-1]} ${fdg(y)}</b></div></div>
 <div class="gc"><div class="srow tap" onclick="pickTime('f_s')"><span class="k">ساعت شروع</span><b class="v" id="v_f_s">16:00</b></div>
  <div class="srow tap" onclick="pickTime('f_e')"><span class="k">ساعت پایان</span><b class="v" id="v_f_e">00:00</b></div></div>
  ${amtBlk}
 <p id="f_hours_warning" class="wn" role="status" hidden>بخشی از این شیفت خارج از ساعات کاری داروخانه است. می‌توانید ثبت را ادامه دهید.</p>
 <div class="gc" style="margin-top:12px"><div class="srow"><span class="k">افزودن جایگزین</span><button type="button" class="ios" id="t_sub" onclick="subTg()" aria-label="جایگزین"></button></div>
  <div class="srow xr" id="x_sub"><span class="k">نام جایگزین</span><input id="f_o"></div>
  <div class="srow"><span class="k">توضیحات</span><input id="f_n"></div></div>
 <div class="pv" id="pv"></div><button class="p wide" onclick="saveShift(this)">${editing?'ذخیره اصلاحات':'ذخیره شیفت'}</button></div>`);if(editing){
  $('#f_k').value=editing.status==='planned'?'plan':'done';
  for(const [id,value] of [['f_s',editing.start_time],['f_e',editing.end_time]]){$('#'+id).value=String(value).slice(0,5);$('#v_'+id).textContent=$('#'+id).value}
  $('#f_m').value=editing.rate_mode||'hourly';segSet($('#seg_fm'),$('#f_m').value==='total'?0:1);
  $('#f_r').value=fmtN(dvr($('#f_m').value==='total'?editing.amount:editing.rate));
  $('#f_n').value=editing.note||'';
  if(editing.substitute_name){$('#t_sub').classList.add('on');$('#x_sub').classList.add('on');$('#f_o').value=editing.substitute_name}
  prev();
 }else shiftPharmacyChanged()}

// hold & drag on any segmented switch
(function(){let g=null;
 const idxAt=(sg,x)=>{let best=0,bd=1e9;[...sg.querySelectorAll('button')].forEach((b,i)=>{const r=b.getBoundingClientRect(),d=x<r.left?r.left-x:x>r.right?x-r.right:0;if(d<bd){bd=d;best=i}});return best};
 document.addEventListener('pointerdown',e=>{const sg=e.target.closest&&e.target.closest('.seg,.nav');if(!sg)return;if(sg.classList.contains('nav')&&matchMedia('(min-width:900px)').matches)return;const b=[...sg.querySelectorAll('button')];g={sg,b,x0:e.clientX,i0:b.findIndex(k=>k.classList.contains('on')),i:-1,mv:false,id:e.pointerId}});
 document.addEventListener('pointermove',e=>{if(!g||e.pointerId!=g.id)return;if(!g.mv&&Math.abs(e.clientX-g.x0)<8)return;g.mv=true;const i=idxAt(g.sg,e.clientX);if(i!=g.i){g.i=i;dragSet(g.sg,i)}});
 const end=e=>{if(!g)return;const o=g;g=null;if(o.mv){o.sg._nc=Date.now();if(o.i>=0&&o.i!=o.i0)o.b[o.i].click();else dragSet(o.sg,o.i0)}};
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
  document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('.srow');if(!r||e.target.closest('.dbtn'))return;const b=r.querySelector(':scope>.dt.dw>.dbtn');if(b)b.click()});
  let sbT=null;const sbOn=sg=>{sg.classList.add('sbar');clearTimeout(sg._sbT)};const sbOff=sg=>{clearTimeout(sg._sbT);sg._sbT=setTimeout(()=>sg.classList.remove('sbar'),350)};
  document.addEventListener('pointermove',e=>{if(g&&g.mv&&e.pointerId==g.id)sbOn(g.sg)});
  document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.classList&&(t.classList.contains('seg')||t.classList.contains('pl'))){sbOn(t);sbOff(t)}},true);
  const sbEnd=()=>document.querySelectorAll('.sbar').forEach(sbOff);
  document.addEventListener('pointerup',sbEnd);document.addEventListener('pointercancel',sbEnd);
 document.addEventListener('click',e=>{const sg=e.target.closest&&e.target.closest('.seg,.nav');if(sg&&sg._nc&&Date.now()-sg._nc<350&&e.isTrusted){e.stopPropagation();e.preventDefault()}},true)})();

