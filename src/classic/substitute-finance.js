// ---------- حساب خصوصی جایگزین‌ها (فقط داروساز) ----------
const EK={owed:'بستانکار (او شیفت رفت)',paid:'بدهکار (به او پرداختم)'};
const entOK=e=>!e.status||e.status=='confirmed',isLk=x=>!!x&&x.link_status=='active',isLkP=x=>!!x&&x.link_status=='pending';
const endedSub=x=>x?.link_status==='ended';
const ES={pending:['در انتظار تأیید','p'],confirmed:['تأییدشده','s'],rejected:['ردشده','x'],voided:['ابطال‌شده','x']};
const ENT_CHIP=e=>e.status&&ES[e.status]?`<span class="st ${ES[e.status][1]}">${ES[e.status][0]}</span>`:'';
function subBal(id){const sub=S.sub.find(x=>x.id===id),linked=isLk(sub)||endedSub(sub);return S.ent.filter(e=>e.substitute_id==id&&entOK(e)&&(!linked||e.status==='confirmed')).reduce((a,e)=>a+(e.kind=='owed'?e.amount:-e.amount),0)}
function subPend(id){const r={o:0,p:0,n:0};S.ent.filter(e=>e.substitute_id==id&&e.status=='pending').forEach(e=>{r.n++;if(e.kind=='owed')r.o+=e.amount;else r.p+=e.amount});return r}
function subView(){const s=S.sft||'sum';
 return `<div class="gt">حساب خصوصی جایگزین‌ها</div>${segHtml('seg_sft',[['sum','خلاصه'],['ent','تراکنش‌ها'],['rep','گزارش']],s,'sftGo')}<div id="sft_c">${subBody(s)}</div>`}
const subBody=s=>s=='ent'?subEnt():s=='rep'?subRepCard():subSum();
function sftGo(v){S.sft=v;segSet($('#seg_sft'),['sum','ent','rep'].indexOf(v));$('#sft_c').innerHTML=subBody(v)}
const noSub='<p class="mu" style="margin:14px 6px">ابتدا از بخش «خلاصه» یک جایگزین اضافه کنید.</p>';
const subLast=id=>{const d=S.ent.filter(e=>e.substitute_id==id&&e.kind=='owed').map(e=>String(e.entry_date)).sort().pop();return d||''};
function subRow(o){const x=o.x,b=o.b,l=subLast(x.id),pd=subPend(x.id),chip=endedSub(x)?'<span class="st p">پایان‌یافته</span>':isLk(x)?'<span class="st s" style="margin-inline-start:6px">متصل</span>':isLkP(x)?'<span class="st p" style="margin-inline-start:6px">منتظر پذیرش</span>':'';return `<div class="srow tap" data-n="${esc(subKey(x.name))}" onclick="subHist('${x.id}')"><span class="k"><b>${esc(x.name)}</b>${chip}${l?`<small class="mu" style="display:block;font-size:12px">آخرین شیفت: ${l}</small>`:''}${pd.n?`<small style="display:block;font-size:12px;color:var(--wa)">${pn(pd.n)} مورد در انتظار تأیید جایگزین</small>`:''}</span><span class="v" style="direction:rtl;display:flex;align-items:center;gap:10px"><b>${fmt(Math.abs(b))} ${RL()}</b>${b>(endedSub(x)?pd.p:0)?`<button class="p" style="padding:6px 14px;font-size:13px" onclick="event.stopPropagation();openEnt('${x.id}')">${endedSub(x)?'ثبت پرداخت':'تسویه'}</button>`:b<0?'<span class="mu">(اضافه‌پرداخت)</span>':pd.n?'<span class="mu">(در انتظار تأیید)</span>':'<span class="mu">(تسویه)</span>'}</span></div>`}
function subDups(){const g={};S.sub.forEach(x=>{const k=subKey(x.name);if(k)(g[k]=g[k]||[]).push(x)});return Object.values(g).filter(a=>a.length>1&&!a.some(x=>x.link_status))}
function subDupCard(){const D=subDups();if(!D.length)return'';return `<div class="gt">احتمالاً تکراری</div><div class="gc" style="padding:0 16px;margin-bottom:12px">${D.map((a,i)=>`<div class="srow"><span class="k">${a.map(x=>esc(x.name)).join('، ')}</span><button class="p" style="padding:6px 14px;font-size:13px" onclick="mergeAsk(${i})">ادغام</button></div>`).join('')}</div>`}
function mergeAsk(i){const a=subDups()[i];if(!a)return;const t=a.find(x=>/^[\p{L}\p{N}\s\u200c]+$/u.test(String(x.name).trim()))||a[0],o=a.filter(x=>x!==t);
 askYes('ادغام جایگزین‌ها',`«${a.map(x=>esc(x.name)).join('»، «')}» یک نفر حساب شوند و با نام «${esc(t.name)}» بمانند؟ تراکنش‌های همه یکی می‌شود.`,'ادغام',()=>mergeSub(t.id,o.map(x=>x.id)))}
async function mergeSub(t,ids){if(!ids.length)return;return msg('ادغام سوابق نیازمند بررسی دستی است؛ هیچ تراکنشی تغییر نکرد.',1);const r=await sb.from('substitute_entries').update({substitute_id:t}).in('substitute_id',ids);if(r.error)return fail(r.error);
 const d=await sb.from('substitutes').delete().in('id',ids);if(d.error)return fail(d.error);await loadSub();home();msg('جایگزین‌ها ادغام شدند')}
const SCHV='<svg class="chv" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
function subZ(f){const m=$('#sub_z');if(!m)return;const o=typeof f=='boolean'?f:!m.classList.contains('open');S.subZ=o;m.classList.toggle('open',o);const c=m.querySelector('.cw');if(c)c.classList.toggle('open',o)}
function subQ(){const q=subKey($('#s_q').value);let n=0;document.querySelectorAll('#sub_l [data-n]').forEach(r=>{const ok=!q||r.dataset.n.includes(q);r.style.display=ok?'':'none';if(ok)n++});
 if(q)subZ(true);const a=$('#sub_none'),b=$('#sub_ok');if(a)a.style.display=q&&!n?'':'none';if(b)b.style.display=q?'none':''}
