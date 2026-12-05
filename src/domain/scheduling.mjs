// Pure reference rules for phase-one planning. Not yet connected to the live UI or RPCs.
const minute = value => {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(value)) throw new Error('invalid_time');
  return Number(value.slice(0,2))*60+Number(value.slice(3));
};
const day = value => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error('invalid_date');
  const date = new Date(value+'T00:00:00Z');
  if (!Number.isFinite(+date)||date.toISOString().slice(0,10)!==value) throw new Error('invalid_date');
  return date;
};
export function durationMinutes(start,end,endDayOffset=0){
  if (![0,1].includes(endDayOffset)) throw new Error('invalid_day_offset');
  const duration=minute(end)+1440*endDayOffset-minute(start);
  if(duration<=0||duration>1440)throw new Error('invalid_duration');
  return duration;
}
export function expandSeries({id,from,through,rules}){
  const first=day(from),last=day(through),rows=[];
  if(last<first||last-first>366*86400000)throw new Error('invalid_range');
  if(!id||!rules.length||rules.length>28)throw new Error('invalid_rules');
  const ids=new Set();
  for(const rule of rules){
    if(!rule.id||ids.has(rule.id)||!Number.isInteger(rule.weekday)||rule.weekday<0||rule.weekday>6)throw new Error('invalid_rule');
    ids.add(rule.id);durationMinutes(rule.start,rule.end,rule.endDayOffset||0);
  }
  for(let date=new Date(first);date<=last;date.setUTCDate(date.getUTCDate()+1)){
    for(const rule of rules){
      if((date.getUTCDay()+1)%7!==rule.weekday)continue; // Saturday = 0.
      const originDate=date.toISOString().slice(0,10);
      rows.push({key:`${id}:${rule.id}:${originDate}`,seriesId:id,ruleId:rule.id,originDate,date:originDate,start:rule.start,end:rule.end,endDayOffset:rule.endDayOffset||0,planState:'accepted',completion:'unreported'});
    }
  }
  return rows;
}
export function recordActual(occurrence,{date,start,end,endDayOffset=0},now){
  if(occurrence.planState!=='accepted'||['confirmed','voided'].includes(occurrence.workStatus)||occurrence.activePayment)throw new Error('locked');
  const duration=durationMinutes(start,end,endDayOffset);
  // now is a Tehran wall-clock timestamp, supplied by the caller; no device timezone inference.
  const finish=+day(date)+minute(start)*60000+duration*60000;
  if(!Number.isFinite(now)||finish>now)throw new Error('not_finished');
  if(!Number.isSafeInteger(occurrence.hourlyRate)||occurrence.hourlyRate<=0)throw new Error('invalid_rate');
  const amount=Math.round(duration*occurrence.hourlyRate/60);
  if(!Number.isSafeInteger(amount))throw new Error('invalid_amount');
  return {...occurrence,date,start,end,endDayOffset,completion:'submitted',workStatus:'pending',amount};
}
export function endSeries(rows,lastAttendanceDate){
  day(lastAttendanceDate);
  return rows.map(row=>row.date>lastAttendanceDate&&row.completion==='unreported'?
    {...row,planState:'cancelled',cancelReason:'series_ended'}:row);
}
export function cancellationAction({workStatus,activePayment,shared}){
  if(activePayment)return 'blocked';
  if(workStatus!=='confirmed')return 'not_confirmed';
  return shared?'request_counterparty_approval':'void_with_reason';
}
export function substituteOffer({pharmacistId,substituteId,pharmacyHourlyRate,overrideHourlyRate,linked}){
  const rate=overrideHourlyRate??pharmacyHourlyRate;
  if(!Number.isSafeInteger(rate)||rate<=0)throw new Error('invalid_rate');
  return {pharmacistId,substituteId,hourlyRate:rate,state:linked?'pending':'declared',completion:'unreported'};
}
export function actualPerformer({pharmacistId,substituteName,linkedUserId,assignmentState}){
  if(assignmentState==='accepted'&&linkedUserId)return linkedUserId;
  if(assignmentState==='declared'&&substituteName)return `unlinked:${substituteName}`;
  return pharmacistId;
}
