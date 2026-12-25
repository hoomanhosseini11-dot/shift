// ================= بخش ۳ =================
let RF=null,IM=[];
const rfi=()=>RF||(RF={f:[tj()[0],tj()[1],1],t:tj(),p:''});
const jk=a=>`${a[0]}/${pad(a[1])}/${pad(a[2])}`;
// واحد نمایش و ورود مبالغ: toman یا rial (ذخیره در دیتابیس همیشه ریال است)
let REPU=(()=>{try{return localStorage.getItem('unit2')||'t'}catch(e){return 't'}})();
const ru=fmt,ux=v=>Math.round(REPU=='t'?v/10:v),RL=()=>REPU=='t'?'تومان':'ریال';
function setU(v){if(v==REPU)return;document.querySelectorAll('.usw .seg').forEach(s=>segSet(s,v=='r'?0:1));REPU=v;try{localStorage.setItem('unit2',v)}catch(e){}const y=window.scrollY;setTimeout(()=>{home();window.scrollTo(0,y)},170)}
let _us=0;const unitSel=()=>`<span class="usw">${segHtml('seg_u'+(++_us),[['r','ریال'],['t','تومان']],REPU,'setU')}</span>`;
const dsv=(id,v,u)=>{const ys=[];for(let i=1403;i<=1412;i++)ys.push([i,i]);
 return `<div class="dt dw" id="${id}"${u?' onchange="repUpd()"':''}><select>${opt(ys,v[0])}</select><select>${opt(MN.map((n,i)=>[i+1,n]),v[1])}</select><select>${opt([...Array(31)].map((_,i)=>[i+1,i+1]),v[2])}</select><button type="button" class="dbtn" onclick="pickD('${id}')">${dTx(v[0],v[1],v[2])}</button></div>`};
const byDate=(p,q)=>p.shift_date<q.shift_date?-1:p.shift_date>q.shift_date?1:(p.start_time<q.start_time?-1:1);
const reportTabs=[['pharmacy','گزارش داروخانه'],['work','کارکرد من']];
const personalReport=()=>S.me.role==='pharmacist'&&(!curP()||S.repKind==='work');
function repPage(){
 return (curP()?segHtml('seg_rep_kind',reportTabs,S.repKind||'pharmacy','repKindGo'):'')+repCard();
}
function repKindGo(kind){
 S.repKind=kind;
 segSet($('#seg_rep_kind'),reportTabs.findIndex(t=>t[0]===kind));
 $('#rep').outerHTML=repCard();
}
function repRows(){const f=rfi(),a=jk(f.f),b=jk(f.t),own=curP()?.owner_id==S.me.id;
 if(personalReport())return workedShiftRows().filter(s=>s.status==='confirmed'&&s.shift_date>=a&&s.shift_date<=b).map(s=>({...s,amount:s.financial_voided?0:s.amount||0,pharmacist_id:S.me.id,pharmacist_name:S.me.full_name,substitute_name:s.incoming?'شیفت جایگزینی':'شیفت شخصی',report_pharmacy:s.incoming?s.pharmacy_name:phNm(s.pharmacy_id)})).sort(byDate);
 return S.shifts.filter(s=>s.status=='confirmed'&&s.shift_date>=a&&s.shift_date<=b&&(!f.p||s.pharmacist_id==f.p)&&(own||s.pharmacist_id==S.me.id)).sort(byDate)}
