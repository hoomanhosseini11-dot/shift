// فارماشیفت — کش نسخه سالم و اعلان Web Push
const VERSION='2.8.141';
const SHELL='pharmashift-shell-'+VERSION;
const shellFiles=['index.html','terms.html','privacy.html','app.bundle.js','base.css','supabase.min.js','staging-config.js','manifest.webmanifest','icon-192.png','icon-512.png','badge-96.png','src/domain/working-hours.mjs','src/domain/google-account.mjs','src/domain/scheduling.mjs','src/features/planning-workflows.mjs','src/features/recurring-plans.mjs','src/features/planning-ui.mjs','src/features/profile-avatar.mjs','src/ui-refinement-249.css','src/ui-refinement-250.css','src/ui-refinement-251.css','src/ui-refinement-252.css'];
const shellHashes={"index.html":"e23977deb755d008272e482736385a16b84a35ab0d3d561cde961b831fa1e038","terms.html":"a1290f9d2de4e05f0b24536cdbb75d56648ab710858667e07053964e6f858cde","privacy.html":"a5a20cee5e8e48dfb33a0d62af71ba17b0540f6c5002649b1a9b5dd03d7ecd0c","app.bundle.js":"6dd208537b7d551c618f3d4cf862a3679ab321e455ef2ee151d668cab989b7de","base.css":"7912681e4d9a9bc4c14ffc423d115b08ea5d545780fd429192e77f4137337949","supabase.min.js":"4d10099671d1fcb66222742cb1ac078e7801321c019bcfa03da2a70a4671a674","staging-config.js":"e2b772fdbb2cc10fb23a50fd44a62bc65965ae136b66cf1c36ae5aaa5b087b5c","manifest.webmanifest":"9403c4cf7491d324a7590e424318323dcc6f3f409c213b4e2c82a8695e7f8966","icon-192.png":"2e239e8aca3a80799757f87618cbad152d65c1e0ef6732b60e034b1c20e39af6","icon-512.png":"9231ea56d8d7c79f3c546563f16d16944dffa50713d000b5a5e65c4cc1d6364e","badge-96.png":"bbdff3430167a896acbff3e2576793d1904e299bd3abbfb2f21a8f27213bed99","src/domain/working-hours.mjs":"be733630b9136d1a8050d859880d79dedf66cab3fc8f935bd34492394bba89c4","src/domain/google-account.mjs":"fc59d8f7722a37afe61375765de30103649a5db3a987b8326353f2f82f769870","src/domain/scheduling.mjs":"013854ef8a2e03b91a4d3c9d3232d6b207541b47378bb7253cc003a3e3052201","src/features/planning-workflows.mjs":"6bd78b7fcc580e08688e0726d962eb72df5e75b1fc48cc2c1364ac72e74b90ad","src/features/recurring-plans.mjs":"40798d6cdd2261b1c7943b9ced0bd72ef6bfd3096c88d79f2032c535d2adf0e9","src/features/planning-ui.mjs":"62a32cdbd47dde27ea8664081f930dafd78623d8fd7da1c866fce12e5bdd5ff0","src/features/profile-avatar.mjs":"828a9d1d34a030f81d72fdbca578b73603390ce64a933fe324bd450131527849","src/ui-refinement-249.css":"8488fd5b5de1336596027ea7e6e7430a962b54185e593789afc1eb4bb9fc70aa","src/ui-refinement-250.css":"bcecc5d49ded735aa51af2ea2f26e6159dbe89f95a1b4eec1aa61a48ec813401","src/ui-refinement-251.css":"5147f02d3720f3e5a7c80a18f5d9e2496c001b4d49fb0d2703cf9a071a9d1a4a","src/ui-refinement-252.css":"a7d942f2f9f05de083877b740884709d52b493a03b0367d741d2ea9c5a8cbbeb"};
const scope=new URL(self.registration.scope);
const assetURL=p=>new URL(p,scope).href;
function downloadURL(p){
 if(p==='index.html')return scope.href;
 if(p==='app.bundle.js'||p==='supabase.min.js')return assetURL(p)+'?v='+VERSION;
 if(p==='staging-config.js')return assetURL(p)+'?v=2.8.141-staging';
 return assetURL(p);
}
async function completeDownload(url,timeout=45000){
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),timeout);
 try{
  const response=await fetch(url,{cache:'reload',signal:controller.signal});
  if(!response.ok||response.status!==200)throw Error('Shell download failed: '+response.status);
  // The timeout covers the entire body, including interrupted transfers.
  const headers=new Headers(response.headers);
  headers.delete('content-encoding');headers.delete('content-length');
  return new Response(await response.arrayBuffer(),{status:200,headers});
 }finally{clearTimeout(timer)}
}
async function validShellAsset(p,response){
 if(!response||response.status!==200)return false;
 const mime=(response.headers.get('Content-Type')||'').split(';')[0].trim().toLowerCase();
 if(p.endsWith('.js')||p.endsWith('.mjs')){
  if(!/^(application|text)\/(javascript|ecmascript|x-javascript)$/.test(mime))return false;
 }
 if(p.endsWith('.css')&&mime!=='text/css'||p.endsWith('.html')&&mime!=='text/html')return false;
 const bytes=await response.clone().arrayBuffer();
 const digest=await crypto.subtle.digest('SHA-256',bytes);
 return Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')===shellHashes[p];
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
 if(req.mode==='navigate'&&(local==='terms'||local==='privacy')){
  event.respondWith(shellResponse(local+'.html'));return;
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

