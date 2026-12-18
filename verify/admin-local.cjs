const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
const origin='https://pharmashift-staging-28102.hooman-sarrasid.workers.dev';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
 try{
 for(const allowed of [false,true]){
 const p=await browser.newPage({serviceWorkers:'block'});
 p.setDefaultTimeout(4500);
 const calls=[],errors=[],ticket={id:'12345678-1234-4567-8910-123456789012',subject:'آزمون محلی',body:'گزارش آزمایشی',created_at:new Date().toISOString(),status:'open'};
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',async r=>{
  const req=r.request(),u=new URL(req.url()),n=u.pathname.split('/').pop();
  if(u.origin===origin && /^(admin\.html|admin-auth\.js|admin-dashboard\.js|admin\.css|base\.css|staging-config\.js|supabase\.min\.js)$/.test(n))return r.fulfill({path:path.resolve(process.argv[2],n)});
  if(u.origin!=='https://zsdtraulvzawcsosqgci.supabase.co')return r.abort();
  calls.push(n);
  let value={};
  if(n==='token')value={user:{id:'qa',app_metadata:{}},access_token:'fake',refresh_token:'fake',expires_in:3600};
  if(n==='ps_admin_access')value=allowed;
  if(n==='ps_admin_center_v3')value={stats:{},subscriptions:{},planning:{},pharmacies:[],members:[],shifts:[],payments:[],activity:[],invites:[],tickets:[ticket]};
  if(n==='ps_admin_ticket'){
   const d=req.postDataJSON();
   if(d.p_id===ticket.id&&d.p_response==='پاسخ آزمایشی')Object.assign(ticket,{status:'closed',response:d.p_response});
  }
  return r.fulfill({json:value,headers:{'access-control-allow-origin':'*'}});
 });
 await p.goto(origin+'/admin.html');
 await p.fill('#admin-user','qa_user');await p.fill('#admin-pass','fake-local-only');await p.click('#admin-login button');
 if(!allowed){
 await p.getByText('دسترسی مدیریت برقرار نشد.',{exact:true}).waitFor();
 assert(!calls.some(n=>n.startsWith('ps_admin_center')));
 assert.equal(await p.locator('#adm').count(),0);
 }else{
 await p.setViewportSize({width:390,height:844});await p.getByLabel('بخش مدیریت').selectOption('support');
 await p.getByText('پاسخ و بستن',{exact:true}).click();
 await p.fill('#ad_response','پاسخ آزمایشی');
 await p.getByText('ارسال پاسخ و بستن',{exact:true}).click();
 await p.getByText('پاسخ: پاسخ آزمایشی',{exact:true}).waitFor();
 assert.equal(calls.filter(x=>x==='ps_admin_ticket').length,1);
 }
 assert.deepEqual(errors,[]);console.log('Local fixture PASS',allowed,calls);
 await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e.message.slice(0,450));process.exitCode=1});
