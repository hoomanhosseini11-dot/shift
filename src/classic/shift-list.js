// ---------- لیست شیفت‌ها ----------

const pn=n=>(+n).toLocaleString('fa-IR',{useGrouping:false});
ST.planned='برنامه‌ریزی‌شده';
function shSt(s){if(s.incoming)return s.financial_voided?'x':s.amount>0&&s.paid_amount>=s.amount?'s':'c';if(s.status=='planned')return'n';if(s.status=='pending')return'p';if(s.status=='confirmed')return bal(s).paid_confirmed>=s.amount?'s':'c';return''}
async function calMove(d){
 const c=S.cm||tj().slice(0,2),hidden=calHid();
 const selected=calPhs(c).filter(m=>!hidden.includes(String(m.pharmacy_id)));
 let y=c[0],m=c[1]+d;if(m>12){m=1;y++}if(m<1){m=12;y--}
 S.cm=[y,m];S.cd=null;S.planningCalendar=(S.planningUpcoming||[]).filter(r=>r.shift_date?.startsWith(`${y}/${pad(m)}/`));
 if(hidden.length&&selected.length&&selected.every(m=>m.ended_at)){
  const next=new Set(calPhs(S.cm).map(m=>m.pharmacy_id));
  if(!selected.some(m=>next.has(m.pharmacy_id)))lsSet('cal_hide:'+S.me?.id,'[]');
 }
 const request=S.calendarMoveRequest=(S.calendarMoveRequest||0)+1, bounds=planningMonthBounds([y,m]),cached=S.planningMonthlyCache?.[bounds.from],range=S.planningUpcomingBounds;
 if(cached||(range&&bounds.from>=range.from&&bounds.until<=range.until)){S.planningCalendar=cached||S.planningCalendar;S.planningCalendarError=false;renderHomeCalendar();return;}
 if(S.offlineOnly){renderHomeCalendar();return;}await loadPlanningDisplay(false);if(S.calendarMoveRequest===request&&S.cm?.[0]===y&&S.cm?.[1]===m)renderHomeCalendar();
}
function renderHomeCalendar(){const host=$('.home-calendar')||$('.no-pharmacy-calendar');if(!host||S.pg!=='home'){home();return;}const mine=S.me.role==='pharmacist';const list=mine?S.shifts.filter(s=>s.pharmacist_id===S.me.id&&s.status!=='voided'&&s.status!=='rejected').concat(S.plan.filter(s=>s.pharmacist_id===S.me.id)):S.shifts.concat(S.plan);host.innerHTML=calCard(list,mine);if(mine){void refreshCalendarNet();const upcoming=$('#pl_list');if(upcoming)upcoming.innerHTML=planRows(true);}}
function calPick(d){S.cd=S.cd==d?null:d;renderHomeCalendar()}
const validPhColor=c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c);
const PHC=["#B8DDD0", "#BDD7ED", "#D0C4E8", "#EAC1CD", "#F2C9B0", "#F0E2AA", "#CEDDAE", "#AEDADD", "#C4C9E2", "#DDCDBB"];
const PHCN=["سبز نعنایی", "آبی آسمانی", "بنفش اسطوخودوسی", "صورتی گلبهی", "هلویی", "زرد کره‌ای", "سبز پسته‌ای", "آبی فیروزه‌ای", "یاسی خاکستری", "بژ شنی"];
const PHCOLD=["#84cc16", "#eab308", "#c026d3", "#64748b", "#8b5a3c", "#6b7a1f", "#c8b08a", "#a14f8c"];
const PHCTEXT="#263C36",PHCSUB="#40534D";
function normalizePhColor(c){if(!validPhColor(c))return null;const i=PHCOLD.indexOf(c.toLowerCase());return i>=0?PHC[i]:c.toUpperCase();}
const lsMap=()=>{try{return JSON.parse(lsGet('ph_col3:'+S.me?.id)||'{}')||{}}catch(e){return{}}};
function phChosen(q){const a=(S.pcol||{})[q],b=lsMap()[q];return normalizePhColor(a)||normalizePhColor(b)}
function phCol(pid){if(pid==='incoming-substitute')return '#0d9488';const c=phChosen(pid);if(c)return c;const ids=S.ms.map(x=>x.pharmacy_id),used=new Set();ids.forEach(q=>{const z=phChosen(q);if(z)used.add(z)});
 let r=null;ids.forEach(q=>{if(!phChosen(q)){const z=PHC.find(y=>!used.has(y))||PHC[ids.indexOf(q)%PHC.length];used.add(z);if(q==pid)r=z}});return r||PHC[0]}
function phDef(){return PHC[0]}
async function setPhCol(pid,hex){if(!validPhColor(hex))return;hex=hex.toUpperCase();pid=String(pid);S.pcol=S.pcol||{};S.pcol[pid]=hex;const m=lsMap();m[pid]=hex;lsSet('ph_col3:'+S.me?.id,JSON.stringify(m));
 document.querySelectorAll('[data-p="'+pid+'"]').forEach(e=>{if(e.tagName=='BUTTON')e.style.setProperty('--c',hex);else e.style.background=hex});
 document.querySelectorAll('[data-sw="'+pid+'"] .sw1').forEach(e=>{e.classList.toggle('on',e.dataset.c==hex);e.setAttribute('aria-pressed',String(e.dataset.c==hex))});
 try{const r=await sb.rpc('set_my_pharmacy_color',{p_pharmacy:pid,p_color:hex});if(r.error&&!S.colW){S.colW=1;/Could not find the function|PGRST202/.test((r.error.message||'')+(r.error.code||''))?msg('رنگ فقط روی همین دستگاه ذخیره شد. برای هماهنگی بین دستگاه‌ها، فایل pharmacy_color_v1.sql را در Supabase اجرا کنید',1):fail(r.error)}}catch(e){}}
