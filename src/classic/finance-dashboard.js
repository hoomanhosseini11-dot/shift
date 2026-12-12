// ---------- درآمد، پروفایل، کپی کد، به‌روزرسانی ----------
const mkM=(y,m)=>`${y}/${pad(m)}`;
async function loadInc(){S.inc=[];S.incS=[];if(S.me.role!='pharmacist')return;
 const mine=new Set(S.ms.map(m=>String(m.pharmacy_id)));if(!mine.size)return;
 const r=await fetchAll(()=>sb.from('payments').select('id,pharmacy_id,pharmacist_id,paid_date,amount').in('pharmacy_id',[...mine]).eq('pharmacist_id',S.me.id).eq('status','confirmed').order('id'));if(r.error)return fail(r.error);
 S.inc=r.data.filter(p=>mine.has(String(p.pharmacy_id))&&(p.pharmacist_id===undefined||p.pharmacist_id==S.me.id)).map(p=>({ph:p.pharmacy_id,d:p.paid_date,a:p.amount}));
 const per=S.ms.filter(m=>!m.pharmacies.owner_id).map(m=>m.pharmacy_id);
 if(per.length){const q=await fetchAll(()=>sb.from('shifts').select('pharmacy_id,shift_date,amount,status,pharmacist_id').in('pharmacy_id',per).eq('status','confirmed').eq('pharmacist_id',S.me.id).order('id'));
  if(!q.error)q.data.forEach(s=>S.inc.push({ph:s.pharmacy_id,d:s.shift_date,a:s.amount}))}
 // درآمد بر اساس ماهِ شیفت: مبلغ تأییدشده‌ی پرداخت‌شده برای هر شیفت (از تخصیص واریزی‌ها)
 try{const ids=[...mine];if(!ids.length)return;
  const[x,y]=await Promise.all([fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,hours,amount,start_time,end_time,substitute_name').in('pharmacy_id',ids).eq('pharmacist_id',S.me.id).eq('status','confirmed').order('id')),fetchAll(()=>sb.from('shift_balances').select('shift_id,paid_confirmed').in('pharmacy_id',ids).order('shift_id'))]);
  if(x.error||y.error)return;
  const bl={},ps=new Set(per.map(String));y.data.forEach(b=>bl[b.shift_id]=+b.paid_confirmed||0);
  S.incS=x.data.map(s=>({id:s.id,ph:String(s.pharmacy_id),d:s.shift_date,h:s.hours,t:s.amount,sub:String(s.substitute_name||'').trim(),st:s.start_time,en:s.end_time,a:ps.has(String(s.pharmacy_id))?s.amount:Math.min(bl[s.id]||0,s.amount)})).filter(s=>s.a>0)}catch(e){}}
let manualRefreshBusy=false;
function paintRefreshBusy(){document.querySelectorAll('button[onclick="refreshAll()"]').forEach(b=>{b.disabled=manualRefreshBusy;b.setAttribute('aria-busy',String(manualRefreshBusy));b.innerHTML=manualRefreshBusy?'<span class="refresh-dots" aria-hidden="true"><i></i><i></i><i></i></span>':'↻';});}
async function refreshAll(silent=false){
 if(S.offlineOnly)return retryOfflineConnection(!silent);
 if(manualRefreshBusy||RT.run||offlineRetryBusy||!S.me)return;
 if(!navigator.onLine)return msg('اتصال اینترنت برقرار نیست.',1);
 const uid=S.me.id,started=performance.now();let refreshed=false;manualRefreshBusy=true;paintRefreshBusy();
 try{if(!await loadMs()||S.me?.id!==uid||S.offlineReadyPh!==S.cur||S.loadedPh!==S.cur||!navigator.onLine)return;await Promise.all([loadSubPair(),loadPlanningPilot(uid)]);if(S.me?.id!==uid)return;await syncSubNames();if(S.me?.id!==uid)return;const y=window.scrollY;home();window.scrollTo(0,y);paintRefreshBusy();if(S.pg==='pln')await $('#recurring-plans')?.planningRefresh?.();if(!connectionDataReady(uid))return;void syncPrivateShifts();if(!silent)msg('اطلاعات به‌روز شد');refreshed=true}
 catch(e){if(S.me?.id===uid)fail(e)}
 finally{manualRefreshBusy=false;paintRefreshBusy();if(S.me?.id===uid)void productSample(refreshed?'refresh':'refresh_error',performance.now()-started);}
}
function incTile(){const t=tj(),c=mkM(t[0],t[1]),pm=t[1]==1?mkM(t[0]-1,12):mkM(t[0],t[1]-1),I=incL(),
 sum=(k,cap)=>I.filter(x=>String(x.d).startsWith(k+'/')&&(!cap||+String(x.d).split('/')[2]<=cap)).reduce((a,x)=>a+x.a,0),a=sum(c),b=sum(pm,t[2]),d=b?Math.round((a-b)/b*100):null;
 return tile('درآمد خالص این ماه',ru(a),`${RL()} — بر اساس ماه شیفت${d==null?'':` — <span dir="ltr" style="unicode-bidi:isolate">${d>=0?'▲':'▼'} ${pn(Math.abs(d))}٪</span> نسبت به ماه قبل تا همین روز`}`)}
const last6=()=>{const t=tj(),ms=[];for(let i=5;i>=0;i--){let m=t[1]-i,y=t[0];while(m<1){m+=12;y--}ms.push([y,m])}return ms};
const CHD={};
const cpS=v=>{const u=ux(v);return u>=1e6?fdg((u/1e6).toFixed(1).replace(/\.0$/,''))+' میلیون':u>=1e3?fdg(Math.round(u/1e3))+' هزار':fdg(u)};
function chartBlock(ms,ser){const mx=Math.max(1,...ms.flatMap(m=>ser.map(s=>s.v[mkM(m[0],m[1])]||0))),CL=['var(--pr)','#d9a21f','#a678d9','#4fb28a','#d9728a'],
 cp=v=>{const u=ux(v);return u>=1e6?fdg((u/1e6).toFixed(1).replace(/\.0$/,''))+' میلیون':u>=1e3?fdg(Math.round(u/1e3))+' هزار':fdg(u)},
 k=(window._ck=(window._ck||0)+1);CHD[k]={ms,ser};delete CHD[k-8];
 return `${ser.length>1?`<div class="lg">${ser.map((s,i)=>`<span><i style="background:${CL[i%5]}"></i>${esc(s.n)}</span>`).join('')}</div>`:''}
 <div class="ch">${ms.map(m=>`<div class="cm"><div class="cb">${ser.map((s,i)=>{const v=s.v[mkM(m[0],m[1])]||0;return `<div style="height:${Math.round(v/mx*100)}%;background:${CL[i%5]};${v?'':'opacity:.25'}" title="${esc(s.n)}: ${ru(v)} ${RL()}">${ser.length<=2&&v?`<span>${cp(v)}</span>`:''}</div>`}).join('')}</div><span class="cl">${MN[m[1]-1]}</span></div>`).join('')}</div>
 <div class="gc np" style="margin:14px 0 0"><div class="srow tap" onclick="chDet(${k})"><span class="k">جزئیات ماه‌ها</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></div></div>`}
function hmx(v){const m=Math.round((+v||0)*60);return[Math.floor(m/60),m%60]}
function fh(v){const[h,n]=hmx(v);return h&&n?`${pn(h)} ساعت و ${pn(n)} دقیقه`:n?`${pn(n)} دقیقه`:`${pn(h)} ساعت`}
function fhT(v){const[h,n]=hmx(v);return n?(h?`${pn(h)}<i class="hu"> ساعت و </i>${pn(n)}<i class="hu"> دقیقه</i>`:`${pn(n)}<i class="hu"> دقیقه</i>`):`${pn(h)}<i class="hu"> ساعت</i>`}
function incChart(ms,ser){const key=m=>mkM(m[0],m[1]),tot=m=>ser.reduce((a,s)=>a+(s.v[key(m)]||0),0),mx=Math.max(1,...ms.map(tot)),k=(window._ck=(window._ck||0)+1);CHD[k]={ms,ser};delete CHD[k-8];
 return `<div class="lg">${ser.map(s=>`<span><i style="background:${phCol(s.id)}"></i>${esc(s.n)}</span>`).join('')}</div>
 <div class="ch ich${S.icm?' has':''}" id="icch">${ms.map(m=>{const kk=key(m),t=tot(m);return `<div class="cm${t?' ict':''}${S.icm==kk?' on':''}" data-m="${kk}" ${t?`onclick="icPick('${kk}')"`:''}><div class="ib">${t?`<div class="icw" style="height:${Math.max(4,Math.round(t/mx*100))}%"><span>${cpS(t)}</span><div class="sk">${ser.map(s=>{const v=s.v[kk]||0;return v?`<i style="height:${v/t*100}%;background:${phCol(s.id)}"></i>`:''}).join('')}</div></div>`:''}</div><span class="cl">${MN[m[1]-1]}</span></div>`}).join('')}</div>
 <div id="icd">${S.icm?icDet(S.icm):''}</div>
 <div class="gc np" style="margin:14px 0 0"><div class="srow tap" onclick="chDet(${k})"><span class="k">جزئیات ماه‌ها</span><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></div></div>`}
function icPick(k){S.icm=S.icm==k?null:k;const ch=$('#icch');if(!ch)return;ch.classList.toggle('has',!!S.icm);ch.querySelectorAll('.cm').forEach(e=>e.classList.toggle('on',e.dataset.m==S.icm));const d=$('#icd');if(d)d.innerHTML=S.icm?icDet(S.icm):''}
function icDet(k){const L=incL().filter(x=>String(x.d).startsWith(k+'/')),p=k.split('/');if(!L.length)return'';
 const g={};L.forEach(x=>(g[x.ph]=g[x.ph]||[]).push(x));
 const ids=Object.keys(g),tot=L.reduce((a,x)=>a+x.a,0),CV='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
 return `<div class="dls"><div class="dh ich-h"><span>${MN[+p[1]-1]} ${fdg(p[0])} · جمع ${ru(tot)} ${RL()}</span><button type="button" class="icx" onclick="icPick('${k}')" aria-label="بستن">✕</button></div>${ids.map(i=>{const A=g[i],sum=A.reduce((a,x)=>a+x.a,0),hs=A.reduce((a,x)=>a+(+x.h||0),0);
  return `<div class="dr tap" onclick="icAll('${k}','${i}')"><div class="dm"><b class="dn"><i class="pdt" style="background:${phCol(i)}"></i>${esc(i==='incoming-substitute'?'شیفت‌های جایگزینی':phNm(i))}</b><small class="mu">${pn(A.length)} شیفت · ${fh(hs)}</small></div><div class="dv"><b>${ru(sum)}</b></div>${CV}</div>`}).join('')}<div class="gc np" style="margin:10px 0 0"><div class="srow tap" onclick="icAll('${k}')"><span class="k">لیست همهٔ شیفت‌ها (${pn(L.length)})</span>${CV}</div></div></div>`}
function icAll(k,pid){const p=k.split('/'),tm=x=>x?String(x).slice(0,5):'',L=incL().filter(x=>String(x.d).startsWith(k+'/')&&(!pid||x.ph==String(pid))),g={};L.forEach(x=>(g[x.ph]=g[x.ph]||[]).push(x));
 const ids=Object.keys(g);
 openSheet(`${MN[+p[1]-1]} ${fdg(p[0])}`,ids.length?ids.map(i=>{const A=g[i].slice().sort((a,b)=>String(a.d)<String(b.d)?-1:String(a.d)>String(b.d)?1:0),hs=A.reduce((a,x)=>a+(+x.h||0),0);
  return `<div class="gt"><i class="pdt" style="background:${phCol(i)}"></i>${esc(i==='incoming-substitute'?'شیفت‌های جایگزینی':phNm(i))} · ${pn(A.length)} شیفت · ${fh(hs)}</div><div class="gc" style="padding:0 16px">${A.map(x=>{const t1=tm(x.st),t2=tm(x.en);return `<div class="lr"><div class="lt"><b>${pn(+String(x.d).split('/')[2])} ${MN[+p[1]-1]}</b><span><b>${ru(x.a)}</b> ${RL()}</span></div><small class="mu">${t1&&t2?`<bdi dir="ltr">${t1}–${t2}</bdi> · `:''}${fh(x.h)}${x.a<x.t?` · از ${ru(x.t)}`:''}</small></div>`}).join('')}</div>`}).join(''):'<p class="mu">موردی در این ماه ثبت نشده است.</p>')}
function incCard(){const I=incL(),nm={},by={},ms=last6(),ks=new Set(ms.map(m=>mkM(m[0],m[1])));S.ms.forEach(x=>nm[String(x.pharmacy_id)]=x.pharmacies.name);nm['incoming-substitute']='شیفت‌های جایگزینی';
 I.forEach(x=>{const k=String(x.d).slice(0,7);if(!ks.has(k)||!nm[x.ph]||!(x.a>0))return;const o=by[x.ph]||(by[x.ph]={id:x.ph,n:nm[x.ph],v:{}});o.v[k]=(o.v[k]||0)+x.a});
 const ord=[...S.ms.map(m=>String(m.pharmacy_id)),'incoming-substitute'],ser=Object.values(by).sort((a,b)=>ord.indexOf(a.id)-ord.indexOf(b.id)),per=S.ms.some(m=>!m.pharmacies.owner_id);
 return `<div class="card"><h2>درآمد ماهانه پس از کسر سهم جایگزین <span class="mu" style="font-weight:400">(بر اساس ماه شیفت)</span></h2>
 ${ser.length?incChart(ms,ser)+`<p class="mu" style="margin:8px 0 0;font-size:12px">دریافتی‌های تأییدشده برای شیفت‌های هر ماه، پس از کسر سهم جایگزین.${per?' برای داروخانهٔ شخصی، مبلغ کارکرد تأییدشده مبناست.':''} برای دیدن جزئیات، ماه را انتخاب کنید.</p>`:'<p class="mu">هنوز درآمدی برای این دوره نمایش داده نمی‌شود.</p>'}</div>`}
function subDash(){const by={};S.sub.forEach(x=>by[x.id]={n:x.name,v:{}});let any=false;
 S.ent.filter(e=>e.kind=='owed'&&entOK(e)).forEach(e=>{const o=by[e.substitute_id];if(o){const k=String(e.entry_date).slice(0,7);o.v[k]=(o.v[k]||0)+e.amount;any=true}});
 const ms0=last6(),f0=ms0.findIndex(m=>Object.values(by).some(o=>o.v[mkM(m[0],m[1])])),ms=f0<0?ms0:ms0.slice(f0);
 return `<div class="card"><h2>مبالغ ثبت‌شده برای جایگزین‌ها</h2>
 ${any?chartBlock(ms,Object.values(by).filter(o=>Object.keys(o.v).length))+`<p class="mu" style="margin:8px 0 0;font-size:12px">بر اساس تاریخ ثبت بستانکاری در حساب خصوصی (${RL()}).</p>`:'<p class="mu">هنوز بستانکاریِ ثبت‌شده‌ای برای جایگزین‌ها نیست.</p>'}</div>`}
function recCard(){const me=S.me,live=curM()&&!curM().ended_at,conf=S.shifts.filter(s=>s.pharmacist_id==me.id&&s.status=='confirmed'),
 tot=conf.reduce((a,s)=>a+s.amount,0),got=conf.reduce((a,s)=>a+bal(s).paid_confirmed,0),
 mine=S.pay.filter(p=>p.status=='pending'&&p.created_by!=me.id),wait=S.pay.filter(p=>p.status=='pending'&&p.created_by==me.id);
 return `<div class="ph-receipts"><div class="kps ph-receipt-kpis">${tile('مانده مطالبات',fmt(historyClaim(conf)),RL()+' — شامل مانده انتقالی')}${tile('دریافتی تأییدشده',fmt(got+historyPaid()),RL())}${tile('در انتظار تأیید شما',mine.length,wait.length?`${wait.length} ثبت‌شدهٔ شما منتظر مؤسس`:'',null,mine.length?'warn':'')}</div>
 ${live&&mine.length?`<div class="card" style="border:2px solid var(--wa)"><h2>در انتظار تأیید شما (${mine.length})</h2>${mine.map(p=>`<div class="pv fb" style="justify-content:space-between"><div><b>${fmt(p.amount)} ${RL()}</b><div class="mu">${p.paid_date} — ثبت‌شده توسط مؤسس</div></div><div class="fb"><button class="p" onclick="okP('${p.id}')">تأیید دریافت وجه</button><button class="d" onclick="noP('${p.id}')">رد</button></div></div>`).join('')}</div>`:''}
 ${live?`<div class="gc np ph-receipt-register"><div class="srow tap add" role="button" tabindex="0" onclick="openPay()" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openPay()}"><span class="plus">+</span><b>ثبت دریافتی جدید</b></div></div>`:''}
 <div class="ph-receipt-history"><div class="gt">تاریخچهٔ دریافتی‌ها</div><p class="mu" style="margin:-4px 6px 10px;font-size:12px">دریافتی پس از تأیید طرف مقابل از ماندهٔ طلب شما کم می‌شود.</p>${payList()}</div></div>`}
function finTabs(){const hasRec=!!curP()?.owner_id,hasCr=(S.cr||[]).length>0,T=[];
 if(hasRec)T.push(['rec',(hasCr?'از مؤسس':'دریافتی از مؤسس')+bdg(pendMe())]);
 T.push(['sub',hasCr?'جایگزین‌های من':'تسویه با جایگزین‌ها']);
 if(hasCr)T.push(['cr','طلب من'+bdg(crPendN())]);return T}
function finBody(){return S.ft=='sub'?subView():S.ft=='cr'?crView():recCard()}
function finPage(){if(!curP()&&!S.ms.length&&!(S.sub||[]).length&&!(S.ent||[]).length&&!(S.cr||[]).length)return '<div class="card mu">هنوز گردش مالی ثبت نشده است. پس از ثبت کارکرد یا دریافت شیفت جایگزینی، اطلاعات مالی اینجا نمایش داده می‌شود.</div><div class="gc"><button type="button" class="clean-row" onclick="openNewPh()">افزودن داروخانه</button></div><div class="gc"><button type="button" class="clean-row" onclick="openJoin()">اتصال با کد دعوت</button></div><div class="gc"><button type="button" class="clean-row" onclick="openSub()">افزودن جایگزین</button></div>';if(curM()?.ended_at&&!(S.cr||[]).length)return recCard();const T=finTabs(),ids=T.map(x=>x[0]);if(!ids.includes(S.ft))S.ft=ids.includes('rec')?'rec':'sub';
 const tabs=T.length>1?segHtml('seg_ft',T,S.ft,'ftGo'):'';
 return tabs+`<div id="ft_c">${finBody()}</div>`}
async function loadHrs(){S.hrs=[];if(S.me.role!='pharmacist')return;
 const r=await fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,start_time,end_time,hours,amount,substitute_name,status,pharmacist_id').eq('pharmacist_id',S.me.id).in('status',['confirmed','pending']).order('id'));if(!r.error)S.hrs=r.data.map(s=>({...s,hours:Number(s.hours),amount:Number(s.amount)}))}
function hrsCard(){const H=workedShiftRows(),nm={};S.ms.forEach(x=>nm[x.pharmacy_id]=x.pharmacies);
 const r2=v=>Math.round(v*100)/100,sm=l=>r2(l.reduce((a,s)=>a+(+s.hours||0),0)),C=H.filter(s=>s.status=='confirmed'),P=H.filter(s=>s.status=='pending'),t=tj(),cm=mkM(t[0],t[1])+'/';
 if(!H.length)return '<div class="card mu">هنوز شیفتی ثبت نشده است.</div>';
 const first=C.reduce((a,s)=>!a||s.shift_date<a?s.shift_date:a,''),mm=ms=>sm(C.filter(s=>s.shift_date.startsWith(mkM(ms[0],ms[1])+'/'))),m6=last6(),mv=m6.map(mm),mx=Math.max(1,...mv),
 by={},gm={};C.forEach(s=>{const o=by[s.pharmacy_id]||(by[s.pharmacy_id]={h:0,n:0});o.h+=+s.hours||0;o.n++;const k=s.shift_date.slice(0,7),g=gm[k]||(gm[k]={});const q=g[s.pharmacy_id]||(g[s.pharmacy_id]={h:0,n:0});q.h+=+s.hours||0;q.n++});
 const pname=id=>esc(id==='incoming-substitute'?'شیفت‌های جایگزینی':nm[id]?.name||'داروخانه'),ptype=id=>id==='incoming-substitute'?'جایگزینی':nm[id]?.owner_id?'با مؤسس':'شخصی';
 const months=Object.keys(gm).sort().reverse().map(k=>{const q=k.split('/'),g=gm[k],tot=r2(Object.values(g).reduce((a,x)=>a+x.h,0));
  return `<section class="hours-month"><div class="mh"><span>${MN[+q[1]-1]} ${pn(q[0])}</span><span>${fh(tot)}</span></div><div class="hours-month-cards">`+Object.entries(g).map(([id,x])=>`<div class="sr"><div><b>${pname(id)}</b><small>${ptype(id)} · ${pn(x.n)} شیفت</small></div><div class="am"><b>${fh(r2(x.h))}</b></div></div>`).join('')+'</div></section>'}).join('');
 return `<div class="hours-layout"><div class="kps hours-kpis">${tile('جمع کل ساعت',fhT(r2(sm(C))),`${pn(C.length)} شیفت تأییدشده${first?' — از '+first:''}`)}${tile('ساعت '+MN[t[1]-1],fhT(mm(t)),'ماه جاری')}${P.length?tile('در انتظار تأیید',fhT(sm(P)),`${pn(P.length)} شیفت — هنوز حساب نشده`,null,'warn'):''}</div>
 <div class="card hours-chart"><div class="ml">ساعت کارکرد ۶ ماه اخیر · فقط تأییدشده‌ها</div><div class="bars">${m6.map((m,i)=>`<div class="c ${i==5?'now':''}"><small>${mv[i]?pn(mv[i]):''}</small><i style="height:${Math.round(mv[i]/mx*82)}%"></i><small>${MN[m[1]-1]}</small></div>`).join('')}</div></div>
 ${C.length?`<section class="hours-breakdown"><div class="gt">به تفکیک داروخانه</div><div class="gc" style="padding:0 16px">${Object.entries(by).sort((a,b)=>b[1].h-a[1].h).map(([id,o])=>`<div class="srow"><span class="k"><b style="color:var(--tx)">${pname(id)}</b><small style="display:block;font-size:12px">${ptype(id)} · ${pn(o.n)} شیفت</small></span><b class="v" style="direction:rtl">${fh(r2(o.h))}</b></div>`).join('')}</div>
 </section><section class="hours-history"><div class="gt">ماه به ماه</div>${months}</section>`:'<div class="card mu">هنوز شیفت تأییدشده‌ای نیست.</div>'}</div>`}
function debtCard(all=false){const g=new Map();S.shifts.filter(s=>s.status=='confirmed').forEach(s=>{const x=g.get(s.pharmacist_id)||{id:s.pharmacist_id,n:s.pharmacist_name,t:0,p:0,c:0};x.t+=Number(s.amount);x.p+=Number(bal(s).paid_confirmed);x.c++;g.set(s.pharmacist_id,x)});historyIncoming().forEach(r=>{const x=g.get(r.pharmacist_id)||{id:r.pharmacist_id,n:r.pharmacist_name,t:0,p:0,c:0};x.t+=Number(r.opening);x.p+=Number(r.paid_confirmed);g.set(r.pharmacist_id,x)});const rows=[...g.values()];const render=x=>`<div class="pc owner-debt-row"><div><b>${esc(x.n)}</b><small>${pn(x.c)} شیفت تأییدشده · جمع ${fmt(x.t)} ${RL()}</small>${payBtns(x.id)}</div><div class="owner-debt-value"><b>${fmt(x.t-x.p)} <small>${RL()}</small></b><small class="${x.t-x.p>0?'':'owner-settled' }">${x.t-x.p>0?'مانده قابل پرداخت':'تسویه‌شده'}</small></div></div>`;if(all)return rows.map(render).join('');return `<div class="card owner-debt"><h2>مانده قابل پرداخت به هر مسئول فنی</h2><div class="owner-debt-grid">${homeSummaryList(rows,render,'openOwnerDebtList()','مشاهده همه مسئولین فنی')||'<p class="mu">هنوز شیفت تأییدشده‌ای نیست.</p>'}</div></div>`}
function openOwnerDebtList(){openSheet('مانده قابل پرداخت به هر مسئول فنی','<div class="card owner-debt">'+debtCard(true)+'</div>')}
