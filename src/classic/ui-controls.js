// ---------- sliding highlight: sized and moved to the selected label (switches + bottom nav) ----------
function segPlace(sg,inst){if(!sg)return;const ind=sg.querySelector(':scope>.ind'),b=sg.querySelector(':scope>button.on');if(!ind||!b)return;const w=b.offsetWidth;if(!w)return;
 const quick=inst||!ind._set;if(quick)ind.style.transition='none';
 ind.style.width=w+'px';ind.style.transform=`translateX(${b.offsetLeft}px)`;
 if(quick){void ind.offsetWidth;ind.style.transition=''}
 ind._set=1;
 const mx=sg.scrollWidth-sg.clientWidth;if(mx>2){const rtl=getComputedStyle(sg).direction=='rtl';let t=b.offsetLeft+w/2-sg.clientWidth/2;t=rtl?Math.max(-mx,Math.min(0,t)):Math.max(0,Math.min(mx,t));sg.scrollTo({left:t,behavior:quick?'auto':'smooth'})}}
let _navPrev=null;
function navSet(n,i){n.querySelectorAll(':scope>button').forEach((b,k)=>b.classList.toggle('on',k==i));navPlace(n)}
function dragSet(el,i){el.classList.contains('nav')?navSet(el,i):segSet(el,i)}
function navPlace(nav,inst){if(!nav)return;const b=nav.querySelector(':scope>button.on');let ind=nav.querySelector(':scope>.nind');
 if(!b){if(ind)ind.style.opacity=0;return}
 const w=b.offsetWidth;if(!w)return;
 if(!ind){ind=document.createElement('span');ind.className='nind';nav.insertBefore(ind,nav.firstChild)}
 ind.style.opacity=1;ind.style.top=b.offsetTop+'px';ind.style.height=b.offsetHeight+'px';ind.style.borderRadius='99px';
 if(!ind._set){ind.style.transition='none';ind.style.width=(_navPrev?_navPrev.w:w)+'px';ind.style.transform=`translateX(${_navPrev?_navPrev.l:b.offsetLeft}px)`;void ind.offsetWidth;ind.style.transition=''}
 else if(inst){ind.style.transition='none'}
 ind.style.width=w+'px';ind.style.transform=`translateX(${b.offsetLeft}px)`;
 if(inst&&ind._set){void ind.offsetWidth;ind.style.transition=''}
 ind._set=1;_navPrev={l:b.offsetLeft,w}}
(function(){const ro=new ResizeObserver(es=>es.forEach(e=>{const t=e.target,k=t.offsetWidth+'x'+t.offsetHeight;if(t._k===k)return;t._k=k;if(t.classList.contains('seg'))segPlace(t,true);else if(t.classList.contains('nav'))navPlace(t,true)}));
 const scan=force=>{document.querySelectorAll('.seg').forEach(sg=>{const i=sg.querySelector(':scope>.ind');if(i&&(force||!i._set))segPlace(sg,true);if(sg._k===undefined)sg._k=sg.offsetWidth+'x'+sg.offsetHeight;ro.observe(sg)});
  document.querySelectorAll('.nav').forEach(n=>{const i=n.querySelector(':scope>.nind');if(force||!i||!i._set)navPlace(n,!!force);if(n._k===undefined)n._k=n.offsetWidth+'x'+n.offsetHeight;ro.observe(n)})};
 new MutationObserver(()=>scan(false)).observe(document.body,{childList:true,subtree:true});
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>scan(true));
 window.addEventListener('resize',()=>scan(true));scan(false)})();

