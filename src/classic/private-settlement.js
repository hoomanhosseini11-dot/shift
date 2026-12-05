// ---------- تسویهٔ شیفت‌ها در داروخانهٔ شخصی ----------
function stOpen(){const m=curM();return !!(curP()&&!curP().owner_id&&m&&!m.ended_at)}
function stList(){return S.shifts.filter(s=>s.status=='confirmed'&&s.pharmacist_id==S.me.id&&rem(s)>0).sort((a,b)=>a.shift_gdate<b.shift_gdate?-1:a.shift_gdate>b.shift_gdate?1:(a.start_time<b.start_time?-1:1))}
function stRow(){const n=stOpen()?stList().length:0;if(!n)return '';
 return `<div class="srow tap add" onclick="openSettle()"><span class="plus"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><b>انتخاب برای تسویه</b><small class="mu" style="margin-inline-start:auto">${pn(n)} شیفت</small></div>`}
function stToday(){const t=tj(),g=j2g(t[0],t[1],t[2]);return{j:`${t[0]}/${pad(t[1])}/${pad(t[2])}`,g:`${g[0]}-${pad(g[1])}-${pad(g[2])}`}}
async function stRun(items,d,note){
 const r=await sb.rpc('create_payment',{p_pharmacy:S.cur,p_pharmacist:S.me.id,p_date:d.j,p_gdate:d.g,p_items:items,p_note:note||''});
 if(r.error){fail(r.error);return false}
 let id=r.data;if(id&&typeof id=='object')id=Array.isArray(id)?(id[0]&&(id[0].id||id[0])):(id.id||id.payment_id||null);
 const q=id&&typeof id!='object'
  ?await sb.from('payments').select('id,status').eq('id',id).limit(1)
  :await sb.from('payments').select('id,status').eq('pharmacy_id',S.cur).eq('created_by',S.me.id).eq('status','pending').order('created_at',{ascending:false}).limit(1);
 const p=q.data&&q.data[0];
 if(p&&p.status=='pending'){
  const c=await sb.rpc('confirm_payment',{p_id:p.id});
  if(c.error){await sb.rpc('void_payment',{p_id:p.id,p_reason:'تأیید خودکار انجام نشد'});await loadShifts();home();
   msg('تأیید خودکار پرداخت انجام نشد. وضعیت پرداخت را در برنامه بررسی کنید. اگر مشکل ادامه داشت با پشتیبانی تماس بگیرید.',1);return false}}
 await loadShifts();
 const bad=items.filter(x=>{const s=S.shifts.find(y=>y.id==x.shift_id);return !s||bal(s).paid_confirmed<s.amount});
 if(bad.length){home();msg('پرداخت ثبت شد، اما همهٔ شیفت‌ها تسویه نشدند. صفحه را به‌روز کنید و وضعیت شیفت‌ها را بررسی کنید.',1);return false}
 return true}
function settleOne(id){const s=S.shifts.find(x=>x.id==id);if(!s)return;
 askYes('تسویهٔ شیفت',`شیفت ${jd(s.shift_date)} به مبلغ <b>${fmt(rem(s))} ${RL()}</b> با تاریخ واریز امروز تسویه شود؟`,'تسویه شد',async()=>{
  if(await stRun([{shift_id:s.id,amount:rem(s)}],stToday(),'تسویه'))quick('شیفت تسویه شد')})}
function openSettle(){S.stSel=new Set();S.stAmt='';S.stDt=null;S.stStep=1;openSheet('انتخاب برای تسویه',stStep1());stSync()}
function stGo(n){const w=$('#sh1');if(!w)return;S.stStep=n;w.querySelector('.sht').textContent=n==1?'انتخاب برای تسویه':'تأیید تسویه';
 w.querySelector('.shc').innerHTML=n==1?stStep1():stStep2();const p=w.querySelector('.shp');if(p)p.scrollTop=0;
 if(n==2&&S.stDt){const s=document.querySelectorAll('#st_d select');S.stDt.forEach((v,i)=>{if(s[i])s[i].value=v});const b=document.querySelector('#st_d .dbtn');if(b)b.textContent=dTx(S.stDt[0],S.stDt[1],S.stDt[2])}
 stSync()}
function stNext(){if(!(S.stSel&&S.stSel.size))return msg('هیچ شیفتی انتخاب نشده',1);stGo(2)}
function stBack(){const s=document.querySelectorAll('#st_d select');if(s.length==3)S.stDt=[...s].map(x=>+x.value);stGo(1)}
function stStep1(){const L=stList();
 if(!L.length)return '<p class="mu" style="margin:0 6px 14px;line-height:1.9">شیفت تأییدشدهٔ تسویه‌نشده‌ای نیست.</p>';
 return `<p class="mu" style="margin:0 6px 10px;line-height:1.9">شیفت‌هایی را که پولشان واریز شده تیک بزن، بعد «ادامه» را بزن. هر شیفت با مبلغ کامل خودش تسویه می‌شود.</p>
 <div style="margin:0 0 10px"><button type="button" id="st_all" onclick="stAll()" style="padding:5px 14px">انتخاب همه</button></div>
 <div id="st_rows">${L.map(s=>`<div class="sr stk" data-id="${s.id}" onclick="stTog('${s.id}')"><div class="stl"><i class="stc"></i><div><b>${jd(s.shift_date)}</b><small><bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> · ${fh(s.hours)}</small></div></div><div class="am"><b>${fmt(rem(s))}</b><span class="un">${RL()}</span></div></div>`).join('')}</div>
 <div class="stbar"><div class="sts" id="st_s"></div><button class="p wide" id="st_nx" onclick="stNext()">ادامه</button></div>`}
