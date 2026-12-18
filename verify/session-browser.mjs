import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=new URL('../',import.meta.url).pathname,origin='https://app.pharmashift.ir';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||chromium.executablePath(),headless:true,args:['--no-sandbox']});
try{
 const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.clock.install();
 let refresh=0;
 const key='sb-xzdshyqcmmponlltwsfl-auth-token';
 await page.addInitScript(key=>{
  localStorage.setItem(key,JSON.stringify({access_token:'dummy',refresh_token:'demo',user:{id:'demo'},expires_at:Math.floor(Date.now()/1000)-30}));
 },key);
 await page.route('**/*',async route=>{
  const url=new URL(route.request().url());
  if(url.pathname==='/auth/v1/token'){
   refresh++;
   if(refresh===2)return route.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({access_token:'new',refresh_token:'new',expires_in:3600,user:{id:'demo',app_metadata:{}}})});
   return route.fulfill({status:429,contentType:'application/json',headers:{'retry-after':'90','access-control-allow-origin':'*'},body:'{"message":"slow down"}'});
  }
  if(url.origin!==origin)return route.fulfill({status:200,contentType:'application/json',body:'[]'});
  const path=url.pathname==='/'?'index.html':url.pathname.slice(1);
  if(!existsSync(join(root,path)))return route.fulfill({status:404,body:''});
  return route.fulfill({path:join(root,path)});
 });
 await page.goto(origin);
 await page.waitForFunction(()=>typeof sb!=='undefined');
 await page.waitForTimeout(600);
 const status=await page.evaluate(key=>({retained:!!localStorage.getItem(key),text:document.querySelector('#app').textContent.slice(0,160)}),key);

 assert.equal(refresh,1);assert.ok(status.retained);assert.match(status.text,/تمدید ورود/);assert.deepEqual(errors,[]);
 await page.clock.runFor(60000);
 assert.equal(refresh,1);
 await page.clock.runFor(61000);
 await page.waitForFunction(key=>JSON.parse(localStorage.getItem(key))?.access_token==='new',key,{timeout:3500});
 assert.equal(refresh,2);assert.deepEqual(errors,[]);
 console.log('PASS real browser expired-session cold start and 429');
}finally{await browser.close()}
