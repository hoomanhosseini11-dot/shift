// ---------- ثبت شیفت ----------
function shiftFormOld(){const[y,mo,d]=tj(),ys=[];for(let i=1403;i<=1412;i++)ys.push([i,i]);
 return `<div class="card"><h2>ثبت شیفت</h2><div class="fm">
 <label>نوع ثبت<select id="f_k"><option value="done">شیفت انجام‌شده</option><option value="plan">برنامه‌ی شیفت آینده</option></select></label>
 <label>تاریخ شمسی<div class="dt" id="f_d"><select>${opt(ys,y)}</select><select>${opt(MN.map((n,i)=>[i+1,n]),mo)}</select><select>${opt([...Array(31)].map((_,i)=>[i+1,i+1]),d)}</select></div></label>
 <label>ساعت شروع<input type="time" id="f_s" value="16:00" oninput="prev()"></label>
 <label>ساعت پایان<input type="time" id="f_e" value="00:00" oninput="prev()"></label>
 <label>مبلغ (${RL()})<div class="dt"><select id="f_m" onchange="prev()" style="flex:0 0 42%"><option value="total">مبلغ کل شیفت</option><option value="hourly">نرخ هر ساعت</option></select><input id="f_r" inputmode="numeric" oninput="this.value=this.value?fmtN(num(this.value)):'';prev()" style="flex:1;min-width:0"></div></label>
 <label>جایگزین (فقط اگر خودتان نرفتید)<input id="f_o" placeholder="نام فردی که به‌جای شما رفته"><small class="mu" style="font-size:12px">با ذخیره، نامش به «تسویه با جایگزین‌ها» در مالی اضافه می‌شود و مبلغ شیفت به‌عنوان بستانکاری او ثبت می‌شود (فقط خودتان می‌بینید).</small></label>
 <label>توضیحات<input id="f_n"></label></div>
 <div class="pv" id="pv"></div><button class="p" onclick="saveShift(this)">ذخیره شیفت</button></div>`}
const hrs=(s,e)=>{if(!s||!e)return 0;const[a,b]=s.split(':').map(Number),[c,d]=e.split(':').map(Number);let x=a*60+b,y=c*60+d;if(y<=x)y+=1440;return Math.round((y-x)/60*100)/100};
// قانون مبلغ: نرخ ساعتی کمتر از ۱۰۰۰ و مبلغ کل کمتر از ۱۰۰٬۰۰۰ یعنی «هزار تومان» (۴۵۰ ساعتی = ۴۵۰ هزار تومان؛ ۴۶۰۰ کل = ۴٬۶۰۰٬۰۰۰ تومان)؛ عدد بزرگ‌تر دست‌نخورده می‌ماند
function rateI(raw,mode){const n=num(raw),lim=mode=='hourly'?1000:100000;return n>0&&n<lim?n*10000:n*K()}
function shiftManualRate(raw,mode,editing){
 if(editing&&mode===editing.rate_mode){const original=Number(mode==="total"?editing.amount:editing.rate);if(num(raw)===num(dvr(original)))return original;}
 return rateI(raw,mode);
}
function shiftFormDate(){
 const [y,m,d]=[...document.querySelectorAll('#f_d select')].map(e=>Number(e.value));
 const [gy,gm,gd]=j2g(y,m,d);
 return {jalali:`${y}/${pad(m)}/${pad(d)}`,gregorian:`${gy}-${pad(gm)}-${pad(gd)}`};
}
function shiftFormPharmacy(){return $('#f_pharmacy')?.value||null}
function shiftPharmacyChanged(){
 const rate=phRate(shiftFormPharmacy(),shiftFormDate().gregorian);
 $('#f_r').value=rate?fmtN(dvr(rate)):'';
 fmGo(rate?'hourly':'total');
}
function prev(){
 const start=$('#f_s').value,end=$('#f_e').value,date=shiftFormDate().gregorian;
 const editing=S.shifts.find(s=>s.id===$('#f_edit_id')?.value);
 const pharmacy=shiftFormPharmacy(),locked=phLock(pharmacy,date),rate=locked?editShiftRate(editing,pharmacy,date):0;
 $('#f_locked').hidden=!locked;
 $('#f_manual').hidden=locked;
 $('#f_hourly_rate').textContent=rate?fmt(rate)+' '+RL():(locked?'منتظر تعیین نرخ توافقی توسط مؤسس':'');
 $('#f_hours_warning').hidden=!shiftOutsideHours(pharmacy,date,start,end);
 if(locked&&!rate){$('#pv').textContent='برای این تاریخ نرخ توافقی ثبت نشده است.';return;}
 const h=hrs(start,end),mode=rate?'hourly':$('#f_m').value,r=rate||shiftManualRate($('#f_r').value,mode,editing),t=mode==='total';
 $('#pv').innerHTML=`مدت: <b>${fh(h)}</b> — ${t?'':`نرخ ساعتی: <b>${fmt(r)} ${RL()}</b> — `}مبلغ شیفت: <b>${fmt(t?r:h*r)} ${RL()}</b>`;
}
const TEHRAN='Asia/Tehran';
const shiftClock=new Intl.DateTimeFormat('en-CA',{timeZone:TEHRAN,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
function tehranMinute(now=new Date()){
 const parts=Object.fromEntries(shiftClock.formatToParts(now).map(({type,value})=>[type,value]));
 return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}
const shiftMinute=(date,start)=>`${date}T${String(start).slice(0,5)}`;
const SHIFT_DAY_MS=86400000;
function shiftInterval(shift){
 const start=Date.parse(shiftMinute(shift.shift_gdate,shift.start_time)+'Z');
 const end=Date.parse(shiftMinute(shift.shift_gdate,shift.end_time)+'Z');
 return {start,end:end+(end<=start?SHIFT_DAY_MS:0)};
}
const intervalsOverlap=(a,b)=>a.start<b.end&&b.start<a.end;
const shiftDateOffset=(date,days)=>new Date(Date.parse(date+'T00:00Z')+days*SHIFT_DAY_MS).toISOString().slice(0,10);
async function existingShiftIntervals(drafts){
 const days=drafts.map(s=>s.shift_gdate).sort();
 const result=await fetchAll(()=>sb.from('shifts').select('id,pharmacy_id,shift_date,shift_gdate,start_time,end_time')
  .eq('pharmacist_id',S.me.id).in('status',['planned','pending','confirmed'])
  .gte('shift_gdate',shiftDateOffset(days[0],-1)).lte('shift_gdate',shiftDateOffset(days.at(-1),1)).order('id'));
 if(result.error)throw result.error;
 return result.data.map(s=>({...s,...shiftInterval(s)}));
}
function confirmShiftWarning(message,title='هم‌پوشانی شیفت‌ها',label='ثبت با وجود هم‌پوشانی'){
 return new Promise(resolve=>{
  const sheet=openSheet(title,`<p class="mu" style="margin:0 6px 14px;line-height:1.9">${message}</p><button type="button" class="p wide">${label}</button>`,3);
  sheet.onSheetClose=()=>resolve(false);
  sheet.querySelector('.shc button').onclick=()=>{
   resolve(true);
   closeSheet(3);
  };
 });
}


