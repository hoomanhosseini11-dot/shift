// ---------- آواتار پیش‌فرض و اعلان‌ها ----------
const AVT='<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="18.5" r="6.5"/><path d="M11.5 37.5c1.2-6.2 6.2-9.5 12.5-9.5s11.3 3.3 12.5 9.5"/></svg>';
// Private per-account avatar; never persist object URLs or photos on the device.
let avatarState={uid:null,url:null,epoch:0,loaded:false};
const avatarWrites=new Set();
function avatarMarkup(){return avatarState.uid===S.me?.id&&avatarState.url?'<img class="profile-avatar-image" alt="" src="'+esc(avatarState.url)+'">':AVT;}
function repaintAvatar(){
 for(const el of document.querySelectorAll('#pfav,.hd .av,.nv-av')){el.innerHTML=avatarMarkup()+(el.id==='pfav'?'<span class="avatar-edit-dot" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m14 5 5 5M4 20l4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20z"/></svg></span>':'');}
}
function clearProfileAvatar(){if(avatarState.url)URL.revokeObjectURL(avatarState.url);avatarState={uid:null,url:null,epoch:avatarState.epoch+1,loaded:false};}
function setAvatar(uid,blob){
 if(S.me?.id!==uid)return;
 if(avatarState.url)URL.revokeObjectURL(avatarState.url);
 avatarState={uid,url:blob?URL.createObjectURL(blob):null,epoch:avatarState.epoch+1,loaded:true};repaintAvatar();
}
async function loadProfileAvatar(uid){
 if(avatarState.uid===uid&&avatarState.loaded)return;
 clearProfileAvatar();avatarState.uid=uid;const epoch=avatarState.epoch;
 try{const r=await sb.storage.from('profile-avatars').download(uid+'/avatar.jpg');if(avatarState.epoch!==epoch||S.me?.id!==uid)return;
 if(!r.error&&r.data)setAvatar(uid,r.data);else avatarState.loaded=true;}catch(_){}
}
function openProfileAvatar(){
 const uid=S.me?.id;if(!uid||S.offlineOnly)return msg('برای تغییر عکس به اینترنت متصل شوید.',1);if(avatarWrites.has(uid))return msg('در حال ذخیره تغییرات عکس…');
 const sheet=openSheet('عکس پروفایل',`<div class="avatar-editor"><div class="avatar-editor-current">${avatarMarkup()}</div><label class="p avatar-file-button">انتخاب عکس از گالری<input type="file" accept="image/*" aria-label="انتخاب عکس از گالری"></label><div class="avatar-crop" hidden><canvas width="320" height="320" aria-label="پیش‌نمایش برش عکس"></canvas><div class="gc avatar-sliders"><label>بزرگ‌نمایی<input type="range" min="1" max="3" step=".05" value="1" data-zoom></label><label>جابه‌جایی افقی<input type="range" min="-1" max="1" step=".02" value="0" data-x></label><label>جابه‌جایی عمودی<input type="range" min="-1" max="1" step=".02" value="0" data-y></label></div><button class="p wide" type="button" data-avatar-save disabled>ذخیره عکس</button></div><p class="mu" role="status" data-avatar-status></p><button class="c wide avatar-remove" type="button" ${avatarState.url?'':'hidden'}>حذف عکس پروفایل</button></div>`);
 const input=sheet.querySelector('input[type=file]'),crop=sheet.querySelector('.avatar-crop'),canvas=sheet.querySelector('canvas'),save=sheet.querySelector('[data-avatar-save]'),remove=sheet.querySelector('.avatar-remove'),status=sheet.querySelector('[data-avatar-status]'),current=sheet.querySelector('.avatar-editor-current');
 const sliders=['zoom','x','y'].map(k=>sheet.querySelector('[data-'+k+']'));let image=null,api=null,source=null,seq=0,busy=false;
 const valid=()=>sheet.isConnected&&!sheet.dataset.closing&&S.me?.id===uid;
 const release=()=>{if(source)URL.revokeObjectURL(source);source=null;image=null;seq++;};
 sheet.onSheetClose=release;
 const redraw=()=>{if(image&&api)api.drawAvatar(canvas,image,...sliders.map(x=>Number(x.value)));};
 sliders.forEach(s=>s.oninput=redraw);
 input.onchange=async()=>{const file=input.files?.[0];if(!file||busy)return;release();const n=seq;save.disabled=true;crop.hidden=true;current.hidden=false;status.textContent='در حال آماده‌سازی عکس…';
 try{if(file.size>25*1024*1024||!file.type.startsWith('image/'))throw Error('invalid');
 api=await import('./src/features/profile-avatar.mjs');if(!valid()||seq!==n)return;
 source=URL.createObjectURL(file);const img=new Image();img.src=source;await img.decode();
 if(!valid()||seq!==n)return;if(img.naturalWidth*img.naturalHeight>50000000)throw Error('large');image=img;sliders.forEach((s,i)=>s.value=i?'0':'1');redraw();crop.hidden=false;current.hidden=true;save.disabled=false;status.textContent=''; 
 }catch(_){if(valid()&&seq===n){release();status.textContent='این عکس قابل خواندن نیست. عکس دیگری انتخاب کنید.';}}};
 const lock=yes=>{busy=yes;if(yes)avatarWrites.add(uid);else avatarWrites.delete(uid);input.disabled=yes;save.disabled=yes||!image;remove.disabled=yes;sliders.forEach(s=>s.disabled=yes);};
 save.onclick=async()=>{if(busy||!image||!valid())return;lock(true);status.textContent='در حال ذخیره…';
 try{const blob=await api.encodeAvatar(canvas);if(!valid())return;const session=await sb.auth.getSession();if(session.data?.session?.user?.id!==uid||!valid())throw Error('session');
 const r=await sb.storage.from(api.AVATAR_BUCKET).upload(api.avatarPath(uid),blob,{upsert:true,contentType:'image/jpeg',cacheControl:'0'});if(r.error)throw r.error;
 if(S.me?.id===uid)setAvatar(uid,blob);if(valid()){closeSheet(1);msg('عکس پروفایل ذخیره شد.');}
 }catch(_){if(valid())status.textContent='ذخیره عکس انجام نشد. دوباره تلاش کنید.';}finally{avatarWrites.delete(uid);if(valid())lock(false);}};
 remove.onclick=()=>{if(busy||!valid())return;askYes('حذف عکس پروفایل','عکس پروفایل حذف شود؟','حذف',async()=>{if(!valid()||busy)return;lock(true);try{const session=await sb.auth.getSession();if(session.data?.session?.user?.id!==uid||!valid())throw Error('session');const r=await sb.storage.from('profile-avatars').remove([uid+'/avatar.jpg']);if(r.error)throw r.error;if(S.me?.id===uid)setAvatar(uid,null);if(valid()){closeSheet(1);msg('عکس پروفایل حذف شد.');}}catch(_){if(valid())status.textContent='حذف عکس انجام نشد.';}finally{avatarWrites.delete(uid);if(valid())lock(false);}});};
}

const ntN=()=>(S.nt||[]).filter(n=>!n.read_at).length;
const bellBtn=()=>`<button class="c rb" onclick="openNt()" aria-label="اعلان‌ها"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${IC.bell}</svg>${ntN()?`<i class="bd">${pn(ntN())}</i>`:''}</button>`;
