const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const core=read('src/classic/core.js');
const start=core.indexOf('const SB_URL='),end=core.indexOf('const UDOM=',start);
const guard=core.slice(start,end);
const bundle=read('app.bundle.js');
const stage='https://pharmashift-staging-28102.hooman-sarrasid.workers.dev';
const stageDB='https://zsdtraulvzawcsosqgci.supabase.co';
const prod='https://app.pharmashift.ir',prodDB='https://xzdshyqcmmponlltwsfl.supabase.co';
const config={window:{}};vm.runInNewContext(read('staging-config.js'),config);
function execute(origin,url,key=config.window.pharmaShiftStaging.key){
 const app={textContent:''},context={location:{origin},window:{pharmaShiftStaging:{url,key}},document:{querySelector:()=>app}};
 vm.runInNewContext(guard,context);
}
test('actual staging origin and config can start, compiled bundle contains same guard',()=>{
 assert.equal(config.window.pharmaShiftStaging.url,stageDB);assert(bundle.includes(guard));assert.doesNotThrow(()=>execute(stage,stageDB));
});
test('production DB, production domain, other domains and invalid keys are rejected',()=>{
 for(const [origin,url,key] of [[stage,prodDB],[prod,stageDB],[prod,prodDB],['https://example.org',stageDB],[stage,stageDB,'invalid']])assert.throws(()=>execute(origin,url,key),/Staging origin and configuration required/);
});
