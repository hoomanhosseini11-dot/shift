// ---------- round 2: toggle, profile + payment sheets ----------
function subTg(){const b=$('#t_sub'),on=!b.classList.contains('on');b.classList.toggle('on',on);$('#x_sub').classList.toggle('on',on);
 if(on)setTimeout(()=>$('#f_o').focus(),280);else $('#f_o').value=''}
function openPay(){const own=curP().owner_id==S.me.id;openSheet(own?'ثبت پرداخت جدید':'ثبت دریافتی جدید',payForm(own));split()}
const _pfGo=pfGo;pfGo=function(k){if(k=='acc'||k=='bank'){const o=S.pfp;S.pfp=k;const h=pfCard();S.pfp=o;openSheet(k=='acc'?'اطلاعات شخصی':'اطلاعات پرداخت',h);return}return _pfGo(k)};

// ---------- round 3: date wheels everywhere + transaction sheet ----------
const dTx=(y,m,d)=>`${fdg(d)} ${MN[m-1]} ${fdg(y)}`;
function pickD(id){const s=document.querySelectorAll('#'+id+' select'),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,fdg(i)]);
 dateWheel('تاریخ',ys,+s[0].value,+s[1].value,+s[2].value,v=>{v.forEach((x,i)=>s[i].value=x);const b=document.querySelector('#'+id+' .dbtn');if(b)b.textContent=dTx(v[0],v[1],v[2]);s[0].dispatchEvent(new Event('change',{bubbles:true}))});if(S.offlineOnly&&['r_f','r_t'].includes(id)&&$('#sh2'))$('#sh2').dataset.offlineLocalSheet='1';}
function entForm(sh,account){
 const ended=endedSub(account);return `<div class="pv"><div class="fm" style="margin-top:8px">
 <label>جایگزین<select id="e_s" ${ended?'disabled':''}>${opt((ended?[account]:S.sub.filter(x=>!endedSub(x))).map(x=>[x.id,x.name]),account?.id||'')}</select></label>
 <label>نوع<select id="e_k" ${ended?'disabled':''}>${opt(ended?[['paid',EK.paid]]:Object.entries(EK),ended?'paid':'owed')}</select></label>
 <label>مبلغ (${RL()})<input id="e_a" inputmode="numeric" oninput="this.value=nm(this.value)"></label>
 <label>تاریخ${dsel('e_d')}</label>
 <label>شیفت مرتبط (اختیاری)<select id="e_f" onchange="pickShift()"><option value="">—</option>${sh.map(s=>`<option value="${s.id}">${s.shift_date} <bdi dir="rtl">${s.start_time}–${s.end_time}</bdi> (${esc(s.substitute_name)})</option>`).join('')}</select></label>
 <label>توضیحات<input id="e_n"></label></div><p><button class="p" onclick="addEnt()">ثبت تراکنش</button></p></div>`}
function openEnt(id){
 const account=S.sub.find(x=>x.id===id),ended=endedSub(account);
 if(!account&&!S.sub.some(x=>!endedSub(x)))return msg('برای ثبت پرداخت، حساب جایگزین را باز کنید',1);
 const confirmed=new Set(S.ent.filter(e=>e.substitute_id===id&&e.kind==='owed'&&e.status==='confirmed').map(e=>e.shift_id));
 const sh=S.shifts.filter(s=>s.substitute_name&&s.status!=='voided'&&s.status!=='rejected'&&s.pharmacist_id===S.me.id&&(!ended||confirmed.has(s.id)));
 openSheet(ended?'ثبت پرداخت':'ثبت تراکنش',entForm(sh,account));
 if(account){
  const balance=subBal(id)-subPend(id).p;
  $('#e_s').value=id;$('#e_k').value='paid';
  if(balance>0)$('#e_a').value=nm(String(Math.round(ux(balance))));
 }
}

