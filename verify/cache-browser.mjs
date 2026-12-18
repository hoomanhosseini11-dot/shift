import {createServer} from 'node:http';
import {readFileSync} from 'node:fs';
import {join,extname} from 'node:path';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
import assert from 'node:assert/strict';
const root=process.argv[2]||'.';
const worker=readFileSync(join(root,'sw.js'),'utf8');
const version=worker.match(/const VERSION='([^']+)'/)[1];
const assets=Object.keys(JSON.parse(worker.match(/const shellHashes=(.*);/)[1]));
const allowed=new Set([...assets,'sw.js']);
const server=createServer((req,res)=>{
 const file=req.url.split('?')[0].slice(1)||'index.html';
 if(file==='probe'){res.setHeader('content-type','text/html');return res.end('<title>probe</title>')}
 if(!allowed.has(file)){res.writeHead(404);return res.end()}
 res.setHeader('content-type',({'.html':'text/html','.js':'application/javascript','.mjs':'text/javascript','.css':'text/css','.png':'image/png'})[extname(file)]||'application/manifest+json');
 res.end(readFileSync(join(root,file)));
});
await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
try{
 const page=await browser.newPage();
 await page.goto('http://127.0.0.1:'+server.address().port+'/probe');
 await page.evaluate(async()=>{await navigator.serviceWorker.register('/sw.js');await navigator.serviceWorker.ready});
 await page.waitForFunction(()=>navigator.serviceWorker.controller!==null);
 await page.context().setOffline(true);
 assert.equal(await page.evaluate(async({assets,version})=>{
  for(const name of assets){
   const url=name==='index.html'?'index.html':name+(['supabase.min.js','app.bundle.js'].includes(name)?'?v='+version:'');
   const r=await fetch(url);if(!r.ok||!(await r.arrayBuffer()).byteLength)return name;
  }
  return 'ok';
 },{assets,version}),'ok');
 console.log('PASS offline shell via real Chromium service worker',assets.length,version);
}finally{await browser.close();server.close()}
