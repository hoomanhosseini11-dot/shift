function accEdit(on,keep){const p=$('#d_ph');if(!p)return;if(!on&&!keep)p.value=p.dataset.o||'';if(!on&&keep){const v=fa(p.value).replace(/[\s-]/g,'');if(v&&!/^09\d{9}$/.test(v))return;p.dataset.o=v;$('#ac_ph').innerHTML='<bdi dir="ltr" class="latin">'+(v||'—')+'</bdi>'}$('#ac_v').hidden=!!on;$('#ac_f').hidden=!on;if(on)p.focus()}
const bkG=s=>fa(s||'').replace(/(.{4})/g,'$1 ').trim(),cpx=v=>{try{navigator.clipboard.writeText(v).then(()=>msg('کپی شد'))}catch(e){msg('کپی نشد',1)}};
function bkTxt(d){return ['نام بانک: '+(d.bank_name||'-'),'صاحب حساب: '+(d.account_holder||'-'),'شماره کارت: '+fa(d.card_number||'-'),'شماره شبا: '+fa(d.sheba||'-')].join('\n')}
function bkShare(){const x=bkTxt(S.det||{});if(navigator.share)navigator.share({text:x}).catch(()=>{});else cpx(x)}
function bkEdit(on){$('#bk_v').hidden=!!on;$('#bk_f').hidden=!on}
function bkCard(dt){const has=dt.bank_name||dt.account_holder||dt.card_number||dt.sheba,row=(k,v)=>`<div class="srow"><span class="k">${k}</span><b class="v" dir="auto" style="text-align:left">${v||'—'}</b></div>`;
 return `<div id="bk_v" ${has?'':'hidden'}><div class="gc">${row('نام بانک',esc(dt.bank_name))}${row('دارنده حساب',esc(dt.account_holder))}${row('شماره کارت',dt.card_number?`<bdi dir="ltr" class="latin">${bkG(dt.card_number)}</bdi>`:'')}${row('شماره شبا',dt.sheba?`<bdi dir="ltr" class="latin">${bkG(dt.sheba)}</bdi>`:'')}</div><div class="wl-r" style="margin-top:10px"><button class="bigp wl-s" onclick="bkShare()">ارسال</button><button class="p bigp" onclick="bkEdit(1)">ویرایش</button></div></div>
 <div id="bk_f" ${has?'hidden':''}><p class="mu" style="margin:0 4px 10px">این اطلاعات زیر گزارش PDF شما چاپ می‌شود تا مؤسس برای پرداخت از آن استفاده کند. فقط خودتان آن را ویرایش می‌کنید.</p><div class="fm"><label>نام بانک<input id="d_bk" value="${esc(dt.bank_name||'')}"></label><label>نام صاحب حساب<input id="d_ho" value="${esc(dt.account_holder||'')}"></label><label>شماره کارت (۱۶ رقم)<input id="d_cd" type="tel" inputmode="numeric" dir="ltr" maxlength="25" value="${esc(fa(dt.card_number||''))}"></label><label>شماره شبا (IR و ۲۴ رقم)<input id="d_sh" dir="ltr" maxlength="30" placeholder="IR..." value="${esc(fa(dt.sheba||''))}"></label></div><div class="wl-r" style="margin-top:10px"><button class="p bigp" onclick="saveDet()">ذخیره</button>${has?'<button class="bigp wl-s" onclick="bkEdit(0)">انصراف</button>':''}</div></div>`}
function pwOpen(){S._pwc='';openSheet('تغییر رمز عبور',`<div class="gc">${pwRow('pf_c','رمز فعلی','current-password')}</div><button class="p bigp" onclick="pwVerify()">ادامه</button><p style="text-align:center;margin-top:14px"><a href="#" onclick="msg('بازیابی رمز با پیامک به‌زودی فعال می‌شود');return false">رمز را فراموش کرده‌اید؟</a></p>`,2)}
async function pwVerify(){const c=$('#pf_c').value;if(!c)return msg('رمز فعلی را وارد کنید',1);const a=await sb.auth.signInWithPassword({email:S.email,password:c});if(a.error)return msg('رمز فعلی اشتباه است',1);S._pwc=c;
 $('#sh2 .shc').innerHTML=`<div class="gc">${pwRow('pf_p','رمز جدید','new-password')}${pwRow('pf_p2','تکرار رمز جدید','new-password')}</div><p class="mu hint" style="margin:8px 4px">رمز جدید حداقل ۸ کاراکتر باشد.</p><button class="p bigp" onclick="pwSave()">ذخیره رمز</button>`}
async function pwSave(){const v=$('#pf_p').value,w=$('#pf_p2').value;if(v.length<8)return msg('رمز جدید حداقل ۸ کاراکتر باشد',1);if(v!==w)return msg('تکرار رمز جدید با رمز جدید یکی نیست',1);
 const a=await sb.auth.signInWithPassword({email:S.email,password:S._pwc});if(a.error)return msg('رمز فعلی اشتباه است',1);const r=await sb.auth.updateUser({password:v});if(r.error)return fail(r.error);S._pwc='';closeSheet(2);msg('رمز عبور تغییر کرد')}