function subSum(){const A=S.sub.map(x=>({x,b:subBal(x.id)})),O=A.filter(o=>o.b!=0||subPend(o.x.id).n>0).sort((a,c)=>Math.abs(c.b)-Math.abs(a.b)),Z=A.filter(o=>!(o.b!=0||subPend(o.x.id).n>0)),cr=A.filter(o=>o.b>0),tot=cr.reduce((a,o)=>a+o.b,0);
 const head=`<div class="card"><div class="ml">مانده قابل پرداخت به جایگزین‌ها</div><p style="font-size:24px;font-weight:800;margin:6px 0 2px">${fmt(tot)} ${RL()}</p><p class="mu" style="margin:0">${cr.length?'به '+pn(cr.length)+' نفر بدهکارید':'مانده قابل پرداخت به جایگزین‌ها صفر است.'}</p></div><div class="gc np" style="margin:12px 0"><div class="srow tap add" onclick="openSub()"><span class="plus">+</span><b>افزودن جایگزین</b></div></div>`;
 const q=S.sub.length>8?`<div class="gc np" style="margin-bottom:10px"><div class="srow"><input id="s_q" placeholder="جستجوی جایگزین" oninput="subQ()"></div></div>`:'';
 const list=S.sub.length?`<div id="sub_l">${q}${O.length?`<div class="gc" style="padding:0 16px">${O.map(subRow).join('')}</div>`:'<p class="mu" id="sub_ok" style="margin:10px 6px">همهٔ حساب‌ها تسویه‌شده است.</p>'}<p class="mu" id="sub_none" style="display:none;margin:10px 6px">نتیجه‌ای یافت نشد.</p>${Z.length?`<div class="smo ${S.subZ?'open':''}" id="sub_z"><div class="mh mt" role="button" onclick="subZ()"><span class="mn">${SCHV}<span>تسویه‌شده</span><small class="mc">${pn(Z.length)} نفر</small></span></div><div class="cw ${S.subZ?'open':''}"><div class="mb"><div class="gc" style="padding:0 16px">${Z.map(subRow).join('')}</div></div></div></div>`:''}</div>`:'<p class="mu" style="margin:14px 6px">برای شروع، نام یک جایگزین را اضافه کنید.</p>';
 const G=S.subGap||[],gapCard=G.length?`<div class="card" style="margin:12px 0"><div class="ml">شیفت‌های جایگزین‌دار بدون حساب</div><p style="font-size:20px;font-weight:800;margin:6px 0 2px">${fmt(G.reduce((a,g)=>a+g.amount,0))} ${RL()}</p><p class="mu" style="margin:0 0 12px;line-height:1.9">${pn(G.length)} شیفت که بستانکاری جایگزین برایشان ثبت نشده. اگر قبلاً به جایگزین پرداخته‌اید «نادیده بگیر» را بزنید.</p><div class="fb"><button class="p" onclick="subGapAsk()">ثبت به‌عنوان بدهی</button><button onclick="subGapIgn()">نادیده بگیر</button></div></div>`:'';
 return '<div class="cols sub-summary-layout"><div class="c1">'+head+gapCard+subDupCard()+'</div><div class="c2">'+list+'</div></div>'}
async function subGapRun(){const G=S.subGap||[];if(!G.length)return;const rows=[];
 const ex=await sb.from('substitute_entries').select('shift_id').eq('kind','owed').in('shift_id',G.map(g=>g.id));if(ex.error)return fail(ex.error);
 const had=new Set(ex.data.map(e=>String(e.shift_id)));
 G.forEach(g=>{if(had.has(String(g.id)))return;const x=S.sub.find(y=>subKey(y.name)==subKey(g.name));if(x&&!endedSub(x))rows.push({pharmacist_id:S.me.id,substitute_id:x.id,shift_id:g.id,kind:'owed',amount:g.amount,entry_date:g.date,note:'ثبت از شیفت‌های قبلی'})});
 if(!rows.length)return msg('جایگزینی برای ثبت پیدا نشد',1);
 for(let i=0;i<rows.length;i+=100){const r=await sb.from('substitute_entries').insert(rows.slice(i,i+100));if(r.error)return fail(r.error)}
 await loadSub();await syncSubNames();home();msg(pn(rows.length)+' بستانکاری ثبت شد')}
function subGapAsk(){const G=S.subGap||[];askYes('ثبت به‌عنوان بدهی','برای '+pn(G.length)+' شیفت، بستانکاری جایگزین (برابر مبلغ همان شیفت) ثبت شود؟ پرداخت‌هایی که کرده‌اید را بعداً با «تسویه» ثبت کنید.','ثبت',subGapRun)}
function subGapIgn(){try{localStorage.setItem('ps_gap_ign',JSON.stringify([...gapIgn(),...(S.subGap||[]).map(g=>String(g.id))]))}catch(e){}S.subGap=[];home()}
function subLkCard(x){
 if(endedSub(x))return '<div class="card"><div class="ml">همکاری پایان یافته</div><p class="mu">پرداخت ماندهٔ شیفت‌های قبلی تا تسویهٔ کامل قابل ثبت است.</p></div>';
 if(isLk(x))return `<div class="card"><div class="ml">اتصال به کاربر واقعی</div><p style="font-weight:700;margin:6px 0 2px">${esc(x.linked_name||'')}${x.linked_username?` <small class="mu" dir="ltr">@${esc(x.linked_username)}</small>`:''}</p><p class="mu" style="margin:0 0 10px;font-size:13px;line-height:1.9">بستانکاری‌ها و پرداخت‌هایی که ثبت می‌کنید برای تأیید یا رد به او می‌رسد. تراکنش تأییدشده قفل می‌شود. موارد در انتظار تأیید قابل ابطال با دلیل هستند؛ سوابق خصوصی قبل از اتصال در حساب مشترک منظور نمی‌شوند.</p><div class="fb"><button onclick="subOld('${x.id}')">ثبت شیفت‌های قدیمی</button><button class="d" onclick="subUnlinkAsk('${x.id}')">قطع اتصال</button></div></div>`;
 if(isLkP(x))return `<div class="card"><div class="ml">اتصال به کاربر واقعی</div><p style="margin:6px 0 10px;line-height:1.9">درخواست برای <b>${esc(x.linked_name||'')}</b>${x.linked_username?` <small class="mu" dir="ltr">@${esc(x.linked_username)}</small>`:''} فرستاده شد و منتظر پذیرش اوست.</p><div class="fb"><button class="d" onclick="subUnlink('${x.id}')">لغو درخواست</button></div></div>`;
 return `<div class="card"><div class="ml">اتصال به کاربر واقعی</div><p class="mu" style="margin:6px 0 10px;font-size:13px;line-height:1.9">اگر این جایگزین در فارماشیفت حساب دارد، او را وصل کنید تا بستانکاری‌ها و پرداخت‌ها را تأیید یا رد کند. تا وصل نکنید این حساب فقط برای خودتان است.</p><div class="fb"><button class="p" onclick="subLkUser('${x.id}')">با نام کاربری</button><button onclick="subLkInv('${x.id}')">با لینک دعوت</button></div></div>`}
