// ---------- صفحهٔ اصلی + منوی پایین ----------
const IC={plus:'<path d="M12 5v14M5 12h14"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/>',doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6"/><path d="M16 5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .8 3.5 2.7 3.5 5.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>'};
Object.assign(IC,{shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',bank:'<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',store:'<path d="M4 9l1.5-5h13L20 9v11H4z"/><path d="M4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/><path d="M10 20v-5h4v5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',rocket:'<path d="M12 3c4 2 6 6 5 11l-5 5-5-5c-1-5 1-9 5-11z"/><circle cx="12" cy="10" r="1.6"/><path d="M9 19l-2 3M15 19l2 3"/>',logout:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>'});
IC.calendar='<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>';
function navPages(isPh){return isPh?[['home','خانه','home'],['sh','شیفت‌ها','clock'],['fin','مالی','wallet'],['rep','گزارش‌ها','doc']]
 :[['home','خانه','home'],['q','تأیید شیفت‌ها','check'],['pay','پرداخت‌ها','wallet'],['rep','گزارش‌ها','doc']]}
function goPg(p,t){if(!S.offlineOnly)enterOfflineIfSafe();const event=({home:'home',sh:'shifts',q:'shifts',fin:'finance',pay:'finance',rep:'reports',pln:'planning',pf:'settings'})[p];if(event)void productSample(event);if(p==='rep')S.repKind='pharmacy';S.pg=p;if(p=='fin'&&!t)t='rec';if(t)S.ft=t;home();window.scrollTo(0,0);const a=$('#app');a.classList.remove('fd');void a.offsetWidth;a.classList.add('fd');
 // Navigation renders existing state; Realtime and the fallback own synchronization.
}
const tile=(l,v,sub,go,cls)=>`<div class="kp ${cls||''}" ${go?`onclick="goPg('${go.split(':')[0]}','${go.split(':')[1]||''}')"`:'style="cursor:default"'}><span>${l}</span><b>${v}</b>${sub?`<small>${sub}</small>`:''}</div>`;
function monthProjectionMarkup(data,pharmacyId){const {confirmed,pending,planned,unaccepted}=data;return `<span>برآورد درآمد تا پایان ماه</span><b>${fmt(confirmed+pending+planned)}</b><small>${RL()} · ${esc(phNm(pharmacyId)||curP()?.name||'داروخانه انتخاب‌شده')} · غیرقطعی</small><details><summary>جزئیات</summary><span>تأییدشده: ${fmt(confirmed)}</span><br><span>در انتظار تأیید: ${fmt(pending)}</span><br><span>برنامه آینده: ${fmt(planned)}</span><br><span>در انتظار پذیرش (خارج از جمع): ${fmt(unaccepted)}</span></details>`;}
let monthProjectionRequest=null;
async function loadMonthProjection(target,userId){
 target.textContent='در حال محاسبهٔ پیش‌بینی ماه…';
 const [y,m]=tj('Asia/Tehran'),iso=a=>a.map((n,i)=>i?String(n).padStart(2,'0'):String(n)).join('-');
 const from=iso(j2g(y,m,1)),until=iso(j2g(m===12?y+1:y,m===12?1:m+1,1));
 const pharmacyId=S.cur,revision=S._lt,key=JSON.stringify([userId,pharmacyId,from,until,revision]);
 let entry=monthProjectionRequest;
 if(!entry||entry.key!==key||entry.state!==S){
  entry={key,state:S,promise:Promise.resolve(sb.rpc('phase1_month_projection_for_pharmacy',{p_from:from,p_until:until,p_pharmacy:pharmacyId})).then(({data,error})=>{
   if(error)throw error;const v=data[0];return {confirmed:Number(v.confirmed),pending:Number(v.pending),planned:Number(v.planned),unaccepted:Number(v.unaccepted)};
  })};monthProjectionRequest=entry;
 }
 try{const data=await entry.promise;
 if(!target.isConnected||entry.state!==S||S.me?.id!==userId||S.cur!==pharmacyId||S._lt!==revision||S.offlineOnly)return;
 const changed=S.offlineProjectionData!==data;S.offlineProjectionData=data;
 target.innerHTML=monthProjectionMarkup(data,pharmacyId);if(changed)saveOfflineAppSnapshot(userId);
 }catch(e){if(monthProjectionRequest===entry)monthProjectionRequest=null;if(target.isConnected&&S.me?.id===userId&&S.cur===pharmacyId&&S._lt===revision)target.textContent='برآورد این داروخانه در دسترس نیست.';}
}
const monP=()=>{const t=tj();return `${t[0]}/${pad(t[1])}/`};
// Dashboard previews are deliberately limited on wide screens; full lists use the existing sheet.
function homeSummaryList(rows,render,action,label,mobileLimit=Infinity){
 return rows.slice(0,Math.max(3,mobileLimit)).map((row,i)=>`<div class="home-preview-item ${i>=3?'home-preview-extra':''}">${render(row)}</div>`).join('')+(rows.length>3?`<div class="gc home-preview-more"><button type="button" class="clean-row" onclick="${action}"><span>${label} (${pn(rows.length)})</span><span class="row-chevron">${uiChevron()}</span></button></div>`:'');
}
function openHomePayments(){openSheet('آخرین پرداخت‌ها',S.pay.map(p=>payRow(p,1,curP(),true)).join('')||'<div class="card mu">هنوز پرداختی ثبت نشده است.</div>')}
function homeSection(name,html){return html?`<section class="home-section home-${name}">${html}</section>`:'';}
function homeOw(){const me=S.me,A=S.shifts.filter(s=>s.status=='confirmed'),pendS=S.shifts.filter(s=>s.status=='pending').length,g=new Map();
 A.forEach(s=>{const x=g.get(s.pharmacist_id)||{id:s.pharmacist_id,n:s.pharmacist_name,t:0,p:0,c:0};x.t+=Number(s.amount);x.p+=Number(bal(s).paid_confirmed);x.c++;g.set(s.pharmacist_id,x)});
 const rows=[...g.values()],rem=rows.reduce((a,x)=>a+x.t-x.p,0),pd=rows.reduce((a,x)=>a+x.p,0),pendP=S.pay.filter(p=>p.status=='pending'&&p.created_by!=me.id).length,
 ban=pendS||pendP?`<div class="bn" onclick="goPg('${pendS?'q':'pay'}')"><div><small>در انتظار تأیید شما</small><b>${[pendS?pn(pendS)+' شیفت':'',pendP?pn(pendP)+' پرداخت':''].filter(Boolean).join(' و ')}</b></div><span>بررسی ←</span></div>`:'';
 return ban+nextCard(S.shifts.concat(S.plan))+`<div class="kps">${tile('پرداخت‌شده (تأییدشده)',fmt(pd+historyPaid()),RL(),'pay')}${tile('مانده قابل پرداخت',fmt(rem+historyOutstanding()),RL()+(S.historyLedger===null?' — مانده انتقالی در دسترس نیست':' — شامل مانده انتقالی'),'pay',rem?'warn':'')}</div>`+`<div class="home-layout home-owner">${homeSection('calendar',calCard(S.shifts.concat(S.plan)))}${homeSection('upcoming',planCard(false))}${homeSection('checkin',ciOn()?ciCard(false):'')}${homeSection('analysis',anCard(S.shifts))}${homeSection('payments','<div class="gt">آخرین پرداخت‌ها</div>'+(homeSummaryList(S.pay,p=>payRow(p,0),'openHomePayments()','مشاهده همه پرداخت‌ها',5)||'<div class="card mu">هنوز پرداختی ثبت نشده است.</div>'))}</div>`}

function previewHomeDueWork(root){
 const cards=[...root.querySelectorAll(':scope > .planning-due-card')];
 if(cards.length<=HOME_SHIFT_PREVIEW_LIMIT)return;
 const extra=document.createElement('div');
 extra.hidden=true;
 extra.append(...cards.slice(HOME_SHIFT_PREVIEW_LIMIT));
 root.append(extra);
 root.insertAdjacentHTML('beforeend',upcomingMoreRow(`نمایش بیشتر (${pn(cards.length)})`));
 root.lastElementChild.querySelector('button').onclick=()=>planningCategory('شیفت‌های نیازمند ثبت کارکرد',cards);
}

function homePh(){const me=S.me,ph=curP(),A=S.shifts.filter(s=>s.pharmacist_id==me.id&&s.status!='voided'&&s.status!='rejected'),M=A.filter(s=>s.shift_date.startsWith(monP())),
 subAmt=M.filter(isSubSh).reduce((a,s)=>a+s.amount,0),
 mt=M.reduce((a,s)=>a+s.amount,0),pendS=A.filter(s=>s.status=='pending').length,
 claim=historyClaim(A.filter(s=>s.status=='confirmed')),
 pp=S.pay.filter(p=>p.status=='pending'),mine=pp.filter(p=>p.created_by!=me.id).length,wait=pp.length-mine;
 const worked=workedShiftRows().filter(s=>s.status==='confirmed'&&s.shift_date.startsWith(monP())),
  incoming=worked.filter(s=>s.incoming),workedHours=worked.reduce((total,s)=>total+s.hours,0);
 return nextCard(A.concat(S.plan.filter(s=>s.pharmacist_id==S.me.id)))+`<div class="kps pharmacist-home-kpis">${incTile()}${tile('ساعت کارکرد '+MN[tj()[1]-1],fhT(workedHours),`${pn(worked.length)} شیفت تأییدشده${incoming.length?` · ${pn(incoming.length)} جایگزینی`:''}`,'sh')}${tile('کارکرد ناخالص این ماه',fmt(mt),`${RL()}${pendS?` — ${pendS} شیفت در انتظار تأیید`:''}${subAmt?` — شامل ${fmt(subAmt)} برای جایگزین`:''}`,'sh')}
 ${ph.owner_id?tile('مانده مطالبات',fmt(claim),RL()+' — شامل مانده انتقالی','fin:rec'):''}<section class="kp projection-card" id="phase1_projection"></section>${ph.owner_id?tile('پرداخت در انتظار تأیید شما',mine,wait?`${wait} ثبت‌شدهٔ شما منتظر مؤسس`:'','fin:rec',mine?'warn':''):''}</div><div class="home-layout home-pharmacist"><div id="home-due-work" class="home-due" hidden></div>${homeSection('calendar',calCard(A.concat(S.plan.filter(s=>s.pharmacist_id==S.me.id)),1))}${homeSection('upcoming',planCard(true))}${homeSection('checkin',!curM()?.ended_at&&ciOn()?ciCard(true):'')}${homeSection('analysis',incCard())}</div>`}
const firstPharmacyCard=()=>`<section class="first-pharmacy" aria-labelledby="first-pharmacy-title">
 <div class="first-pharmacy-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${IC.store}</svg></div>
 <h2 id="first-pharmacy-title">هنوز داروخانه‌ای ثبت نکرده‌اید</h2>
 <p class="mu">برای ثبت و پیگیری شیفت‌ها، داروخانه‌ای اضافه کنید یا با کد دعوت به داروخانه متصل شوید.</p>
 <button type="button" class="p bigp" onclick="openNewPh()">افزودن داروخانه</button>
 <div class="first-pharmacy-invite">کد دعوت دارید؟ <button type="button" onclick="openJoin()">اتصال با کد دعوت</button></div>
 <div class="first-pharmacy-invite"><button type="button" onclick="S.pg='pf';pfGo('hlp')">راهنمای شروع سریع</button></div>
 </section>`;
async function loadPlanningPilot(userId){
 try{
  const {data}=await sb.rpc('planning_pilot_pharmacy').abortSignal(AbortSignal.timeout(3000));
  if(S.me?.id===userId)S.planningPilotPharmacy=typeof data==='string'?data:null;
 }catch(_){if(S.me?.id===userId)S.planningPilotPharmacy=null}
}
function myPlanningConflicts(slot){
 const uid=S.me?.id;if(!uid||!slot?.recipient||!slot.time_conflict)return [];
 const start=Date.parse(tehranMinute(new Date(slot.starts_at))+'Z'),end=Date.parse(tehranMinute(new Date(slot.ends_at))+'Z');
 const rows=[...(S.plan||[]),...(S.shifts||[]),...(S.calAll||[]),...(S.planningCalendar||[]),...(S.planningUpcoming||[])],seen=new Set(),out=[];
 for(const r of rows){
  if(r.pharmacist_id!==uid||r.id===slot.occurrence_id||!['planned','pending','confirmed'].includes(r.status)||(r.planning&&r.planning_state!=='accepted')||!r.shift_gdate||!r.start_time||!r.end_time)continue;
  const key=[r.pharmacy_id,r.shift_gdate,r.start_time,r.end_time].join('|');if(seen.has(key))continue;seen.add(key);
  const interval=shiftInterval(r);if(!intervalsOverlap({start,end},interval))continue;
  out.push({date:r.shift_date?jd(r.shift_date):new Intl.DateTimeFormat('fa-IR-u-ca-persian',{timeZone:'UTC',dateStyle:'medium'}).format(new Date(r.shift_gdate+'T12:00Z')),time:String(r.start_time).slice(0,5)+' تا '+String(r.end_time).slice(0,5),name:r.incoming?'جایگزینی دریافتی':phNm(r.pharmacy_id)||'داروخانهٔ خودتان'});
 }
 return out;
}
function recurringDraftConflicts(pharmacy,person,occurrences){
 if(!occurrences.length)return false;
 const existing=[...S.shifts,...S.plan,...(S.calAll||[]),...(S.planningUpcoming||[]),...(S.planningCalendar||[])]
  .filter(s=>s.pharmacy_id===pharmacy&&s.pharmacist_id===person&&['planned','pending','confirmed'].includes(s.status)&&!s.financial_voided&&s.shift_gdate&&s.start_time&&s.end_time)
  .map(shiftInterval);
 return occurrences.some(o=>{
  const interval=shiftInterval({shift_gdate:o.date,start_time:o.start,end_time:o.end});
  return existing.some(shift=>intervalsOverlap(interval,shift));
 });
}
function planningPilotConfig(){
 const member=curM();
 if(!member||member.ended_at)return null;
 const pharmacist=S.me.role==='pharmacist',personal=!member.pharmacies.owner_id;
 const sharedId=personal?null:S.cur;
 const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'}).format(new Date());
 const end=new Date(day+'T00:00:00Z');
 end.setUTCDate(end.getUTCDate()+30);
 return {
  from:day,through:end.toISOString().slice(0,10),pharmacyId:S.cur,sharedId,reconciliationEnabled:false,timeChanges:true,
  pharmacyName:member.pharmacies.name,
  creationPharmacies:pharmacist?S.ms.filter(m=>!m.ended_at&&m.pharmacies).map(m=>({
   id:m.pharmacy_id,
   name:m.pharmacies.name,
   mode:m.pharmacies.owner_id?'pharmacist':'personal',
   agreementRate:m.pharmacies.owner_id?(_person,date)=>workingRules?.rateEffectiveOn(m.membership_rate_periods,date,0)||0:null,
   outsideHours:(date,start,end)=>shiftOutsideHours(m.pharmacy_id,date,start,end),
  })):null,
  draftConflicts:recurringDraftConflicts,
  outsideHours:(date,start,end)=>shiftOutsideHours(S.cur,date,start,end),
  mode:personal?'personal':pharmacist?'pharmacist':'founder',
  pharmacistId:pharmacist?S.me.id:null,
  sharedPharmacistId:pharmacist?S.me.id:MB.find(m=>m.role==='pharmacist'&&!m.ended_at)?.user_id,
  founderMembers:pharmacist?[]:MB.filter(m=>m.role==='pharmacist'&&!m.ended_at).map(m=>({id:m.user_id,name:m.name||m.user_id})),
  agreementRate:personal?null:(person,date)=>workingRules?.rateEffectiveOn(pharmacist?member.membership_rate_periods:MB.find(m=>m.user_id===person&&!m.ended_at)?.membership_rate_periods,date,0)||0,
  batchOffers:true,separateIncoming:true,
  async rpc(name,params){
   const {data,error}=await sb.rpc('planning_'+name,params);
   if(error)throw error;
   if(/^(create_|respond_|report_|confirm_|reject_|request_|decide_|mark_|assign_|declare_|offer_|change_|take_|withdraw_|record_)/.test(name)){
    await loadPlanningDisplay();
    if(/^(confirm_work|decide_work_cancellation|create_work_payment|decide_work_payment|review_substitute_work|report_work_tehran|incoming_substitute_report)$/.test(name)){
     await Promise.all([loadShifts(),loadSubPair()]);
    }
   }
   return data;
  }
 };
}
function selOpts(){return S.ms.filter(m=>!m.ended_at).map(m=>`<option value="${esc(m.pharmacy_id)}" ${m.pharmacy_id===S.cur?'selected':''}>${esc(m.pharmacies.name)}${m.pharmacies.owner_id?' (با مؤسس)':' (شخصی)'}</option>`).join('')}
function home(){const menu=document.querySelector('.desktop-status-popover');if(menu)menu.hidePopover?.();if(!S.offlineOnly&&enterOfflineIfSafe())return;$('#app').classList.remove('fd');const me=S.me,m=curM(),ph=curP(),isPh=me.role=='pharmacist',live=m&&!m.ended_at,pgs=navPages(isPh);
 if(!pgs.some(p=>p[0]==S.pg)&&S.pg!='pf'&&S.pg!='pln')S.pg='home';const pg=S.pg;let body;const PFM=pg=='pf'&&!S.pfp;
 if(pg=='pf')body=pfCard();
 else if(pg==='pln')body=live||isPh?'':'<div class="card mu">برای برنامه‌ریزی، ابتدا یک داروخانه فعال انتخاب کنید.</div>';
 else if(pg=='sh'&&!ph)body=pharmacistShiftPage(false);
 else if(!ph&&pg=='fin')body=finPage();
 else if(!ph&&pg=='rep')body=isPh?repPage():'<div class="card mu">بعد از ساخت یا پیوستن به داروخانه، گزارش‌ها اینجا در دسترس‌اند.</div>';
 else if(!ph&&pg=='q')body='<div class="card mu">پس از ثبت شیفت در داروخانه، شیفت‌های در انتظار تأیید اینجا نمایش داده می‌شوند.</div>';
 else if(!ph&&pg=='pay')body='<div class="card mu">پرداخت‌های ثبت‌شدهٔ داروخانه اینجا نمایش داده می‌شوند.</div>';
 else if(!ph&&S.ms.length)body=`<div class="card"><button type="button" class="p" onclick="S.pfp='ph';S.pg='pf';setPhTab('arch');home()">مشاهدهٔ سوابق داروخانه‌ها</button></div>`+
  (isPh?calCard([],1)+incCard():'');
 else if(!ph)body=firstPharmacyCard()+(isPh&&pg==='home'?((S.planningCalendar||[]).some(r=>r.incoming)||(S.planningUpcoming||[]).some(r=>r.incoming)||incomingShiftRows().length?'<div class="no-pharmacy-calendar">'+calCard([],true)+'</div>':''):'');
 else if(pg=='home')body=pendingRateCards()+(isPh?rateNoticeCards()+homePh():homeOw());
 else if(pg=='q')body=(live?'<div class="approval-actions">'+planningLinks(true)+'</div>'+queue():'')+shiftList();
 else if(pg=='sh')body=isPh?pharmacistShiftPage(live):(live?addRows():'')+shiftList();
 else if(pg=='pay')body=payCard();
 else if(pg=='rep')body=isPh?repPage():repCard();
 else if(pg=='fin')body=finPage();
 else body='';
 if(isPh&&(pg==='home'||pg==='sh'))body=privateQueueCards()+body;
 if(ph&&isPh&&['home','sh'].includes(pg))body=historySettlementCards('active')+body;
 if(ph&&isPh&&pg==='fin')body=historySettlementCards()+body+pharmacistTransferHistory();
 if(ph&&!isPh&&pg==='q')body=historySettlementCards('pending')+body;
 if(isPh&&pg==='sh'&&live&&ph?.owner_id&&S.ms.some(x=>!x.ended_at&&!x.pharmacies.owner_id))body='<div class="gc recon-entry"><button type="button" class="clean-row manage-shifts" onclick="openReconciliationPreview()"><span>تطبیق سوابق شخصی و مشترک</span><span class="row-chevron">'+uiChevron()+'</span></button></div>'+body;
 const recurringPreview=window.pharmaShiftRecurringPreview||planningPilotConfig();
 const showRecurring=pg==='pln'&&live&&recurringPreview?.pharmacyId===S.cur;
 const recurringKey=showRecurring?JSON.stringify([me.id,S.cur,recurringPreview.mode,recurringPreview.personalId,recurringPreview.sharedPharmacistId,recurringPreview.founderMembers,RL()]):null;
 const previousPanel=showRecurring?$('#recurring-plans'):null;
 if(showRecurring)body='<div class="recurring-plans" id="recurring-plans"></div>'+body;
 if(isPh&&pg==='pln'&&!window.pharmaShiftRecurringPreview)body='<div class="recurring-plans" id="incoming-substitutes"></div>'+body;
 if(m?.ended_at&&pg!='pf')body='<div class="card mu np">سوابق داروخانه · فقط برای مشاهده</div>'+body;
 const pendP=ph?S.pay.filter(p=>p.status=='pending'&&p.created_by!=me.id).length:0,pendS=ph?S.shifts.filter(s=>s.status=='pending').length:0,bd={q:pendS,pay:pendP,fin:pendP+(isPh?crPendN():0)};
 const TT={home:'خانه',q:'تأیید شیفت‌ها',sh:'شیفت‌ها',pay:'پرداخت‌ها',fin:'مالی',rep:'گزارش‌ها',pln:'مدیریت شیفت‌های ثابت',co:'همکاری‌ها',pf:'پروفایل'};
 $('#app').innerHTML=`${PFM?pfHead():`<div class="hd"><div class="hl">${pg==='pln'?`<button class="c rb ui-back" onclick="goPg('${isPh?'sh':'q'}')" aria-label="بازگشت به شیفت‌ها">${uiChevron(true)}</button>`:pg=='pf'?`<button class="c rb ui-back" onclick="pfBack()" aria-label="بازگشت">${uiChevron(true)}</button>`:`<button class="c av" onclick="${(pgs.length||S.ms.length)?"S.pfp=null;goPg('pf')":"askYes('خروج از حساب','از حساب خارج می‌شوید؟','خروج',logout)"}" aria-label="پروفایل">${avatarMarkup()}</button>`}${pg!='pf'&&(ph||S.ms.length)?bellBtn():''}</div><div class="t"><b>${pg==='pf'?(PT[S.pfp]||TT.pf):pgs.length?TT[pg]||'':'فارماشیفت'}</b><small>${esc(me.full_name)} · ${isPh?'مسئول فنی':'مؤسس'}${pg!='pf'&&ph&&S.ms.length>1?` <span class="phn">· ${esc(ph.name)}</span>`:''}</small></div><div class="hr">${ph&&pg!='pf'?helpBtn(pg):''}<button class="c rb" onclick="refreshAll()" aria-label="به‌روزرسانی">↻</button></div></div>`}
 ${ph&&pg!='pf'?`<div class="ph-sel"><select id="ph_s" hidden onchange="selectActivePharmacy(this.value)">${selOpts()}</select><button type="button" class="chip" onclick="pickOpt('ph_s','انتخاب داروخانه')"><span>${phTxt()}</span>${bdg(pcOther())}<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>${unitSel()}${S.upd?`<span class="mu upd">آخرین: ${S.upd.toLocaleTimeString('fa-IR',{hour12:false})}</span>`:''}</div>`:''}
 ${PFM?pfSheet(body):body}${pgs.length&&(pg!='pf'||matchMedia('(min-width:900px)').matches)?`<nav class="nav np"><div class="nv-logo"><i>${LOGO}</i>${APP}</div>${pgs.map(p=>`<button class="${p[0]==pg?'on':''}" onclick="goPg('${p[0]}')"><svg viewBox="0 0 24 24">${IC[p[2]]}</svg>${p[1]}${bd[p[0]]?`<i>${bd[p[0]]}</i>`:''}</button>`).join('')}<div class="nv-sp"></div>${ph&&pg!='pf'?`<div class="nv-ctl"><button type="button" class="chip" onclick="pickOpt('ph_s','انتخاب داروخانه')"><span>${phTxt()}</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>${unitSel()}${S.upd?`<span class="mu upd">آخرین: ${S.upd.toLocaleTimeString('fa-IR',{hour12:false})}</span>`:''}</div>`:''}<div class="nv-u"><button type="button" class="nv-p ${pg=='pf'?'on':''}" onclick="S.pfp=null;goPg('pf')"><span class="nv-av">${avatarMarkup()}</span><span class="nv-t"><b>${esc(me.full_name)}</b><small>${isPh?'مسئول فنی':'مؤسس'}</small></span></button><button type="button" class="nv-out" onclick="askYes('خروج از حساب','از حساب خارج می‌شوید؟','خروج',logout)" aria-label="خروج از حساب"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${IC.logout}</svg></button></div></nav>`:''}`;
 if(showRecurring&&!S.offlineOnly){
  const panel=$('#recurring-plans');
  if(previousPanel?.dataset.recurringKey===recurringKey&&!S.openPlanDay&&!S.openFixed)panel.replaceWith(previousPanel);
  else{
   panel.dataset.recurringKey=recurringKey;
   import('./src/features/recurring-plans.mjs').then(({mountRecurringPlans})=>{
    if(panel.isConnected){mountRecurringPlans(panel,{...recurringPreview,selectedDay:S.openPlanDay,selectedOccurrence:S.openPlanOccurrence,confirmNotPerformed:confirmPlanningNotPerformed,manageDue:slot=>openPlanningDay(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'}).format(new Date(slot.starts_at)),slot.occurrence_id),compactSections:true,openCategory:planningCategory,closeCategory:()=>{if($('#sh1')?.dataset.planningCategory)closeSheet(1,true)},pick:planningPick,pickPharmacy:pickShiftPharmacy,pickOccurrence:planningPickOccurrence,openForm:planningOpenForm,closeForm:planningCloseForm,feedback:msg,calendarFrame,calendarDayGrid,actionContent:menuRowContent,openReconciliationHistory:!isPh?openOwnerReconciliationHistory:null,formatMoney:amount=>fmt(amount)+' '+RL(),moneyUnit:()=>RL(),toRials:value=>rateI(value,'hourly'),fromMoney:amount=>dvr(amount),conflictsFor:myPlanningConflicts,personName:id=>id===S.me?.id?S.me.full_name:MB.find(m=>m.user_id===id)?.name||''});S.openPlanDay=null;S.openPlanOccurrence=null;if(S.openFixed){S.openFixed=false;panel.querySelector('[data-new-plan]:not([hidden])')?.click();}}
   }).catch(()=>{
    if(panel.isConnected){delete panel.dataset.recurringKey;panel.textContent='برنامهٔ شیفت ثابت بارگذاری نشد.'}
   });
  }
 }
 if(isPh&&pg==='home'&&live&&!S.offlineOnly){
  const due=$('#home-due-work'),config=planningPilotConfig();
  if(due&&config)import('./src/features/recurring-plans.mjs').then(({mountHomeDueWork})=>{
   if(!due.isConnected)return;
   mountHomeDueWork(due,{...config,compactPreview:previewHomeDueWork,openForm:planningOpenForm,closeForm:planningCloseForm,pick:planningPick,pickOccurrence:planningPickOccurrence,feedback:msg,confirmNotPerformed:confirmPlanningNotPerformed,manageDue:slot=>openUpcomingPlanning(slot.occurrence_id,new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'}).format(new Date(slot.starts_at)),S.cur,slot.recipient),onComplete:async message=>{home();msg(message);}});
  });
 }
 if(isPh&&pg==='home')void refreshCalendarNet();
 if(isPh&&pg==='home'&&ph){const target=$('#phase1_projection');if(target){if(S.offlineOnly){target.innerHTML=S.offlineProjectionData?monthProjectionMarkup(S.offlineProjectionData,S.cur):'<span>برآورد درآمد تا پایان ماه</span><small>آخرین برآورد در دسترس نیست.</small>';}else loadMonthProjection(target,me.id);}}
 const incoming=$('#incoming-substitutes');
 if(incoming&&!S.offlineOnly)import('./src/features/recurring-plans.mjs').then(({mountIncomingSubstitutes})=>{
  if(incoming.isConnected)mountIncomingSubstitutes(incoming,async(name,params)=>{
   const {data,error}=await sb.rpc('planning_'+name,params);
   if(error)throw error;
   if(/^(create_|respond_|report_|confirm_|reject_|request_|decide_|mark_|assign_|declare_|offer_|change_|take_|withdraw_|record_)/.test(name)){
    await loadPlanningDisplay();
    if(/^(confirm_work|decide_work_cancellation|create_work_payment|decide_work_payment|review_substitute_work|report_work_tehran|incoming_substitute_report)$/.test(name)){
     await Promise.all([loadShifts(),loadSubPair()]);
    }
   }
   return data;
  },planningPick,{selectedOccurrence:S.openIncomingOccurrence,onOpened:()=>{S.openIncomingOccurrence=null;},openForm:planningOpenForm,closeForm:planningCloseForm,feedback:msg,actionContent:menuRowContent,openReconciliationHistory:!isPh?openOwnerReconciliationHistory:null,formatMoney:amount=>fmt(amount)+' '+RL(),moneyUnit:()=>RL(),toRials:value=>rateI(value,'hourly'),fromMoney:amount=>dvr(amount),conflictsFor:myPlanningConflicts,personName:id=>id===S.me?.id?S.me.full_name:MB.find(m=>m.user_id===id)?.name||''});
 }).catch(()=>{if(incoming.isConnected)incoming.textContent='پیشنهادهای جایگزینی بارگذاری نشدند.'});
 if(!S.offlineOnly)saveOfflineAppSnapshot(me.id);else markOfflineControls();if(manualRefreshBusy)paintRefreshBusy();if($('#f_s'))prev();split();try{pfFx()}catch(e){console.error(e)}try{hSched()}catch(e){}if(!S.offlineOnly)try{subInvCheck()}catch(e){}}

const KROW=(c,f)=>`<div class="srow"><span class="k">نوع داروخانه</span></div>${segHtml('seg_pk',[['daily','روزانه'],['24h','شبانه‌روزی']],c,f)}`;
const npx=()=>{S.npk='';return KROW('','npKind')+locRows('np')+rateRow('np',0)};
