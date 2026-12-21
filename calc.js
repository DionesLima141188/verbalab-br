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
  const DAY=86400000;
  function parseDate(value){
    if(typeof value!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new RangeError('Informe uma data válida (AAAA-MM-DD).');
    const d=new Date(value+'T00:00:00Z');
    if(!Number.isFinite(d.getTime())||d.toISOString().slice(0,10)!==value||d.getUTCFullYear()<1900||d.getUTCFullYear()>2100) throw new RangeError('Data inválida (1900–2100).');
    return d;
  }
  function iso(date){return date.toISOString().slice(0,10);}
  // Gregorian employment-date arithmetic; 29 February anniversaries use 28 February in non-leap years.
  function anniversary(date,year){
    const month=date.getUTCMonth(), last=new Date(Date.UTC(year,month+1,0)).getUTCDate();
    return new Date(Date.UTC(year,month,Math.min(date.getUTCDate(),last)));
  }
  function dateHelper(start,end,indemnified){
    const a=parseDate(start), b=parseDate(end);
    if(b<a) throw new RangeError('A data de desligamento deve ser igual ou posterior à admissão.');
    if(typeof indemnified!=='boolean') throw new TypeError('Informe se o aviso é integralmente indenizado.');
    let years=b.getUTCFullYear()-a.getUTCFullYear();
    if(b<anniversary(a,b.getUTCFullYear())) years--;
    const suggestedNoticeDays=Math.min(90,30+3*years);
    const appliedDays=indemnified?suggestedNoticeDays:0;
    const projected=new Date(b.getTime()+appliedDays*DAY);
    const thirteenthByYear=[];
    for(let year=b.getUTCFullYear();year<=projected.getUTCFullYear();year++){
      let avos=0;
      for(let month=0;month<12;month++){
        const first=Date.UTC(year,month,1), last=Date.UTC(year,month+1,0);
        const coveredDays= Math.max(0,Math.floor((Math.min(last,projected.getTime())-Math.max(first,a.getTime()))/DAY)+1);
        if(coveredDays>=15) avos++;
      }
      thirteenthByYear.push({year,avos});
    }
    return {years,suggestedNoticeDays,appliedDays,projectedDate:iso(projected),thirteenthByYear};
  }
  const api={calculate,money,dateHelper};
  if(typeof module!=='undefined' && module.exports) module.exports=api;
  else root.VerbaLab=api;
})(typeof globalThis!=='undefined'?globalThis:this);
