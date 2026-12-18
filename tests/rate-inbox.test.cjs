const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync('src/classic/notifications.js','utf8');
test('rate proposals remain separate from recent and unread notifications', async () => {
 const S = {me:{id:'viewer'}};
 const query = {
  select(){return this}, eq(){return this}, order(){return this},
  limit(){return {data:[{id:'recent'}]}}
 };
 const sb = {
  from(){return query},
  rpc(name){return name==='my_pending_rates'?{data:[{id:'offer'}]}:{}}
 };
 const ctx=vm.createContext({S,sb,fetchAll:()=>({data:[{id:'unread'}]})});
 vm.runInContext(source,ctx);
 await ctx.loadNt();
 assert.equal(S.rateInbox.user,'viewer');
 assert.equal(S.rateInbox.rows[0].id,'offer');
 assert.equal(Array.from(S.nt,x=>x.id).join(','),'recent,unread');
});