function subLkUser(id){openSheet('اتصال با نام کاربری',`<p class="mu" style="margin:0 6px 12px;line-height:1.9">نام کاربریِ حساب مسئول فنیِ جایگزین را بنویسید. تا او نپذیرد چیزی برایش نمایش داده نمی‌شود.</p><div class="gc"><div class="srow"><span class="k">نام کاربری</span><input id="lk_u" dir="ltr" autocapitalize="none" autocomplete="off" placeholder="username"></div></div><button class="p wide" onclick="subLkGo('${id}')">ارسال درخواست</button>`,2);setTimeout(()=>$('#lk_u')&&$('#lk_u').focus(),380)}
async function subLkGo(id){const u=fa($('#lk_u').value).trim().toLowerCase().replace(/^@/,'');if(!u)return msg('نام کاربری را بنویسید',1);
 const r=await sb.rpc('request_sub_link',{p_sub:String(id),p_username:u});if(r.error)return fail(r.error);closeSheet(2);await loadSub();home();subHist(id);msg('درخواست برای '+((r.data&&r.data.name)||'او')+' فرستاده شد')}
async function subLkInv(id){const r=await sb.rpc('create_sub_invite',{p_sub:String(id)});if(r.error)return fail(r.error);await loadSub();
 const x=S.sub.find(y=>y.id==id),url=location.origin+location.pathname+'?sub='+r.data;S._lkTxt=`سلام ${x?x.name:''}، برای وصل شدن حساب شیفت‌هایمان در فارماشیفت این لینک را باز کن:\n${url}`;
 openSheet('لینک دعوت',`<p class="mu" style="margin:0 6px 12px;line-height:1.9">این لینک ۷ روز اعتبار دارد و یک‌بار مصرف است. جایگزین باید با حساب مسئول فنی وارد (یا ثبت‌نام) شود و دعوت را بپذیرد. تا نپذیرد چیزی برایش نمایش داده نمی‌شود.</p><div class="gc"><div class="srow"><span class="k">لینک</span><input id="lk_l" dir="ltr" readonly value="${esc(url)}"></div></div><div class="wl-r" style="margin-top:10px"><button class="bigp wl-s" onclick="cpv(this,S._lkTxt)">کپی</button><button class="p bigp" onclick="lkShare()">ارسال</button></div>`,2)}
function lkShare(){const x=S._lkTxt||'';if(navigator.share)navigator.share({text:x}).catch(()=>{});else cpx(x)}
function subUnlinkAsk(id){const x=S.sub.find(y=>y.id==id);if(!x)return;askYes('قطع اتصال','اتصال «'+esc(x.name)+'» به کاربر قطع شود؟ ثبت شیفت جدید برای این اتصال متوقف می‌شود. موارد قبلی تا تسویهٔ کامل قابل پیگیری‌اند و طرف مقابل باخبر می‌شود.','قطع اتصال',()=>subUnlink(id))}
async function subUnlink(id){const r=await sb.rpc('unlink_sub',{p_sub:String(id)});if(r.error)return fail(r.error);await loadSub();home();subHist(id);msg('اتصال قطع شد')}
async function loadSubCorrections(){const uid=S.me?.id;if(!uid)return;const r=await sb.rpc('my_sub_entry_void_requests');if(S.me?.id===uid)S.subCorrections=r.error?[]:r.data||[];}
function subCorrectionControls(id,status,sid,recipient=false){
 const requests=(S.subCorrections||[]).filter(r=>r.entry_id===id),pending=requests.find(r=>r.status==='pending'),latest=requests[0];
 if(pending)return `<p class="mu">درخواست اصلاح: ${esc(pending.reason)} · در انتظار پاسخ</p>${pending.recipient_id===S.me.id?`<button class="p" onclick="decideSubCorrection('${esc(pending.id)}',true,'${esc(sid)}',${recipient})">پذیرش ابطال</button><button class="d" onclick="decideSubCorrection('${esc(pending.id)}',false,'${esc(sid)}',${recipient})">رد با دلیل</button>`:''}`;
 const previous=latest?.status==='rejected'?`<p class="mu">درخواست رد شد: ${esc(latest.decision_reason||'')}</p>`:'';
 return previous+(status==='confirmed'?`<button class="d" onclick="requestSubCorrection('${esc(id)}','${esc(sid)}',${recipient})">درخواست اصلاح / ابطال</button>`:'');
}
async function refreshSubCorrection(sid,recipient){await Promise.all([loadSubPair()]);home();if(sid){if(recipient)crOpen(sid);else subHist(sid);}}
function requestSubCorrection(id,sid,recipient){askWhy('دلیل درخواست اصلاح','ارسال درخواست',async reason=>{const r=await sb.rpc('request_sub_entry_void',{p_entry:id,p_reason:reason});if(r.error)return fail(r.error);await refreshSubCorrection(sid,recipient);msg('درخواست برای طرف مقابل ارسال شد');});}
function decideSubCorrection(id,yes,sid,recipient){const run=async reason=>{const r=await sb.rpc('decide_sub_entry_void',{p_request:id,p_accept:yes,p_reason:reason||null});if(r.error)return fail(r.error);await refreshSubCorrection(sid,recipient);msg(yes?'اصلاح با توافق دو طرف ثبت شد':'درخواست رد شد');};if(yes)askYes('تأیید اصلاح','با تأیید شما تراکنش ابطال می‌شود؛ سابقه حفظ خواهد شد.','تأیید',()=>run(null));else askWhy('دلیل رد درخواست','رد',run);}
function subVoid(eid,sid){askWhy('ابطال تراکنش','ابطال',async t=>{const r=await sb.rpc('sub_void_entry',{p_id:String(eid),p_reason:t});if(r.error)return fail(r.error);await loadSub();home();if(sid)subHist(sid);msg('ابطال شد و جایگزین باخبر می‌شود')})}
function subHist(id){const x=S.sub.find(y=>y.id==id);if(!x)return;const b=subBal(id),pd=subPend(id),k=subKey(x.name),lk=isLk(x),
  E=S.ent.filter(e=>e.substitute_id==id).sort((a,c)=>String(c.entry_date).localeCompare(String(a.entry_date))),gp=(S.subGap||[]).filter(g=>subKey(g.name)==k),g={};
 E.forEach(e=>{const m=String(e.entry_date).slice(0,7);(g[m]=g[m]||[]).push(e)});
 const row=e=>{const sl=e.shift_id?shiftLbl(e.shift_id):'—',bt=e.status=='voided'||endedSub(x)?'':e.status=='pending'&&lk?`<button class="d" onclick="subVoid('${e.id}','${id}')">ابطال</button>`:e.status?'':`<button class="d" onclick="subDelEnt('${e.id}','${id}')">حذف</button>`;
  return `<div class="lr"><div class="lt"><b>${e.kind=='owed'?'شیفت‌رفته (بستانکاری)':'پرداخت به او'}</b><span>${fmt(e.amount)} ${RL()}</span></div><small class="mu">${e.entry_date}${sl!='—'?' · '+sl:''}${e.status?' · '+ENT_CHIP(e):''}</small>${e.reject_reason&&(e.status=='rejected'||e.status=='voided')?`<div class="mu" style="color:var(--er)">${e.status=='voided'?'دلیل ابطال':'دلیل رد'}: ${esc(e.reject_reason)}</div>`:''}${e.note?`<div class="mu">${esc(e.note)}</div>`:''}${bt?`<div class="fb">${bt}</div>`:''}${(lk||endedSub(x))?subCorrectionControls(e.id,e.status,id):''}</div>`};
 const months=Object.keys(g).map(m=>{const q=m.split('/');return `<div class="mh"><span>${MN[+q[1]-1]} ${pn(q[0])}</span><span>${pn(g[m].length)} مورد</span></div><div class="gc g2" style="padding:0 16px">${g[m].map(row).join('')}</div>`}).join('')||'<p class="mu" style="margin:10px 6px">هنوز تراکنشی ثبت نشده است.</p>';
 const gapT=gp.length&&!lk?`<p class="mu" style="margin:12px 6px;line-height:1.9">${pn(gp.length)} شیفت قدیمی (${fmt(gp.reduce((a,t)=>a+t.amount,0))} ${RL()}) بدون حساب است؛ از کارت بالای صفحهٔ خلاصه ثبتشان کنید.</p>`:'';
 const del=lk||endedSub(x)||(!S.subNames||S.subNames.has(k))?'':`<button class="d wide" style="margin-top:14px" onclick="subDelAsk('${id}')">حذف جایگزین</button>`;
 openSheet(esc(x.name),`<div class="card"><div class="ml">مانده حساب</div><p style="font-size:22px;font-weight:800;margin:6px 0 2px">${fmt(Math.abs(b))} ${RL()}</p><p class="mu" style="margin:0 0 10px">${b>0?'مانده قابل پرداخت':b<0?'اضافه‌پرداخت کرده‌اید':'تسویه‌شده'}</p>${pd.n?`<p style="margin:0 0 10px;font-size:13px;line-height:1.9;color:var(--wa)">${pn(pd.n)} مورد در انتظار تأیید جایگزین است${pd.o?` (بستانکاری ${fmt(pd.o)} ${RL()})`:''}${pd.p?` (پرداخت ${fmt(pd.p)} ${RL()})`:''}؛ تا تأیید نشود در مانده نمی‌آید.</p>`:''}${!endedSub(x)||b>pd.p?`<div class="fb"><button class="p" onclick="closeSheet(1);openEnt('${id}')">${endedSub(x)?'ثبت پرداخت':b>0?'تسویه':'ثبت تراکنش'}</button></div>`:''}</div>${subLkCard(x)}${gapT}${months}${del}`)}
