/* VerbaLab BR — calculations without storage or external services. */
(function(root){
  'use strict';
  const money = n => Math.round((n + Number.EPSILON) * 100) / 100;
  const sum = xs => money(xs.reduce((a,b)=>a+b,0));
  function check(name,value,min=0,max=1e9,integer=false){
    if(!Number.isFinite(value)||value<min||value>max||(integer&&!Number.isInteger(value))) throw new RangeError('Valor inválido: '+name);
    return value;
  }
  function calculate(p){
    const g=(key,min=0,max=1e9,integer=false)=>check(key, p[key]??0,min,max,integer);
    const salary=g('salary',0);
    const days=g('days',0,30,true), noticeDays=g('noticeDays',0,90,true);
    const thirteenth=g('thirteenth',0,12,true), vacation=g('vacation',0,12,true);
    const fullVacations=g('fullVacations',0,100,true), doubleVacations=g('doubleVacations',0,100,true);
    const balance=money(salary*days/30), notice=money(salary*noticeDays/30);
    const bonus=money(salary*thirteenth/12);
    const holidays=money(salary*(vacation/12+fullVacations+2*doubleVacations));
    const third=money(holidays/3);
    const gross=sum([balance,notice,bonus,holidays,third]);
    const payments=g('payments');
    const directBalance=money(gross-payments);
    const fgtsBase=g('fgtsBase'), fgtsPaid=g('fgtsPaid');
    const fgtsDue=money(fgtsBase*.08), fgtsDifference=money(Math.max(0,fgtsDue-fgtsPaid));
    const fineBase=g('fineBase'), fineRate=g('fineRate',0,40);
    if (![0,20,40].includes(fineRate)) throw new RangeError('Percentual de multa inválido');
    const fine=money(fineBase*fineRate/100);
    const divisor=g('divisor',1,300), hours=g('hours',0,100000), premium=g('premium',50,1000);
    const hourly=salary/divisor;
    const overtime=money(hourly*(1+premium/100)*hours);
    const workdays=g('workdays',1,31,true), restdays=g('restdays',0,30,true);
    if(workdays+restdays>31) throw new RangeError('Dias úteis e repousos devem somar até 31.');
    const dsr=money(overtime/workdays*restdays);
    return {balance,notice,bonus,holidays,third,gross,payments,directBalance,fgtsDue,fgtsDifference,fine,hourly,overtime,dsr,overtimeTotal:sum([overtime,dsr])};
  }
  const api={calculate,money};
  if(typeof module!=='undefined' && module.exports) module.exports=api;
  else root.VerbaLab=api;
})(typeof globalThis!=='undefined'?globalThis:this);