const swHtml=(pid,cur,fn)=>`<div class="sw pharmacy-palette" data-sw="${esc(pid)}">${PHC.map((x,i)=>`<button type="button" class="sw1 ${x===normalizePhColor(cur)?'on':''}" data-c="${x}" style="--c:${x}" title="${PHCN[i]}" aria-label="${PHCN[i]}" aria-pressed="${x===normalizePhColor(cur)}" onclick="${fn}('${pid}','${x}');updateColorSwatch('${pid}','${x}')"></button>`).join('')}<button type="button" class="sw1 custom-swatch" aria-label="رنگ دلخواه" title="رنگ دلخواه" onclick="customPhColor('${pid}','${fn}')">+</button></div>`;
const COLHINT='رنگ داروخانه فقط برای شناسایی است و انتخاب آن فقط برای شما قابل مشاهده است.';
const paletteInput=()=> '';
function updateColorSwatch(pid,hex){const root=document.querySelector('[data-sw="'+pid+'"]');if(root)root.querySelector('.custom-swatch').style.background=PHC.includes(hex)?'':hex;}
function customPhColor(pid,fn){
 const c=pid==='new'?(S.npc||PHC[0]):phCol(pid);
 const rgb=c.match(/[0-9a-f]{2}/gi).map(x=>parseInt(x,16)/255),max=Math.max(...rgb),min=Math.min(...rgb),d=max-min,l=(max+min)/2;
 const h=d===0?0:60*(max===rgb[0]?((rgb[1]-rgb[2])/d+6)%6:max===rgb[1]?(rgb[2]-rgb[0])/d+2:(rgb[0]-rgb[1])/d+4);
 openSheet('رنگ دلخواه',`<div class="gc custom-color"><div id="color-preview" style="background:${c}"></div>${[['h','رنگ',360,h],['s','شدت رنگ',100,d?100*d/(1-Math.abs(2*l-1)):0],['l','تیرگی و روشنی',100,l*100]].map(([k,t,m,v])=>`<label>${t}<input type="range" id="color-${k}" min="0" max="${m}" value="${Math.round(v)}"></label>`).join('')}<output id="color-hex" class="latin" dir="ltr">${c}</output></div><button class="p wide" id="color-confirm">تأیید رنگ</button>`,2);
 const update=()=>{const h=+$('#color-h').value,s=+$('#color-s').value/100,l=+$('#color-l').value/100,a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};const hex=('#'+f(0)+f(8)+f(4)).toUpperCase();$('#color-preview').style.background=hex;$('#color-hex').textContent=hex;};
 document.querySelectorAll('#sh2 input[type=range]').forEach(e=>e.oninput=update);
 const tracks=()=>{const h=+$('#color-h').value,s=+$('#color-s').value,l=+$('#color-l').value;$('#color-s').style.setProperty('--track',`linear-gradient(to right,hsl(${h} 0% ${l}%),hsl(${h} 100% ${l}%))`);$('#color-l').style.setProperty('--track',`linear-gradient(to right,#000,hsl(${h} ${s}% 50%),#fff)`);};
 document.querySelectorAll('#sh2 input[type=range]').forEach(e=>e.oninput=()=>{update();tracks()});tracks();
 $('#color-confirm').onclick=()=>{const hex=$('#color-hex').textContent;(fn==='npPick'?npPick:setPhCol)(pid,hex);updateColorSwatch(pid,hex);closeSheet(2)};
}
const colBlock=(pid,cur,fn)=>`<div class="gt">رنگ داروخانه</div><div class="gc" style="padding:14px 16px">${swHtml(pid,cur,fn)}</div>`;
function npPick(pid,hex){if(!validPhColor(hex))return;hex=hex.toUpperCase();S.npc=hex;document.querySelectorAll('[data-sw="new"] .sw1').forEach(e=>{e.classList.toggle('on',e.dataset.c==hex);e.setAttribute('aria-pressed',String(e.dataset.c==hex))})}
function openPhColor(id){const x=S.ms.find(m=>m.pharmacy_id==id);if(!x)return;openSheet('رنگ داروخانه',`<div class="gt" style="margin-top:0">${esc(x.pharmacies.name)}</div><div class="gc" style="padding:14px 16px">${swHtml(id,phCol(id),'setPhCol')}</div>`)}
function calPhs(month=S.cm||tj().slice(0,2)){
 const prefix=mkM(month[0],month[1])+'/',mine=S.me.role==='pharmacist';
 const present=new Set([...(S.calAll||[]),...S.shifts,...(S.plan||[]),...(S.planningCalendar||[]),...(mine?incomingShiftRows():[])]
  .filter(s=>s.status!=='voided'&&s.status!=='rejected'&&(!mine||s.pharmacist_id===S.me.id)&&s.shift_date.startsWith(prefix))
  .map(s=>s.calendar_key||s.pharmacy_id));
 const result=S.ms.filter(m=>!m.ended_at||present.has(m.pharmacy_id));
 if(mine&&present.has('incoming-substitute'))result.push({pharmacy_id:'incoming-substitute',pharmacies:{name:'جایگزینی دریافتی'},ended_at:null});
 return result;
}
const phNm=pid=>pid==='incoming-substitute'?'جایگزینی دریافتی':(S.ms.find(m=>m.pharmacy_id==pid)?.pharmacies?.name)||'';
const calHid=()=>{try{const h=JSON.parse(lsGet('cal_hide:'+S.me?.id)||'[]');return Array.isArray(h)?h.map(String):[]}catch(e){return[]}};
const calMulti=()=>calPhs().length>1;
function calTog(pid){pid=String(pid);const ids=calPhs().map(m=>String(m.pharmacy_id));let h=calHid();const vis=ids.filter(x=>!h.includes(x));
 if(vis.length==ids.length)h=ids.filter(x=>x!=pid);else if(h.includes(pid))h=h.filter(x=>x!=pid);else{h=h.concat(pid);if(ids.every(x=>h.includes(x)))h=[]}
 lsSet('cal_hide:'+S.me?.id,JSON.stringify(h));S.cd=null;renderHomeCalendar()}
function calShowAll(){lsSet('cal_hide:'+S.me?.id,'[]');S.cd=null;renderHomeCalendar()}
function calSt(s){if(s.planning)return s.status==='pending'?'p':'n';if(s.incoming)return shSt(s);if(s.pharmacy_id===S.cur)return shSt(s);if(s.status=='planned')return'n';if(s.status=='pending')return'p';if(s.status=='confirmed')return((S.calBal||{})[s.id]?.paid_confirmed||0)>=s.amount?'s':'c';return''}
function calSrc(list,mine){
 const multi=calMulti(),h=multi?calHid():[];
 const all=[...(S.calAll||[]),...list,...(S.planningCalendar||[]),...(mine?incomingShiftRows().filter(r=>!r.financial_voided):[])];
 const unique=new Map(all.filter(s=>!(mine&&s.pharmacist_id!==S.me.id)&&!h.includes(String(s.calendar_key||s.pharmacy_id))).map(s=>[(s.planning?'plan:':'shift:')+s.id+':'+Boolean(s.incoming),s]));
 return{list:[...unique.values()],multi:multi?1:0,single:calPhs().filter(m=>!h.includes(String(m.pharmacy_id))).length<=1};
}
function calChips(M){if(!M.multi)return'';const h=calHid(),ms=calPhs();if(ms.length<2)return'';
 const all=!ms.some(m=>h.includes(String(m.pharmacy_id)));
 return `<div class="cpc"><button type="button" class="cpb all ${all?'on':'off'}" onclick="calShowAll()"><span>همه</span></button>${ms.map(m=>`<button type="button" class="cpb ${h.includes(String(m.pharmacy_id))?'off':'on'}" data-p="${m.pharmacy_id}" style="--c:${phCol(m.pharmacy_id)}" onclick="calTog('${m.pharmacy_id}')"><i></i><span>${esc(m.pharmacies.name)}</span></button>`).join('')}</div>`}
function calDots(arr,multi){if(!multi||!arr)return'';const ix=q=>S.ms.findIndex(m=>m.pharmacy_id==q),ids=[...new Set(arr.map(s=>s.calendar_key||s.pharmacy_id))].sort((a,b)=>ix(a)-ix(b));if(!ids.length)return'';
 return `<span class="cdt">${ids.slice(0,3).map(i=>`<u data-p="${i}" style="background:${phCol(i)}"></u>`).join('')}${ids.length>3?'<em>+</em>':''}</span>`}