async function chPw(){const c=$('#pf_c').value,v=$('#pf_p').value,w=$('#pf_p2').value;if(!c)return msg('رمز فعلی را وارد کنید',1);if(v.length<8)return msg('رمز جدید حداقل ۸ کاراکتر باشد',1);if(v!==w)return msg('تکرار رمز جدید با رمز جدید یکی نیست',1);
 const a=await sb.auth.signInWithPassword({email:S.email,password:c});if(a.error)return msg('رمز فعلی اشتباه است',1);
 const r=await sb.auth.updateUser({password:v});if(r.error)return fail(r.error);['pf_c','pf_p','pf_p2'].forEach(i=>$('#'+i).value='');msg('رمز عبور تغییر کرد')}
const EYE='<button type="button" class="eye" onclick="tp(this)" aria-label="نمایش رمز"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button>';
const pwRow=(id,k,ac)=>`<div class="srow"><span class="k">${k}</span><input id="${id}" type="password" dir="ltr" autocomplete="${ac}">${EYE}</div>`;
const PT={acc:'اطلاعات شخصی',bank:'اطلاعات پرداخت',ph:'داروخانه‌های من',hrs:'ساعت کارکرد',sec:'امنیت',co:'همکاری‌ها',dsp:'نمایش',upd:'به‌روزرسانی',nt:'اعلان‌ها',hlp:'راهنمای برنامه',faq:'سؤالات متداول',sup:'پشتیبانی'},APPV='2.8.134';
const ciOn=()=>{try{return localStorage.getItem('ci_on')=='1'}catch(e){return false}};
function ciTog(){try{localStorage.setItem('ci_on',ciOn()?'0':'1')}catch(e){}home()}
function pfHead(){const me=S.me,isPh=me.role=='pharmacist',em=S.email||'',un=S.me.username||(em.endsWith('@'+UDOM)?em.slice(0,-(UDOM.length+1)):em);
 return `<div class="pfx" id="pfx"><div class="pfx-bg"></div><div class="pfx-tx" id="pftx"><b>${esc(me.full_name)}</b><small>${un?`<bdi dir="ltr" class="latin">@${esc(un)}</bdi> · `:''}${isPh?'مسئول فنی':'مؤسس'}</small></div><div class="pfx-bar" id="pfbar"><button type="button" class="pfx-b" onclick="pfBack()" aria-label="بازگشت">→</button><span class="pfx-t" id="pftt">پروفایل</span><button type="button" class="pfx-b" onclick="refreshAll()" aria-label="به‌روزرسانی">↻</button></div><button type="button" class="pfx-av" id="pfav" onclick="openProfileAvatar()" aria-label="تغییر عکس پروفایل">${avatarMarkup()}<span class="avatar-edit-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14 5 5 5M4 20l4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20z"/></svg></span></button></div>`}
const pfSheet=b=>`<div class="pfs-sp"></div><div class="pfs" id="pfs"><div class="pfs-hd"><i class="pfs-h"></i></div>${b}</div>`;
let _pfF=null,profileNoticeObserver=null;
function updateProfileNoticeLayout(){
 const root=document.documentElement,staging=document.getElementById('staging-status'),notice=document.getElementById('connection-status');
 const height=el=>el&&!el.hidden?el.getBoundingClientRect().height:0;
 root.style.setProperty('--profile-staging-height',height(staging)+'px');
 root.style.setProperty('--profile-notice-offset',(height(staging)+height(notice))+'px');
 if(!profileNoticeObserver&&typeof ResizeObserver!=='undefined'){
  profileNoticeObserver=new ResizeObserver(updateProfileNoticeLayout);
  for(const el of [staging,notice])if(el)profileNoticeObserver.observe(el);
 }
}
function pfFx(){
 updateProfileNoticeLayout();
 if(_pfF){removeEventListener('scroll',_pfF);removeEventListener('resize',_pfF);_pfF=null}
 const av=$('#pfav'),tx=$('#pftx'),tt=$('#pftt'),root=document.documentElement,mq=matchMedia('(min-width:900px)');
 if(!av||!tx||!tt){if(window._pfm){window._pfm=0;applyLook()}return}
 const cs=getComputedStyle(root).getPropertyValue('--pr').trim(),m=/^#([0-9a-f]{6})$/i.exec(cs);
 let c=m?[0,2,4].map(i=>parseInt(m[1].substr(i,2),16)):[11,110,102];
 if(isDark())c=c.map((v,i)=>Math.round(v*.82+[11,18,19][i]*.18));
 const lm=q=>{const l=q.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*l[0]+.7152*l[1]+.0722*l[2]};for(let n=0;n<14&&1.05/(lm(c)+.05)<4;n++)c=c.map(v=>Math.round(v*.92));
 const L=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)}),lum=.2126*L[0]+.7152*L[1]+.0722*L[2],
  hx='#'+c.map(v=>v.toString(16).padStart(2,'0')).join('');
 root.style.setProperty('--pfx-bg',hx);root.style.setProperty('--pfx-fg','#fff');
 const mt=document.querySelector('meta[name=theme-color]');if(mt&&!mq.matches){mt.content=hx;window._pfm=1}
 if(CSS.supports('animation-timeline','scroll()'))return;
 const D=216,A0=100,f=()=>{
  if(mq.matches){av.style.transform=tx.style.opacity=tx.style.transform=tt.style.opacity='';return}
  const s=Math.max(0,window.scrollY||0),vw=root.clientWidth,e=Math.min(1,Math.max(0,(s-A0)/(D-A0))),k=1-(1-40/84)*e;
  av.style.transform=`translate(${(vw/2-86)*e}px,${-78*e}px) scale(${k})`;
  tx.style.opacity=Math.max(0,1-s/50);tx.style.transform=`translateY(${-s*.3}px)`;tt.style.opacity=Math.max(0,1-s/50)};
 _pfF=f;addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