function repUpd(){const f=rfi();f.f=rd('r_f').j.split('/').map(Number);f.t=rd('r_t').j.split('/').map(Number);const p=$('#r_p');if(p)f.p=p.value;home();const r=$('#rep');if(r)r.scrollIntoView()}
function repCard(){const f=rfi(),R=repRows(),work=personalReport(),PO=!work&&curP()?.owner_id,own=PO==S.me.id,
 ps=[...new Map(S.shifts.map(s=>[s.pharmacist_id,s.pharmacist_name])).entries()],sm=fn=>R.reduce((a,s)=>a+fn(s),0),
 tot=sm(s=>s.amount),paid=PO?sm(s=>bal(s).paid_confirmed):0,
 kp=(t,v)=>`<div class="kp" style="cursor:default"><span>${t}</span><b>${v}</b></div>`;
 return `<div id="rep">
 <div class="cols"><div class="c1"><div class="gc np"><div class="srow tap"><span class="k">از تاریخ</span>${dsv('r_f',f.f,1)}</div><div class="srow tap"><span class="k">تا تاریخ</span>${dsv('r_t',f.t,1)}</div>
 ${own?`<div class="srow tap" onclick="pickOpt('r_p','مسئول فنی')"><span class="k">مسئول فنی</span><select id="r_p" hidden onchange="repUpd()"><option value="">همهٔ مسئولین فنی (هر نفر جدا)</option>${opt(ps,f.p)}</select><b class="v" id="v_r_p" style="direction:rtl">${esc((f.p&&(ps.find(x=>x[0]==f.p)||[])[1])||'همهٔ مسئولین فنی (هر نفر جدا)')}</b></div>`:''}
 </div></div><div class="c2">
 ${R.length?`<div class="kps">${kp('تعداد شیفت',R.length)}${work?kp('تفکیک کارکرد',`<small>شیفت شخصی:</small> ${pn(R.filter(s=>!s.incoming).length)}<br><small>شیفت جایگزینی:</small> ${pn(R.filter(s=>s.incoming).length)}`)+kp('دریافتی تأییدشده از جایگزینی',ru(sm(s=>s.incoming?s.paid_amount||0:0))+' '+RL()):''}${kp('جمع ساعت',fhT(Math.round(sm(s=>s.hours)*100)/100))}${kp('جمع مبلغ ('+RL()+')',ru(tot))}${PO?kp('وضعیت پرداخت ('+RL()+')','<span style="font-size:15px;line-height:1.7">پرداخت‌شده: '+ru(paid)+'<br>مانده قابل پرداخت: '+ru(tot-paid)+'</span>'):''}</div>`:""}
 ${R.length?'<p class="mu np" style="margin:0 6px 12px">فقط شیفت‌های تأییدشدهٔ این بازه در گزارش می‌آیند.</p>':""}
 ${R.length?`<div class="np rp-b"><button class="p bigp" onclick="repPdf()">پیش‌نمایش و PDF</button><button class="bigp" style="margin-top:8px" onclick="xl()">خروجی Excel</button></div>`:'<div class="card mu">پس از ثبت کارکرد تأییدشده در این بازه، خروجی گزارش در دسترس خواهد بود.</div>'}</div></div></div>`}
// ---------- برگهٔ گزارش (همیشه روشن، مخصوص PDF) ----------
function sheetHTML(o){const days={},cnt={},seen={};let H=0,T=0;
 o.rows.forEach(r=>{days[r.d]=(days[r.d]||0)+r.amt;cnt[r.d]=(cnt[r.d]||0)+1;H+=r.h;T+=r.amt});
 const cv=!o.noCover,body=o.rows.map(r=>{const f=!seen[r.d];seen[r.d]=1;
  return `<tr><td>${r.d}${r.est?' <b>*</b>':''}${r.pend?' <b>†</b>':''}</td><td><span dir="ltr" style="unicode-bidi:isolate">${r.t}</span></td>${o.pcol?`<td>${esc(r.p||'—')}</td>`:''}${cv?`<td>${esc(r.c||'—')}</td>`:''}<td>${r.amt&&r.h?ru(r.amt/r.h):'<span style="color:#8aa0a3">بدون اطلاعات</span>'}</td>${f?`<td rowspan="${cnt[r.d]}" class="dy">${days[r.d]?ru(days[r.d]):'<span style="color:#8aa0a3;font-weight:400">بدون اطلاعات</span>'}</td>`:''}</tr>`}).join('')||'<tr><td colspan="5">در این بازه موردی ثبت نشده است.</td></tr>';
 H=Math.round(H*100)/100;
 const meta=o.meta.map(([label,value,kind])=>{
  const bankKind=label==='شماره کارت'?'card':label==='شماره شبا'?'iban':'';
  const bankValue=bankKind?fa(value).replace(/[\s-]/g,'').toUpperCase():'';
  const card=bankKind==='card'&&/^\d{16}$/.test(bankValue);
  const copyable=card||(bankKind==='iban'&&/^IR\d{24}$/.test(bankValue));
  const identifier=!!bankKind||label==='شماره موبایل';
  const display=card?bankValue.match(/\d{4}/g).join('-'):identifier?fa(value):value;
  return `<div${kind==='w'?' class="w2"':''}><span>${label}</span><b${kind||identifier?` class="${kind?'lt ':''}${identifier?'latin':''}"`:''}${identifier?' dir="ltr"':''}${card?' data-pdf-card':''}${copyable?` data-report-bank="${bankKind}" data-report-value="${bankValue}"`:''}>${esc(display)}</b></div>`
 }).join('');
 const owner=o.meta.find(([label])=>label==='مسئول فنی')?.[1]||'';
 return `<div class="sheet" data-report-owner="${esc(owner)}"><div class="sh-h"><div class="sh-br"><i>${LOGO}</i><div class="sh-k">${esc(o.title)}</div></div><div class="sh-n">${esc(o.pharmacy)}</div><div class="sh-m">${meta}</div></div>
 <div class="sh-b"><table><tr><th>تاریخ</th><th>ساعت شروع تا پایان</th>${o.pcol?'<th>داروخانه</th>':''}${cv?`<th>${o.pcol?'نوع شیفت':'جایگزین'}</th>`:''}<th>نرخ ساعتی (${RL()})</th><th>جمع کارکرد روز (${RL()})</th></tr>${body}</table>
 <div class="sh-s"><div><span>جمع کل ساعت</span><b>${fh(H)}</b></div>${o.noAmt?'':`<div class="am"><span>جمع کل مبلغ (${RL()})</span><b>${ru(T)}</b></div>`}</div>
 ${o.extra||''}<div class="sh-g"><div>امضای ${o.s1}</div>${o.s2?`<div>امضای ${o.s2}</div>`:''}</div></div><div class="sh-f"><i>${LOGO}</i>صادر شده از ${APP}</div></div>`}