async function subOld(id){const x=S.sub.find(y=>y.id==id);if(!x)return;
 const q=await fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,start_time,end_time,hours,amount,substitute_name,status').eq('pharmacist_id',S.me.id).not('substitute_name','is',null).order('id'));if(q.error)return fail(q.error);
 const have=new Set(S.ent.filter(e=>e.kind=='owed'&&e.shift_id).map(e=>String(e.shift_id))),
 L=q.data.filter(s=>s.status==='confirmed'&&s.amount>0&&subKey(s.substitute_name)==subKey(x.name)&&!have.has(String(s.id))).sort((a,c)=>String(c.shift_date).localeCompare(String(a.shift_date)));
 if(!L.length)return msg('همهٔ شیفت‌های این جایگزین در حساب هستند',1);S._old={id,L};
 openSheet('ثبت شیفت‌های قدیمی',`<p class="mu" style="margin:0 6px 12px;line-height:1.9">شیفت‌هایی که با نام «${esc(x.name)}» ثبت شده ولی بستانکاری ندارند. هر کدام را که او واقعاً رفته تیک بزنید؛ برای تأیید او می‌رود. اگر پولش را قبلاً داده‌اید، بعد از ثبت یک «تسویه» (پرداخت کلی) هم ثبت کنید.</p><div class="gc" style="padding:0 16px">${L.map(s=>`<label class="lr" style="flex-direction:row;align-items:center;gap:12px;cursor:pointer"><input type="checkbox" class="oldc" value="${s.id}" onchange="oldSum()" style="width:22px;height:22px;padding:0;flex:none;accent-color:var(--pr)"><div style="flex:1"><div class="lt"><b>${s.shift_date}</b><span>${fmt(s.amount)} ${RL()}</span></div><small class="mu"><bdi dir="rtl">${fdg(String(s.start_time).slice(0,5))} تا ${fdg(String(s.end_time).slice(0,5))}</bdi> · ${esc(phNm(s.pharmacy_id))}</small></div></label>`).join('')}</div><p class="mu" id="old_s" style="margin:10px 6px">چیزی انتخاب نشده است.</p><div class="fb" style="margin-top:6px"><button onclick="oldAll()">انتخاب همه</button><button class="p" onclick="oldGo()">ثبت انتخاب‌شده‌ها</button></div>`,2)}
function oldSum(){const o=S._old;if(!o)return;const ids=[...document.querySelectorAll('.oldc:checked')].map(c=>String(c.value)),T=o.L.filter(s=>ids.includes(String(s.id))).reduce((a,s)=>a+s.amount,0);$('#old_s').textContent=ids.length?pn(ids.length)+' شیفت انتخاب شد — جمع '+fmt(T)+' '+RL():'چیزی انتخاب نشده است.'}
function oldAll(){const c=[...document.querySelectorAll('.oldc')],on=c.some(x=>!x.checked);c.forEach(x=>x.checked=on);oldSum()}
async function oldGo(){const o=S._old;if(!o)return;const ids=[...document.querySelectorAll('.oldc:checked')].map(c=>String(c.value));if(!ids.length)return msg('شیفتی انتخاب نشده',1);
 const rows=o.L.filter(s=>ids.includes(String(s.id))).map(s=>({pharmacist_id:S.me.id,substitute_id:o.id,shift_id:s.id,kind:'owed',amount:s.amount,entry_date:s.shift_date,note:'ثبت از شیفت‌های قبلی'}));
 for(let i=0;i<rows.length;i+=100){const r=await sb.from('substitute_entries').insert(rows.slice(i,i+100));if(r.error)return fail(r.error)}
 S._old=null;await loadSub();closeSheet(2);home();subHist(o.id);msg(pn(rows.length)+' شیفت برای تأیید جایگزین ثبت شد')}