const IRC=Object.fromEntries(Object.entries({
'آذربایجان شرقی':'تبریز،مراغه،مرند،میانه،اهر،بناب،سراب،شبستر،هادی‌شهر،آذرشهر،اسکو،ملکان،بستان‌آباد،هشترود،جلفا،ورزقان،عجب‌شیر،کلیبر',
'آذربایجان غربی':'ارومیه،خوی،میاندوآب،بوکان،مهاباد،سلماس،پیرانشهر،نقده،تکاب،شاهین‌دژ،ماکو،اشنویه،سردشت،چالدران،پلدشت',
'اردبیل':'اردبیل،پارس‌آباد،مشگین‌شهر،خلخال،گرمی،بیله‌سوار،نمین،نیر،کوثر',
'اصفهان':'اصفهان،کاشان،خمینی‌شهر،نجف‌آباد،شاهین‌شهر،شهرضا،فولادشهر،زرین‌شهر،مبارکه،گلپایگان،فلاورجان،نطنز،آران و بیدگل،خوانسار،سمیرم،نائین،اردستان،داران،چادگان،دهاقان،تیران،زواره،بوئین و میاندشت',
'البرز':'کرج،فردیس،نظرآباد،اشتهارد،ساوجبلاغ،طالقان،کمال‌شهر،محمدشهر،مشکین‌دشت،هشتگرد،چهارباغ',
'ایلام':'ایلام،دهلران،آبدانان،ایوان،مهران،دره‌شهر،سرابله،چوار',
'بوشهر':'بوشهر،برازجان،کنگان،گناوه،دیر،جم،خورموج،دیلم،عسلویه،بندر ریگ',
'تهران':'تهران،شهریار،اسلامشهر،ری،ورامین،پاکدشت،قدس،ملارد،رباط‌کریم،بهارستان،پردیس،قرچک،دماوند،فیروزکوه،پیشوا،نسیم‌شهر،صالح‌آباد،پرند،باغستان،لواسان،اندیشه،صباشهر،چهاردانگه،وحیدیه،کهریزک',
'چهارمحال و بختیاری':'شهرکرد،بروجن،فارسان،لردگان،سامان،فرادنبه،اردل،کیار،جونقان',
'خراسان جنوبی':'بیرجند،قائن،فردوس،طبس،نهبندان،سرایان،بشرویه،سربیشه،درمیان',
'خراسان رضوی':'مشهد،نیشابور،سبزوار،تربت حیدریه،قوچان،کاشمر،تربت جام،گناباد،چناران،سرخس،بردسکن،تایباد،درگز،خواف،فریمان،طرقبه،شاندیز،رشتخوار،کلات،مه‌ولات',
'خراسان شمالی':'بجنورد،شیروان،اسفراین،جاجرم،آشخانه،فاروج،گرمه،راز و جرگلان',
'خوزستان':'اهواز،آبادان،خرمشهر،دزفول،ماهشهر،بندر امام خمینی،اندیمشک،بهبهان،شوشتر،ایذه،مسجدسلیمان،شادگان،رامهرمز،شوش،سوسنگرد،دهدز،لالی،باغ‌ملک،هندیجان،رامشیر،هویزه،گتوند،حمیدیه',
'زنجان':'زنجان،ابهر،خرمدره،قیدار،ماه‌نشان،خدابنده،طارم،سلطانیه',
'سمنان':'سمنان،شاهرود،دامغان،گرمسار،مهدی‌شهر،ایوانکی،میامی،سرخه',
'سیستان و بلوچستان':'زاهدان،چابهار،زابل،ایرانشهر،سراوان،خاش،کنارک،سرباز،نیک‌شهر،میرجاوه،زهک،راسک،کنارک',
'فارس':'شیراز،مرودشت،جهرم،فسا،کازرون،لار،داراب،آباده،فیروزآباد،اقلید،نی‌ریز،استهبان،سپیدان،سروستان،صدرا،زرقان،ممسنی،لامرد،مهر،بوانات',
'قزوین':'قزوین،تاکستان،بوئین‌زهرا،آبیک،محمدیه،الوند،آوج،بیدستان،اقبالیه',
'قم':'قم،کهک،جعفریه،سلفچگان',
'کردستان':'سنندج،سقز،بانه،مریوان،قروه،بیجار،کامیاران،دیواندره،دهگلان،سروآباد',
'کرمان':'کرمان،رفسنجان،سیرجان،بم،جیرفت،زرند،بردسیر،کهنوج،شهربابک،راور،بافت،عنبرآباد،قلعه‌گنج،منوجان،رودبار جنوب،انار،ریگان،فهرج',
'کرمانشاه':'کرمانشاه،اسلام‌آباد غرب،سنقر،هرسین،کنگاور،صحنه،جوانرود،پاوه،قصر شیرین،سرپل ذهاب،گیلانغرب،روانسر،ثلاث باباجانی،دالاهو',
'کهگیلویه و بویراحمد':'یاسوج،دهدشت،گچساران،دوگنبدان،سی‌سخت،لنده،چرام،لیکک',
'گلستان':'گرگان،گنبد کاووس،علی‌آباد کتول،آق‌قلا،بندر ترکمن،آزادشهر،کردکوی،مینودشت،رامیان،گالیکش،کلاله،بندر گز،مراوه‌تپه،گمیشان',
'گیلان':'رشت،بندر انزلی،لاهیجان،لنگرود،آستارا،تالش،رودسر،آستانه اشرفیه،صومعه‌سرا،فومن،رودبار،ماسال،سیاهکل،شفت،املش،رضوانشهر',
'لرستان':'خرم‌آباد،بروجرد،دورود،الیگودرز،ازنا،کوهدشت،نورآباد،الشتر،پلدختر،سپیددشت،چگنی،رومشکان',
'مازندران':'ساری،بابل،آمل،قائم‌شهر،بابلسر،تنکابن،نوشهر،چالوس،بهشهر،نکا،محمودآباد،رامسر،فریدون‌کنار،جویبار،گلوگاه،سوادکوه،عباس‌آباد،کلاردشت،نور،سرخرود،میاندورود',
'مرکزی':'اراک،ساوه،خمین،محلات،دلیجان،شازند،آشتیان،تفرش،زرندیه،کمیجان،خنداب،فراهان',
'هرمزگان':'بندرعباس،میناب،بندر لنگه،قشم،رودان،حاجی‌آباد،جاسک،پارسیان،بستک،کیش،بندر خمیر،سیریک،ابوموسی،بشاگرد',
'همدان':'همدان،ملایر،نهاوند،تویسرکان،اسدآباد،کبودرآهنگ،رزن،بهار،فامنین،دمق،لالجین',
'یزد':'یزد،میبد،اردکان،ابرکوه،مهریز،بافق،اشکذر،تفت،مروست،هرات،خاتم،بهاباد،زارچ'
}).map(([k,v])=>[k,[...new Set(v.split('،'))]]));