// ---------- round 4: login + pharmacy pages ----------
function arGo(v){$('#a_r').value=v;segSet($('#seg_ar'),v=='pharmacist'?0:1)}
function irGo(v){if($('#ir').value!==v&&$('#invo'))$('#invo').replaceChildren();$('#ir').value=v;segSet($('#seg_ir'),v=='owner'?0:1)}
function openNewPh(){S.npc=null;openSheet('داروخانهٔ جدید','<div class="gc"><div class="srow"><span class="k">نام</span><input id="np" placeholder="نام داروخانه"></div>'+npx()+'</div>'+colBlock('new',phDef(),'npPick')+hoursFields()+pharmacyNoteField('phase1_note')+'<button id="phase1_save" class="p wide" onclick="newPh()">ساخت داروخانه</button>');setTimeout(()=>$('#np')&&$('#np').focus(),380)}
function openJoin(){const owner=S.me.role==='owner';S.npk='';openSheet('پیوستن با کد دعوت','<div class="gc"><div class="srow"><span class="k">کد</span><input id="ic" class="invite-input" dir="ltr" placeholder="کد دعوت" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="characters"></div>'+(owner?KROW('','npKind')+rateRow('join',0,true):'')+'</div>'+(owner?'<p class="mu">تعیین نرخ پایه و ساعات کاری بر عهده مؤسس است.</p>'+hoursFields({},'daily',true):'')+'<button class="p wide" onclick="joinPh()">پیوستن</button>');setTimeout(()=>$('#ic')&&$('#ic').focus(),380)}
function openInv(){const isPh=S.me.role=='pharmacist';
 openSheet('ساخت کد دعوت',`<select id="ir" hidden>${isPh?'<option value="owner">owner</option>':''}<option value="pharmacist">pharmacist</option></select>
 <div class="gc"><div class="srow sg">${isPh?segHtml('seg_ir',[['owner','دعوت مؤسس'],['pharmacist','دعوت مسئول فنی']],'owner','irGo'):'<b>دعوت مسئول فنی</b>'}</div></div>
 <button class="p wide" onclick="mkInv()">ساخت کد دعوت</button><div id="invo" class="invite-output"></div>`);
 if(isPh)irGo('owner');else $('#ir').value='pharmacist'}

// ---------- round 5: option sheets, report page ----------
const phTxt=()=>{const x=S.ms.find(x=>x.pharmacy_id==S.cur)||S.ms[0];return x?esc(x.pharmacies.name)+(x.ended_at?' (غیرفعال)':x.pharmacies.owner_id?' (با مؤسس)':' (شخصی)'):''};
const orow=(o,s)=>`<div class="srow tap" data-v="${esc(o.value)}"><b class="v" style="direction:rtl;font-weight:${o.value==s.value?800:500}">${esc(o.textContent)}${s.id=='ph_s'?bdg((S.pc||{})[o.value]||0):''}</b>${o.value==s.value?'<span class="ck">✓</span>':''}</div>`;
function pickOpt(id,title){const s=$('#'+id);let h='<div class="gc">';
 [...s.children].forEach(c=>{if(c.tagName=='OPTGROUP'){h+='</div><div class="gt">'+esc(c.label)+'</div><div class="gc">';[...c.children].forEach(o=>h+=orow(o,s))}else h+=orow(c,s)});
 const sheet=openSheet(title,h+'</div>');if(S.offlineOnly&&['ph_s','r_p'].includes(id))sheet.dataset.offlineLocalSheet='1';
 document.querySelectorAll('#sh1 .srow[data-v]').forEach(r=>r.onclick=()=>{
  closeSheet(1);
  if(id==='ph_s')return selectActivePharmacy(r.dataset.v);
  s.value=r.dataset.v;const b=$('#v_'+id);if(b)b.textContent=r.textContent.replace('✓','').trim();s.dispatchEvent(new Event('change',{bubbles:true}))
 })}

function openSub(){openSheet('افزودن جایگزین','<div class="gc"><div class="srow"><span class="k">نام</span><input id="s_n" placeholder="نام جایگزین جدید"></div></div><button class="p wide" onclick="addSub()">افزودن جایگزین</button>');setTimeout(()=>$('#s_n')&&$('#s_n').focus(),380)}

function chDet(k){const d=CHD[k];if(!d)return;const{ms,ser}=d,rows=ms.slice().reverse().map(m=>{const r=ser.map(s=>s.v[mkM(m[0],m[1])]||0);return{m,r,t:r.reduce((a,b)=>a+b,0)}}).filter(x=>x.t>0);
 openSheet('جزئیات ماه‌ها',rows.length?`<div class="gc" style="padding:0 16px">${rows.map(x=>`<div class="lr"><div class="lt"><b>${MN[x.m[1]-1]} ${fdg(x.m[0])}</b><span><b>${ru(x.t)}</b> ${RL()}</span></div>${ser.length>1?x.r.map((v,i)=>v?`<small class="mu">${esc(ser[i].n)}: ${ru(v)}</small>`:'').join(''):''}</div>`).join('')}</div>`:'<p class="mu">موردی در این بازه ثبت نشده است.</p>')}