function pfBack(){if(S.pfp=='nt'){S.pfp=null;S.pg='home'}else if(S.pfp)S.pfp=null;else S.pg='home';home();window.scrollTo(0,0)}
function pfGo(k){S.pfp=k;home();window.scrollTo(0,0)}
function reloadApp(){location.href=location.pathname+'?v='+Date.now()}
const menuRowContent=(ic,t,s)=>`<div class="ic"><svg viewBox="0 0 24 24">${IC[ic]}</svg></div><div class="tx"><b>${t}</b>${s?`<small>${s}</small>`:''}</div><span class="chv"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></span>`;
const mrow=(ic,t,s,on,cls)=>`<div class="mr ${cls||''}" onclick="${on}">${menuRowContent(ic,t,s)}</div>`;

async function loadDet(){
 const state=S,uid=state.me.id,request=state.detailRequest=(state.detailRequest||0)+1;
 const read=f=>readWithSession(f,uid).catch(error=>({error}));
 const [r,c]=await Promise.all([
  read(()=>sb.from('member_details').select('*')),
  read(()=>sb.from('user_contact').select('phone,province').eq('user_id',uid).maybeSingle())
 ]);
 if(state!==S||S.me?.id!==uid||request!==S.detailRequest)return false;
 const same=S.detailsUid===uid;
 S.detailsUid=uid;
 S.detailFailed=!!r.error||!Array.isArray(r.data);
 S.contactFailed=!!c.error;
 // Keep only this account's own last known data on a failed read.
 if(S.detailFailed){S.det=same?S.det||{}:{};S.dets={[uid]:S.det};}
 else{S.dets=Object.fromEntries(r.data.map(row=>[row.user_id,row]));S.det=S.dets[uid]||{};}
 S.contact=c.error?(same?S.contact||{}:{}):c.data||{};
 return !S.detailFailed&&!S.contactFailed;
}
async function reloadDetails(){
 const state=S,k=S.pfp;
 await loadDet();
 if(S===state&&S.pfp===k)home();
}
function slide(el,show){if(!el)return;clearTimeout(el._st);const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,T='.3s cubic-bezier(.2,.9,.25,1)',P=['marginTop','marginBottom','paddingTop','paddingBottom'],pc=getComputedStyle(el.parentNode),gp=(/flex/.test(pc.display)&&/^column/.test(pc.flexDirection))?(parseFloat(pc.rowGap)||0):0;
 if(show){if(!el.hidden&&!el._cl)return;el._cl=0;el.style.cssText='';el.hidden=false;if(rm)return;const cs=getComputedStyle(el),tg={};P.forEach(k=>tg[k]=cs[k]);const h=el.scrollHeight;
  el.style.overflow='hidden';el.style.height='0px';el.style.opacity='0';P.forEach(k=>el.style[k]=(k=='marginTop'?-gp:0)+'px');el.offsetHeight;
  el.style.transition=`height ${T},opacity .25s,margin ${T},padding ${T}`;el.style.height=h+'px';el.style.opacity='1';P.forEach(k=>el.style[k]=tg[k]);
  el._st=setTimeout(()=>{el.style.cssText=''},340)}
 else{if(el.hidden)return;if(rm){el.hidden=true;return}el._cl=1;
  el.style.overflow='hidden';el.style.height=el.offsetHeight+'px';el.offsetHeight;
  el.style.transition=`height ${T},opacity .25s,margin ${T},padding ${T}`;el.style.height='0px';el.style.opacity='0';P.forEach(k=>el.style[k]=(k=='marginTop'?-gp:0)+'px');
  el._st=setTimeout(()=>{el.hidden=true;el._cl=0;el.style.cssText=''},340)}}