function locRows(p,o){o=o||{};const h=(i,v)=>`<input type="hidden" id="${p}_${i}" value="${esc(v==null?'':v)}">`;
 return h('pr',o.province)+h('c',o.city)+h('la',o.lat)+h('ln',o.lng)+
 `<div class="srow tap" onclick="pickProv('${p}')"><span class="k">استان</span><b class="v" id="${p}_pv" style="direction:rtl">${esc(o.province||'انتخاب')}</b></div>
 <div class="srow tap" onclick="pickCity('${p}')"><span class="k">شهر</span><b class="v" id="${p}_cv" style="direction:rtl">${esc(o.city||'انتخاب')}</b></div>
 <div class="srow"><span class="k">آدرس</span><input id="${p}_a" value="${esc(o.address||'')}"></div>
 <div class="srow"><span class="k">تلفن</span><input id="${p}_t" type="tel" inputmode="numeric" dir="ltr" value="${esc(o.phone||'')}"></div>
 <div class="srow tap" onclick="pickMap('${p}')"><span class="k">موقعیت روی نقشه</span><b class="v" id="${p}_mv" style="direction:rtl">${o.lat!=null&&o.lng!=null?'ثبت شد ✓':'انتخاب'}</b></div>`}
function locVals(p){const g=k=>($('#'+p+'_'+k).value||'').trim(),t=fa(g('t')).replace(/[\s-]/g,'');
 if(t&&!/^0\d{9,10}$/.test(t)){msg('شماره تلفن معتبر نیست (مثلاً ۰۲۱۲۲۳۳۴۴۵۵)',1);return null}
 return{p_province:g('pr'),p_city:g('c'),p_address:g('a'),p_lat:g('la')===''?null:+g('la'),p_lng:g('ln')===''?null:+g('ln'),p_phone:t}}