function subDelEnt(eid,sid){askYes('حذف تراکنش','این تراکنش حذف شود؟','حذف',async()=>{const r=await sb.from('substitute_entries').delete().eq('id',eid);if(r.error)return fail(r.error);S.ent=S.ent.filter(x=>x.id!=eid);await syncSubNames();home();subHist(sid);msg('حذف شد')})}
function subDelAsk(id){const x=S.sub.find(y=>y.id==id);if(!x)return;askYes('حذف جایگزین','«'+esc(x.name)+'» و همهٔ تراکنش‌هایش حذف شود؟','حذف',async()=>{const a=await sb.from('substitute_entries').delete().eq('substitute_id',id);if(a.error)return fail(a.error);const r=await sb.from('substitutes').delete().eq('id',id);if(r.error)return fail(r.error);await loadSub();closeSheet(1);home();msg('جایگزین حذف شد')})}
function subEntBtn(e){const x=S.sub.find(y=>y.id==e.substitute_id);return e.status=='voided'||endedSub(x)?'':e.status==='confirmed'&&isLk(x)?subCorrectionControls(e.id,e.status,e.substitute_id):e.status==='pending'?`<button class="d" onclick="subVoid('${e.id}','')">ابطال</button>`:e.status?'':`<button class="d" onclick="delEnt('${e.id}')">حذف</button>`}
function subEnt(){if(!S.sub.length)return noSub;
  return `<div class="gc np sub-transaction-register"><div class="srow tap add" onclick="openEnt()"><span class="plus">+</span><b>ثبت تراکنش</b></div></div><div class="gc g2 sub-transaction-grid" style="padding:0 16px">${S.ent.map(e=>`<div class="lr"><div class="lt"><b>${esc((S.sub.find(x=>x.id==e.substitute_id)||{}).name||'—')}</b><span>${fmt(e.amount)} ${RL()}</span></div>
   <small class="mu">${e.entry_date} · ${EK[e.kind]}${e.shift_id?' · '+shiftLbl(e.shift_id):''}${e.status?' · '+ENT_CHIP(e):''}</small>${e.reject_reason&&(e.status=='rejected'||e.status=='voided')?`<div class="mu" style="color:var(--er)">${e.status=='voided'?'دلیل ابطال':'دلیل رد'}: ${esc(e.reject_reason)}</div>`:''}${e.note?`<div class="mu">${esc(e.note)}</div>`:''}${subEntBtn(e)?`<div class="fb">${subEntBtn(e)}</div>`:''}</div>`).join('')||'<p class="mu" style="padding:14px 0;margin:0">تراکنشی ثبت نشده است.</p>'}</div>`}
function subRepCard(){if(!S.sub.length)return noSub;
  return `<div class="sub-report-layout"><div class="sub-report-chart">`+subDash()+`</div>`+`
  <div class="gc np sub-report-filter"><div class="srow tap" onclick="pickOpt('sr_s','جایگزین')"><span class="k">جایگزین</span><select id="sr_s" hidden>${opt(S.sub.map(x=>[x.id,x.name]),S.sub[0].id)}</select><b class="v" id="v_sr_s" style="direction:rtl">${esc(S.sub[0].name)}</b></div>
  <div class="srow tap"><span class="k">از تاریخ</span>${dsv('sr_f',rfi().f)}</div><div class="srow tap"><span class="k">تا تاریخ</span>${dsv('sr_t',rfi().t)}</div></div>
  <button class="p bigp np sub-report-export" onclick="subRep()">پیش‌نمایش و PDF</button></div>`}
async function addSub(){const n=$('#s_n').value.trim();if(!n)return msg('نام جایگزین را بنویسید',1);
 const r=await sb.from('substitutes').insert({pharmacist_id:S.me.id,name:n});if(r.error)return fail(r.error);await loadSub();home();msg('جایگزین اضافه شد')}
function pickShift(){const s=S.shifts.find(x=>x.id==$('#e_f').value);if(!s)return;
 const x=S.sub.find(y=>subKey(y.name)==subKey(s.substitute_name));if(x&&!$('#e_s').disabled)$('#e_s').value=x.id;
 if(!num($('#e_a').value))$('#e_a').value=fmtN(dvr(s.amount))}
async function addEnt(){const a=nI($('#e_a').value);if(!a)return msg('مبلغ را وارد کنید',1);
 const d=rd('e_d'),r=await sb.from('substitute_entries').insert({pharmacist_id:S.me.id,substitute_id:$('#e_s').value,shift_id:$('#e_f').value||null,kind:$('#e_k').value,amount:a,entry_date:d.j,note:$('#e_n').value.trim()});
 if(r.error)return fail(r.error);const lx=S.sub.find(y=>y.id==$('#e_s').value);await loadSub();home();msg(isLk(lx)||endedSub(lx)?'ثبت شد و برای تأیید به '+(lx.linked_name||lx.name)+' رفت':'تراکنش ثبت شد')}
function delEnt(id){askYes('حذف تراکنش','این تراکنش حذف شود؟','حذف',async()=>{
 const r=await sb.from('substitute_entries').delete().eq('id',id);if(r.error)return fail(r.error);S.ent=S.ent.filter(x=>x.id!=id);home();msg('حذف شد')})}
async function loadSub(withCorrections=true){const uid=S.me?.id;S.sub=[];S.ent=[];if(!uid||S.me?.role!='pharmacist')return;
 const[a,e]=await Promise.all([sb.from('substitutes').select('*').order('name'),fetchAll(()=>sb.from('substitute_entries').select('*').order('created_at',{ascending:false}).order('id'))]);
 if(S.me?.id!==uid)return;
 if(a.error)return fail(a.error);if(e.error)return fail(e.error);S.sub=a.data;S.ent=e.data;if(withCorrections)await loadSubCorrections()}