function calendarDayGrid(offset,days){return ['ش','ی','د','س','چ','پ','ج'].map(x=>`<div class="h">${x}</div>`).join('')+'<div></div>'.repeat(offset)+days.map(d=>`<div class="d ${d.cls||''}" ${d.attrs||''}>${pn(d.day)}${d.mark||''}</div>`).join('');}
function calendarFrame({title,month,year,cells,previous,next,extra='',legend='',monthSummary='',monthAmount=''}){
 const arrow=(path,attrs,label)=>`<button type="button" ${attrs} aria-label="${label}" style="display:flex;align-items:center"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg></button>`;
 const heading=`<b>${esc(month)} <span class="yr">${pn(year)}</span></b>`;
 return `<div class="ml">${esc(title)}</div>${extra}<div class="cn">${arrow('M9 6l6 6-6 6',previous,'ماه قبل')}${monthSummary?`<div class="calendar-month-heading">${heading}<small class="mu">${esc(monthSummary)}</small>${monthAmount?`<small class="calendar-month-amount">${esc(monthAmount)}</small>`:''}</div>`:heading}${arrow('M15 6l-6 6 6 6',next,'ماه بعد')}</div><div class="cal">${cells}</div><div class="cg">${legend}</div>`;
}
function shiftReplacementOwed(){const ow={};(S.ent||[]).forEach(e=>{if(e.kind==='owed'&&e.shift_id)ow[e.shift_id]=(ow[e.shift_id]||0)+(+e.amount||0)});return ow}
function netShiftWork(amount,total,id,sub,owed){return sub?Math.max(0,amount-(owed[id]!=null?owed[id]:total)):amount}
function calCard(list0,mine){const M=calSrc(list0,mine),list=M.list;const t=tj(),c=S.cm||[t[0],t[1]],k=`${c[0]}/${pad(c[1])}/`,g=j2g(c[0],c[1],1),n2=c[1]==12?j2g(c[0]+1,1,1):j2g(c[0],c[1]+1,1),
 D0=new Date(g[0],g[1]-1,g[2]),n=Math.round((new Date(n2[0],n2[1]-1,n2[2])-D0)/864e5),wd=(D0.getDay()+1)%7,rk={p:3,c:2,s:1,n:0,'':-1},st={},by={};
 const monthShifts=list.filter(s=>s.status!=='voided'&&s.status!=='rejected'&&!s.financial_voided&&s.shift_date?.startsWith(k));
 const owed=mine?shiftReplacementOwed():{};
 const actual=monthShifts.filter(s=>!s.planning&&['confirmed','pending'].includes(s.status));
 const net=actual.reduce((total,s)=>{const amount=Number(s.amount)||0;return total+(mine&&!s.incoming?netShiftWork(amount,amount,s.id,isSubSh(s),owed):amount)},0);
 const monthSummary=`${pn(monthShifts.length)} شیفت · ${fh(monthShifts.reduce((total,s)=>total+(Number(s.hours)||0),0))}`;
 const monthAmount=mine?calendarNetLabel(c):`کارکرد: ${fmt(net)} ${RL()}`;
 monthShifts.forEach(s=>{const d=+s.shift_date.split('/')[2];let x=calSt(s);if(!M.single&&x!='n')x='';(by[d]=by[d]||[]).push(s);if(st[d]==null||rk[x]>rk[st[d]])st[d]=x});
 const cells=calendarDayGrid(wd,Array.from({length:n},(_,i)=>{const d=i+1;return {day:d,cls:`${st[d]||''} ${S.cd==d?'sel':''} ${(c[0]==t[0]&&c[1]==t[1]&&d==t[2])?'tdy':''} ${(c[0]<t[0]||(c[0]==t[0]&&(c[1]<t[1]||(c[1]==t[1]&&d<t[2]))))?'pst':''}`,attrs:`onclick="calPick(${d})"`,mark:calDots(by[d],M.multi)}}));
 const tm=x=>x?String(x).slice(0,5):'',sel=S.cd&&by[S.cd]?`<div class="dls"><div class="dh">${pn(S.cd)} ${MN[c[1]-1]}</div>${by[S.cd].slice().sort((a,b)=>tm(b.start_time).localeCompare(tm(a.start_time))).map(s=>{const t1=tm(s.start_time),t2=tm(s.end_time),tt=t1&&t2?` · ${t1}–${t2}`:'';return `<div class="dr"><div class="dm"><b class="dn">${M.multi?`<i class="pdt" data-p="${s.calendar_key||s.pharmacy_id}" style="background:${phCol(s.calendar_key||s.pharmacy_id)}"></i>${esc(s.planning||s.incoming?s.pharmacy_name||'جایگزینی دریافتی':phNm(s.pharmacy_id))}`:esc(s.incoming?s.pharmacy_name||'جایگزینی دریافتی':s.pharmacist_name)}</b><small class="mu">${M.multi?esc(s.pharmacist_name)+' · ':''}${fh(s.hours)}${tt}</small></div><div class="dv"><b>${fmt(s.amount)}</b><span class="b ${s.status}">${s.planning?planningLabel(s):ST[s.status]}</span></div></div>`}).join('')}</div>`:'';
 const legend=`${M.single?`<span><i class="lg" style="--c:var(--wa)"></i>در انتظار تأیید</span><span><i class="lg" style="--c:var(--bl,#2b6fd6)"></i>تأییدشده</span><span><i class="lg" style="--c:var(--ok)"></i>تسویه‌شده</span>`:''}<span><i style="border:2px dashed var(--pr);width:6px;height:6px"></i>برنامه‌ریزی‌شده</span>`;
 return `<div class="card">${calendarFrame({title:'تقویم شیفت‌ها',month:MN[c[1]-1],year:c[0],cells,previous:'onclick="calMove(-1)"',next:'onclick="calMove(1)"',extra:calChips(M),legend,monthSummary,monthAmount})}${M.single?'':`<p class="mu" style="font-size:12px;margin:8px 2px 0;line-height:1.9">برای دیدن وضعیت شیفت‌ها (در انتظار تأیید، تأییدشده، تسویه‌شده) یک داروخانه را انتخاب کن.</p>`}${S.planningCalendarError?'<p class="mu">نوبت‌های برنامه جدید بارگذاری نشدند.</p>':''}${sel}</div>`}
