// Private, local-first create queue. Never stores authentication tokens.
const privateQueuePrefix=uid=>'ps_private_shift_v1:'+uid+':';
function privateQueue(uid=S.me?.id){
 if(!uid)return [];
 const prefix=privateQueuePrefix(uid),out=[];
 for(let i=0;i<localStorage.length;i++){const key=localStorage.key(i);if(!key?.startsWith(prefix))continue;try{const row=JSON.parse(localStorage.getItem(key));if(row?.id&&row.draft)out.push({...row,key});}catch(_){}}
 return out.sort((a,b)=>a.created-b.created);
}
function openOfflinePrivateMode(user){
 let pharmacies;try{pharmacies=JSON.parse(localStorage.getItem('ps_private_snapshot:'+user.id)||'[]');}catch(_){return false}
 if(!Array.isArray(pharmacies)||!pharmacies.length)return false;
 S.me={id:user.id,role:'pharmacist'};S.ms=pharmacies.map(p=>({pharmacy_id:p.pharmacy_id,pharmacies:{name:p.name}}));S.offlineOnly=true;
 drawOfflinePrivateMode();return true;
}
function drawOfflinePrivateMode(){
 $('#app').innerHTML=`<div class="hd"><b>فارماشیفت · حالت آفلاین شخصی</b><button onclick="location.reload()">بررسی اتصال</button></div><div class="card"><p class="mu">ثبت محلی شیفت جدید؛ اطلاعات عضویت و تعارض پس از اتصال بررسی می‌شود.</p>
 <form id="offline_private_form"><label class="srow">داروخانه<select name="pharmacy">${S.ms.map(m=>`<option value="${esc(m.pharmacy_id)}">${esc(m.pharmacies.name)}</option>`).join('')}</select></label>
 <label class="srow">تاریخ میلادی<input type="date" name="date" value="${tehranMinute().slice(0,10)}" required></label><p id="offline_jalali" class="mu"></p>
 <label class="srow">شروع<input type="time" name="start" required></label><label class="srow">پایان<input type="time" name="end" required></label>
 <label class="srow">مبلغ<input type="number" name="value" min="1" max="1000000000000" step="1" required></label><label class="srow">نوع مبلغ<select name="mode"><option value="hourly">ساعتی (ریال)</option><option value="total">کل (ریال)</option></select></label>
 <label class="srow">یادداشت<textarea name="note" maxlength="500"></textarea></label><label><input type="checkbox" name="planned"> برنامهٔ آینده</label><button class="p wide" type="submit">ذخیره محلی</button></form></div>${privateQueueCards()}`;
 const form=$('#offline_private_form'),date=form.elements.date;
 const jalali=d=>{const parts=new Intl.DateTimeFormat('en-u-ca-persian',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Tehran'}).formatToParts(new Date(d+'T12:00Z'));const get=t=>parts.find(p=>p.type===t)?.value;return [get('year'),get('month'),get('day')].join('/');};
 const show=()=>{$('#offline_jalali').textContent=date.value?'تاریخ شمسی: '+jalali(date.value):''};date.onchange=show;show();
 form.onsubmit=e=>{e.preventDefault();const d=new FormData(form);try{enqueuePrivateShift({p_pharmacy:d.get('pharmacy'),p_date:jalali(d.get('date')),p_gdate:d.get('date'),p_start:d.get('start'),p_end:d.get('end'),p_note:d.get('note'),p_substitute:'',planned:d.has('planned'),mode:d.get('mode'),value:Number(d.get('value'))});drawOfflinePrivateMode();msg('شیفت به‌صورت محلی ذخیره شد');}catch(_){msg('ذخیره محلی ممکن نیست',1)}};
}
function enqueuePrivateShift(draft){
 const uid=S.me.id,id=crypto.randomUUID(),key=privateQueuePrefix(uid)+id;
 if(!uid||!S.ms.some(m=>m.pharmacy_id===draft.p_pharmacy&&!m.ended_at&&!m.pharmacies.owner_id))throw Error('private membership required');
 if(!/^\d{4}-\d{2}-\d{2}$/.test(draft.p_gdate)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.p_start)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.p_end)||!['hourly','total'].includes(draft.mode)||!Number.isSafeInteger(draft.value)||draft.value<=0)throw Error('invalid draft');
 const row={id,draft,created:Date.now(),state:'waiting'};
 localStorage.setItem(key,JSON.stringify(row));return row;
}