function srchSheet(title,items,cb,custom){
 const nz=x=>fa(String(x)).replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\s]/g,'').toLowerCase();
 openSheet(title,`<div class="gc"><div class="srow"><span class="k">جستجو</span><input id="sq" autocomplete="off"></div></div><div class="gc" id="sl" style="padding:0 16px"></div>`,2);
 const draw=()=>{const raw=$('#sq').value.trim(),q=nz(raw),f=items.filter(x=>!q||nz(x).includes(q));
  $('#sl').innerHTML=f.map(x=>`<div class="srow tap" data-v="${esc(x)}"><b class="v" style="direction:rtl;font-weight:500">${esc(x)}</b></div>`).join('')+(custom&&q&&!items.some(x=>nz(x)==q)?`<div class="srow tap" data-v="${esc(raw.slice(0,60))}"><b class="v" style="direction:rtl;color:var(--pr)">افزودن «${esc(raw.slice(0,60))}»</b></div>`:'')||'<p class="mu" style="padding:14px 0;margin:0">موردی پیدا نشد</p>'};
 draw();$('#sq').oninput=draw;
 $('#sl').onclick=e=>{const r=e.target.closest('.srow[data-v]');if(!r)return;closeSheet(2);cb(r.dataset.v)};
 setTimeout(()=>$('#sq')&&$('#sq').focus(),380)}
function pickProv(p){srchSheet('انتخاب استان',Object.keys(IRC),v=>{if($('#'+p+'_pr').value!=v){$('#'+p+'_pr').value=v;$('#'+p+'_c').value='';$('#'+p+'_cv').textContent='انتخاب'}$('#'+p+'_pv').textContent=v})}
function pickCity(p){const pr=$('#'+p+'_pr').value;if(!pr)return msg('اول استان را انتخاب کنید',1);
 srchSheet('انتخاب شهر',IRC[pr]||[],v=>{$('#'+p+'_c').value=v;$('#'+p+'_cv').textContent=v},1)}
const NKEY='web.c66a9c0f610b4d1cbf098a6d378175c8';let NSH=false;
const loadJs=u=>new Promise((ok,no)=>{const sc=document.createElement('script');sc.src=u;sc.onload=ok;sc.onerror=()=>no(new Error('load'));document.head.appendChild(sc)}),
 loadCss=u=>{const l=document.createElement('link');l.rel='stylesheet';l.href=u;document.head.appendChild(l)};
async function loadLeaflet(){if(window.L&&window.L.map)return;
 try{loadCss('https://static.neshan.org/sdk/leaflet/1.4.0/leaflet.css');await loadJs('https://static.neshan.org/sdk/leaflet/1.4.0/leaflet.js');NSH=true}
 catch(e){loadCss('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css');
  try{await loadJs('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js')}catch(e2){throw new Error('نقشه بارگذاری نشد؛ اینترنت را بررسی کنید')}}}
let MP={};
async function mapGo(q,z){try{const r=await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&accept-language=fa&countrycodes=ir&q='+encodeURIComponent(q)),d=await r.json();
 if(!d.length)return false;if(MP.map)MP.map.setView([+d[0].lat,+d[0].lon],z);return true}catch(e){return false}}
async function mapFind(){const q=($('#mq').value||'').trim();if(!q)return;const ok=await mapGo([q,MP.c,MP.pr].filter(Boolean).join('، '),16);if(!ok)msg('جایی پیدا نشد؛ عبارت دیگری را امتحان کنید',1)}
function mapMe(){if(!navigator.geolocation)return msg('مرورگر موقعیت‌یابی ندارد',1);
 navigator.geolocation.getCurrentPosition(q=>{if(MP.map)MP.map.setView([q.coords.latitude,q.coords.longitude],17)},()=>msg('دسترسی به موقعیت داده نشد',1),{enableHighAccuracy:true,timeout:10000})}