function reportPaymentSheet(){
 const groups=[...$('#pa').querySelectorAll('.sheet')].map(report=>({
  owner:report.dataset.reportOwner,
  fields:[['شماره کارت',report.querySelector('[data-report-bank="card"]')?.dataset.reportValue],
   ['شماره شبا',report.querySelector('[data-report-bank="iban"]')?.dataset.reportValue]]
 })).filter(group=>group.fields.some(([,value])=>value));
 if(!groups.length)return;
 const icon='<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
 const panel=openSheet('اطلاعات پرداخت',groups.map(({owner,fields})=>`
  ${owner?`<div class="report-pay-name">${esc(owner)}</div>`:''}<div class="gc">
  ${fields.map(([label,value])=>`<div class="srow"><div class="report-pay-field"><span class="mu">${label}</span>
  <bdi dir="ltr" class="latin">${value?(label==='شماره کارت'?bkG(value):value):'—'}</bdi></div>
  ${value?`<button type="button" class="report-pay-copy" data-copy-value="${value}" aria-label="کپی ${label}">${icon}</button>`:''}</div>`).join('')}</div>`).join(''));
 panel.querySelector('.stoast').setAttribute('role','status');
 panel.querySelectorAll('[data-copy-value]').forEach(button=>{button.onclick=()=>cpv(null,button.dataset.copyValue)})
}
function showSheet(h){const p=$('#pa');
 p.innerHTML=`<div class="pbar np"><button type="button" class="p" onclick="sheetPdf()">ذخیره PDF / چاپ</button><button type="button" id="reportPay" hidden onclick="reportPaymentSheet()">اطلاعات پرداخت</button><button type="button" id="reportClose">بستن</button>${isIOS()?'<span id="pdfHint" class="mu"></span>':''}</div><div class="print-content">${h}</div>`;
 $('#reportClose').addEventListener('click',()=>closePrint());
 $('#reportPay').hidden=!p.querySelector('[data-report-bank]');
 window._pdfFile=null;window._pdfSt=null;window._pdfFails=0;p.hidden=false;p.querySelector('.print-content').scrollTop=0;document.body.style.overflow='hidden';
 hsync();
 if(isIOS())pdfPrep()
}
function closePrint(){$('#pa').hidden=true;document.body.style.overflow='';window._pdfFile=null;window._pdfSt=null;window._pdfTok=(window._pdfTok||0)+1}
function isIOS(){return /iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform=='MacIntel'&&navigator.maxTouchPoints>1)}
function ldJs(u){return new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=()=>{e.remove();no(new Error('load'))};document.head.appendChild(e)})}
async function pdfLibs(){
 if(!window.html2canvas){try{await ldJs('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js')}catch(e){await ldJs('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js')}}
 if(!(window.jspdf&&window.jspdf.jsPDF)){try{await ldJs('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')}catch(e){await ldJs('https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js')}}
}
function pdfSave(f){const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
function pdfUi(){
 const bt=document.querySelector('#pa .pbar button.p'),ht=document.getElementById('pdfHint');if(!bt)return;
 const st=window._pdfSt,T={busy:['در حال آماده‌سازی PDF…','کمی صبر کنید؛ PDF دارد ساخته می‌شود'],ready:['ارسال / ذخیره PDF','PDF آماده است. دکمه را بزنید و واتساپ یا Files را انتخاب کنید'],err:['تلاش دوباره','ساخت PDF نشد (اینترنت یا فیلتر). دوباره امتحان کنید']}[st];
 if(!T)return;
 bt.disabled=st=='busy';bt.style.opacity=st=='busy'?'.6':'';bt.textContent=T[0];
 if(ht)ht.textContent=T[1];
 void bt.offsetWidth}
async function pdfPrep(){
 const tok=window._pdfTok=(window._pdfTok||0)+1;
 window._pdfFile=null;window._pdfSt='busy';pdfUi();
 let host;
 try{
  await new Promise(r=>setTimeout(r,80));
  if(window._pdfTok!=tok)return;
  await pdfLibs();
  try{await document.fonts.ready}catch(e){}
  if(window._pdfTok!=tok)return;
  const sh=[...document.querySelectorAll('#pa .sheet')];if(!sh.length)throw new Error('empty');
  host=document.createElement('div');host.style.cssText='position:fixed;left:-10000px;top:0;width:794px;background:#fff;z-index:-1;direction:rtl';
  document.body.appendChild(host);
  const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:'portrait'});
  const M=8,W=210-2*M,H=297-2*M;let first=1;
  for(const el of sh){
   if(window._pdfTok!=tok)return;
   host.innerHTML='';const c=el.cloneNode(true);c.style.cssText='width:794px;max-width:none;margin:0;border-radius:0;box-shadow:none';host.appendChild(c);
   c.querySelectorAll('svg').forEach(v=>{const col=getComputedStyle(v).color;v.innerHTML=v.innerHTML.replace(/currentColor/g,col)});
   const card=c.querySelector('[data-pdf-card]');
   const cardBox=card?.getBoundingClientRect(),sheetBox=card&&c.getBoundingClientRect();
   const cv=await window.html2canvas(c,{scale:2,backgroundColor:'#ffffff',useCORS:true,logging:false,windowWidth:794});
   if(window._pdfTok!=tok)return;
   const hh=cv.height*W/cv.width;
   if(!first)doc.addPage();first=0;
   const firstPage=doc.getNumberOfPages(),pagePixels=Math.floor(H*cv.width/W);
   if(hh<=H){doc.addImage(cv.toDataURL('image/jpeg',.92),'JPEG',M,M,W,hh)}
   else{let y=0,k=0;
    while(y<cv.height){const h=Math.min(pagePixels,cv.height-y),p=document.createElement('canvas');p.width=cv.width;p.height=h;const x=p.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,p.width,h);x.drawImage(cv,0,y,cv.width,h,0,0,cv.width,h);if(k++)doc.addPage();doc.addImage(p.toDataURL('image/jpeg',.92),'JPEG',M,M,W,h*W/cv.width);y+=h}}
   if(card){
    const mmPerCssPixel=W/sheetBox.width;
    const cardMiddle=(cardBox.top+cardBox.height/2-sheetBox.top)*cv.width/sheetBox.width;
    const pageOffset=hh>H?Math.floor(cardMiddle/pagePixels):0;
    doc.setPage(firstPage+pageOffset);
    doc.setFont('courier','bold');
    doc.setFontSize(parseFloat(getComputedStyle(card).fontSize)*mmPerCssPixel*72/25.4);
    // Use the report image for visual alignment and retain the grouped card as selectable text.
    const cardRight=M+(cardBox.right-sheetBox.left)*mmPerCssPixel;
    doc.text(card.textContent,cardRight,
     M+(cardMiddle-pageOffset*pagePixels)*W/cv.width,{align:'right',baseline:'middle',renderingMode:'invisible'});
    doc.setPage(doc.getNumberOfPages())
   }
  }
  if(window._pdfTok!=tok)return;
  window._pdfFile=new File([doc.output('blob')],'PharmaShift-report.pdf',{type:'application/pdf'});
  window._pdfSt='ready'
 }catch(e){
  console.warn('pdf',e);
  if(window._pdfTok==tok){window._pdfSt='err';window._pdfFails=(window._pdfFails||0)+1}
 }finally{if(host)host.remove();if(window._pdfTok==tok)pdfUi()}
}
function sheetPdf(){
 if(!isIOS()){window.print();return}
 const st=window._pdfSt,f=window._pdfFile;
 if(st=='ready'&&f){
  if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(e=>{if(e&&e.name!='AbortError')pdfSave(f)});
  else pdfSave(f);
  return}
 if(st=='err'){if(window._pdfFails>=2){window.print();return}pdfPrep()}
}
function repPdf(){const f=rfi(),a=jk(f.f),b=jk(f.t);if(a>b)return msg('تاریخ شروع بعد از تاریخ پایان است',1);
 const R=repRows(),work=personalReport(),g=new Map();R.forEach(s=>{if(!g.has(s.pharmacist_id))g.set(s.pharmacist_id,{n:s.pharmacist_name,r:[]});g.get(s.pharmacist_id).r.push(s)});
 if(!g.size)return msg('در این بازه شیفت تأییدشده‌ای نیست',1);const iss=jk(tj());
 showSheet([...g.entries()].map(([gid,x])=>sheetHTML({title:work?'گزارش کارکرد من':'گزارش داروخانه',pharmacy:work?'کارکرد من':curP().name,pcol:work,meta:[['مسئول فنی',x.n],['بازهٔ گزارش',`از ${a} تا ${b}`],['تاریخ صدور',iss],...(work?[]:payMeta(gid))],
  rows:x.r.map(s=>({d:s.shift_date,t:`<bdi dir="rtl">${s.start_time}–${s.end_time}</bdi>`,c:s.substitute_name,p:s.report_pharmacy,h:s.hours,amt:s.amount})),extra:work?`<p>دریافتی تأییدشدهٔ جایگزینی: ${fmt(x.r.reduce((sum,s)=>sum+(s.incoming?s.paid_amount||0:0),0))} ${RL()}</p>`:'',s1:'مسئول فنی',s2:work?'':'مؤسس / کارفرما'})).join(''))}
