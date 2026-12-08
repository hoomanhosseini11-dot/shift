// فارماشیفت — کش نسخه سالم و اعلان Web Push
const VERSION='2.8.91';
const SHELL='pharmashift-shell-'+VERSION;
const shellFiles=['index.html','app.bundle.js','base.css','supabase.min.js','staging-config.js','manifest.webmanifest','icon-192.png','icon-512.png','badge-96.png','src/domain/working-hours.mjs','src/domain/google-account.mjs','src/domain/scheduling.mjs','src/features/planning-workflows.mjs','src/features/recurring-plans.mjs','src/features/planning-ui.mjs','src/features/profile-avatar.mjs','src/ui-refinement-249.css','src/ui-refinement-250.css','src/ui-refinement-251.css','src/ui-refinement-252.css'];
const scope=new URL(self.registration.scope);
const assetURL=p=>new URL(p,scope).href;
function downloadURL(p){
 if(p==='app.bundle.js')return assetURL(p)+'?v='+VERSION;
 if(p==='staging-config.js')return assetURL(p)+'?v=2.8.87-prod-r2';
 return assetURL(p);
}
async function completeDownload(url,timeout=45000){
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),timeout);
 try{
  const response=await fetch(url,{cache:'reload',signal:controller.signal});
  if(!response.ok||response.status!==200)throw Error('Shell download failed: '+response.status);
  // Await the entire body, not just HTTP headers. An interrupted transfer cannot enter the shell.
  const copy=response.clone();
  await copy.arrayBuffer();
  return response;
 }finally{clearTimeout(timer)}
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(SHELL);
 try{
  // Limit competing downloads on slow connections.
  for(let i=0;i<shellFiles.length;i+=3){
   const results=await Promise.allSettled(shellFiles.slice(i,i+3).map(async p=>{
    const response=await completeDownload(downloadURL(p));
    if(p==='index.html'&&!(await response.clone().text()).includes('2.8.91'))throw Error('HTML version mismatch');
    if(p==='app.bundle.js'&&!(await response.clone().text()).includes("APPV='2.8.91'"))throw Error('Bundle version mismatch');
    await cache.put(assetURL(p),response);
   }));
   const failure=results.find(r=>r.status==='rejected');if(failure)throw failure.reason;
  }
 }catch(error){await caches.delete(SHELL);throw error}
 // A failed or incomplete upgrade must never displace the active version.
})()));
self.addEventListener('message',event=>{
 if(event.data?.type==='PHARMASHIFT_ACTIVATE')event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 // Retain one previous shell for pages already open during an explicit update.
 const previous=(await caches.keys()).filter(k=>k.startsWith('pharmashift-shell-')&&k!==SHELL);
 for(const key of previous.slice(0,-1))await caches.delete(key);
 await self.clients.claim();
})()));
async function shellResponse(path){
 const cache=await caches.open(SHELL);
 const response=await cache.match(assetURL(path));
 if(response)return response;
 return completeDownload(downloadURL(path),15000);
}
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const local=url.pathname.slice(scope.pathname.length);
 if(req.mode==='navigate'&&(local===''||local==='index.html')){
  event.respondWith(shellResponse('index.html'));return;
 }
 if(shellFiles.includes(local)){
  // Only the version-bound bundle is served from this shell.
  if(local==='app.bundle.js'&&url.searchParams.has('v')&&url.searchParams.get('v')!==VERSION){
   event.respondWith((async()=>{
    const key='pharmashift-shell-'+url.searchParams.get('v');
    return (await caches.match(assetURL(local),{cacheName:key}))||fetch(req);
   })());return;
  }
  event.respondWith(shellResponse(local));
 }
});

self.addEventListener('push',e=>{
  let d={};
  try{d=e.data?e.data.json():{}}catch(_){d={body:e.data?e.data.text():''}}
  const title='فارماشیفت';
  e.waitUntil(self.registration.showNotification(title,{
    body:'اعلان جدید دارید. برای مشاهده، برنامه را باز کنید.',
    icon:'icon-192.png',
    badge:'badge-96.png',
    dir:'rtl',lang:'fa',
    tag:d.id?('ps-'+d.id):undefined,
    data:{id:d.id||'1',kind:d.kind||''}
  }));
});

self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const {id='1',kind=''}=e.notification.data||{};
  const url=new URL('./',self.registration.scope);
  url.searchParams.set('nt',id);
  e.waitUntil((async()=>{
    const list=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    for(const c of list){
      if('focus' in c&&c.url.startsWith(self.registration.scope)){await c.focus();c.postMessage({type:'nt',id,kind});return}
    }
    if(self.clients.openWindow)await self.clients.openWindow(url.href);
  })());
});