async function loadCr(withCorrections=true){
 const userId=S.me?.id;
 if(S.me?.role!='pharmacist'){S.cr=[];S.subShiftHistory=[];return}
 const request=S.crRequest=(S.crRequest||0)+1;
 const [ledger,history]=await Promise.allSettled([
  sb.rpc('my_sub_ledger'),
  fetchAll(()=>sb.rpc('my_substitute_shift_details').order('shift_gdate',{ascending:false}).order('start_time',{ascending:false}).order('shift_id'))
 ]);
 if(S.me?.id!==userId||S.crRequest!==request)return;
 if(ledger.status==='fulfilled'&&!ledger.value.error&&Array.isArray(ledger.value.data))S.cr=ledger.value.data;
 if(history.status==='fulfilled'&&!history.value.error)S.subShiftHistory=history.value.data;
 S.subShiftHistoryError=history.status==='rejected'||!!history.value?.error;if(withCorrections)await loadSubCorrections();
}
async function loadSubPair(){const uid=S.me?.id;await Promise.all([loadSub(false),loadCr(false)]);if(uid&&S.me?.id===uid&&S.me?.role==='pharmacist')await loadSubCorrections()}
const shiftPageTabs=[['mine','شیفت‌های من'],['sub','جایگزینی‌های دریافتی']];
function pharmacistShiftPage(live){
 return segHtml('seg_sh_kind',shiftPageTabs,S.shiftKind||'mine','shiftKindGo')+
  `<div id="sh_kind_body">${pharmacistShiftBody(live)}</div>`;
}
function pharmacistShiftBody(live){
 if(S.shiftKind==='sub')return substituteShiftHistory();
 if(!curP()&&!S.ms.length&&!(S.shifts||[]).length)return '<div class="card mu">هنوز شیفتی ثبت نکرده‌اید. برای شروع، داروخانه‌ای اضافه کنید یا شیفت جایگزینی دریافت کنید.</div><div class="gc"><button type="button" class="clean-row" onclick="openNewPh()">افزودن داروخانه</button></div><div class="gc"><button type="button" class="clean-row" onclick="openJoin()">اتصال با کد دعوت</button></div>';
 return (live?addRows():'')+shiftList()+
  (S.subShiftHistoryError?'<p class="mu">بارگذاری شیفت‌های جایگزینی انجام نشد.</p>':'');
}
function shiftKindGo(kind){
 S.shiftKind=kind;
 segSet($('#seg_sh_kind'),shiftPageTabs.findIndex(t=>t[0]===kind));
 $('#sh_kind_body').innerHTML=pharmacistShiftBody(!!curM()&&!curM().ended_at);
 if($('#seg_sf'))segPlace($('#seg_sf'));
}
function incomingShiftRows(){
 return (S.subShiftHistory||[]).map(s=>({...s,id:s.shift_id,incoming:true,
  pharmacy_id:'incoming-substitute',pharmacist_id:S.me.id,pharmacist_name:S.me.full_name,
  amount:s.amount==null?null:Number(s.amount),paid_amount:s.paid_amount==null?null:Number(s.paid_amount),
  hours:Number(s.hours),status:'confirmed'}));
}
function workedShiftRows(){
 const rows=(S.hrs||[]).filter(s=>!isSubSh(s)),ids=new Set(rows.map(s=>s.id));
 return rows.concat(incomingShiftRows().filter(s=>!ids.has(s.id)));
}
function shiftWorkCard(s,title,state,extra='',actions=''){
 return `<div class="sr swr shift-work ${isSubSh(s)&&!s.incoming?'delegated-shift':''}" data-notification-shift="${esc(s.id)}" tabindex="-1"><div><b>${esc(title)}</b><small>${esc(jd(s.shift_date))} · <bdi dir="ltr">${esc(s.start_time)}–${esc(s.end_time)}</bdi> · ${fh(s.hours)}</small>${extra}</div>
 <div class="am">${s.amount==null?'':`<b>${fmt(s.amount)}</b><span class="un">${RL()}</span>`}${state?`<span class="st ${state[0]}" style="display:block">${state[1]}</span>`:''}</div>${actions?`<div class="sba">${actions}</div>`:''}</div>`;
}
function incomingShiftState(s){
 if(s.financial_voided)return ['x','بستانکاری ابطال شده'];
 if(s.amount==null||s.paid_amount==null)return null;
 if(s.paid_amount>=s.amount)return ['s','تسویه‌شده'];
 return s.paid_amount>0?['p','بخشی پرداخت شده']:['p','تسویه‌نشده'];
}
function incomingShiftContext(s){
 return `<small class="shift-context">جایگزینی${s.pharmacy_name?' · '+esc(s.pharmacy_name):''}</small>`;
}
function incomingShiftCard(s){
 const remaining=s.amount-s.paid_amount;
 const extra=incomingShiftContext(s)+(s.paid_amount>0&&remaining>0?`<small>مانده: ${fmt(remaining)} ${RL()}</small>`:'');
 return shiftWorkCard(s,s.pharmacist_name,incomingShiftState(s),extra,`<button onclick="incomingShiftDetail('${s.id}')">جزئیات</button>`);
}
function incomingShiftDetail(id){
 const s=incomingShiftRows().find(row=>row.id===id);
 if(!s)return;
 openSheet('جزئیات شیفت جایگزینی',shiftWorkCard(s,s.pharmacist_name,incomingShiftState(s),
  incomingShiftContext(s)+(s.paid_amount==null?'':`<small>پرداخت تأییدشده: ${fmt(s.paid_amount)} ${RL()}</small>`))+
  (s.collaboration_ended?'<p class="mu">همکاری پایان یافته است. پرداخت‌های مربوط به این شیفت تا تسویهٔ کامل قابل پیگیری‌اند.</p>':''));
}
function substituteShiftHistory(){
 const groups={};
 incomingShiftRows().sort((a,b)=>byDate(b,a)).forEach(s=>(groups[s.shift_date.slice(0,7)]||=[]).push(s));
 S.incomingMonths=S.incomingMonths||{};
 const error=S.subShiftHistoryError?'<p class="mu">بارگذاری سوابق جایگزینی انجام نشد. دوباره به‌روزرسانی کنید.</p>':'';
 const list=Object.entries(groups).map(([key,rows],index)=>{
  const open=S.incomingMonths[key]??(index===0);
  const total=rows.reduce((sum,s)=>sum+(s.financial_voided?0:s.amount||0),0);
  const header=monthHeader(key,rows.length,'شیفت',total?`جمع: ${fmt(total)} ${RL()}`:'',open,`incomingMonth(this,'${key}')`);
  return `<div class="smo ${open?'open':''}">${header}<div class="cw ${open?'open':''}" ${open?'':'inert'}><div class="mb">${rows.map(incomingShiftCard).join('')}</div></div></div>`;
 }).join('');
 return error+(list||(!error?'<div class="card mu">هنوز شیفتی که به‌عنوان جایگزین انجام داده‌اید، تأیید نشده است.</div>':''));
}
function incomingMonth(button,key){S.incomingMonths[key]=toggleMonth(button)}
// ---------- سمت جایگزین: مانده مطالبات از مسئولین فنی (تأیید یا رد) ----------
const crPendN=()=>(S.cr||[]).reduce((a,l)=>a+(l.status=='pending'?1:0)+(l.entries||[]).filter(e=>e.status=='pending').length,0);
const crBal=l=>(l.entries||[]).filter(e=>e.status=='confirmed').reduce((a,e)=>a+(e.kind=='owed'?e.amount:-e.amount),0);
function crReq(l){return `<div class="card" style="border:2px solid var(--wa)"><div class="ml">درخواست اتصال</div><p style="margin:6px 0 10px;line-height:1.9"><b>${esc(l.pharmacist_name)}</b>${l.pharmacist_username?` <small class="mu" dir="ltr">@${esc(l.pharmacist_username)}</small>`:''} می‌خواهد شما را با نام «${esc(l.label)}» به حساب شیفت‌هایش وصل کند. اگر بپذیرید، بستانکاری‌ها و پرداخت‌هایی که برایتان ثبت می‌کند به شما می‌رسد تا تأیید یا رد کنید. فقط همین موارد را می‌بینید، نه بقیهٔ حساب او را.</p><div class="fb"><button class="p" onclick="crLinkResp('${l.sub_id}',true)">قبول</button><button class="d" onclick="crLinkResp('${l.sub_id}',false)">رد</button></div></div>`}
function crCard(l){const E=l.entries||[],pend=E.filter(e=>e.status=='pending'),b=crBal(l);return `<div class="card"><b>${esc(l.pharmacist_name)}</b>${l.status==='ended'?'<div class="mu">همکاری پایان یافته · در حال تسویه</div>':''}${l.pharmacist_username?` <small class="mu" dir="ltr">@${esc(l.pharmacist_username)}</small>`:''}<div class="ml" style="margin-top:10px">${b>0?'ماندهٔ طلب شما':b<0?'اضافه‌پرداخت به شما':'حساب تسویه است'}</div><p style="font-size:22px;font-weight:800;margin:4px 0 6px">${fmt(Math.abs(b))} ${RL()}</p>${pend.length?`<p style="font-size:13px;margin:0 0 10px;color:var(--wa)">${pn(pend.length)} مورد در انتظار تأیید شماست</p>`:''}<div class="fb"><button class="p" onclick="crOpen('${l.sub_id}')">${pend.length?'بررسی و تأیید':'مشاهده حساب'}</button></div></div>`}
function crView(){const all=S.cr||[],L=all.filter(l=>l.status!=='ended'||crBal(l)!==0||(l.entries||[]).some(e=>e.status==='pending')),arch=all.filter(l=>!L.includes(l));if(!all.length)return '<p class="mu" style="margin:14px 6px">هنوز هیچ مسئول فنی شما را به‌عنوان جایگزین وصل نکرده است.</p>';
 return `<div class="gt">مانده مطالبات از مسئولین فنی</div><p class="mu" style="margin:-4px 6px 10px;font-size:13px;line-height:1.9">وقتی مسئول فنی شما را به‌عنوان جایگزین ثبت کند، بستانکاری و پرداخت‌هایش اینجا برای تأیید یا رد شما می‌آید. مانده فقط از موارد تأییدشده حساب می‌شود.</p>`+L.map(l=>l.status=='pending'?crReq(l):crCard(l)).join('')+(arch.length?'<details><summary>سوابق همکاری‌های تسویه‌شده</summary>'+arch.map(crCard).join('')+'</details>':'')}
