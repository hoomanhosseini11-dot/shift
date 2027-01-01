const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8');
const origin='https://pharmashift-staging-28102.hooman-sarrasid.workers.dev/';
const VERSION=source.match(/const VERSION='([^']+)'/)[1];
const SHELL='pharmashift-shell-'+VERSION;
const files=JSON.parse(source.match(/const shellFiles=(\[.*?\]);/)[1].replaceAll("'",'"'));
const actual=f=>fs.readFileSync(path.join(__dirname,'..',f));
function environment(failure,data=new Map()){
 const handlers={},calls=[];
 const cloneCache=key=>({match:async url=>data.get(key)?.get(String(url))?.clone(),put:async(url,r)=>{const body=await r.arrayBuffer();data.get(key).set(String(url),new Response(body,{headers:r.headers}));}});
 const caches={open:async key=>{if(!data.has(key))data.set(key,new Map());return cloneCache(key)},keys:async()=>[...data.keys()],delete:async key=>data.delete(key),match:async(url,{cacheName})=>cloneCache(cacheName).match(url)};
 const self={registration:{scope:origin},clients:{claim:async()=>{}},skipWaiting:async()=>{},addEventListener:(type,fn)=>handlers[type]=fn};
 const fetch=async url=>{calls.push(String(url));if(failure&&String(url).includes('app.bundle.js')){if(failure==='partial')return new Response(new ReadableStream({start(c){c.enqueue(new Uint8Array([1]));c.error(Error('connection reset'))}}));return new Response('failed',{status:503});}
 const pathname=new URL(url).pathname.slice(1)||'index.html',mime=pathname.endsWith('.html')?'text/html':pathname.endsWith('.js')||pathname.endsWith('.mjs')?'application/javascript':pathname.endsWith('.css')?'text/css':'application/octet-stream';
 return new Response(actual(pathname),{headers:{'Content-Type':mime}});};
 vm.runInNewContext(source,{self,caches,fetch,URL,AbortController,setTimeout,clearTimeout,Error,Promise,crypto:require('node:crypto').webcrypto,Headers,Response,Uint8Array});
 return {data,calls,caches,handlers,dispatch(type,props={}){let p;handlers[type]({...props,waitUntil:x=>p=x,respondWith:x=>p=x});return p;}};
}
test('complete install caches every shell file and serves offline without network',async()=>{
 const e=environment();await e.dispatch('install');assert.equal(e.data.get(SHELL).size,files.length);
 const before=e.calls.length;const res=await e.dispatch('fetch',{request:{method:'GET',mode:'navigate',url:origin+'?v=123'}});
 assert.equal(await res.text(),actual('index.html').toString());
 const bundle=await e.dispatch('fetch',{request:{method:'GET',url:origin+'app.bundle.js?v='+VERSION}});
 assert.equal(await bundle.text(),actual('app.bundle.js').toString());assert.equal(e.calls.length,before);
 assert.equal(e.dispatch('fetch',{request:{method:'POST',url:origin+'index.html'}}),undefined);
 assert.equal(e.dispatch('fetch',{request:{method:'GET',url:'https://example.org/index.html'}}),undefined);
});
for(const failure of ['http','partial'])test('failed '+failure+' install retains previous shell',async()=>{
 const e=environment(failure);await e.caches.open('pharmashift-shell-2.8.90');
 await assert.rejects(e.dispatch('install'));assert(e.data.has('pharmashift-shell-2.8.90'));const partial=e.data.get(SHELL);assert.equal(partial.size,files.length-1);assert(!partial.has(origin+'app.bundle.js'));
 const retry=environment(null,e.data);await retry.dispatch('install');assert.equal(retry.calls.length,1);assert(retry.calls[0].includes('app.bundle.js'));assert.equal(partial.size,files.length);
});
