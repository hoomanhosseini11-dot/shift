const pickerDateFormat=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{timeZone:'UTC',year:'numeric',month:'long',day:'numeric'});
// Presentation adapter; native values and FormData contract remain unchanged.
export function decoratePlanningFields(root, pick) {
  if (!pick) return;
  for (const input of root.querySelectorAll('input[type="date"],input[type="time"],input[type="datetime-local"]')) {
    if (input.dataset.planningPicker) continue;
    input.dataset.planningPicker='1';
    input.classList.add('planning-native');
    input.tabIndex=-1;
    const controls=document.createElement('span');
    controls.className='planning-pick-controls gc';
    const kinds=input.type==='datetime-local'?['date','time']:[input.type];
    const buttons=kinds.map(kind=>{
      const button=document.createElement('button');button.type='button';button.className='planning-pick srow tap';
      const caption=document.createElement('span');caption.className='k';caption.textContent=input.parentElement?.tagName==='LABEL'&&kinds.length===1?input.parentElement.firstChild.textContent.trim():(kind==='date'?'تاریخ':'ساعت');if(input.parentElement?.tagName==='LABEL'&&kinds.length===1&&input.parentElement.firstChild.nodeType===3)input.parentElement.firstChild.textContent='';
      const readout=document.createElement('b');readout.className='v'+(kind==='time'?' time-value':'');
      button.append(caption);button.append(readout);
      button.addEventListener('click',()=>pick(kind,input.value,value=>{
        if(!input.isConnected)return;
        const [date='',time='']=input.value.split('T');
        input.value=input.type==='datetime-local'?(kind==='date'?value+'T'+(time||'09:00'):(date||new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran'}).format(new Date()))+'T'+value):value;
        input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));
      }));
      controls.append(button);return {button,readout};
    });
    input.after(controls);
    const update=()=>{
      for(let i=0;i<kinds.length;i++){
        const kind=kinds[i],value=input.type==='datetime-local'?input.value.split('T')[kind==='date'?0:1]:input.value;
        buttons[i].readout.textContent=kind==='date'&&value?pickerDateFormat.format(new Date(value+'T12:00:00Z')):value?value.replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]):(kind==='date'?'انتخاب تاریخ':'انتخاب ساعت');
        buttons[i].button.disabled=input.disabled;
      }
    };
    input.addEventListener('input',update);input.addEventListener('change',update);
    input.addEventListener('invalid',()=>buttons[0].button.focus());
    update();
  }
}

// A Jalali month represented by Gregorian ISO dates for existing RPCs.
const persianParts=new Intl.DateTimeFormat('en-u-ca-persian',{timeZone:'UTC',year:'numeric',month:'numeric',day:'numeric'});
const persianTitle=new Intl.DateTimeFormat('fa-IR-u-ca-persian',{timeZone:'UTC',year:'numeric',month:'long'});
const dateAt=iso=>new Date(iso+'T12:00:00Z');
const isoAt=date=>date.toISOString().slice(0,10);
const addDays=(iso,n)=>isoAt(new Date(dateAt(iso).getTime()+n*86400000));
const dayNumber=iso=>Number(persianParts.formatToParts(dateAt(iso)).find(p=>p.type==='day').value);
export function planningMonth(iso){
  const start=addDays(iso,1-dayNumber(iso));
  let next=addDays(start,29);
  while(dayNumber(next)!==1)next=addDays(next,1);
  const days=[];for(let d=start;d<next;d=addDays(d,1))days.push(d);
  return {start,end:days.at(-1),next,previous:addDays(start,-1),days,offset:(dateAt(start).getUTCDay()+1)%7,title:persianTitle.format(dateAt(start)),monthName:persianTitle.formatToParts(dateAt(start)).find(p=>p.type==='month').value,year:Number(persianParts.formatToParts(dateAt(start)).find(p=>p.type==='year').value)};
}
export function planningDayRows(rows,day,localDate){
  return rows.filter(r=>localDate(r.starts_at)===day).sort((a,b)=>String(a.starts_at).localeCompare(String(b.starts_at)));
}