function crRow(e,sid){const s=e.shift,o=e.kind=='owed';return `<div class="lr"><div class="lt"><b>${o?'کارکرد شیفت جایگزینی':'پرداخت دریافتی'}</b><span>${fmt(e.amount)} ${RL()}</span></div><small class="mu">${e.date}${s?` · <bdi dir="ltr">${String(s.start).slice(0,5)}–${String(s.end).slice(0,5)}</bdi>${s.hours?' · '+fh(s.hours):''}${s.pharmacy?' · '+esc(s.pharmacy):''}`:''}${e.status&&e.status!='pending'?' · '+ENT_CHIP(e):''}</small>${e.reason?`<div class="mu" style="color:var(--er)">${e.status=='voided'?'دلیل ابطال':'دلیل رد'}: ${esc(e.reason)}</div>`:''}${e.note?`<div class="mu">${esc(e.note)}</div>`:''}${e.status=='pending'?`<div class="fb"><button class="p" onclick="crOk(['${e.id}'],'${sid}')">${o?'تأیید':'دریافت شد'}</button><button class="d" onclick="crNo('${e.id}','${sid}')">${o?'رد':'نرسید'}</button></div>`:''}${subCorrectionControls(e.id,e.status,sid,true)}</div>`}
function crOpen(sid){const l=(S.cr||[]).find(y=>String(y.sub_id)==String(sid));if(!l)return;const E=l.entries||[],pend=E.filter(e=>e.status=='pending'),rest=E.filter(e=>e.status!='pending'),b=crBal(l),g={};
 rest.forEach(e=>{const m=String(e.date).slice(0,7);(g[m]=g[m]||[]).push(e)});
 const months=Object.keys(g).sort().reverse().map(m=>{const q=m.split('/');return `<div class="mh"><span>${MN[+q[1]-1]} ${pn(q[0])}</span><span>${pn(g[m].length)} مورد</span></div><div class="gc g2" style="padding:0 16px">${g[m].map(e=>crRow(e,sid)).join('')}</div>`}).join('');
 openSheet(esc(l.pharmacist_name),`<div class="card"><div class="ml">${b>0?'ماندهٔ طلب شما':b<0?'اضافه‌پرداخت به شما':'حساب تسویه است'}</div><p style="font-size:22px;font-weight:800;margin:6px 0 2px">${fmt(Math.abs(b))} ${RL()}</p><p class="mu" style="margin:0;font-size:12px">فقط موارد تأییدشدهٔ شما حساب می‌شود.</p></div>${pend.length?`<div class="gt">در انتظار تأیید شما (${pn(pend.length)})</div><div class="gc g2" style="padding:0 16px">${pend.map(e=>crRow(e,sid)).join('')}</div>${pend.length>1?`<button class="p wide" style="margin-top:10px" onclick="crOkAll('${sid}')">تأیید همهٔ ${pn(pend.length)} مورد</button>`:''}`:''}${months}${l.status==='active'?`<button class="d wide" style="margin-top:14px" onclick="crUnlinkAsk('${sid}')">قطع اتصال</button>`:''}`)}
async function crOk(ids,sid){const r=await sb.rpc('sub_respond_entries',{p_ids:ids.map(String),p_accept:true,p_reason:null});if(r.error)return fail(r.error);await loadCr();if(!S.cr.some(l=>l.sub_id===sid))closeSheet(1);home();crOpen(sid);msg('تأیید شد')}
function crOkAll(sid){const l=(S.cr||[]).find(y=>String(y.sub_id)==String(sid));if(!l)return;const ids=(l.entries||[]).filter(e=>e.status=='pending').map(e=>String(e.id));if(!ids.length)return;askYes('تأیید همه','همهٔ '+pn(ids.length)+' مورد در انتظار تأیید را تأیید می‌کنید؟ اگر موردی درست نیست، اول همان را جدا رد کنید.','تأیید همه',()=>crOk(ids,sid))}
function crNo(eid,sid){askWhy('رد','رد',async t=>{const r=await sb.rpc('sub_respond_entries',{p_ids:[String(eid)],p_accept:false,p_reason:t});if(r.error)return fail(r.error);await loadCr();if(!S.cr.some(l=>l.sub_id===sid))closeSheet(1);home();crOpen(sid);msg('درخواست تأیید نشد و به مسئول فنی اطلاع داده می‌شود.')})}
async function crLinkResp(sid,ok){const r=await sb.rpc('respond_sub_link',{p_sub:String(sid),p_accept:ok});if(r.error)return fail(r.error);await loadCr();home();msg(ok?'اتصال برقرار شد؛ موارد در انتظار تأیید را بررسی کنید':'درخواست رد شد')}
function crUnlinkAsk(sid){askYes('قطع اتصال','اتصال شما به این مسئول فنی قطع شود؟ شیفت جدیدی برای این اتصال ثبت نمی‌شود. موارد قبلی تا تسویهٔ کامل در «طلب من» قابل پیگیری‌اند.','قطع اتصال',async()=>{const r=await sb.rpc('unlink_sub',{p_sub:String(sid)});if(r.error)return fail(r.error);await loadCr();closeSheet(1);home();msg('اتصال قطع شد')})}
// لینک دعوت جایگزین: ?sub=کد
async function subInvCheck(){let c=null;try{c=localStorage.getItem('ps_sub_inv')}catch(e){}if(!c||!S.me||S._inv)return;S._inv=1;
 const drop=()=>{try{localStorage.removeItem('ps_sub_inv')}catch(e){}};
 if(S.me.role!='pharmacist'){drop();return msg('لینک دعوت جایگزین فقط با حساب مسئول فنی کار می‌کند',1)}
 const r=await sb.rpc('peek_sub_invite',{p_code:c});if(r.error){drop();return msg(r.error.message,1)}
 S._invCode=c;openSheet('دعوت جایگزین',`<p style="margin:0 6px 14px;line-height:1.9"><b>${esc(r.data.pharmacist_name)}</b> می‌خواهد شما را به‌عنوان جایگزین به حساب شیفت‌هایش وصل کند. اگر بپذیرید، بستانکاری‌ها و پرداخت‌هایی که برایتان ثبت می‌کند به شما می‌رسد تا تأیید یا رد کنید.</p><div class="fb"><button class="p" onclick="subInvOk()">پذیرفتن</button><button onclick="subInvNo()">الان نه</button></div>`,3)}
