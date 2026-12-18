const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=n=>fs.readFileSync(require.resolve('../src/classic/'+n+'.js'),'utf8');
const range=(file,a,b)=>src(file).split(a)[1]?.split(b)[0];
function imports(unit='r'){
 const env=vm.createContext({REPU:unit,IM:[],S:{me:{id:'a'}},fetchAll:async()=>({data:[]})});
 vm.runInContext('const $='+range('core','const $=','const opt=')+'\n'+src('shift-entry').match(/function rateI.*$/m)[0]+'\n'+src('ui-sheets').match(/function jalaliMonthDays.*$/m)[0]+'\n'+src('bulk-shifts'),env);
 return {env,run:s=>vm.runInContext(s,env)};
}
test('bulk and single use one rule for shorthand, thresholds, full amounts and explicit units',()=>{
 for(const unit of ['r','t']){
  const {run}=imports(unit);
  for(const mode of ['hourly','total'])for(const n of [500,999,1000,99999,100000,500000,5000000]){
   assert.equal(run("impConv({n:"+n+"},'"+mode+"')"),run("rateI("+n+",'"+mode+"')"));
  }
  assert.equal(run("impConv(impRate(fa('۵۰۰ هزار تومان')).rate,'hourly')"),5000000);
  assert.equal(run("impConv(impRate('500 ریال').rate,'hourly')"),500);
  assert.equal(run("impConv(impRate('500000 تومان').rate,'hourly')"),5000000);
 }
});
test('bulk validates clock and Persian leap days',()=>{
 const {run}=imports();
 assert.equal(run("impDate('1404/12/30').bad"),1);
 assert.equal(run("impDate('1403/12/30').j[2]"),30);
 assert.equal(run("impTime('9-24:01').s"),undefined);
 assert.equal(run("impTime('23-24:00').e"),'00:00');
 assert.equal(run("impTime('9-9').s"),undefined);
});
test('duplicate lookup rejects failure or a switched user and normalizes seconds',async()=>{
 const {env,run}=imports();
 env.fetchAll=async()=>({error:{code:'42501'}});
 assert.equal(await run("impDup('a',0)"),false);
 env.fetchAll=async()=>({data:[{pharmacy_id:'p',shift_date:'1405/09/21',start_time:'09:00:00'}]});
 assert.equal(await run("impDup('a',0)"),true);
 assert.equal(run("IMD.has(importKey('p','1405/09/21','09:00'))"),true);
 env.S.me.id='b';assert.equal(await run("impDup('a',0)"),false);
});
test('failed contact read preserves own data and cannot overwrite bank fields',async()=>{
 const state={me:{id:'a'},detailsUid:'a',contact:{phone:'prior'},det:{bank_name:'previous'}};
 let writes=0;
 const env=vm.createContext({S:state,readWithSession:async()=>({error:{code:'42501'}}),sb:{rpc:()=>writes++},msg:()=>{}});
 vm.runInContext('async function loadDet()'+range('profile','async function loadDet()','function slide(')+'async function saveDet()'+range('profile','async function saveDet()','function pharmacyList'),env);
 assert.equal(await env.loadDet(),false);assert.equal(state.contact.phone,'prior');assert.equal(state.det.bank_name,'previous');
 await env.saveDet();assert.equal(writes,0);
 state.me.id='b';await env.loadDet();assert.equal(state.det.bank_name,undefined);assert.equal(state.contact.phone,undefined);
});
test('temporary sync errors are retried, permanent refusals require review, storage failures release lock',async()=>{
 const el={dataset:{}},env=vm.createContext({window:{addEventListener(){}},navigator:{onLine:true},document:{getElementById:()=>el,addEventListener(){}},setInterval(){},clearTimeout(){},S:{me:{id:'a'}},privateQueue(){throw Error('storage denied')}});
 vm.runInContext(src('offline-sync'),env);
 for(const status of [0,401,408,429,503])assert.ok(env.temporarySyncError({code:'other'},status));
 assert.ok(!env.temporarySyncError({code:'42501'},403));
 await env.runPrivateSync();assert.equal(el.dataset.state,'storage');assert.equal(vm.runInContext('privateSyncing.size',env),0);
});
