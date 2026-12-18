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
 await page.route('**/*',async route=>{
  const url=new URL(route.request().url());
  if(url.origin!==origin)return route.fulfill({status:200,contentType:'application/json',body:'[]'});
  const path=url.pathname==='/'?'index.html':url.pathname.slice(1);
  if(!existsSync(join(root,path)))return route.fulfill({status:404,body:''});
  const ext=path.split('.').at(-1),types={html:'text/html',js:'application/javascript',mjs:'application/javascript',css:'text/css',png:'image/png',webmanifest:'application/manifest+json'};
  await route.fulfill({status:200,contentType:types[ext]||'application/octet-stream',body:readFileSync(join(root,path))});
 });
 await page.goto(origin);await page.waitForFunction(()=>typeof home==='function'&&typeof restoreOfflineAppSnapshot==='function');
 await page.waitForFunction(()=>!!document.querySelector('.wl'));
 await page.evaluate(()=>{
  S={me:{id:'u',role:'pharmacist',full_name:'آزمایش'},ms:[{pharmacy_id:'p',pharmacies:{id:'p',name:'شخصی',owner_id:null}}],cur:'p',shifts:[],plan:[],ci:[]};
  REPU='r';window.saved=[];
  fetchAll=async()=>({data:[]});
  existingShiftIntervals=async()=>[];
  registerPharmacyShift=async(p,planned,mode,value)=>{window.saved.push([p.p_start,mode,value]);return {data:'ok'}};
  loadShifts=async()=>{};syncSubNames=async()=>{};home=()=>{};
  openImp();
 });
 page.setDefaultTimeout(4000);
 await page.fill('#i_t','۱۴۰۵/۰۹/۲۱ ساعت ۹ تا ۱۳ ساعتی ۵۰۰۰۰۰۰\n۱۴۰۵/۰۹/۲۱ ساعت ۹ تا ۱۳ ساعتی ۵۰۰۰۰۰۰');
 await page.click('[onclick="impParse()"]');
 await page.waitForSelector('#i_tb .ick');
 assert.equal(await page.locator('.ick:checked').count(),2,await page.textContent('#i_p'));
 await page.click('[onclick="impSave()"]');
 await page.waitForFunction(()=>!IMBUSY);
 assert.deepEqual(await page.evaluate(()=>window.saved),[['09:00','hourly',5000000]]);
 await page.click('[onclick="impParse()"]');
 await page.evaluate(()=>{fetchAll=async()=>({error:{code:'42501'}})});
 await page.click('[onclick="impSave()"]');
 await page.waitForFunction(()=>!IMBUSY);
 assert.equal(await page.evaluate(()=>window.saved.length),1);
 assert.deepEqual(errors,[]);
 console.log('PASS local bulk form: Persian text, rial rate, one submission, no writes on failed check');
}finally{await browser.close()}