function segSet(el,i){if(!el)return;el.querySelectorAll('button').forEach((b,k)=>b.classList.toggle('on',k==i));segPlace(el)}
const segHtml=(id,o,cur,fn,cls)=>`<div class="${cls||'pl'} seg np" id="${id}" style="--n:${o.length}"><i class="ind"></i>${o.map(x=>`<button class="${x[0]==cur?'on':''}" onclick="${fn}('${x[0]}')">${x[1]}</button>`).join('')}</div>`;
function auGo(v){if(v=='signup')return startSU();if(S.tab==v)return;segSet($('#seg_au'),v=='login'?0:1);S.tab=v;authApply()}
function ftGo(v){S.ft=v;segSet($('#seg_ft'),finTabs().findIndex(x=>x[0]==v));$('#ft_c').innerHTML=finBody()}
function shFil(v){S.sf=v;S.shO={};const label=$('#shift-filter-value');if(label){label.textContent=sfl.find(f=>f[0]===v)?.[1]||'همه';label.dataset.status=v;}$('#sl_rows').innerHTML=shRows()}
function cpv(b,v){const t=b?.textContent,ok=()=>{if(!b)return msg('کپی شد ✓');b.textContent='کپی شد ✓';setTimeout(()=>{b.textContent=t},1500)},fb=()=>{const x=document.createElement('textarea');x.value=v;document.body.appendChild(x);x.select();try{if(document.execCommand('copy'))ok();else msg('کپی نشد',1)}catch(e){msg('کپی نشد',1)}x.remove()};try{navigator.clipboard.writeText(v).then(ok,fb)}catch(e){fb()}}
function payBtns(uid){const m=(S.dets||{})[uid];if(!m||uid==S.me.id)return'';const b=[];if(m.card_number)b.push(`<button onclick="cpv(this,'${fa(m.card_number)}')">کپی کارت</button>`);if(m.sheba)b.push(`<button onclick="cpv(this,'${fa(m.sheba)}')">کپی شبا</button>`);if(m.phone)b.push(`<button onclick="cpv(this,'${fa(m.phone)}')">کپی موبایل</button>`);
 const who=[m.bank_name,m.account_holder].filter(Boolean).map(esc).join(' · ');return b.length||who?`${who?`<small>${who}</small>`:''}${b.length?`<div class="pb">${b.join('')}</div>`:''}`:''}