const sfl=[['all','همه'],['pending','در انتظار تأیید'],['confirmed','تأییدشده'],['settled','تسویه‌شده'],['rejected','ردشده و ابطال‌شده']];
function shF(s){const f=S.sf||'all';return f=='all'||(f=='settled'?shSt(s)=='s':f=='confirmed'?shSt(s)=='c':f=='rejected'?(s.status=='rejected'||s.status=='voided'||s.financial_voided):s.status=='pending')}
const todK=()=>{const x=tj();return `${x[0]}/${pad(x[1])}/${pad(x[2])}`};
const stL=s=>{const x=shSt(s);return s.status=='rejected'||s.status=='voided'?['x',ST[s.status]]:[x,x=='s'?'تسویه‌شده':ST[s.status]]};
const jd=s=>{const q=s.split('/');return `${pn(+q[2])} ${MN[+q[1]-1]}`};
function allMyHomeRows(list=[]){
 const rows=[...list,...(S.calAll||[]),...upcomingPlanningRows(false)].filter(r=>r.pharmacist_id===S.me.id&&!['voided','rejected'].includes(r.status)&&!r.financial_voided&&(!r.planning||r.planning_state==='accepted')&&(!r.shift_gdate||r.status!=='planned'||r.incoming||S.ms.some(m=>m.pharmacy_id===r.pharmacy_id&&!m.ended_at)));
 return [...new Map(rows.map(r=>[(r.planning?'plan:':'shift:')+r.id+':'+!!r.incoming,r])).values()];
}
function nextFutureRow(list){const now=tehranMinute();return list.filter(s=>s.status==='planned'&&shiftMinute(s.shift_gdate,s.start_time)>now).sort((a,b)=>shiftMinute(a.shift_gdate,a.start_time).localeCompare(shiftMinute(b.shift_gdate,b.start_time)))[0];}
function homeUpcomingRows(own){
 const rows=own?allMyHomeRows(S.plan||[]):[...(S.plan||[]),...upcomingPlanningRows()];
 const now=tehranMinute(),hidden=own&&calMulti()?calHid():[];
 return [...new Map(rows.filter(s=>s.status==='planned'&&shiftMinute(s.shift_gdate,s.start_time)>now&&!hidden.includes(String(s.calendar_key||s.pharmacy_id))).map(r=>[(r.planning?'plan:':'shift:')+r.id+':'+!!r.incoming,r])).values()].sort((a,b)=>shiftMinute(a.shift_gdate,a.start_time).localeCompare(shiftMinute(b.shift_gdate,b.start_time)));
}
let calendarNetRequest=null;
function calendarNetKey(c){return JSON.stringify([S.me?.id,S._lt,...c]);}
function calendarNetLabel(c){
 const now=tj('Asia/Tehran'),label=c[0]*12+c[1]>=now[0]*12+now[1]?'کارکرد پیش‌بینی‌شده':'کارکرد خالص';
 const entry=calendarNetRequest;
 if(!entry||entry.key!==calendarNetKey(c)||entry.state!==S||!entry.rows)return label+': '+(S.offlineOnly||entry?.error&&entry.key===calendarNetKey(c)?'در دسترس نیست':'در حال محاسبه…');
 const hidden=calMulti()?calHid():[],rows=entry.rows.filter(r=>!hidden.includes(r.calendar_key)),future=label==='کارکرد پیش‌بینی‌شده';
 const total=rows.reduce((sum,r)=>sum+Number(future?r.projected_net:r.actual_net),0);
 const due=rows.reduce((sum,r)=>sum+Number(r.unreported||0),0);
 return label+': '+fmt(total)+' '+RL()+(due?' · '+pn(due)+' نتیجهٔ ثبت‌نشده':'');
}
async function refreshCalendarNet(){
 const c=(S.cm||tj().slice(0,2)).slice(),key=calendarNetKey(c),target=$('.home-calendar .calendar-month-amount')||$('.no-pharmacy-calendar .calendar-month-amount')||$('.calendar-month-amount');
 if(!target||S.offlineOnly||!navigator.onLine||S.me?.role!=='pharmacist')return;
 let entry=calendarNetRequest;
 if(!entry||entry.key!==key||entry.state!==S||entry.error){
  const bounds=planningMonthBounds(c);
  entry={key,state:S,promise:Promise.resolve(sb.rpc('phase1_calendar_net_projection',{p_from:bounds.from,p_until:bounds.until})).then(({data,error})=>{if(error)throw error;return data||[]})};
  calendarNetRequest=entry;
 }
 try{entry.rows=await entry.promise;}catch{entry.error=true}
 if(target.isConnected&&calendarNetRequest===entry&&entry.state===S&&calendarNetKey(S.cm||tj().slice(0,2))===key)target.textContent=calendarNetLabel(c);
}
function nextCard(list){const P=S.me.role==='pharmacist',L=P?allMyHomeRows(list):list.filter(s=>s.status!='voided'&&s.status!='rejected').concat(upcomingPlanningRows()),up=nextFutureRow(L),
 s=up||L.filter(r=>shiftMinute(r.shift_gdate,r.start_time)<=tehranMinute()).sort((a,b)=>(a.shift_date+' '+a.start_time)<(b.shift_date+' '+b.start_time)?1:-1)[0];if(P&&(S.planningUpcomingError||S.calAllError)&&!S.offlineOnly)return '<div class="card mu">شیفت بعدی همهٔ داروخانه‌ها قابل دریافت نیست. صفحه را تازه کنید.</div>';if(!s)return '';const z=s.planning?['n',planningLabel(s)]:stL(s);
 return `<div class="card nx"><div class="ml">${up?'شیفت بعدی':'آخرین شیفت'}</div><div class="r"><b>${P?`${jd(s.shift_date)} · <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi>`:esc(s.pharmacist_name)}</b><b>${fmt(s.amount)} <small>${RL()}</small></b></div><div class="r"><small>${P?`${esc(s.pharmacy_name||phNm(s.pharmacy_id)||curP()?.name||'')} · ${fh(s.hours)}${s.substitute_name?' · جایگزین: '+esc(s.substitute_name):''}`:`${jd(s.shift_date)} · <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> · ${fh(s.hours)}`}</small><span class="st ${z[0]}">${z[1]}</span></div></div>`}
function weekCard(list){const L=list.filter(s=>s.status!='voided'&&s.status!='rejected'),now=new Date(),w0=new Date(now.getFullYear(),now.getMonth(),now.getDate()-(now.getDay()+1)%7),
 f=new Intl.DateTimeFormat('en-u-ca-persian',{year:'numeric',month:'numeric',day:'numeric'});let cells='',pc=0,all=0,ns=0;
 ['ش','ی','د','س','چ','پ','ج'].forEach(x=>cells+=`<div class="h">${x}</div>`);
 for(let i=0;i<7;i++){const d=new Date(w0.getFullYear(),w0.getMonth(),w0.getDate()+i),q=f.formatToParts(d),g=n=>+q.find(x=>x.type==n).value,k=`${g('year')}/${pad(g('month'))}/${pad(g('day'))}`,
  D=L.filter(s=>s.shift_date==k);let c='';D.forEach(s=>{const x=shSt(s);if(x!='n'){all++;if(x=='p')pc++;if(x!='s')ns++}if(!c||c=='n'||(x=='p')||(x=='c'&&c=='s'))c=x});
  cells+=`<div class="d ${c} ${k==todK()?'tdy':''}">${pn(g('day'))}</div>`}
 const m=!all?'این هفته شیفتی ثبت نشده':pc?`${pn(pc)} شیفت این هفته در انتظار تأیید است`:ns?'شیفت‌های این هفته تأیید شده‌اند؛ تسویه باقی است':'همه‌ی شیفت‌های این هفته تسویه شده';
 return `<div class="card wk"><div class="ml">این هفته</div><div class="cal" style="margin-top:8px">${cells}</div><p style="color:var(--${!all?'mu':pc?'wa':ns?'bl':'ok'})">${m}</p></div>`}