// گزارش کارکرد جایگزین: مبلغ‌ها از حساب خصوصی مسئول فنی (نه از مبلغ شیفت)
async function subRep(){const id=$('#sr_s')?$('#sr_s').value:'',x=S.sub.find(y=>y.id==id);if(!x)return msg('جایگزین را انتخاب کنید',1);
 const a=rd('sr_f').j,b=rd('sr_t').j;if(a>b)return msg('تاریخ شروع بعد از تاریخ پایان است',1);
 const q=await fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,start_time,end_time,hours,amount,substitute_name,status').eq('pharmacist_id',S.me.id).not('substitute_name','is',null).order('id'));if(q.error)return fail(q.error);
 const inR=d=>d>=a&&d<=b,E=S.ent.filter(e=>e.substitute_id==id&&e.status!='rejected'&&e.status!='voided'),owed={};
 E.filter(e=>e.kind=='owed'&&e.shift_id).forEach(e=>{const o=owed[e.shift_id]||(owed[e.shift_id]={t:0,p:0});o.t+=e.amount;if(e.status=='pending')o.p=1});
 const sh=q.data.filter(s=>s.status!='voided'&&s.status!='rejected'&&s.status!='planned'&&subKey(s.substitute_name)==subKey(x.name)&&inR(s.shift_date)).sort(byDate),
 rows=sh.map(s=>{const o=owed[s.id];return{d:s.shift_date,t:`<bdi dir="rtl">${fdg(String(s.start_time).slice(0,5))} تا ${fdg(String(s.end_time).slice(0,5))}</bdi>`,p:phNm(s.pharmacy_id),h:s.hours,amt:o?o.t:(s.amount||0),est:!o,pend:!!(o&&o.p)}}),
 oth=E.filter(e=>e.kind=='owed'&&!e.shift_id&&inR(e.entry_date)),pd=E.filter(e=>e.kind=='paid'&&inR(e.entry_date)),
 sum=l=>l.reduce((q,e)=>q+e.amount,0),work=rows.reduce((q,r)=>q+r.amt,0),
 rec=rows.filter(r=>!r.est&&!r.pend).reduce((q,r)=>q+r.amt,0)+sum(oth.filter(entOK)),sp=sum(pd.filter(entOK)),tb=subBal(id),
 mini=(t,l)=>`<div class="sh-x"><b>${t}</b><table><tr><th>تاریخ</th><th>توضیحات</th><th>مبلغ (${RL()})</th></tr>${l.map(e=>`<tr><td>${e.entry_date}</td><td>${esc(e.note||'بدون توضیحات')}${e.status=='pending'?' (در انتظار تأیید جایگزین)':''}</td><td>${ru(e.amount)}</td></tr>`).join('')}</table></div>`;
 if(!rows.length&&!oth.length&&!pd.length)return msg('در این بازه شیفت یا پرداختی برای این جایگزین نیست',1);
 const nE=rows.filter(r=>r.est).length,nP=rows.filter(r=>r.pend).length,names=[...new Set(rows.map(r=>r.p).filter(Boolean))];
 const extra=(nE?`<p style="color:#8a5a00;font-size:12px;margin:8px 0 0">* ${pn(nE)} شیفت بستانکاریِ ثبت‌شده ندارد؛ مبلغ خود شیفت نمایش داده شده و در «مانده حساب» حساب نشده است.</p>`:'')+(nP?`<p style="color:#8a5a00;font-size:12px;margin:8px 0 0">† ${pn(nP)} شیفت در انتظار تأیید جایگزین است و هنوز در «مانده حساب» حساب نشده.</p>`:'')+(oth.length?mini('سایر بستانکاری‌های ثبت‌شده',oth):'')+(pd.length?mini('پرداخت‌ها به جایگزین (بدهکار)',pd):'')
 +`<div class="sh-s"><div><span>جمع کارکرد همهٔ شیفت‌های بازه (${RL()})</span><b>${ru(work)}</b></div><div><span>جمع پرداخت‌ها در بازه (${RL()})</span><b>${ru(sp)}</b></div><div class="am"><span>مانده حساب ثبت‌شده در این بازه (${RL()})</span><b>${ru(rec-sp)}</b></div><div><span>مانده کل حساب تا امروز (${RL()})</span><b>${ru(Math.abs(tb))}${tb>0?' — بدهکارید':tb<0?' — اضافه‌پرداخت':' — تسویه‌شده'}</b></div></div>`;
 showSheet(sheetHTML({title:'گزارش کارکرد جایگزین',pharmacy:names.length==1?names[0]:'همهٔ داروخانه‌ها',meta:[['مسئول فنی',S.me.full_name],['جایگزین',x.name],['بازهٔ گزارش',`از ${a} تا ${b}`],['تاریخ صدور',jk(tj())]],rows,noCover:1,noAmt:1,pcol:names.length>1,extra,s1:'مسئول فنی',s2:'جایگزین'}))}