function payMeta(uid){const m=(S.dets||{})[uid||S.me.id]||{},o=[];if(m.phone)o.push(['شماره موبایل',m.phone,'l']);if(m.bank_name||m.account_holder)o.push(['بانک / صاحب حساب',[m.bank_name,m.account_holder].filter(Boolean).join(' — ')]);if(m.card_number)o.push(['شماره کارت',m.card_number,'w']);if(m.sheba)o.push(['شماره شبا',m.sheba,'w']);return o}
async function saveDet(){
 const state=S,uid=S.me.id;
 if(S.detailFailed||S.contactFailed||S.detailsUid!==uid)return msg('ابتدا اطلاعات حساب را دوباره دریافت کنید.',1);
 const g=(id,k)=>$(id)?$(id).value:((S.det||{})[k]||''),cl=s=>fa(String(s||'')).replace(/[\s-]/g,''),tx=s=>String(s||'').trim().replace(/[<>&"']/g,''),
 ph=cl($('#d_ph')?$('#d_ph').value:((S.det||{}).phone||S.contact?.phone||'')),cd=cl(g('#d_cd','card_number')),sh=cl(g('#d_sh','sheba')).toUpperCase(),bk=tx(g('#d_bk','bank_name')),ho=tx(g('#d_ho','account_holder'));
 if(ph&&!/^09\d{9}$/.test(ph))return msg('شماره موبایل باید ۱۱ رقم و با ۰۹ شروع شود',1);
 if(cd&&!/^\d{16}$/.test(cd))return msg('شماره کارت باید ۱۶ رقم باشد',1);
 if(sh&&!/^IR\d{24}$/.test(sh))return msg('شماره شبا باید با IR شروع شود و ۲۴ رقم داشته باشد',1);
 if(state.savingDetails)return;
 state.savingDetails=true;
 try{
  const r=await sb.rpc('save_my_details',{p_phone:ph,p_bank:bk,p_holder:ho,p_card:cd,p_sheba:sh});
  if(state!==S||uid!==S.me?.id)return;
  if(r.error)return fail(r.error);
  const loaded=await loadDet();
  if(state!==S||uid!==S.me?.id)return;
  const d=S.det||{};
  if(!loaded||Object.entries({card_number:cd,sheba:sh,phone:ph,bank_name:bk,account_holder:ho}).some(([key,v])=>(d[key]||'')!==v)){
   home();return msg('درخواست ارسال شد. برای اطمینان از ذخیره، اطلاعات حساب را دوباره بررسی کنید.',1);
  }
  S.pfp=null;home();msg('ذخیره شد ✓');
 }catch{if(S===state)msg('نتیجهٔ ذخیره مشخص نیست. اطلاعات حساب را دوباره بررسی کنید.',1)}
 finally{state.savingDetails=false}
}
function pharmacyList(){
 const tab=S.phTab||'active',key='archived-pharmacies-seen:'+S.me.id;
 let seen=[];
 try{seen=JSON.parse(lsGet(key)||'[]')}catch(e){}
 const ended=S.ms.filter(m=>m.ended_at),unread=ended.filter(m=>!seen.includes(m.id)).length;
 const tabs=segHtml('seg_ph_list',[['active','فعال'],['arch','غیرفعال'+bdg(unread)]],tab,'setPhTab');
 return tabs+`<div id="ph_list_rows" class="gc ph-list">${pharmacyRows(tab)}</div>`;
}
function pharmacyRows(tab){
 const rows=S.ms.filter(m=>Boolean(m.ended_at)===(tab==='arch')).map(m=>{
  const p=m.pharmacies,id=esc(m.pharmacy_id);
  const detail=[p.owner_id?'با مؤسس':'شخصی',p.city,p.hourly_rate?'نرخ ساعتی '+fmt(p.hourly_rate):'']
   .filter(Boolean).map(esc);
  if(m.ended_at)detail.push((p.owner_id?'پایان‌یافته':'بایگانی')+' '+fd(m.ended_at));
  const label=`<span class="ph-row-text"><span class="ph-row-title"><b>${esc(p.name)}</b>${m.ended_at?'':'<span class="b confirmed">فعال</span>'}</span><small class="mu">${detail.join(' · ')}</small></span>`;
  const color=`style="background:${phCol(id)}"`;
  if(m.ended_at)return `<div class="srow"><button type="button" class="ph-row-main tap" onclick="openPhHistory('${id}')" aria-label="مشاهدهٔ سوابق ${esc(p.name)}"><span class="ph-row-info"><i class="ph-row-dot" ${color}></i>${label}</span>${CHV}</button></div>`;
  const note=`<button type="button" class="chipb" onclick="openPrivateNote('${id}')">یادداشت</button>`;
  const edit=canEditPh(p)?`<button type="button" class="chipb ph-row-edit" onclick="editPh('${id}')">ویرایش</button>`:'';
  return `<div class="srow ph-active-card"><button type="button" class="pcd ph-color" onclick="openPhColor('${id}')" aria-label="رنگ ${esc(p.name)}"><i ${color}></i></button><div class="ph-row-main">${label}</div><div class="ph-card-actions">${note}${edit}</div></div>`;
 }).join('');
 return rows||`<p class="mu" style="padding:14px 0;margin:0">داروخانهٔ ${tab==='arch'?'غیرفعال':'فعالی'} برای نمایش نیست.</p>`;
}
function setPhTab(tab){
 S.phTab=tab;
 const control=$('#seg_ph_list'),rows=$('#ph_list_rows');
 if(tab==='arch'){
  lsSet('archived-pharmacies-seen:'+S.me.id,JSON.stringify(S.ms.filter(m=>m.ended_at).map(m=>m.id)));
  control?.querySelector('.bdg')?.remove();
 }
 segSet(control,tab==='arch'?1:0);
 if(rows)rows.innerHTML=pharmacyRows(tab);
}
const historyTabs=[['summary','خلاصه'],['shifts','شیفت‌ها'],['payments','دریافتی‌ها']];
async function openPhHistory(id){
 const membership=S.ms.find(m=>m.pharmacy_id===id&&m.ended_at);
 if(!membership)return;
 const userId=S.me.id;
 const sheet=openSheet('سوابق '+esc(membership.pharmacies.name),
  '<div class="card mu" id="ph_history">در حال بارگذاری سوابق…</div>');
 sheet.classList.add('ph-history-sheet');
 try{
  const [shifts,balances,payments]=await Promise.all([
   fetchAll(()=>sb.from('shifts').select('*').eq('pharmacy_id',id).order('shift_gdate',{ascending:false}).order('start_time',{ascending:false}).order('id')),
   fetchAll(()=>sb.from('shift_balances').select('*').eq('pharmacy_id',id).order('shift_id')),
   fetchAll(()=>sb.from('payments').select('*').eq('pharmacy_id',id).order('paid_date',{ascending:false}).order('created_at',{ascending:false}).order('id'))
  ]);
  if(!sheet.isConnected||S.me?.id!==userId)return;
  if(shifts.error||balances.error||payments.error)throw new Error('history');
  const panel=sheet.querySelector('#ph_history');
  panel.className='';
  panel.history={
   pharmacy:membership.pharmacies,
   shifts:shifts.data.filter(s=>s.pharmacist_id===userId&&s.status!=='planned'),
   balances:new Map(balances.data.map(b=>[b.shift_id,+b.paid_confirmed||0])),
   payments:payments.data.filter(p=>p.pharmacist_id===userId)
  };
  panel.innerHTML='<div class="card mu">سوابق داروخانه · فقط برای مشاهده</div>'+
   segHtml('seg_ph_history',historyTabs,'summary','setPhHistoryTab')+
   '<div id="ph_history_rows"></div>';
  setPhHistoryTab('summary');
 }catch(e){
  if(sheet.isConnected&&S.me?.id===userId)sheet.querySelector('#ph_history').textContent='بارگذاری سوابق انجام نشد. دوباره تلاش کنید.';
 }
}
const monthChevron='<svg class="chv" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
function monthHeader(key,count,label,total,open,action,extra=''){
 const [year,month]=key.split('/');
 return `<button type="button" class="mh mt month-toggle" aria-expanded="${open}" onclick="${action}"><span class="mn">${monthChevron}<span>${MN[+month-1]} ${pn(year)}</span><small class="mc">${pn(count)} ${label}</small>${extra}</span><span class="month-total">${total}</span></button>`;
}
function historyMonths(rows,date,render,empty,label,included){
 const months=new Map();
 for(const row of rows){
  const key=date(row).slice(0,7);
  if(!months.has(key))months.set(key,[]);
  months.get(key).push(row);
 }
 return [...months.entries()].sort(([a],[b])=>b.localeCompare(a)).map(([key,group])=>{
  const amount=group.filter(included).reduce((sum,row)=>sum+(+row.amount||0),0);
  const head=monthHeader(key,group.length,label,`جمع: ${fmt(amount)} ${RL()}`,false,'toggleMonth(this)');
  return `<div class="smo">${head}<div class="cw" inert><div class="mb">${group.map(render).join('')}</div></div></div>`;
 }).join('')||`<div class="card mu">${empty}</div>`;
}
function toggleMonth(button){
 const open=button.parentElement.classList.toggle('open');
 button.setAttribute('aria-expanded',String(open));
 const rows=button.nextElementSibling;
 rows.inert=!open;
 rows.classList.toggle('open',open);
 return open;
}
function setPhHistoryTab(tab){
 const panel=$('#ph_history');
 if(!panel?.history)return;
 const h=panel.history;
 segSet($('#seg_ph_history'),historyTabs.findIndex(t=>t[0]===tab));
 const confirmed=h.shifts.filter(s=>s.status==='confirmed');
 const received=h.payments.filter(p=>p.status==='confirmed').reduce((sum,p)=>sum+(+p.amount||0),0);
 const content=$('#ph_history_rows');
 if(tab==='summary'){
  content.innerHTML=`<div class="kps">${tile('کارکرد تأییدشده',fhT(confirmed.reduce((sum,s)=>sum+(+s.hours||0),0)),pn(confirmed.length)+' شیفت')}${tile('دریافتی تأییدشده',fmt(received),RL())}</div>`;
 }else if(tab==='shifts'){
  content.innerHTML=historyMonths(h.shifts,s=>s.shift_date,s=>{
   const paid=h.balances.get(s.id)||0;
   const settled=s.status==='confirmed'&&paid>=s.amount;
   const state=settled?'s':s.status==='confirmed'?'c':s.status==='pending'?'p':'x';
   return `<div class="sr swr"><div><b>${jd(s.shift_date)}</b><small><bdi dir="ltr">${esc(s.start_time)}–${esc(s.end_time)}</bdi> · ${fh(s.hours)}</small>${s.substitute_name?`<small>جایگزین: ${esc(s.substitute_name)}</small>`:''}${h.pharmacy.owner_id&&s.status==='confirmed'?`<small>پرداخت تأییدشده: <bdi>${fmt(paid)} ${RL()}</bdi></small>`:''}${[s.note,s.reject_reason,s.void_reason].filter(Boolean).map(n=>`<small>${esc(n)}</small>`).join('')}</div><div class="am"><b>${fmt(s.amount)}</b><span class="un">${RL()}</span><span class="st ${state}" style="display:block">${settled?'تسویه‌شده':ST[s.status]||'—'}</span></div></div>`;
  },'شیفتی برای نمایش نیست.','شیفت',s=>s.status!=='rejected'&&s.status!=='voided');
 }else{
  const label=h.pharmacy.owner_id===S.me.id?'پرداخت':'دریافتی';
  content.innerHTML=historyMonths(h.payments,p=>p.paid_date,p=>payRow(p,1,h.pharmacy,true),label+' برای نمایش نیست.',label,p=>p.status==='confirmed');
 }
}
function securityView(){const googleOrigin=S.prov==='google';const validEmail=validSignupEmail(S.email||'')&&!S.email.endsWith('@'+UDOM);return `<div class="security-view"><div class="sec">روش‌های ورود به حساب</div>${googleAccountCard()}<div class="card security-card"><div class="security-head"><span class="security-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/></svg></span><b>رمز عبور</b><span class="security-status">${googleOrigin?'از طریق ایمیل':'ورود با رمز'}</span></div><p class="mu">${googleOrigin?'برای تعیین یا تغییر رمز عبور، ابتدا ایمیل حساب را تأیید کنید.':'برای تغییر رمز عبور، رمز فعلی خود را وارد کنید.'}</p>${googleOrigin?(validEmail?'<button class="security-action" onclick="securityPasswordRecovery()">تعیین یا تغییر رمز عبور</button>':''):'<button class="security-action" onclick="pwOpen()">تغییر رمز عبور</button>'}</div><div class="sec">مدیریت حساب</div><div class="mg">${mrow('logout','خروج از حساب کاربری','','askLogout()','red')}</div></div>`;}
function securityPasswordRecovery(){const email=S.email||'';if(!validSignupEmail(email)||email.endsWith('@'+UDOM))return;openSheet('تأیید ایمیل',`<p class="mu security-confirm-text">برای تعیین رمز عبور، کد تأیید به ایمیل حساب شما ارسال می‌شود.</p><div class="security-email latin" dir="ltr">${esc(email)}</div><div class="security-confirm-actions"><button type="button" onclick="closeSheet(3)">انصراف</button><button type="button" class="p" id="security_send_code">ارسال کد</button></div>`,3);$('#security_send_code').onclick=async()=>{const b=$('#security_send_code');if(b.disabled)return;b.disabled=true;try{securityRecovery=true;await requestRecovery(email);if(recoveryEmail===email)closeSheet(3,true);else securityRecovery=false}finally{b.disabled=false}};}
function pfCard(){const me=S.me,dt=S.det||{},k=S.pfp,isPh=me.role=='pharmacist',em=S.email||'',un=S.me.username||(em.endsWith('@'+UDOM)?em.slice(0,-(UDOM.length+1)):em),np=S.ms.length;
 if(['acc','bank'].includes(k)&&(S.detailFailed||S.contactFailed)){
  return '<div class="gc"><p>اطلاعات حساب کامل دریافت نشد. برای جلوگیری از تغییر ناخواسته، ویرایش موقتاً بسته است.</p><button class="p wide" onclick="reloadDetails()">دریافت دوباره</button></div>';
 }
 if(k=='acc'){const ph=dt.phone||S.contact?.phone||'',row=(k,v)=>`<div class="srow"><span class="k">${k}</span><b class="v" dir="auto" style="text-align:left">${v||'—'}</b></div>`;return `<div id="ac_v"><div class="gc">${row('نام',esc(me.full_name))}${row('نام کاربری',`<bdi dir="ltr" class="latin">${esc(un)}</bdi>`)}${row('ایمیل',(S.email&&!S.email.endsWith('@'+UDOM))?`<bdi dir="ltr" class="latin">${esc(S.email)}</bdi>`:'')}${row('استان',esc(S.contact?.province||''))}${row('نقش',(isPh?'مسئول فنی':'مؤسس'))}<div class="srow"><span class="k">شماره موبایل</span><b class="v" id="ac_ph" style="text-align:left"><bdi dir="ltr" class="latin">${esc(ph)||'—'}</bdi></b></div></div><div class="wl-r" style="margin-top:10px"><button class="p bigp" onclick="accEdit(1)">ویرایش</button></div></div><div id="ac_f" hidden><p class="mu" style="margin:0 4px 10px">فقط شمارهٔ موبایل قابل ویرایش است.</p><div class="fm"><label>شماره موبایل<input id="d_ph" type="tel" inputmode="numeric" dir="ltr" placeholder="09123456789" value="${esc(ph)}" data-o="${esc(ph)}"></label></div><div class="wl-r" style="margin-top:10px"><button class="p bigp" onclick="saveDet()">ذخیره</button><button class="bigp wl-s" onclick="accEdit(0)">انصراف</button></div></div>`}
 if(k=='bank')return bkCard(dt);
 if(k=='ph')return `<div class="settings-pharmacies"><div class="gc np settings-pharmacy-actions"><div class="srow tap add" onclick="openNewPh()"><span class="plus">+</span><b>افزودن داروخانه</b></div><div class="srow tap add" onclick="openJoin()"><span class="plus">+</span><b>پیوستن با کد دعوت</b></div></div>
 ${pharmacyList()}</div>`;
 if(k=='co')return curP()?coopCard():'<div class="card mu">همکاری فعالی برای نمایش نیست.</div>';if(k=='nt')return ntCard();if(k=='faq')return faqCard();if(k=='sup')return supCard();if(k=='hlp')return hlpCard();
 if(k=='hrs')return hrsCard();
 if(k=='sec')return securityView();
 if(k=='dsp'){const th=lsGet('theme')||'auto',ac=lsGet('accent')||'teal',dk=isDark();return `<div class="settings-display"><div class="card"><div class="ml">حالت نمایش</div>${segHtml('seg_th',[['auto','خودکار'],['light','روز'],['dark','شب'],['navy','دارک بلو']],th,'setTheme')}<p class="mu" style="margin:8px 0 0;font-size:12px">«خودکار» از تنظیم گوشی پیروی می‌کند.</p></div><div class="card"><div class="fb" style="justify-content:space-between;flex-wrap:nowrap;cursor:pointer" onclick="bgTog(this)"><div><b>پس‌زمینه طرح‌دار</b><div class="mu" style="font-size:12px">طرح‌های دارویی هم‌رنگ تم برنامه</div></div><span class="tg ${lsGet('bgp')!='0'?'on':''}"><i></i></span></div></div><div class="card"><div class="ml">رنگ برنامه</div><div class="sw">${Object.entries(ACC).map(([id,a])=>`<button class="swb ${ac==id?'on':''}" data-id="${id}" style="background:${dk?a[2]:a[1]}" onclick="setAcc('${id}')" aria-label="${a[0]}">${ac==id?'✓':''}</button>`).join('')}</div></div><div class="card"><div class="fb"><div class="mu">واحد نمایش و ورود مبالغ ${unitSel()}</div></div></div></div>`}
 if(k=='upd')return `<div class="card settings-update"><div class="ml">نسخه‌ی برنامه</div><p class="latin" dir="ltr" style="font-size:18px;font-weight:800;margin:6px 0 4px;text-align:right">${APPV}</p>${S.upd?`<p class="mu" style="margin:0 0 12px">آخرین به‌روزرسانی داده‌ها: ${S.upd.toLocaleTimeString('fa-IR',{hour12:false})}</p>`:''}<button class="p" onclick="reloadApp()">بارگذاری مجدد برنامه</button></div>`;
 const sec=t=>`<div class="sec">${t}</div>`,ci=np?`<div class="mr" onclick="ciTog()"><div class="ic"><svg viewBox="0 0 24 24">${IC.clock}</svg></div><div class="tx"><b>ورود و خروج جایگزین</b><small>نمایش کارت «الان در داروخانه» در خانه</small></div><span class="tg ${ciOn()?'on':''}"><i></i></span></div>`:'';
 return `${sec('حساب')}<div class="mg">${mrow('user','اطلاعات شخصی','نام، نام کاربری و شماره تلفن',"pfGo('acc')")}${isPh?mrow('bank','اطلاعات پرداخت','کارت و شبا برای چاپ روی گزارش',"pfGo('bank')"):''}${mrow('store','داروخانه‌های من',`${pn(np)} داروخانه`,"pfGo('ph')")}${curP()?mrow('users','همکاری‌ها','دعوت، ویرایش و فهرست همکاران',"pfGo('co')"):''}${isPh?mrow('clock','ساعت کارکرد','جمع ساعت‌های تأییدشده',"pfGo('hrs')"):''}${mrow('shield','امنیت','رمز عبور و خروج از حساب',"pfGo('sec')")}</div>${sec('تنظیمات')}<div class="mg">${mrow('sun','نمایش','حالت روز و شب، رنگ برنامه و واحد مبلغ',"pfGo('dsp')")}${ci}${pushRow()}${pushDetailsRow()}</div>${sec('راهنما و پشتیبانی')}<div class="mg">${mrow('book','راهنمای برنامه','توضیح هر بخش',"pfGo('hlp')")}${mrow('help','سؤالات متداول','پاسخ پرسش‌های رایج',"pfGo('faq')")}${mrow('chat','پشتیبانی','ارتباط و گزارش مشکل',"pfGo('sup')")}${mrow('rocket','به‌روزرسانی',`<bdi class="latin" dir="ltr">${APPV}</bdi>`,"pfGo('upd')")}</div>${legalLinks()}<p class="mu" style="text-align:center;margin:18px 0 4px;font-size:12px">فارماشیفت · <bdi class="latin" dir="ltr">${APPV}</bdi></p>`}
function cpCode(b,c){const t=b.textContent,ok=()=>{msg('کد دعوت کپی شد ✓');b.textContent='کپی شد ✓';setTimeout(()=>{b.textContent=t},1600)},
 fb=()=>{const x=document.createElement('textarea');x.value=c;document.body.appendChild(x);x.select();try{if(document.execCommand('copy'))ok();else msg('کپی نشد؛ کد را دستی انتخاب کنید',1)}catch(e){msg('کپی نشد؛ کد را دستی انتخاب کنید',1)}x.remove()};
 try{navigator.clipboard.writeText(c).then(ok,fb)}catch(e){fb()}}

