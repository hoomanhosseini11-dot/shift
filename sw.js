// فارماشیفت — کش نسخه سالم و اعلان Web Push
const VERSION='2.8.115';
const SHELL='pharmashift-shell-'+VERSION;
const shellFiles=['index.html','app.bundle.js','base.css','supabase.min.js','staging-config.js','manifest.webmanifest','icon-192.png','icon-512.png','badge-96.png','src/domain/working-hours.mjs','src/domain/google-account.mjs','src/domain/scheduling.mjs','src/features/planning-workflows.mjs','src/features/recurring-plans.mjs','src/features/planning-ui.mjs','src/features/profile-avatar.mjs','src/ui-refinement-249.css','src/ui-refinement-250.css','src/ui-refinement-251.css','src/ui-refinement-252.css'];
const scope=new URL(self.registration.scope);
const assetURL=p=>new URL(p,scope).href;
function downloadURL(p){
 if(p==='index.html')return scope.href;
 if(p==='app.bundle.js')return assetURL(p)+'?v='+VERSION;
 if(p==='staging-config.js')return assetURL(p)+'?v=2.8.87-prod-r2';
 return assetURL(p);
}
async function completeDownload(url,timeout=45000){
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),timeout);
 try{
  const response=await fetch(url,{cache:url.includes('app.bundle.js?v=')||url.endsWith('/supabase.min.js')?'default':'reload',signal:controller.signal});
  if(!response.ok||response.status!==200)throw Error('Shell download failed: '+response.status);
  // Await the entire body, not just HTTP headers. An interrupted transfer cannot enter the shell.
  const copy=response.clone();
  await copy.arrayBuffer();
  return response;
 }finally{clearTimeout(timer)}
}
async function validShellAsset(p,response){
 if(!response||response.status!==200)return false;
 if(p==='index.html')return (await response.clone().text()).includes("version='"+VERSION+"'");
 if(p==='app.bundle.js')return (await response.clone().text()).includes("APPV='"+VERSION+"'");
 return true;
}
function timeoutFor(p){return /^(app\.bundle|supabase\.min)\.js$/.test(p)?120000:35000}
async function cacheAsset(cache,p){
 const key=assetURL(p),old=await cache.match(key);
 if(await validShellAsset(p,old))return;
 const response=await completeDownload(downloadURL(p),timeoutFor(p));
 if(!await validShellAsset(p,response))throw Error('Shell version mismatch: '+p);
 await cache.put(key,response);
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(SHELL);
 const failures=[];
 // Small files first; a failed large file must not prevent other files being saved.
 const heavy=['supabase.min.js','app.bundle.js'];
 const small=shellFiles.filter(p=>!heavy.includes(p));
 for(let i=0;i<small.length;i+=3){
  const results=await Promise.allSettled(small.slice(i,i+3).map(p=>cacheAsset(cache,p)));
  failures.push(...results.filter(r=>r.status==='rejected'));
 }
 // Download large files one at a time on slow connections.
 for(const p of heavy){try{await cacheAsset(cache,p)}catch(error){failures.push({reason:error})}}
 if(failures.length)throw Error('Shell incomplete; completed files retained: '+failures.length);
 // Install succeeds only once all required files are present. Cache survives failed install.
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
async function navigationResponse(response){
 const headers=new Headers(response.headers);headers.delete('content-encoding');headers.delete('content-length');
 return new Response(await response.arrayBuffer(),{status:response.status,statusText:response.statusText,headers});
}
async function shellResponse(path){
 const cache=await caches.open(SHELL);
 const response=await cache.match(assetURL(path));
 if(await validShellAsset(path,response))return path==='index.html'?navigationResponse(response):response;
 try{
  await cacheAsset(cache,path);
  const fresh=await cache.match(assetURL(path));
  return path==='index.html'?navigationResponse(fresh):fresh;
 }catch(error){
  if(path==='index.html')return new Response('<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>فارماشیفت</title><main style="font-family:sans-serif;text-align:center;padding:48px"><h2>اتصال برقرار نشد</h2><p>فایل‌های برنامه هنوز کامل دریافت نشده‌اند.</p><button onclick="location.reload()">تلاش دوباره</button></main></html>',{headers:{'Content-Type':'text/html; charset=utf-8'},status:503});
  throw error;
 }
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
  const title='اعلان جدید';
  e.waitUntil(self.registration.showNotification(title,{
    body:'برای مشاهده جزئیات، فارماشیفت را باز کنید.',
    icon:new URL('icon-192.png',self.registration.scope).href,
    badge:new URL('badge-96.png',self.registration.scope).href,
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

