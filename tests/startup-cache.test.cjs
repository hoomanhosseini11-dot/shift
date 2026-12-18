const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../sw.js'),'utf8');
const origin='https://app.pharmashift.ir/';
const version = source.match(/^const VERSION='([^']+)'/m)[1];
const shell = 'pharmashift-shell-' + version;
const indexMarker=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const bundleMarker=fs.readFileSync(path.join(__dirname,'../app.bundle.js'),'utf8');
function environment(failure,data=new Map()){
 const handlers={},calls=[];
 const cloneCache=key=>({match:async url=>data.get(key)?.get(String(url))?.clone(),put:async(url,r)=>{data.get(key).set(String(url),r.clone());}});
 const caches={open:async key=>{if(!data.has(key))data.set(key,new Map());return cloneCache(key)},keys:async()=>[...data.keys()],delete:async key=>data.delete(key),match:async(url,{cacheName})=>cloneCache(cacheName).match(url)};
 const self={registration:{scope:origin},clients:{claim:async()=>{}},skipWaiting:async()=>{},addEventListener:(type,fn)=>handlers[type]=fn};
 const fetch=async url=>{calls.push(String(url));if(failure&&String(url).includes('app.bundle.js')){if(failure==='partial')return new Response(new ReadableStream({start(c){c.enqueue(new Uint8Array([1]));c.error(Error('connection reset'))}}));return new Response('failed',{status:503});}
 const file=new URL(url).pathname.slice(1)||'index.html';
 const type=file.endsWith('.html')?'text/html':file.endsWith('.css')?'text/css':file.endsWith('js')?'text/javascript':'application/octet-stream';
 return new Response(fs.readFileSync(path.join(__dirname,'..',file)),{headers:{'Content-Type':type}});};
 vm.runInNewContext(source,{crypto,self,caches,fetch,URL,Headers,Response,AbortController,setTimeout,clearTimeout,Error,Promise});
 return {data,calls,caches,handlers,dispatch(type,props={}){let p;handlers[type]({...props,waitUntil:x=>p=x,respondWith:x=>p=x});return p;}};
}
test('complete install caches every shell file and serves offline without network',async()=>{
 const e=environment();await e.dispatch('install');assert.equal(e.data.get(shell).size,20);
 const before=e.calls.length;const res=await e.dispatch('fetch',{request:{method:'GET',mode:'navigate',url:origin+'?v=123'}});
 assert.equal(await res.text(),indexMarker);
 const bundle=await e.dispatch('fetch',{request:{method:'GET',url:origin+'app.bundle.js?v='+version}});
 assert.equal(await bundle.text(),bundleMarker);assert.equal(e.calls.length,before);
 assert.equal(e.dispatch('fetch',{request:{method:'POST',url:origin+'index.html'}}),undefined);
 assert.equal(e.dispatch('fetch',{request:{method:'GET',url:'https://example.org/index.html'}}),undefined);
});
for(const failure of ['http','partial'])test('failed '+failure+' install retains previous shell',async()=>{
 const e=environment(failure);await e.caches.open('pharmashift-shell-2.8.90');
 await assert.rejects(e.dispatch('install'));assert(e.data.has('pharmashift-shell-2.8.90'));const partial=e.data.get(shell);assert.equal(partial.size,19);assert(!partial.has(origin+'app.bundle.js'));
 const retry=environment(null,e.data);await retry.dispatch('install');assert.equal(retry.calls.length,1);assert(retry.calls[0].includes('app.bundle.js'));assert.equal(partial.size,20);
});
test('repair poisoned 200 responses and stale JS with correct MIME',async()=>{
 const e=environment();await e.dispatch('install');
 for(const [name,type] of [['supabase.min.js','text/html'],['base.css','text/html'],['src/domain/scheduling.mjs','text/javascript']]){
  e.data.get(shell).set(origin+name,new Response('wrong file',{headers:{'Content-Type':type}}));
  const result=await e.dispatch('fetch',{request:{method:'GET',url:origin+name}});
  assert.equal(await result.text(),fs.readFileSync(path.join(__dirname,'..',name),'utf8'));
 }
});
