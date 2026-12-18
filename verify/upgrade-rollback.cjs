const {chromium}=require('playwright'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const [oldDir,newDir]=process.argv.slice(2).map(x=>path.resolve(x));
let dir=oldDir;
const server=http.createServer((req,res)=>{
 const pathname=new URL(req.url,'http://localhost').pathname;
 res.setHeader('Cache-Control','no-store');
 if(pathname==='/probe'){res.setHeader('Content-Type','text/html');return res.end('<title>QA</title>')}
 const file=path.resolve(dir,'.'+(pathname==='/'?'/index.html':pathname));
 if(!file.startsWith(dir+'/')||!fs.statSync(file,{throwIfNoEntry:false})?.isFile()){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({'.js':'application/javascript','.mjs':'application/javascript','.css':'text/css','.html':'text/html'})[path.extname(file)]||'application/octet-stream');
 res.end(fs.readFileSync(file));
});
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const p=await b.newPage();
 await p.goto('http://127.0.0.1:'+server.address().port+'/probe');
 for(const next of [oldDir,newDir,oldDir,newDir]){
 dir=next;
 const version=fs.readFileSync(path.join(dir,'sw.js'),'utf8').match(/const VERSION='([^']+)'/)[1];
 await p.evaluate(async()=>{
 const sw=navigator.serviceWorker;
 const before=sw.controller;
 const reg=before?await (await sw.ready).update():await sw.register('/sw.js',{updateViaCache:'none'});
 for(let i=0;i<300;i++){
 if(reg.waiting)reg.waiting.postMessage({type:'PHARMASHIFT_ACTIVATE'});
 if(sw.controller&&sw.controller!==before&&sw.controller.state==='activated')return;
 await new Promise(r=>setTimeout(r,50));
 }
 throw Error('activation timeout');
 });
 await p.context().setOffline(true);
 const result=await p.evaluate(async v=>{
 const r=await fetch('/app.bundle.js?v='+v);
 return [r.status,(await (await caches.open('pharmashift-shell-'+v)).keys()).length,Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await r.arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('')];
 },version);
 assert.deepEqual(result,[200,20,crypto.createHash('sha256').update(fs.readFileSync(path.join(dir,'app.bundle.js'))).digest('hex')]);
 console.log(b.version(),version,result[1],result[2].slice(0,12),'offline PASS');
 await p.context().setOffline(false);
 }
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