function anCard(list,all=false){const L=list.filter(s=>s.status=='confirmed'),T=tj(),ms=[];let y=T[0],m=T[1];
 for(let i=0;i<6;i++){ms.unshift([y,m]);m--;if(m<1){m=12;y--}}
 const K=a=>`${a[0]}/${pad(a[1])}/`,agg=(a,cap)=>{const k=K(a),r={h:0,a:0,by:{}};L.filter(s=>s.shift_date.startsWith(k)&&(!cap||+s.shift_date.split('/')[2]<=cap)).forEach(s=>{r.h+=s.hours;r.a+=s.amount;const o=r.by[s.pharmacist_id]||(r.by[s.pharmacist_id]={n:s.pharmacist_name,h:0,a:0,c:0});o.h+=s.hours;o.a+=s.amount;o.c++});return r},
 D=ms.map(a=>agg(a)),cur=D[5],pre=agg(ms[4],T[2]),mx=Math.max(...D.map(x=>x.a),1),r2=v=>Math.round(v*100)/100,
 dl=(a,b)=>!b?'<span class="dl2">—</span>':`<span class="dl2 ${a>=b?'u':'d'}" dir="ltr" style="unicode-bidi:isolate">${a>=b?'+':'−'}${pn(Math.abs(Math.round((a-b)/b*100)))}٪</span>`;
 const rows=Object.entries(cur.by).sort((a,b)=>b[1].a-a[1].a).map(([id,o])=>{const q=pre.by[id];return `<div class="pc"><div><b>${esc(o.n)}</b><small>${fh(r2(o.h))} · ${pn(o.c)} شیفت</small></div><div style="text-align:left"><b>${fmt(o.a)}</b><small>${q?dl(o.a,q.a):'ماه قبل: —'}</small></div></div>`});
 if(all)return rows.join('');
 return `<div class="card"><div class="ml">تحلیل ماهانه · فقط شیفت‌های تأییدشده</div>
 <div class="kps" style="margin:10px 0 0"><div class="kp" style="cursor:default"><span>مبلغ ${MN[T[1]-1]}</span><b>${fmt(cur.a)}</b><small>${RL()} · ${dl(cur.a,pre.a)} نسبت به ماه قبل تا همین روز</small></div><div class="kp" style="cursor:default"><span>ساعت ${MN[T[1]-1]}</span><b>${fhT(r2(cur.h))}</b><small>${dl(cur.h,pre.h)} نسبت به ماه قبل تا همین روز</small></div></div>
 <div class="bars">${D.map((x,i)=>`<div class="c ${i==5?'now':''}">${x.a?`<small class="bv">${cpS(x.a)}</small>`:''}<i style="height:${Math.round(x.a/mx*100)}%" title="${fmt(x.a)}"></i><small>${MN[ms[i][1]-1]}</small></div>`).join('')}</div>
 ${rows.length?`<div class="ml" style="margin:12px 0 2px">به تفکیک مسئول فنی</div>${homeSummaryList(rows,x=>x,'openHomeAnalysisMembers()','مشاهده همه مسئولان فنی')}`:'<p class="mu" style="margin:8px 0 0">این ماه هنوز شیفت تأییدشده‌ای نیست.</p>'}</div>`}

function openHomeAnalysisMembers(){openSheet('به تفکیک مسئول فنی',anCard(S.shifts,true))}

const HOME_SHIFT_PREVIEW_LIMIT=3;
function upcomingMoreRow(label,action=''){
 return `<div class="gc upcoming-more"><button type="button" class="clean-row"${action?` onclick="${action}"`:''}><span>${label}</span><span class="row-chevron">${uiChevron()}</span></button></div>`;
}

function planRows(own){const L=homeUpcomingRows(own);
  if(S.planningUpcomingError||(own&&S.calAllError))return '<div class="card mu" role="status">شیفت‌های پیش رو کامل بارگذاری نشدند. صفحه را تازه کنید.</div>';
 if(!L.length)return '<div class="card mu" style="margin-bottom:12px">شیفت آینده‌ای ثبت نشده است.</div>';
 const V=S.plAll?L:L.slice(0,HOME_SHIFT_PREVIEW_LIMIT);
 return V.map(s=>s.planning?`<button type="button" class="card upcoming-summary" onclick="openUpcomingPlanning('${esc(s.id)}','${esc(s.shift_gdate)}','${esc(s.pharmacy_id)}',${!!s.incoming})"><span class="upcoming-main"><b>${jd(s.shift_date)}${own?' · '+esc(s.pharmacy_name||phNm(s.pharmacy_id)||'داروخانه'):' · '+esc(s.pharmacist_name)}</b><small class="mu"><bdi dir="ltr">${esc(s.start_time)} – ${esc(s.end_time)}</bdi> · ${fh(s.hours)}${s.incoming?' · جایگزینی دریافتی':''}</small></span><span class="upcoming-amount"><b>${fmt(s.amount)}</b><small class="mu">${RL()}</small></span><span class="row-chevron">${uiChevron()}</span></button>`:`<div class="card plc upcoming-compact" style="--ph-color:${phCol(s.pharmacy_id)}"><b>${jd(s.shift_date)}${own?' · '+esc(phNm(s.pharmacy_id)||'داروخانه'):' · '+esc(s.pharmacist_name)}</b><small class="mu"><bdi dir="ltr">${s.start_time}–${s.end_time}</bdi> · ${fh(s.hours)} · ${fmt(s.amount)} ${RL()}${s.substitute_name?' · جایگزین: '+esc(s.substitute_name):''}</small>${own&&s.pharmacy_id===S.cur?`<div class="plb">${canResubmitShift(s)?`<button class="pib" onclick="openRejectedShift('${s.id}')">اصلاح</button>`:''}<button class="pib" style="color:var(--ok);border-color:var(--ok)" aria-label="انجام شد" title="انجام شد" onclick="planAsk('${s.id}')"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button><button class="pib d" aria-label="حذف" title="حذف" onclick="planDel('${s.id}')"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button><button class="pib" aria-label="اشتراک‌گذاری" title="اشتراک‌گذاری" onclick="shareTxt('${s.pharmacy_id}','${s.id}')"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button></div>`:''}</div>`).join('')+(!S.plAll&&L.length>HOME_SHIFT_PREVIEW_LIMIT?upcomingMoreRow(`مشاهده همه شیفت‌ها (${pn(L.length)})`,'plMore()'):'')}
