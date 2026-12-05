// ---------- بازخورد فوری برای همهٔ دکمه‌ها: «صبر کنید…» تا پایان کار ----------
document.addEventListener('click',e=>{
 const b=e.target.closest&&e.target.closest('button[onclick]');
 if(!b||b.dataset.nobusy)return;
 const code=b.getAttribute('onclick');
 if(/\bthis\b|\bevent\b/.test(code))return;
 e.stopPropagation();e.preventDefault();
 if(b.disabled||b.classList.contains('busy'))return;
 let r;
 try{r=(0,eval)(code)}catch(err){console.error(err);return}
 if(r&&typeof r.then==='function'){
  const html=b.innerHTML;b.disabled=true;b.classList.add('busy');b.textContent='صبر کنید…';
  const done=()=>{if(b.isConnected){b.disabled=false;b.classList.remove('busy');b.innerHTML=html}};
  r.then(done,err=>{console.error(err);done()});
 }
},true);