async function subInvOk(){const c=S._invCode;closeSheet(3);const a=await sb.rpc('accept_sub_invite',{p_code:c});if(a.error)return fail(a.error);try{localStorage.removeItem('ps_sub_inv')}catch(e){}await loadCr();S.pg='fin';S.ft='cr';home();msg('اتصال برقرار شد')}
function subInvNo(){try{localStorage.removeItem('ps_sub_inv')}catch(e){}closeSheet(3)}

// ---------- هماهنگی جایگزین‌های شیفت‌ها با حساب خصوصی ----------
const subKey=n=>String(n||'').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[^\p{L}\p{N}]+/gu,'').toLowerCase();
const isSubSh=s=>!!String(s.substitute_name||'').trim();
// درآمد خالص: برای شیفتی که جایگزین رفته، مبلغ منهای بستانکاری جایگزین (اگر ثبت نشده باشد، همان مبلغ شیفت فرض می‌شود)
const incL=()=>{const ow={};(S.ent||[]).forEach(e=>{if(e.kind=='owed'&&e.shift_id)ow[e.shift_id]=(ow[e.shift_id]||0)+(+e.amount||0)});
 const ordinary=(S.incS||[]).map(x=>x.sub?{...x,a:Math.max(0,x.a-(ow[x.id]!=null?ow[x.id]:x.t))}:x);
 const incoming=incomingShiftRows().filter(s=>!s.financial_voided).map(s=>({id:s.id,ph:s.pharmacy_id,d:s.shift_date,h:s.hours,t:s.amount,a:s.paid_amount,st:s.start_time,en:s.end_time}));
 const incomingIds=new Set(incoming.map(x=>x.id));
 return ordinary.filter(x=>!incomingIds.has(x.id)).concat(incoming).filter(x=>x.a>0)};
let SUBSYNC=null;
// نام هر جایگزینی که در شیفت‌ها (قدیمی و جدید) آمده و در لیست خصوصی نیست را اضافه می‌کند
const gapIgn=()=>{try{return new Set(JSON.parse(localStorage.getItem('ps_gap_ign')||'[]'))}catch(e){return new Set()}};
function syncSubNames(){if(S.me.role!='pharmacist')return Promise.resolve();if(SUBSYNC)return SUBSYNC;
 return SUBSYNC=(async()=>{try{
  const[a,r]=await Promise.all([sb.from('substitutes').select('*'),fetchAll(()=>sb.from('shifts').select('id,substitute_name,status,amount,shift_date').eq('pharmacist_id',S.me.id).order('id'))]);
  if(a.error||r.error)return;
  const live=r.data.filter(s=>s.status!='voided'&&s.status!='rejected'),have=new Set(a.data.map(x=>subKey(x.name))),add=new Map();
  live.forEach(s=>{const n=String(s.substitute_name||'').trim(),k=subKey(n);if(k&&!have.has(k)&&!add.has(k))add.set(k,n)});
  if(add.size){const i=await sb.from('substitutes').insert([...add.values()].map(n=>({pharmacist_id:S.me.id,name:n})));if(i.error)return}
  await loadSub();
  S.subNames=new Set(live.map(s=>subKey(s.substitute_name)).filter(Boolean));
  // فقط فهرست «شیفت‌های جایگزین‌دار بدون حساب» برای کارت دستی، آن هم از ۱۴۰۵/۰۸/۱۸ به بعد (شیفت‌های قدیمی‌تر دیگر پیشنهاد نمی‌شوند)؛ هیچ ثبت یا حذف خودکاری انجام نمی‌شود
  const ow=new Set(S.ent.filter(e=>e.kind=='owed'&&e.shift_id).map(e=>String(e.shift_id))),ig=gapIgn();
  S.subGap=live.filter(s=>subKey(s.substitute_name)&&s.status==='confirmed'&&s.amount>0&&String(s.shift_date)>='1405/08/18'&&!ow.has(String(s.id))&&!ig.has(String(s.id))).map(s=>({id:s.id,name:String(s.substitute_name).trim(),amount:s.amount,date:s.shift_date}));
 }catch(e){}finally{SUBSYNC=null}})()}
// برای شیفت‌های تازه‌ثبت‌شده: بستانکاری جایگزین (برابر مبلغ شیفت) در حساب خصوصی ساخته می‌شود؛ تکراری ساخته نمی‌شود
async function autoOwed(list){if(S.me.role!='pharmacist')return;AEERR=null;
 try{
  const L=list.filter(s=>s&&s.status==='confirmed'&&s.pharmacist_id==S.me.id&&String(s.substitute_name||'').trim()&&s.amount>0);
  if(!L.length)return;
  await syncSubNames();
  const[sb1,ex]=await Promise.all([sb.from('substitutes').select('*'),sb.from('substitute_entries').select('shift_id').eq('kind','owed').in('shift_id',L.map(s=>s.id))]);
  if(sb1.error||ex.error){AEERR=(sb1.error||ex.error).message;return}
  const done=new Set(ex.data.map(e=>e.shift_id)),rows=[];
  L.forEach(s=>{if(done.has(s.id))return;const x=sb1.data.find(y=>subKey(y.name)==subKey(s.substitute_name));if(x&&!endedSub(x)&&!isLk(x)&&!isLkP(x))rows.push({pharmacist_id:S.me.id,substitute_id:x.id,shift_id:s.id,kind:'owed',amount:s.amount,entry_date:s.shift_date,note:'ثبت خودکار از شیفت'})});
  if(rows.length){const r=await sb.from('substitute_entries').insert(rows);if(r.error){AEERR=r.error.message;return}await loadSub();await syncSubNames()}
 }catch(e){AEERR=(e&&e.message)||'خطا'}}