function planCard(own){const L=own?S.plan.filter(s=>s.pharmacist_id==S.me.id):S.plan;if(!L.length&&!own&&!upcomingPlanningRows().length)return'';S.plOwn=!!own;
 return `<div class="gt np">شیفت‌های پیش رو</div><div id="pl_list">${planRows(own)}</div>`}
function plMore(){S.plAll=true;const html=planRows(S.plOwn);S.plAll=false;openSheet('شیفت‌های پیش رو',html.replace(/<button type="button" class="wide" style="margin-bottom:12px" onclick="plMore\(\)">[^<]*<\/button>/,''))}

function planAsk(id){const s=S.plan.find(x=>x.id==id);if(!s)return;askYes('انجام شد؟',`شیفت ${jd(s.shift_date)} · ${s.start_time}–${s.end_time} به مبلغ <b>${fmt(s.amount)} ${RL()}</b> به‌عنوان شیفت انجام‌شده ثبت شود؟`,'ثبت شیفت',()=>planDone(id))}
const completingPlans=new Set();
async function planDone(id){
 const s=S.plan.find(x=>x.id==id);
 if(!s||completingPlans.has(id))return;
 if(shiftMinute(s.shift_gdate,s.start_time)>tehranMinute())return msg('زمان شروع این شیفت هنوز نرسیده است',1);
 completingPlans.add(id);
 try{
  const r=s.uses_pharmacy_rate?await sb.rpc('complete_dated_shift',{p_id:id}):await sb.rpc('phase1_save_legacy_shift',{p_id:id,p_pharmacy:s.pharmacy_id,p_date:s.shift_date,p_gdate:s.shift_gdate,p_start:s.start_time,p_end:s.end_time,p_mode:s.rate_mode,p_value:s.rate_mode=='hourly'?s.rate:s.amount,p_substitute:s.substitute_name||'',p_note:s.note||''});
  if(r.error)return fail(r.error);
  S.plan=S.plan.filter(x=>x.id!=id);
  await loadShifts();
  const saved=S.shifts.find(x=>x.id==id);
  if(saved&&String(saved.substitute_name||'').trim())await autoOwed([saved]);
  home();msg(curP().owner_id?'شیفت ثبت شد و در انتظار تأیید مؤسس است':'شیفت ثبت شد');
 }catch(e){fail(e)}
 finally{completingPlans.delete(id)}
}
function planDel(id){askYes('حذف برنامه','این برنامه حذف شود؟','حذف',async()=>{const r=await sb.rpc('delete_planned',{p_id:id});if(r.error)return fail(r.error);quick('حذف شد',()=>{S.plan=S.plan.filter(x=>x.id!=id)})})}
const hmT=d=>new Date(d).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'}),dyT=d=>{const x=new Date(d);return x.toDateString()==new Date().toDateString()?'امروز':x.toLocaleDateString('fa-IR-u-ca-persian',{month:'long',day:'numeric'})};
async function loadCi(){if(!S.cur){S.ci=[];return}const r=await sb.from('shift_checkins').select('*').eq('pharmacy_id',S.cur).order('at',{ascending:false}).limit(60);S.ci=r.error?[]:r.data}
function homeCheckinRows(){const seen=new Set(),on=[];(S.ci||[]).forEach(c=>{const k=c.person_name.trim().toLowerCase();if(seen.has(k))return;seen.add(k);if(c.kind=='in')on.push(c)});
 return on;}
const homePresentRow=c=>`<div class="pc"><b>${esc(c.person_name)}</b><small>از ${dyT(c.at)} ساعت ${hmT(c.at)}</small></div>`;
const homeCheckinLogRow=c=>`<div class="pc"><span>${esc(c.person_name)} · ${c.kind=='in'?'ورود':'خروج'}</span><small>${dyT(c.at)} ${hmT(c.at)}</small></div>`;
function openHomeCheckins(present){openSheet(present?'الان در داروخانه':'ثبت‌های اخیر', (present?homeCheckinRows():(S.ci||[])).map(present?homePresentRow:homeCheckinLogRow).join(''))}
function ciCard(rec){const on=homeCheckinRows(),log=S.ci||[],names=[...new Set([S.me.full_name,...S.shifts.map(s=>s.substitute_name),...(S.ci||[]).map(c=>c.person_name)].filter(Boolean))];
 return `<div class="card"><div class="ml">الان در داروخانه</div>${on.length?homeSummaryList(on,homePresentRow,'openHomeCheckins(true)','مشاهده همه افراد حاضر'):'<p class="mu" style="margin:8px 0">کسی ثبت ورود نکرده است.</p>'}
 ${rec?`<div class="fm" style="margin-top:10px"><label>نام فرد<input id="ci_n" list="ci_l" value="${esc(S.ciN||'')}" placeholder="جایگزین یا خودتان"></label><datalist id="ci_l">${names.map(n=>`<option value="${esc(n)}">`).join('')}</datalist></div><div style="display:flex;gap:8px;margin-top:8px"><button class="p" style="flex:1" onclick="ciGo('in')">ثبت ورود</button><button style="flex:1" onclick="ciGo('out')">ثبت خروج</button></div>`:''}
 ${log.length?`<div class="ml" style="margin:12px 0 2px">آخرین ثبت‌ها</div>${homeSummaryList(log,homeCheckinLogRow,'openHomeCheckins(false)','مشاهده همه ثبت‌های اخیر',5)}`:''}</div>`}