function repGroups(){const g=new Map();repRows().forEach(s=>{if(!g.has(s.pharmacist_id))g.set(s.pharmacist_id,{id:s.pharmacist_id,n:s.pharmacist_name,r:[]});g.get(s.pharmacist_id).r.push(s)});return [...g.values()]}
function xlName(){const f=rfi();return `shifts-${jk(f.f).replace(/\//g,'-')}_${jk(f.t).replace(/\//g,'-')}.xlsx`}
const ensXl=async()=>{if(typeof ExcelJS=='undefined'){try{await loadJs('https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js')}catch(e){}}if(typeof XLSX=='undefined'){try{await loadJs('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js')}catch(e){}}};
async function xlPlain(){if(!repRows().length)return msg('در این بازه شیفت تأییدشده‌ای نیست',1);await ensXl();if(typeof XLSX=='undefined')return msg('کتابخانهٔ Excel بارگذاری نشده؛ اینترنت را بررسی کنید',1);
 const R=repRows(),work=personalReport(),PO=!work&&curP()?.owner_id,
 a=[['تاریخ','شروع','پایان','ساعت','نرخ ساعتی ('+RL()+')','مبلغ ('+RL()+')','مسئول فنی',work?'نوع شیفت':'جایگزین',...(work?['داروخانه','دریافتی تأییدشدهٔ جایگزینی ('+RL()+')']:[]),...(PO?['پرداخت‌شده ('+RL()+')']:[])],
 ...R.map(s=>[fdg(s.shift_date),fdg(s.start_time),fdg(s.end_time),s.hours,s.hours?ux(s.amount/s.hours):0,ux(s.amount),s.pharmacist_name,s.substitute_name||'—',...(work?[s.report_pharmacy,s.incoming?ux(s.paid_amount||0):null]:[]),...(PO?[ux(bal(s).paid_confirmed)]:[])])],
 ws=XLSX.utils.aoa_to_sheet(a),wb=XLSX.utils.book_new();wb.Workbook={Views:[{RTL:true}]};
 XLSX.utils.book_append_sheet(wb,ws,'شیفت‌ها');XLSX.writeFile(wb,xlName())}