async function pickMap(p){try{await loadLeaflet()}catch(e){return fail(e)}
 const la=parseFloat($('#'+p+'_la').value),ln=parseFloat($('#'+p+'_ln').value),has=isFinite(la)&&isFinite(ln),pr=$('#'+p+'_pr').value,c=$('#'+p+'_c').value;
 openSheet('انتخاب موقعیت',`<div style="position:relative;border-radius:20px;overflow:hidden;margin-bottom:12px"><div id="mp" dir="ltr" style="height:52vh;background:var(--cd)"></div><div class="mpin"></div>
 <div class="mps"><input id="mq" placeholder="جستجوی محله یا خیابان" onkeydown="if(event.key=='Enter')mapFind()"><button onclick="mapFind()">جستجو</button></div>
 <button class="mloc" onclick="mapMe()">موقعیت من</button></div>
 <p class="mu" style="margin:0 6px 10px;font-size:13px;text-align:center">نقشه را حرکت بدهید تا سنجاق روی محل داروخانه قرار بگیرد.</p>
 <button class="p wide" id="mok">تأیید موقعیت</button>`,2);
 setTimeout(()=>{if(!$('#mp'))return;const ctr=has?[la,ln]:[32.4,53.7],zm=has?17:5,
   m=NSH?new L.Map('mp',{key:NKEY,maptype:isDark()?'standard-night':'standard-day',poi:true,traffic:false,zoomControl:false,center:ctr,zoom:zm}):L.map('mp',{zoomControl:false}).setView(ctr,zm);
  if(!NSH)L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',{subdomains:'abcd',maxZoom:19,attribution:'© OpenStreetMap © CARTO'}).addTo(m);
  L.control.zoom({position:'bottomright'}).addTo(m);
  MP={map:m,pr,c};m.invalidateSize();
  if(!has&&(c||pr))mapGo([c,pr].filter(Boolean).join('، '),c?12:8);
  $('#mok').onclick=()=>{const k=m.getCenter();$('#'+p+'_la').value=k.lat.toFixed(6);$('#'+p+'_ln').value=k.lng.toFixed(6);const b=$('#'+p+'_mv');if(b)b.textContent='ثبت شد ✓';closeSheet(2)}},420)}
function shareTxt(pid,sid){const x=S.ms.find(m=>m.pharmacy_id==pid),p=x&&x.pharmacies;if(!p)return;
 const lv=!!($('#ep_a')&&$('#ep_n')),v=(k,f)=>lv?($('#ep_'+k).value||'').trim():(p[f]==null?'':String(p[f])),T=['داروخانه '+(lv?$('#ep_n').value.trim():p.name)],
 pr=v('pr','province'),c=v('c','city'),a=v('a','address'),t=v('t','phone'),la=v('la','lat'),ln=v('ln','lng'),s=sid&&(S.shifts.find(y=>y.id==sid)||(S.plan||[]).find(y=>y.id==sid)),ad=[pr,c==pr?'':c,a].filter(Boolean).join('، ');
 if(ad)T.push('آدرس: '+ad);if(t)T.push('تلفن: '+t);if(la&&ln)T.push('موقعیت روی نقشه: https://www.google.com/maps?q='+la+','+ln);
 if(T.length<2)return msg('آدرس این داروخانه هنوز ثبت نشده؛ از «داروخانه‌های من» ثبتش کنید',1);
 if(s)T.push('','شیفت: '+jd(s.shift_date)+' · ساعت '+s.start_time+' تا '+s.end_time);
 const txt=T.join('\n'),cp=()=>{const z=document.createElement('textarea');z.value=txt;document.body.appendChild(z);z.select();try{document.execCommand('copy');msg('متن کپی شد ✓')}catch(e){msg('کپی نشد',1)}z.remove()};
 if(navigator.share)navigator.share({text:txt}).catch(e=>{if(e&&e.name!='AbortError')cp()});else cp()}
document.addEventListener('keydown',e=>{if(e.key!='Escape')return;for(const l of [3,2,1]){if($('#sh'+l)){closeSheet(l);return}}if($('#pa')&&!$('#pa').hidden)closePrint()});
function askWhy(title,ok,cb){openSheet(title,`<div class="gc"><div class="srow"><span class="k">دلیل</span><input id="why" placeholder="دلیل را بنویسید"></div></div><button class="p wide" id="why_ok">${ok}</button>`,3);setTimeout(()=>{const x=$('#why');x&&x.focus()},380);$('#why_ok').onclick=()=>{const v=$('#why').value.trim();if(!v)return msg('دلیل را بنویسید',1);closeSheet(3);cb(v)}}
function askYes(title,text,ok,cb){openSheet(title,`<p class="mu" style="margin:0 6px 14px;line-height:1.9">${text}</p><button class="p wide" id="yn_ok">${ok}</button>`,3);$('#yn_ok').onclick=()=>{closeSheet(3);cb()}}

