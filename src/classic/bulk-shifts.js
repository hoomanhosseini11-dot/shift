// ---------- ثبت گروهی شیفت‌ها از متن (نوت، تلگرام، پیام…) ----------
const impCard=()=>`<div class="np">
 <p class="mu" style="margin-top:-4px">متن شیفت‌ها را از نوت (یا هر جای دیگر) بچسبانید. مبلغ‌های بدون واحد با واحد انتخابی برنامه محاسبه می‌شوند. عدد کوتاه مثل ۵۰۰ برای نرخ ساعتی یعنی ۵۰۰ هزار تومان. پیش از ثبت، مبلغ و داروخانه را بررسی کنید.</p>
 <div class="gc shift-import-text"><label for="i_t" class="mu">متن شیفت‌ها</label><textarea id="i_t" oninput="invalidateImport()" rows="6"></textarea></div>
 <div class="gc"><label class="srow"><span class="k">ضرب نرخ در</span><input id="i_k" oninput="invalidateImport()" value="1" size="7" dir="ltr" inputmode="decimal"></label></div>
 <button type="button" class="p wide" onclick="impParse()">تحلیل متن</button><div id="i_p"></div></div>`;
let IMD=new Set();
const importKey=(ph,date,time)=>ph+'|'+fa(date)+'|'+String(time).slice(0,5);
let importRevision=0;
function invalidateImport(){importRevision++;IM=[];$('#i_p').textContent='';}
async function impDup(uid,revision){
 const found=new Set();
 try{
  const result=await fetchAll(()=>sb.from('shifts').select('pharmacy_id,shift_date,start_time,status').eq('pharmacist_id',uid).order('id'));
  if(result.error||!Array.isArray(result.data))return false;
  for(const x of result.data)if(!['voided','rejected'].includes(x.status))found.add(importKey(x.pharmacy_id,x.shift_date,x.start_time));
 }catch{return false}
 if(S.me?.id!==uid||revision!==importRevision)return false;
 IMD=found;
 return true;
}
let IMA={rm:'',rv:'',ph:'',u:{}},IMK=1,IMC={},IMSK=0;
const IMWK={'یک':0,'دو':1,'سه':2,'چهار':3,'پنج':4},IMWN=['یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه','شنبه'],IMWR=/(?:(یک|دو|سه|چهار|پنج)[\s\u200c]*)?شنبه|جمعه/;
const imN=s=>fa(s||'').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200e\u200f]/g,' ').replace(/[\u064B-\u065F\u0640]/g,'').replace(/[ \t]+/g,' ').trim();
const imT=s=>' '+imN(s).toLowerCase()+' ',imK=s=>imT(s).replace(/ (دکتر|خانم|آقای|آقا|جناب|سرکار|مهندس) /g,' ').replace(/\s+/g,' ').trim();
const imWd=(y,m,d)=>{const g=j2g(y,m,d);return new Date(g[0],g[1]-1,g[2]).getDay()},imMD=m=>m<=6?31:30;
function impDate(s){let r=s,j=null,wd=null,m;const w=r.match(IMWR);
 if(w){wd=w[1]?IMWK[w[1]]:(w[0]=='جمعه'?5:6);r=r.replace(w[0],' ')}
 if(m=r.match(/(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/)){j=[+m[1],+m[2],+m[3]];r=r.replace(m[0],' ')}
 else if(m=r.match(new RegExp('(\\d{1,2})\\s*(?:ام)?\\s*('+MN.join('|')+')(?:\\s*ماه)?(?:\\s*(\\d{4}))?'))){j=[m[3]?+m[3]:0,MN.indexOf(m[2])+1,+m[1]];r=r.replace(m[0],' ')}
 else if(m=r.match(new RegExp('('+MN.join('|')+')\\s*(?:ماه)?\\s*(\\d{1,2})(?![\\d:])'))){j=[0,MN.indexOf(m[1])+1,+m[2]];r=r.replace(m[0],' ')}
 else if(m=r.match(/(^|[^\d\/:])(\d{1,2})\/(\d{1,2})(?![\d\/:])/)){if(+m[2]<=12&&+m[3]<=31){j=[0,+m[2],+m[3]];r=r.replace(m[0],m[1]+' ')}}
 if(!j)return{j:null,wd,r};
 let[y,mo,d]=j,warn='';if(mo<1||mo>12||d<1||d>imMD(mo))return{j:null,wd,r,bad:1};
 if(!y)y=tj()[0];
 if(d>jalaliMonthDays(y,mo))return{j:null,wd,r,bad:1};
 if(wd!=null&&imWd(y,mo,d)!=wd)warn='روز هفته با تاریخ نمی‌خواند';
 return{j:[y,mo,d],wd,warn,r}}
function impTime(s){const m=s.match(/(\d{1,2})(?:[:٫.](\d{2}))?\s*(?:تا|الی|-|–|—|to)\s*(\d{1,2})(?:[:٫.](\d{2}))?/);
 if(!m)return{r:s};const a=+m[1],b=m[2]?+m[2]:0,c=+m[3],d=m[4]?+m[4]:0;if(a>=24||c>24||(c===24&&d!==0)||b>59||d>59||a===c%24&&b===d)return{r:s};
 return{s:pad(a%24)+':'+pad(b),e:pad(c%24)+':'+pad(d),r:s.replace(m[0],' ')}}
function impRate(s,dm){let r=s,mode=dm||'';
 if(/ساعتی|هر\s*ساعت|ساعته|به\s*ازای\s*ساعت|در\s*ساعت/.test(r))mode='hourly';else if(/(^|\s)(کل|مبلغ|جمع|یکجا|شیفتی)(\s|$)/.test(r))mode='total';
 const m=r.match(/(\d[\d,٬]*(?:\.\d+)?)\s*(هزار|میلیون)?\s*(تومان|تومن|ت|ریال)?/);
 if(!m)return{rate:null,r};let n=parseFloat(m[1].replace(/[,٬]/g,'')),u='';
 if(m[3]=='ریال')u='r';else if(m[3])u='t';
 if(m[2]=='هزار'){n*=1000;u=u||'t'}else if(m[2]=='میلیون'){n*=1e6;u=u||'t'}
 if(!(n>0)||(n<10&&!u))return{rate:null,r};
 return{rate:{n,unit:u,mode},r:r.replace(m[0],' ')}}
const IMFILL=/(^| )(ساعت|ساعتی|از|الی|تا|شیفت|شیفتی|ثبت|نرخ|هر|کل|مبلغ|تومان|تومن|ریال|هزار|ت|در|و|برای|به|ساعته|جمع|یکجا|زمان|تاریخ|روز|ماه|ام)(?= |$)/g;
function impLabel(r,kind){let t=imN(r).replace(/[:：,،;؛\-–—_()\[\]{}*•|\/\\"'«».]+/g,' ');t=' '+t+' ';
 t=t.replace(IMFILL,' ').replace(IMFILL,' ');let k=kind||'';
 const pr=/ (کاور شده|کاورشده|کاور|جایگزین|توسط|همراه|با) /g,ph=/ (داروخانه|داروخونه|دارخونه|داروخانهٔ) /g;
 if(pr.test(t)){k='person';t=t.replace(pr,' ')}if(ph.test(t)){k=k||'pharmacy';t=t.replace(ph,' ')}
 t=t.replace(/\s+/g,' ').trim();if(!t||/^(ندارد|نداره|بدون|نیست)$/.test(t))return null;return{text:t,kind:k}}
const imKnown=()=>[...new Set([...(S.shifts||[]).map(s=>s.substitute_name),...(S.ci||[]).map(c=>c.person_name)].filter(Boolean))].filter(n=>imK(n)!=imK(S.me.full_name));
const imSub=(a,b)=>{const x=imK(a).split(' ').filter(Boolean),y=imK(b).split(' ').filter(Boolean);return x.length&&x.every(t=>y.includes(t))};
const imMe=t=>/^(خودم|من|خودش|اینجانب|خود)$/.test(imK(t))||imSub(t,S.me.full_name);
const imPhs=()=>(S.ms||[]).filter(m=>!m.ended_at&&m.pharmacies);
const imPhn=n=>imT(n).replace(/ (داروخانه|داروخونه|دارخونه) /g,' ').replace(/\s+/g,' ').trim();
function imRes(l){if(!l)return{t:'none'};const oth=imKnown().filter(n=>imSub(l.text,n)),me=imMe(l.text);
 if(me&&!oth.length)return{t:'me'};if(me)return{t:'ask',pre:''};
 const matches=imPhs().filter(m=>{const a=imPhn(m.pharmacies.name),b=imPhn(l.text);return a&&b&&(a.includes(b)||b.includes(a))});
 if(matches.length>1&&l.kind!='person')return{t:'ask',pre:''};
 const pm=matches[0];
 if(pm&&l.kind!='person')return{t:'ph',id:pm.pharmacy_id};
 if(l.kind=='person')return{t:'sub',name:l.text};
 return{t:'ask',pre:oth.length?'sub':''}}
async function impParse(){
 if(IMBUSY)return;
 const uid=S.me.id,revision=++importRevision,host=$('#i_p');
 host.textContent='';
 const raw=fa($('#i_t').value).replace(/\r/g,''),k=Number(fa($('#i_k').value).replace('٫','.')),lab=/تاریخ\s*[:：]/.test(raw);if(!Number.isFinite(k)||k<=0)return msg('ضریب نرخ باید عددی بزرگ‌تر از صفر باشد.',1);
 let its=[],skip=0;IMK=k;IMC={};IMA={rm:'',rv:'',ph:S.cur,u:{}};
 const build=(src,dd,tt,rr,lb,pl)=>{const o={src:src.trim().slice(0,70),j:dd.j,wd:dd.wd,warn:dd.warn||'',s:tt.s,e:tt.e,rate:rr,lb,pl,err:''};
  if(dd.bad)o.err='تاریخ نامعتبر';else if(!o.j)o.err='تاریخ پیدا نشد';else if(!o.s)o.err='ساعت پیدا نشد';
  if(!o.err){o.h=hrs(o.s,o.e);o.ds=`${o.j[0]}/${pad(o.j[1])}/${pad(o.j[2])}`}return o};
 if(lab){raw.split(/\n(?=[^\n]*تاریخ\s*[:：])/).forEach(b=>{const g=l=>{const m=b.match(new RegExp(l+'[^:：\\n]*[:：]\\s*([^\\n]+)'));return m?m[1].trim():''};
   const dd=impDate(g('تاریخ')),z=g('زمان')||b.replace(/تاریخ[^\n]*/,''),tt=impTime(z),r=g('نرخ'),rr=r?impRate(r,/(^|\s)(کل|مبلغ)(\s|$)/.test(r)?'total':'hourly').rate:null,
    lb=impLabel(g('کاور'),'person'),pl=impLabel(g('داروخانه'),'pharmacy');
   if(dd.j||tt.s||rr)its.push(build(b,dd,tt,rr,lb,pl))})}
 else{let cR=null,cP=null;const hR=[],hP=[];raw.split(/\n|[;؛]/).forEach(line=>{if(!line.trim())return;const dd=impDate(imN(line)),tt=impTime(dd.r),rr=impRate(tt.r);
   if(!dd.j&&!tt.s){if(rr.rate&&/نرخ|ساعتی|مبلغ|کل|تومان|ریال|هزار/.test(line)){cR=rr.rate;hR.push(rr.rate);return}const lb=impLabel(rr.r);if(lb&&(lb.kind=='pharmacy'||imRes(lb).t=='ph')){cP=lb;hP.push(lb);return}skip++;return}
   const o=build(line,dd,tt,rr.rate,impLabel(rr.r),null);if(!o.rate)o.rate=cR;o.pl=cP;its.push(o)});
  its.forEach(o=>{if(!o.rate&&hR.length==1)o.rate=hR[0];if(!o.pl&&hP.length==1)o.pl=hP[0]})}
 const checked=await impDup(uid,revision);
 if(revision!==importRevision||S.me?.id!==uid||host!==$('#i_p'))return;
 if(!checked){host.textContent='بررسی شیفت‌های قبلی انجام نشد. دوباره «تحلیل متن» را بزنید.';return;}
 IM=its;IMSK=skip;
 $('#i_p').innerHTML=its.length?`<div id="i_q">${impQHtml(its,lab)}</div><div id="i_tb"></div>`:'<p class="mu">شیفتی در متن پیدا نشد. هر شیفت باید یک تاریخ و ساعت داشته باشد، مثل «یکشنبه ۳ آبان ساعت ۱۷-۲۱:۳۰».</p>';
 if(its.length){segSet($('#seg_rm'),IMA.rm=='hourly'?0:IMA.rm=='total'?1:-1);impTable()}}
function impRateQ(ok){const box='<div class="gc" style="padding:12px 16px;margin-top:10px">',fs=ok.map(impFin);
 const nr=ok.filter((o,i)=>!o.rate&&!fs[i].rl).length,nm=ok.filter((o,i)=>o.rate&&!o.rate.mode&&fs[i].rl!=2).length;
 return nr||nm?`${box}<b>${nr?`برای ${pn(nr)} شیفت مبلغی در متن نبود`:'مبلغ‌ها از چه نوعی هستند؟'}</b><p class="mu" style="margin:6px 0 10px">${nr?'مبلغ را نرخ هر ساعت می‌دهید یا مبلغ کل شیفت؟':'عددهای متن نرخ هر ساعت‌اند یا مبلغ کل شیفت؟'}</p>${segHtml('seg_rm',[['hourly','نرخ ساعتی'],['total','مبلغ کل شیفت']],'','impRM')}${nr?`<input id="i_rv" dir="ltr" inputmode="numeric" placeholder="مبلغ به ${RL()} (عدد کوتاه یعنی هزار تومان)" oninput="impAns()" style="width:100%;margin-top:10px;font:inherit;color:var(--tx);background:var(--cd);border:1px solid var(--bd);border-radius:8px;padding:8px">`:''}</div>`:''}
function impQHtml(its,lab){const ok=its.filter(o=>!o.err),box='<div class="gc" style="padding:12px 16px;margin-top:10px">';let h='';
 const rq=impRateQ(ok);IMA.rqh=rq;h+=`<div id="i_rq">${rq}</div>`;
 const own=imPhs();
 if(ok.some(o=>![o.lb,o.pl].some(l=>l&&imRes(l).t=='ph')))h+=`${box}<b>داروخانه</b><p class="mu" style="margin:6px 0 10px">در متن اسم داروخانه‌ای نبود. شیفت‌ها برای همین داروخانه‌اند؟</p><select id="i_ph" onchange="impAns()" style="width:100%;font:inherit;padding:8px;border-radius:8px">${own.map(m=>`<option value="${m.pharmacy_id}" ${m.pharmacy_id==S.cur?'selected':''}>${m.pharmacy_id==S.cur?'بله، همین: ':''}${esc(m.pharmacies.name)}</option>`).join('')}</select><small>اگر داروخانه در فهرست نیست، ابتدا آن را در «داروخانه‌های من» اضافه کنید.</small></div>`;
 const q={};ok.forEach(o=>[o.lb,o.pl].forEach(l=>{if(!l)return;const r=imRes(l);if(r.t=='ask')q[imK(l.text)]={text:l.text,pre:r.pre}}));
 Object.keys(q).forEach(key=>{const x=q[key],pre=IMA.u[key]=IMA.u[key]||x.pre;h+=`${box}<b>«${esc(x.text)}» چیست؟</b><p class="mu" style="margin:6px 0 10px">این اسم در متن آمده ولی برچسب ندارد. مشخص کنید:</p><select data-k="${esc(key)}" onchange="impAns()" style="width:100%;font:inherit;padding:8px;border-radius:8px"><option value="">انتخاب کنید…</option><option value="me" ${pre=='me'?'selected':''}>خودم هستم (${esc(S.me.full_name)})</option><option value="sub" ${pre=='sub'?'selected':''}>شخص دیگری است (جایگزین)</option>${own.map(m=>`<option value="p:${m.pharmacy_id}">داروخانه: ${esc(m.pharmacies.name)}</option>`).join('')}<option value="ign">نادیده بگیر</option></select></div>`});
 if(!lab&&!ok.some(o=>o.lb))h+=`<p class="mu" style="margin:10px 4px 0">اسم شخصی در متن نبود؛ شیفت‌ها برای «${esc(S.me.full_name)}» ثبت می‌شوند.</p>`;
 return h}
function impRM(v){IMA.rm=v;segSet($('#seg_rm'),v=='hourly'?0:1);impTable()}
function impAns(){const a=$('#i_rv'),p=$('#i_ph');if(a)IMA.rv=a.value;if(p)IMA.ph=p.value;
 document.querySelectorAll('#i_q select[data-k]').forEach(s=>IMA.u[s.dataset.k]=s.value);
 const rqe=$('#i_rq');if(rqe){const hh=impRateQ(IM.filter(o=>!o.err));if(hh!=IMA.rqh){IMA.rqh=hh;rqe.innerHTML=hh;segSet($('#seg_rm'),IMA.rm=='hourly'?0:IMA.rm=='total'?1:-1);const iv=$('#i_rv');if(iv)iv.value=IMA.rv}}
 impTable()}
function impConv(r,mode){
 const value=r.unit==='r'?r.n:r.unit==='t'?r.n*10:rateI(r.n,mode);
 return Math.round(value*IMK);
}
function impFin(o){const A=IMA,f={sub:'',phid:A.ph||S.cur,pend:0};if(o.err)return o.f=f;
 [o.pl,o.lb].forEach(l=>{if(!l)return;let r=imRes(l);if(r.t=='ask'){const a=A.u[imK(l.text)]||'';if(!a){f.pend=1;return}r=a=='me'?{t:'me'}:a=='sub'?{t:'sub',name:l.text}:a[0]=='p'&&a[1]==':'?{t:'ph',id:a.slice(2)}:{t:'none'}}
  if(r.t=='sub')f.sub=r.name;else if(r.t=='ph')f.phid=r.id;});
 if(!imPhs().some(m=>m.pharmacy_id===f.phid))f.pend=1;
 const rateDay=o.j?j2g(...o.j).map(pad).join('-'):undefined;
 const PR=f.phid?phRate(f.phid,rateDay):0,PL=f.phid&&phLock(f.phid,rateDay);f.rateMissing=!!(PL&&!PR);if(f.rateMissing)f.pend=1;let mode,v=0;f.rl=0;
 if(PL||(PR&&!o.rate)){mode='hourly';v=PR;f.rl=PL?2:1}
 else{mode=o.rate?(o.rate.mode||A.rm):A.rm;if(!mode)f.pend=1;else if(o.rate)v=impConv(o.rate,mode);else if(A.rv)v=rateI(A.rv,mode);else f.pend=1}
 f.mode=mode;
 f.v=v;f.hr=mode=='total'?Math.round(v/(o.h||1)):v;f.tot=mode=='total'?v:Math.round(v*o.h);
 if(!Number.isSafeInteger(v)||v<1||!Number.isSafeInteger(f.tot)||f.tot<1)f.pend=1;
 f.dup=!!f.phid&&IMD.has(importKey(f.phid,o.ds,o.s));return o.f=f}
function impTk(i,c){IMC[i]=c;impSum()}
function impSum(){const n=IM.filter((o,i)=>!o.err&&!o.f.pend&&(IMC[i]!==undefined?IMC[i]:!o.f.dup)).length,e=$('#i_n');if(e)e.textContent=n+' مورد آمادهٔ ثبت'}
function impTable(){IM.forEach(impFin);const nm=m=>{const p=(S.ms||[]).find(x=>x.pharmacy_id==m);return p&&p.pharmacies?p.pharmacies.name:'—'};
 $('#i_tb').innerHTML=`<div class="tw" style="margin-top:10px"><table><tr><th></th><th>تاریخ</th><th>ساعت</th><th>مدت</th><th>داروخانه</th><th>نرخ ساعتی (${RL()})</th><th>مبلغ شیفت</th><th>جایگزین</th><th></th></tr>
 ${IM.map((o,i)=>o.err?`<tr><td></td><td colspan="7" class="mu">${esc(o.src)}</td><td style="color:var(--er)">${esc(o.err)}</td></tr>`
 :`<tr><td><input type="checkbox" class="ick" value="${i}" ${o.f.pend?'disabled':''} ${!o.f.pend&&(IMC[i]!==undefined?IMC[i]:!o.f.dup)?'checked':''} onchange="impTk(${i},this.checked)"></td><td>${o.wd!=null||o.j?IMWN[imWd(...o.j)]+' ':''}${o.ds}${o.warn?`<br><small style="color:var(--wa)">${esc(o.warn)}</small>`:''}</td><td>${o.s}–${o.e}</td><td>${o.h}</td><td>${esc(nm(o.f.phid))}</td><td>${o.f.pend?'—':fmt(o.f.hr)}</td><td>${o.f.pend?'—':fmt(o.f.tot)}</td><td>${esc(o.f.sub||'—')}</td><td style="color:var(--wa)">${o.f.rateMissing?'نرخ توافقی برای این تاریخ ثبت نشده':o.f.pend?'پاسخ لازم':o.f.dup?'تکراری':o.f.rl==2&&o.rate?'نرخ متن نادیده شد؛ نرخ ثابت داروخانه':o.f.rl?'نرخ ثابت داروخانه':''}</td></tr>`).join('')}</table></div>
 ${IMSK?`<p class="mu" style="margin:8px 4px 0;font-size:13px">${pn(IMSK)} خط بدون شیفت (مثل روزهای خالی) نادیده گرفته شد.</p>`:''}
 <p><button class="p" onclick="impSave()">ثبت شیفت‌های انتخاب‌شده</button> <span class="mu" id="i_n"></span></p>`;impSum()}
let IMBUSY=false;
function impSave(){
 const selected=[...document.querySelectorAll('#i_tb .ick:checked')].map(x=>+x.value);
 if(!selected.length)return msg('حداقل یک شیفت را انتخاب کنید.',1);
 return impRun(selected);
}
async function impRun(sel){
 if(IMBUSY||!sel.length)return;
 const uid=S.me.id,revision=importRevision,host=$('#i_p');
 const current=()=>!!host&&S.me?.id===uid&&revision===importRevision&&host===$('#i_p')&&$('#sh1')?.classList.contains('on');
 if(!current())return;
 IMBUSY=true;
 const form=host.closest('.np'),controls=[...form.querySelectorAll('input,select,textarea,button')].filter(el=>!el.disabled);
 controls.forEach(el=>el.disabled=true);
 let ok=0,bad=0,skip=0;
 try{
  const drafts=sel.map(i=>{
   const o=IM[i],f=o.f,[gy,gm,gd]=j2g(...o.j);
   const draft={o,f,pharmacy_id:f.phid,shift_gdate:`${gy}-${pad(gm)}-${pad(gd)}`,start_time:o.s,end_time:o.e};
   return {...draft,...shiftInterval(draft)};
  });
  if(drafts.some(d=>d.f.pend||!imPhs().some(m=>m.pharmacy_id===d.pharmacy_id)))return msg('داروخانه و مبلغ شیفت‌ها را بررسی کنید.',1);
  if(drafts.some(d=>shiftOutsideHours(d.pharmacy_id,d.shift_gdate,d.start_time,d.end_time))&&!await confirmShiftWarning('بخشی از شیفت‌های انتخاب‌شده خارج از ساعات کاری داروخانه است.','ساعات کاری داروخانه','ادامهٔ ثبت'))return;
  const existing=await existingShiftIntervals(drafts);
  if(!current())return;
  let hasCross=false;
  for(const draft of drafts){
   const overlap=existing.filter(s=>intervalsOverlap(draft,s));
   if(overlap.some(s=>s.pharmacy_id===draft.pharmacy_id&&s.start===draft.start&&
    (s.end!==draft.end||(s.f&&(s.f.mode!==draft.f.mode||s.f.v!==draft.f.v||s.f.sub!==draft.f.sub))))){
    return msg('در تاریخ '+fdg(draft.o.ds)+' دو شیفت با ساعت شروع یکسان و مشخصات متفاوت دارید. اطلاعات را بررسی کنید.',1);
   }
   if(overlap.some(s=>s.pharmacy_id===draft.pharmacy_id&&s.start!==draft.start)){
    return msg('در تاریخ '+fdg(draft.o.ds)+' دو شیفت در یک داروخانه هم‌پوشانی دارند. ساعت‌ها را بررسی کنید.',1);
   }
   if(overlap.some(s=>s.pharmacy_id!==draft.pharmacy_id))hasCross=true;
   existing.push(draft);
  }
  if(hasCross&&!await confirmShiftWarning('بعضی از شیفت‌های انتخاب‌شده با شیفت‌های داروخانه‌های دیگر هم‌پوشانی دارند.'))return;
  if(!current())return;
  if(!await impDup(uid,revision))return msg('بررسی شیفت‌های قبلی انجام نشد. شیفتی ارسال نشد.',1);
  const failed=[];
  for(const {o,f,shift_gdate} of drafts){
   if(!current())return;
   const ph=f.phid,dk=importKey(ph,o.ds,o.s);
   if(IMD.has(dk)){skip++;continue}
   const r=await registerPharmacyShift({p_pharmacy:ph,p_date:o.ds,p_gdate:shift_gdate,p_start:o.s,p_end:o.e,p_substitute:f.sub,p_note:''},false,f.mode,f.v,f.rl===2);
   if(!current())return;
   if(r.error){
    bad++;failed.push(o);
    o.warn=r.error.message==='agreement_rate_required'?'نرخ توافقی برای این تاریخ ثبت نشده است':'ثبت این ردیف تأیید نشد';
    if(!r.error.code||r.status===0||r.status===401||r.status===429||r.status>=500)throw r.error;
   }else{ok++;IMD.add(dk)}
  }
  await loadShifts();
  if(!current())return;
  await syncSubNames();
  if(!current())return;
  IM=failed;IMC={};
  if(bad)impTable();else{host.textContent='';home();}
  msg(pn(ok)+' شیفت ثبت شد'+(skip?'، '+pn(skip)+' تکراری بود':'')+(bad?'، '+pn(bad)+' مورد نیاز به بررسی دارد':''),bad&&!ok);
 }catch(e){
  if(current()){
   host.textContent='ثبت گروهی متوقف شد. ثبت '+pn(ok)+' شیفت تأیید شد. برای بررسی موارد باقی‌مانده، دوباره «تحلیل متن» را بزنید.';
  }
 }finally{IMBUSY=false;controls.forEach(el=>el.disabled=false)}
}