function stStep2(){const sel=S.stSel||new Set(),P=stList().filter(s=>sel.has(String(s.id))),t=P.reduce((a,s)=>a+rem(s),0),n=P.length;
 const ds=P.map(s=>s.shift_date).sort(),rng=n>1?`${jd(ds[0])} تا ${jd(ds[n-1])}`:(n?jd(ds[0]):'');
 return `<button type="button" class="stbk" onclick="stBack()"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>بازگشت و تغییر شیفت‌ها</button>
 <div class="gc" style="padding:14px 16px;margin-top:10px"><div class="mu" style="font-size:13px">جمع مبلغ تسویه</div><div style="font-size:24px;font-weight:800;margin:4px 0">${fmt(t)} <span class="mu" style="font-size:14px;font-weight:500">${RL()}</span></div><small class="mu">${pn(n)} شیفت${rng?' · '+rng:''}</small></div>
 <div class="gt">تاریخ واریز</div>
 <div class="gc" style="padding:12px 16px"><p class="mu" style="margin:0 0 10px;font-size:12.5px;line-height:1.9">تاریخی را انتخاب کن که پول به حسابت نشسته. اگر همین امروز گرفتی، همان امروز را نگه دار. این تاریخ در گزارش پرداخت‌هایت ثبت می‌شود.</p><div class="fm"><label>تاریخ واریز${dsel('st_d')}</label></div></div>
 <div class="gt">مقایسه با واریزی (اختیاری)</div>
 <div class="gc" style="padding:12px 16px"><p class="mu" style="margin:0 0 10px;font-size:12.5px;line-height:1.9">اگر مبلغ واریزشده را بزنی، با جمع بالا مقایسه می‌شود تا مطمئن شوی شیفت‌ها درست انتخاب شده‌اند. این عدد ذخیره نمی‌شود.</p><div class="fm"><label>مبلغ واریزی (${RL()})<input id="st_a" inputmode="numeric" value="${esc(S.stAmt||'')}" oninput="this.value=nm(this.value);S.stAmt=this.value;stSync()"></label></div><div id="st_s" style="margin-top:8px;line-height:1.9"></div></div>
 <div class="stbar"><button class="p wide" id="st_ok" onclick="stSave()">تسویه شد</button></div>`}
function stTog(id){id=String(id);const s=S.stSel;if(!s)return;s.has(id)?s.delete(id):s.add(id);stSync()}
function stAll(){const L=stList(),s=S.stSel;if(!s)return;if(L.length&&L.every(x=>s.has(String(x.id))))s.clear();else L.forEach(x=>s.add(String(x.id)));stSync()}
function stSync(){const L=stList(),sel=S.stSel||new Set(),P=L.filter(s=>sel.has(String(s.id))),t=P.reduce((a,s)=>a+rem(s),0),n=P.length,e=$('#st_s');
 if(S.stStep==1){
  document.querySelectorAll('#st_rows .stk').forEach(x=>x.classList.toggle('on',sel.has(x.dataset.id)));
  const ab=$('#st_all');if(ab)ab.textContent=L.length&&n==L.length?'برداشتن همه':'انتخاب همه';
  if(e)e.innerHTML=n?`انتخاب‌شده: <b>${pn(n)} شیفت</b> — جمع <b>${fmt(t)} ${RL()}</b>`:'شیفتی انتخاب نشده';
  const nx=$('#st_nx');if(nx)nx.disabled=!n;return}
 let h='';const a=$('#st_a');
 if(a&&a.value&&n){const d=nI(a.value)-t;h=Math.abs(d)<K()?`<span style="color:var(--ok)">با جمع شیفت‌ها برابر است</span>`:`<span style="color:var(--wa)">اختلاف با جمع شیفت‌ها: ${fmt(Math.abs(d))} ${RL()} (واریزی ${d>0?'بیشتر':'کمتر'} است)</span>`}
 if(e)e.innerHTML=h}
async function stSave(){const b=$('#st_ok');if(!b||b.disabled)return;const L=stList().filter(s=>(S.stSel||new Set()).has(String(s.id)));
 if(!L.length)return msg('هیچ شیفتی انتخاب نشده',1);
 b.disabled=true;
 const ok=await stRun(L.map(s=>({shift_id:s.id,amount:rem(s)})),rd('st_d'),'تسویه');
 if(ok)quick(`${pn(L.length)} شیفت تسویه شد`);else b.disabled=false}

