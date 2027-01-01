const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'../src/classic',f),'utf8');
const list=read('shift-list.js'),save=read('shift-save.js');
const lib=save.slice(0,save.indexOf('function openRejectedShift'))+list.slice(list.indexOf('function allMyHomeRows'),list.indexOf('async function refreshCalendarNet'));
function setup(){
 const S={me:{id:'me',role:'pharmacist'},ms:[{pharmacy_id:'p1',pharmacies:{owner_id:null}},{pharmacy_id:'p2',pharmacies:{owner_id:'owner'}},{pharmacy_id:'arch',ended_at:'2026-12-01',pharmacies:{owner_id:null}}],calAll:[],plan:[],shifts:[],ent:[],_lt:1};
 const ctx=vm.createContext({S,navigator:{onLine:true},historyMoved:s=>s.transferred||0,bal:s=>({paid_confirmed:s.paid||0,paid_pending:s.pendingPay||0}),upcomingPlanningRows:()=>S.modern||[],tehranMinute:()=> '2027-01-01T12:00',shiftMinute:(date,time)=>date+'T'+time,calMulti:()=>true,calHid:()=>S.hidden||[],tj:()=>[1405,10,11],pn:String,fmt:String,RL:()=> 'ریال'});
 vm.runInContext(lib,ctx);return {S,ctx,run:s=>vm.runInContext(s,ctx)};
}
const row=(id,pharmacy_id,status='planned',shift_gdate='2027-01-02',start_time='10:00',extra={})=>({id,pharmacy_id,status,shift_gdate,start_time,pharmacist_id:'me',...extra});
test('independent and shared pending edits allowed; final/shared, paid, foreign, ended, replacement commitment and offline denied',()=>{
 const {S,ctx}=setup();
 assert(ctx.canResubmitShift(row('a','p1','confirmed')));
 assert(ctx.canResubmitShift(row('a','p2','pending')));
 assert(ctx.canResubmitShift(row('a','p2','rejected')));
 for(const r of [row('a','p2','confirmed'),row('a','arch','pending'),row('a','p1','voided'),row('a','p1','confirmed',undefined,undefined,{paid:1}),row('a','p1','confirmed',undefined,undefined,{pharmacist_id:'other'}),row('a','p1','confirmed',undefined,undefined,{transferred:1}),row('a','p1','confirmed',undefined,undefined,{planning:true})])assert(!ctx.canResubmitShift(r));
 S.ent=[{shift_id:'a',status:'pending'}];assert(!ctx.canResubmitShift(row('a','p1','confirmed')));
 S.ent=[];S.offlineOnly=true;assert(!ctx.canResubmitShift(row('a','p1','confirmed')));
});
test('next shift across all pharmacies, upcoming follows filter, archived and rejected excluded',()=>{
 const {S,ctx}=setup();S.plan=[row('late','p1','planned','2027-01-03')];S.calAll=[row('soon','p2'),row('bad','p2','rejected'),row('ended','arch')];S.modern=[row('modern','p2','planned','2027-01-02','15:00',{planning:true,planning_state:'accepted'})];
 assert.equal(ctx.nextFutureRow(ctx.allMyHomeRows(S.plan)).id,'soon');
 assert.deepEqual(Array.from(ctx.homeUpcomingRows(true),r=>r.id),['soon','modern','late']);
 S.hidden=['p2'];assert.deepEqual(Array.from(ctx.homeUpcomingRows(true),r=>r.id),['late']);assert.equal(ctx.nextFutureRow(ctx.allMyHomeRows(S.plan)).id,'soon');
});
test('current month uses projected totals and past month actual; pharmacy filter affects only summary',()=>{
 const {S,run,ctx}=setup();ctx.rows=[{calendar_key:'p1',actual_net:100,projected_net:250,unreported:0},{calendar_key:'p2',actual_net:80,projected_net:400,unreported:1}];
 run('calendarNetRequest={key:calendarNetKey([1405,10]),state:S,rows}');assert.match(ctx.calendarNetLabel([1405,10]),/650/);
 S.hidden=['p2'];assert.match(ctx.calendarNetLabel([1405,10]),/250/);
 S.hidden=[];run('calendarNetRequest={key:calendarNetKey([1405,9]),state:S,rows}');assert.match(ctx.calendarNetLabel([1405,9]),/کارکرد خالص: 180/);
});