async function ciGo(k){const n=($('#ci_n').value||'').trim();if(!n)return msg('نام را وارد کنید',1);S.ciN=n;const r=await sb.rpc('record_checkin',{p_pharmacy:S.cur,p_person:n,p_kind:k});if(r.error)return fail(r.error);await loadCi();home();msg(k=='in'?'ورود ثبت شد':'خروج ثبت شد')}
const futL=()=>{
 const now=tehranMinute();
 return S.shifts.filter(s=>s.pharmacist_id==S.me.id&&['pending','confirmed'].includes(s.status)&&
  bal(s).paid_confirmed+bal(s).paid_pending==0&&shiftMinute(s.shift_gdate,s.start_time)>now);
};
const futBanner=()=>{const L=futL();return L.length?`<div class="card"><b>${pn(L.length)} شیفت با تاریخ آینده به‌عنوان انجام‌شده ثبت شده است</b><p class="mu" style="margin:6px 0 10px">می‌توانید همه را یک‌جا به «شیفت‌های آینده» منتقل کنید.</p><button class="p bigp" onclick="fixFut()">انتقال به شیفت آینده</button></div>`:''};
let movingFutureShifts=false;
async function fixFut(){
 if(movingFutureShifts)return;
 movingFutureShifts=true;
 let moved=0;
 try{
  for(const s of futL()){
   const r=await sb.rpc('move_shift_to_plan',{p_id:s.id});
   if(r.error){fail(r.error);break}
   await dropOwed(s.id);
   moved++;
  }
  await loadShifts0();home();
  if(moved)msg(pn(moved)+' شیفت به شیفت‌های آینده منتقل شد');
 }catch(e){fail(e)}
 finally{movingFutureShifts=false}
}
async function autoFut(){S._af=S._af||{};if(!S.cur||S._af[S.cur]||!S.me||!futL().length)return;S._af[S.cur]=1;await fixFut()}
const statusTone=v=>({pending:'p',confirmed:'c',settled:'s',rejected:'x'})[v]||'';
const uiChevron=(back=false)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+(back?'M9 6l6 6-6 6':'M15 6l-6 6 6 6')+'"/></svg>';
function compactStatusFilter(anchor,title,options,selected,apply){
 const payment=title==='وضعیت پرداخت';
 const optionsHtml=options.map(([v,t])=>`<button type="button" class="filter-option clean-row" data-filter-option="${v}" aria-pressed="${selected===v}"><span class="filter-option-name"><i class="status-dot" data-status="${v}"></i>${t}</span><span class="filter-tick" aria-hidden="true">${selected===v?'✓':''}</span></button>`).join('');
 if(!anchor||!matchMedia('(min-width:768px)').matches||!HTMLElement.prototype.showPopover){
  const sheet=openSheet(title,'<div class="gc shift-filter-options '+(payment?'payment-filter-options':'')+'">'+optionsHtml+'</div>');
  sheet.querySelectorAll('[data-filter-option]').forEach(b=>b.onclick=()=>{apply(b.dataset.filterOption);closeSheet(1)});
  return;
 }
 document.querySelector('.desktop-status-popover')?.remove();
 const pop=document.createElement('div');pop.className='desktop-status-popover'+(payment?' payment-filter-options':'');pop.setAttribute('popover','auto');pop.setAttribute('aria-label',title);pop.innerHTML=optionsHtml;document.body.append(pop);
 const close=()=>{if(pop.matches(':popover-open'))pop.hidePopover();pop.remove();anchor.setAttribute('aria-expanded','false');window.removeEventListener('resize',close);window.removeEventListener('scroll',onScroll,true)};
 const onScroll=e=>{if(!(e.target instanceof Node)||!pop.contains(e.target))close()};
 pop.addEventListener('toggle',()=>{if(!pop.matches(':popover-open'))close()});
 pop.querySelectorAll('[data-filter-option]').forEach(b=>b.onclick=()=>{apply(b.dataset.filterOption);close();anchor.focus()});
 pop.showPopover();anchor.setAttribute('aria-expanded','true');
 const r=anchor.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;
 pop.style.left=Math.max(8,Math.min(r.right-w,innerWidth-w-8))+'px';
 pop.style.top=(r.bottom+h+8<=innerHeight?r.bottom+6:Math.max(8,r.top-h-6))+'px';
 window.addEventListener('resize',close);window.addEventListener('scroll',onScroll,true);
}
function shiftList(){const v=S.sf||'all';return (curM()?.ended_at?'':futBanner())+`<div class="shift-history-toolbar"><span class="shift-history-title">سوابق شیفت‌ها</span><div class="gc shift-filter-card"><button type="button" class="filter-trigger clean-row" aria-haspopup="true" aria-expanded="false" onclick="openShiftFilter(this)"><span>وضعیت شیفت‌ها</span><span class="filter-value-wrap"><b id="shift-filter-value" data-status="${v}">${sfl.find(f=>f[0]===v)?.[1]||'همه'}</b>${uiChevron()}</span></button></div></div><div id="sl_rows">${shRows()}</div>`}
function openShiftFilter(anchor){compactStatusFilter(anchor,'وضعیت شیفت‌ها',sfl,S.sf||'all',shFil);if(S.offlineOnly&&$('#sh1'))$('#sh1').dataset.offlineLocalSheet='1';}



function ownShiftListRows(primary,other,me){
 const rows=new Map();
 for(const row of [...primary,...other])if(row.pharmacist_id===me&&row.status!=='planned'&&!rows.has(row.id))rows.set(row.id,row);
 return [...rows.values()];
}
function shRows(){const me=S.me.id,PO=curP()?.owner_id,cs=stOpen(),g={},act=s=>s.status!='voided'&&s.status!='rejected',pnm=(phNm(S.cur)||curP()?.name||'').trim(),fl=(S.sf||'all')!='all',ck=monP().slice(0,7);
 S.shO=S.shO||{};
 const personal=S.pg==='sh'&&S.me.role==='pharmacist'&&!curM()?.ended_at;
 const base=personal?ownShiftListRows(S.shifts,S.calAll||[],me):S.shifts;
 const received=personal?incomingShiftRows():[];
 const seen=new Set(base.map(s=>s.id));
 [...base,...received.filter(s=>!seen.has(s.id))].filter(shF).sort((a,b)=>byDate(b,a)).forEach(s=>{const k=s.shift_date.slice(0,7);(g[k]=g[k]||[]).push(s)});
 const keys=Object.keys(g);
 const rows=keys.map((k,ix)=>{const A=g[k].filter(s=>act(s)&&!s.financial_voided),pend=base.filter(s=>s.shift_date.startsWith(k+'/')&&s.status=='pending').length,
  op=S.shO[k]!==undefined?S.shO[k]:(fl||k==ck||(ix==0&&!keys.includes(ck)));
  const total=`${personal?'جمع ناخالص':'جمع'+(pnm?' '+esc(pnm):'')}: ${fmt(A.reduce((a,s)=>a+(Number(s.amount)||0),0))} ${RL()}`;
  const pending=pend?`<span class="st p mp">${pn(pend)} در انتظار تأیید</span>`:'';
  const head=monthHeader(k,g[k].length,'شیفت',total,op,`shMo(this,'${k}')`,pending);
  const body=g[k].map(s=>{if(s.incoming)return incomingShiftCard(s);const z=stL(s),b=bal(s),vr=shiftVoidControls(s,b),bt=`${canResubmitShift(s)?`<button class="p" onclick="openRejectedShift('${s.id}')">اصلاح</button>`:''}`+(s.pharmacy_id!==S.cur?'':`${!curM()?.ended_at&&act(s)&&s.pharmacist_id==me&&!(b.paid_confirmed+b.paid_pending>0)&&!vr.pending?`<button class="d" onclick="voidS('${s.id}')">ابطال</button>`:''}${cs&&act(s)&&s.status=='confirmed'&&rem(s)>0?`<button class="p" onclick="settleOne('${s.id}')">تسویه شد</button>`:''}${act(s)&&s.pharmacist_id==me?`<button class="shi" aria-label="اشتراک‌گذاری" title="اشتراک‌گذاری" onclick="shareTxt('${s.pharmacy_id}','${s.id}')"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button>`:''}`);
  return shiftWorkCard(s,personal?(phNm(s.pharmacy_id)||s.pharmacist_name):s.pharmacist_name,z,`${isSubSh(s)?`<small class="shift-context">${S.me.role==='pharmacist'?'جایگزین: ':'جایگزین: '}${esc(s.substitute_name)}${S.me.role==='pharmacist'?' · خارج از کارکرد شخصی':''}</small>`:''}
  ${(personal?S.ms.find(m=>m.pharmacy_id===s.pharmacy_id)?.pharmacies.owner_id:PO)&&s.status=='confirmed'?`<small>پرداخت تأییدشده: <bdi>${fmt(b.paid_confirmed)} ${RL()}</bdi></small>${b.paid_pending?`<small>پرداخت در انتظار تأیید: <bdi>${fmt(b.paid_pending)} ${RL()}</bdi></small>`:''}`:''}${s.reject_reason?`<small>${esc(s.reject_reason)}</small>`:''}${s.void_reason?`<small>${esc(s.void_reason)}</small>`:''}${vr.label}`,bt+vr.action)}).join('');
  return `<div class="smo ${op?'open':''}" data-mk="${k}">${head}<div class="cw ${op?'open':''}" ${op?'':'inert'}><div class="mb">${body}</div></div></div>`}).join('');
 return `${rows||'<div class="card mu">شیفتی برای نمایش نیست.</div>'}`}
