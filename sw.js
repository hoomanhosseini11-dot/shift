// فارماشیفت — سرویس‌ورکر اعلان (Web Push)
const SHELL='pharmashift-shell-2.8.87-prod-r1';
const shellFiles=['index.html','app.bundle.js','base.css','supabase.min.js','staging-config.js','manifest.webmanifest','icon-192.png','icon-512.png','badge-96.png','src/domain/working-hours.mjs','src/domain/google-account.mjs','src/domain/scheduling.mjs','src/features/planning-workflows.mjs','src/features/recurring-plans.mjs','src/features/planning-ui.mjs','src/features/profile-avatar.mjs','src/ui-refinement-249.css','src/ui-refinement-250.css','src/ui-refinement-251.css','src/ui-refinement-252.css'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(SHELL);await cache.addAll(shellFiles.map(p=>new URL(p,self.registration.scope).href));await self.skipWaiting();})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('pharmashift-shell-')&&key!==SHELL)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const local=url.pathname.slice(scope.pathname.length);
 if(req.mode==='navigate'&&(local===''||local==='index.html')){e.respondWith(fetch(req).catch(()=>caches.match(new URL('index.html',self.registration.scope).href)));return;}
 if(shellFiles.includes(local)){e.respondWith(fetch(req).catch(()=>caches.match(new URL(local,self.registration.scope).href)));}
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