async function xl(){
 if(!repRows().length)return msg('در این بازه شیفت تأییدشده‌ای نیست',1);
 await ensXl();if(typeof ExcelJS=='undefined'||personalReport())return xlPlain();
 const f=rfi(),a=jk(f.f),b=jk(f.t),iss=jk(tj());if(a>b)return msg('تاریخ شروع بعد از تاریخ پایان است',1);
 const G=repGroups();if(!G.length)return msg('در این بازه شیفت تأییدشده‌ای نیست',1);
 try{
 const wb=new ExcelJS.Workbook();wb.creator=APP;
 const TEAL='FF0B6E66',TL='FFE3F2EF',WH='FFFFFFFF',BR={style:'thin',color:{argb:'FFCFE3DF'}},BD={top:BR,bottom:BR,left:BR,right:BR},nf='#,##0',used={};
 const sn=t=>{const n=String(t||'گزارش').replace(/[\\\/\?\*\[\]:]/g,' ').slice(0,28)||'گزارش';let k=n,i=2;while(used[k])k=n+' '+(i++);used[k]=1;return k};
 const fill=c=>({type:'pattern',pattern:'solid',fgColor:{argb:c}});
 const put=(ws,ad,v,o={})=>{const c=ws.getCell(ad);c.value=v;c.font={name:'B Nazanin',size:o.sz||13,bold:!!o.b,color:{argb:o.fc||'FF18262B'}};if(o.fill)c.fill=fill(o.fill);c.alignment={vertical:'middle',horizontal:'center',wrapText:true};if(o.bd)c.border=BD;if(o.nf)c.numFmt=o.nf;return c};
 const sheet=(name,cols)=>{const ws=wb.addWorksheet(sn(name),{views:[{rightToLeft:true,showGridLines:false}],pageSetup:{paperSize:9,fitToPage:true,fitToWidth:1,fitToHeight:0}});ws.columns=cols.map(w=>({width:w}));return ws};
 const band=(ws,n,rowsN)=>{for(let r=1;r<=rowsN;r++)for(let c=1;c<=n;c++)ws.getCell(r,c).fill=fill(TEAL)};
 const sign=(ws,r,ad,t)=>{ws.mergeCells(ad);put(ws,ad.split(':')[0],t,{fc:'FF667A80',sz:12});const [x,y]=ad.split(':');for(const k of [x,y]){const c=ws.getCell(k);c.border={top:{style:'thin',color:{argb:'FF9FB5B2'}}}}};
 // خلاصه (فقط وقتی چند مسئول فنی هست)
 if(G.length>1){const ws=sheet('خلاصه',[22,12,14,22,22,22]);band(ws,6,3);ws.mergeCells('A1:F1');ws.mergeCells('A2:F2');ws.mergeCells('A3:F3');
  put(ws,'A1','خلاصهٔ گزارش مسئولین فنی',{fill:TEAL,fc:'FFD6EFEB',sz:12});put(ws,'A2',curP().name,{fill:TEAL,fc:WH,b:1,sz:22});put(ws,'A3',`از ${a} تا ${b}  |  تاریخ صدور: ${iss}`,{fill:TEAL,fc:WH,sz:13});
  ws.getRow(2).height=34;ws.getRow(3).height=22;
  ['مسئول فنی','تعداد شیفت','جمع ساعت','جمع مبلغ ('+RL()+')','پرداخت‌شده ('+RL()+')','مانده قابل پرداخت ('+RL()+')'].forEach((h,i)=>put(ws,String.fromCharCode(65+i)+'5',h,{fill:TL,fc:TEAL,b:1,bd:1}));
  ws.getRow(5).height=28;let r=6,tH=0,tA=0,tP=0,tN=0;
  G.forEach(g=>{const H=Math.round(g.r.reduce((q,s)=>q+s.hours,0)*100)/100,A=g.r.reduce((q,s)=>q+s.amount,0),P=g.r.reduce((q,s)=>q+bal(s).paid_confirmed,0);tH+=H;tA+=A;tP+=P;tN+=g.r.length;
   put(ws,'A'+r,g.n,{bd:1,b:1});put(ws,'B'+r,g.r.length,{bd:1});put(ws,'C'+r,H,{bd:1});put(ws,'D'+r,ux(A),{bd:1,nf});put(ws,'E'+r,ux(P),{bd:1,nf});put(ws,'F'+r,ux(A-P),{bd:1,nf,b:1,fill:'FFFFF7E6'});r++});
  put(ws,'A'+r,'جمع کل',{fill:TL,fc:TEAL,b:1,bd:1});put(ws,'B'+r,tN,{fill:TL,fc:TEAL,b:1,bd:1});put(ws,'C'+r,Math.round(tH*100)/100,{fill:TL,fc:TEAL,b:1,bd:1});put(ws,'D'+r,ux(tA),{fill:TL,fc:TEAL,b:1,bd:1,nf});put(ws,'E'+r,ux(tP),{fill:TL,fc:TEAL,b:1,bd:1,nf});put(ws,'F'+r,ux(tA-tP),{fill:'FFFFF7E6',fc:'FF8A5A00',b:1,bd:1,nf})}
 // یک برگه برای هر مسئول فنی، هم‌شکل PDF
 G.forEach(g=>{const ws=sheet(g.n,[15,22,22,22,26]);band(ws,5,4);['A1:E1','A2:E2','A3:B3','C3:D3','A4:B4','C4:D4'].forEach(x=>ws.mergeCells(x));
  put(ws,'A1','گزارش کارکرد مسئول فنی',{fill:TEAL,fc:'FFD6EFEB',sz:12});put(ws,'A2',curP().name,{fill:TEAL,fc:WH,b:1,sz:22});
  put(ws,'A3','مسئول فنی',{fill:TEAL,fc:'FFD6EFEB',sz:12});put(ws,'C3','بازهٔ گزارش',{fill:TEAL,fc:'FFD6EFEB',sz:12});put(ws,'E3','تاریخ صدور',{fill:TEAL,fc:'FFD6EFEB',sz:12});
  put(ws,'A4',g.n,{fill:TEAL,fc:WH,b:1,sz:15});put(ws,'C4',`از ${a} تا ${b}`,{fill:TEAL,fc:WH,b:1,sz:14});put(ws,'E4',iss,{fill:TEAL,fc:WH,b:1,sz:14});
  ws.getRow(2).height=34;ws.getRow(4).height=24;
  ['تاریخ','ساعت شروع تا پایان','جایگزین','نرخ ساعتی ('+RL()+')','جمع کارکرد روز ('+RL()+')'].forEach((h,i)=>put(ws,String.fromCharCode(65+i)+'6',h,{fill:TL,fc:TEAL,b:1,bd:1}));
  ws.getRow(6).height=28;let r=7,H=0,T=0;const cnt={},sum={},first={};
  g.r.forEach(s=>{cnt[s.shift_date]=(cnt[s.shift_date]||0)+1;sum[s.shift_date]=(sum[s.shift_date]||0)+s.amount});
  g.r.forEach(s=>{H+=s.hours;T+=s.amount;if(first[s.shift_date]==null)first[s.shift_date]=r;
   put(ws,'A'+r,s.shift_date,{bd:1});put(ws,'B'+r,`<bdi dir="rtl">${s.start_time}–${s.end_time}</bdi>`,{bd:1});put(ws,'C'+r,s.substitute_name||'—',{bd:1});
   if(s.amount&&s.hours)put(ws,'D'+r,ux(s.amount/s.hours),{bd:1,nf});else put(ws,'D'+r,'بدون اطلاعات',{bd:1,fc:'FF8AA0A3'});
   put(ws,'E'+r,sum[s.shift_date]?ux(sum[s.shift_date]):'بدون اطلاعات',{bd:1,nf,b:1,fill:'FFF1F8F6',fc:TEAL});r++});
  Object.keys(first).forEach(d=>{if(cnt[d]>1)ws.mergeCells(`E${first[d]}:E${first[d]+cnt[d]-1}`)});
  r++;ws.mergeCells(`A${r}:B${r}`);put(ws,'A'+r,'جمع کل ساعت',{fill:TL,fc:TEAL,b:1});put(ws,'C'+r,Math.round(H*100)/100,{fill:TL,fc:TEAL,b:1,sz:15});
  put(ws,'D'+r,`جمع کل مبلغ (${RL()})`,{fill:'FFFFF7E6',fc:'FF8A5A00',b:1});put(ws,'E'+r,ux(T),{fill:'FFFFF7E6',fc:'FF8A5A00',b:1,sz:15,nf});ws.getRow(r).height=30;
 const pm=payMeta(g.id);if(pm.length){r+=2;ws.mergeCells(`A${r}:E${r}`);put(ws,'A'+r,'اطلاعات پرداخت',{fill:TL,fc:TEAL,b:1});pm.forEach(x=>{r++;ws.mergeCells(`B${r}:E${r}`);put(ws,'A'+r,x[0],{bd:1,b:1});put(ws,'B'+r,String(x[1]),{bd:1})})}
  r+=2;ws.getRow(r).height=42;r++;sign(ws,r,`A${r}:B${r}`,'امضای مسئول فنی');sign(ws,r,`D${r}:E${r}`,'امضای مؤسس / کارفرما');
  r+=2;ws.mergeCells(`A${r}:E${r}`);put(ws,'A'+r,`صادر شده از ${APP}`,{fc:'FF8AA0A3',sz:9})});
 const buf=await wb.xlsx.writeBuffer(),u=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})),l=document.createElement('a');
 l.href=u;l.download=xlName();document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)
 }catch(e){console.error(e);msg('خروجی رنگی ساخته نشد؛ فایل ساده داده شد',1);xlPlain()}}