function shMo(button,key){S.shO[key]=toggleMonth(button)}
async function dropOwed(id){if(S.me.role!='pharmacist')return;try{const d=await sb.from('substitute_entries').delete().eq('shift_id',id).eq('kind','owed');if(d.error){msg('شیفت ابطال شد، ولی بدهی آن حذف نشد: '+d.error.message,1);return}S.ent=(S.ent||[]).filter(e=>!(e.shift_id==id&&e.kind=='owed'))}catch(e){}}
function voidS(id){askWhy('ابطال شیفت','ابطال',async r=>{
 const s=S.shifts.find(x=>x.id===id);if(s?.status==='confirmed'&&curP()?.owner_id){const request=await sb.rpc('request_shift_void',{p_shift:id,p_reason:r});if(request.error)return fail(request.error);await loadShifts();home();msg('درخواست ابطال ارسال شد');return;}
 const x=await sb.rpc('void_shift',{p_id:id,p_reason:r});if(x.error)return fail(x.error);await dropOwed(id);quick('شیفت ابطال شد',()=>setSt(S.shifts,id,'voided','void_reason',r))})}

function shiftVoidControls(shift,balance){
 const empty={pending:false,label:'',action:''};
 if(historyMoved(shift)>0)return {pending:true,label:'<small>مانده منتقل‌شده؛ سابقه محفوظ است</small>',action:''};
 if(shift.pharmacy_id!==S.cur||shift.status!=='confirmed'||!curM()||curM().ended_at||!S.voidRequests)return empty;
 const request=S.voidRequests.get(shift.id);
 const pharmacist=shift.pharmacist_id===S.me.id;
 const owner=curP()?.owner_id===S.me.id&&!pharmacist;
 if(request?.status==='pending'){
  const label='<small>درخواست ابطال در انتظار پاسخ طرف مقابل</small>';
  const action=request.requested_by!==S.me.id&&(pharmacist||owner)?`<button type="button" onclick="reviewShiftVoid('${shift.id}')">بررسی درخواست ابطال</button>`:'';
  return {pending:true,label,action};
 }
 if(!owner)return empty;
 const label=request?.status==='rejected'?'<small>درخواست ابطال رد شد</small>':'';
 const action=balance.paid_confirmed+balance.paid_pending>0?'':`<button type="button" onclick="requestShiftVoid('${shift.id}')">درخواست ابطال</button>`;
 return {pending:false,label,action};
}
function requestShiftVoid(id){
 askWhy('درخواست ابطال شیفت','ارسال درخواست',async reason=>{
  const result=await sb.rpc('request_shift_void',{p_shift:id,p_reason:reason});
  if(result.error)return fail(result.error);
  await loadShifts();home();msg('درخواست ابطال برای مسئول فنی ارسال شد');
 })
}
function reviewShiftVoid(id){
 const shift=S.shifts.find(s=>s.id===id);
 const request=S.voidRequests?.get(id);
 if(!shift||shift.status!=='confirmed'||request?.status!=='pending'||request.requested_by===S.me.id||(shift.pharmacist_id!==S.me.id&&curP()?.owner_id!==S.me.id))return;
 const balance=bal(shift),paid=balance.paid_pending+balance.paid_confirmed>0;
 const amount=`<bdi>${fmt(shift.amount)} ${RL()}</bdi>`;
 const owner=MB.find(m=>m.user_id===request.requested_by)?.name;
 const payment=[balance.paid_confirmed>0?'پرداخت تأییدشده':'',balance.paid_pending>0?'پرداخت در انتظار تأیید':''].filter(Boolean).join(' و ');
 const effect=balance.paid_confirmed>0?'برای این شیفت پرداخت تأییدشده ثبت شده است و امکان ابطال شیفت وجود ندارد.':
  balance.paid_pending>0?'برای این شیفت پرداختی در انتظار تأیید است و فعلاً امکان ابطال شیفت وجود ندارد. وضعیت پرداخت را در بخش مالی بررسی کنید.':
  `با تأیید شما، شیفت ابطال می‌شود و ${amount} از ماندهٔ قابل پرداخت کم می‌شود.`;
 const field=(label,value)=>`<div><dt>${label}</dt><dd>${value}</dd></div>`;
 const note=(label,value)=>`<div class="void-review-text"><span class="void-review-label">${label}</span><p>${esc(value)}</p></div>`;
 openSheet('درخواست ابطال شیفت',`<div class="card">
 <div class="void-review-head"><div><span>داروخانه</span><b>${esc(phNm(shift.pharmacy_id)||'—')}</b></div>
 <div class="void-review-total"><span>مبلغ شیفت</span><b>${amount}</b></div></div>
 <dl class="void-review-details">
 ${field('تاریخ',esc(jd(shift.shift_date)))}
 ${field('ساعت شروع و پایان',`<bdi dir="ltr">${esc(shift.start_time)}–${esc(shift.end_time)}</bdi>`)}
 ${field('مدت کار',fh(shift.hours))}
 ${field('وضعیت پرداخت',payment||'پرداختی ثبت نشده')}
 ${field('درخواست‌دهنده',owner&&owner!=='—'?esc(owner)+' (مؤسس)':'مؤسس داروخانه')}
 ${shift.substitute_name?field('جایگزین',esc(shift.substitute_name)):''}
 </dl>
 ${note('دلیل درخواست ابطال',request.reason)}
 ${shift.note?.trim()?note('توضیحات شیفت',shift.note):''}
 <p class="mu void-review-effect">${effect}</p></div>
 <div class="void-review-actions">
 ${paid?'':`<button class="p wide" onclick="decideShiftVoid('${id}',true)">تأیید و ابطال شیفت</button>`}
 <button class="wide" onclick="decideShiftVoid('${id}',false)">رد درخواست</button></div>`);
}
async function decideShiftVoid(id,approve){
 const request=S.voidRequests?.get(id);
 if(request?.status!=='pending')return;
 const result=await sb.rpc('decide_shift_void',{p_request:request.id,p_approve:approve});
 if(result.error)return fail(result.error);
 if(approve)await dropOwed(id);
 closeSheet(1);await loadShifts();home();msg(approve?'شیفت ابطال شد':'درخواست ابطال رد شد');
}

