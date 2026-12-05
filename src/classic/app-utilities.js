// ================= بخش ۴ =================
let MB=[];
async function loadMb(){MB=[];if(!S.cur)return;
 const r=await sb.from('memberships').select('id,user_id,role,started_at,ended_at,history_visible_from,membership_rate_periods(effective_on,hourly_rate)').eq('pharmacy_id',S.cur).order('started_at');
 if(r.error)return fail(r.error);const ids=[...new Set(r.data.map(x=>x.user_id))],nmap={};
 const p=await sb.from('profiles').select('id,full_name').in('id',ids);(p.data||[]).forEach(x=>nmap[x.id]=x.full_name);
 MB=r.data.map(x=>({...x,name:nmap[x.user_id]||'—'}))}
const fd=d=>d?new Date(d).toLocaleDateString('fa-IR',{year:'numeric',month:'2-digit',day:'2-digit'}):'—';
function coopCard(){const me=S.me,ph=curP(),adm=me.is_admin,mine=ph.owner_id==me.id,RL={owner:'مؤسس',pharmacist:'مسئول فنی'},live=curM()&&!curM().ended_at,
 own=MB.find(x=>x.role=='owner'&&!x.ended_at),share=own&&MB.some(x=>x.user_id==me.id&&x.role=='pharmacist'&&!x.ended_at)&&MB.filter(x=>x.role=='pharmacist'&&!x.ended_at).length==1;
 return `<div class="gt np" style="display:flex;justify-content:space-between;align-items:center"><span>${ph.owner_id?'همکاری‌ها':'داروخانهٔ شخصی'}</span><span style="display:flex;gap:8px">${canEditPh(ph)?`<button class="chipb" onclick="editPh('${S.cur}')">ویرایش</button>`:''}${live?`<button class="chipb" onclick="openInv()">+ دعوت</button>`:''}</span></div>
 <div class="gc" style="padding:0 16px">${MB.map(x=>`<div class="lr"><div class="lt"><b>${esc(x.name)}</b><span class="bs"><span class="b">${RL[x.role]||x.role}</span><span class="b ${x.ended_at?'arch':'confirmed'}">${x.ended_at?(ph.owner_id?'پایان‌یافته':'بایگانی'):'فعال'}</span></span></div>
 <small class="mu">شروع ${fd(x.started_at)}${x.ended_at?' · پایان '+fd(x.ended_at):''}</small>
 ${x.role=='pharmacist'&&!x.ended_at&&(x.user_id==me.id||mine||adm)?`<div class="fb np"><button class="d" onclick="endCo('${x.id}',false)">${ph.owner_id?'پایان همکاری':'بایگانی داروخانه'}</button>${adm?`<button class="d" onclick="endCo('${x.id}',true)">پایان اجباری (ادمین)</button>`:''}</div>`:''}</div>`).join('')||'<p class="mu" style="padding:14px 0;margin:0">هنوز عضوی نیست.</p>'}</div>
 ${share?`<div class="gt np">اشتراک تاریخچه با مؤسس</div><p class="mu np" style="margin:-4px 6px 10px;font-size:13px">مؤسس فعلاً شیفت‌های بعد از ${fd(own.history_visible_from)} را می‌بیند. می‌توانید تاریخچهٔ قبل‌تر را هم نشان دهید.</p><div class="gc np"><div class="srow tap"><span class="k">از تاریخ</span>${dsel('h_d')}</div></div><button class="bigp np" onclick="shareH()">نمایش از این تاریخ</button>`:''}`}
function endCo(id,force){const pers=!curP().owner_id;askYes('پایان همکاری',force?'همکاری بدون بررسی تسویه پایان داده شود؟':pers?'داروخانهٔ شخصی بایگانی شود؟ دیگر نمی‌توانید شیفت جدید ثبت کنید و این کار برگشت ندارد؛ ولی همهٔ شیفت‌ها و ساعت‌ها در گزارش‌ها و پروفایل باقی می‌مانند.':'همکاری پایان داده شود؟ فقط وقتی همهٔ شیفت‌ها تسویه شده باشد انجام می‌شود.','تأیید',async()=>{
 const r=await sb.rpc('end_cooperation',{p_membership:id,p_force:force});if(r.error)return fail(r.error);await loadMs();home();msg(pers&&!force?'داروخانه بایگانی شد':'همکاری پایان یافت')})}
async function shareH(){if(curP()?.owner_id)return openReconciliationPreview();msg('انتقال سوابق فقط از مسیر تطبیق توافقی در دفتر مشترک آزمایشی امکان‌پذیر است.',1)}
const CHV='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>';
Object.assign(IC,{help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',chat:'<path d="M4 5h16v11H9l-5 4z"/>',book:'<path d="M5 4h10a4 4 0 0 1 4 4v12H9a4 4 0 0 1-4-4z"/><path d="M5 16a4 4 0 0 1 4-4h10"/>'});
