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
  function addMonths(date,n){
    const y=date.getUTCFullYear(),m=date.getUTCMonth()+n;
    const last=new Date(Date.UTC(y,m+1,0)).getUTCDate();
    return new Date(Date.UTC(y,m,Math.min(date.getUTCDate(),last)));
  }
  // Continuous service, inclusive final day; an incomplete acquisition cycle
  // uses complete anniversary months and a fraction of at least 15 days.
  function vacationCycle(start,end){
    const a=parseDate(start),b=parseDate(end);
    if(b<a)throw new RangeError('Desligamento anterior à admissão.');
    const exclusive=new Date(b.getTime()+DAY);
    let periods=exclusive.getUTCFullYear()-a.getUTCFullYear();
    if(anniversary(a,a.getUTCFullYear()+periods)>exclusive)periods--;
    const cycle=anniversary(a,a.getUTCFullYear()+periods);
    let months=0;
    while(months<11 && addMonths(cycle,months+1)<=exclusive)months++;
    const remaining=(exclusive.getTime()-addMonths(cycle,months).getTime())/DAY;
    return {periods,avos:Math.min(12,months+(remaining>=15?1:0)),cycleStart:iso(cycle)};
  }
  function terminationEstimate(p){
    const salary=check('remuneração',p.salary,0.01);
    if(!['dismissal','indirect','resignation'].includes(p.modality))throw new RangeError('Modalidade não disponível.');
    if(!['indemnified','worked','none','manual'].includes(p.noticeMode))throw new RangeError('Aviso inválido.');
    const a=parseDate(p.start),b=parseDate(p.end);
    if(b<a)throw new RangeError('A data final é anterior à admissão.');
    const dismissal=p.modality!=='resignation';
    if(!dismissal && ['indemnified','manual'].includes(p.noticeMode))throw new RangeError('Aviso indenizado pelo empregador não se aplica ao pedido de demissão neste modelo.');
    let t=dateHelper(p.start,p.end,dismissal&&p.noticeMode==='indemnified');
    if(p.noticeMode==='manual'){
      const notice=check('dias de aviso indenizado',p.manualNotice,0,90,true);
      const projected=iso(new Date(b.getTime()+notice*DAY));
      // Recompute annual fractions through projection, preserving the
      // communication year even when the projected end crosses New Year.
      const thirteenthByYear=[];
      const final=parseDate(projected);
      for(let year=b.getUTCFullYear();year<=final.getUTCFullYear();year++){
        let avos=0;
        for(let month=0;month<12;month++){
          const first=Date.UTC(year,month,1),last=Date.UTC(year,month+1,0);
          if(Math.floor((Math.min(last,final.getTime())-Math.max(first,a.getTime()))/DAY)+1>=15)avos++;
        }
        thirteenthByYear.push({year,avos});
      }
      t={...t,appliedDays:notice,projectedDate:projected,thirteenthByYear};
    }
    const cycle=vacationCycle(p.start,t.projectedDate);
    const full=check('férias integrais simples',p.fullVacations??0,0,100,true);
    const double=check('férias integrais em dobro',p.doubleVacations??0,0,100,true);
    if(full+double>cycle.periods)throw new RangeError('Os períodos integrais informados excedem os adquiridos pelas datas.');
    const sameMonth=a.getUTCFullYear()===b.getUTCFullYear()&&a.getUTCMonth()===b.getUTCMonth();
    const last=b.getUTCDate()===new Date(Date.UTC(b.getUTCFullYear(),b.getUTCMonth()+1,0)).getUTCDate();
    const startOfMonth=!sameMonth||a.getUTCDate()===1;
    const suggestedDays=startOfMonth&&last?30:Math.min(30,b.getUTCDate()-(sameMonth?a.getUTCDate()-1:0));
    const days=p.days===undefined? suggestedDays:check('dias de saldo',p.days,0,30,true);
    const vacation=p.vacation===undefined?cycle.avos:check('avos de férias',p.vacation,0,12,true);
    const balance=money(salary*days/30),notice=money(salary*t.appliedDays/30);
    const bonuses=t.thirteenthByYear.map((x,i)=>{
      const avos=p.bonusAvos?.[i]===undefined?x.avos:check('avos de 13º',p.bonusAvos[i],0,12,true);
      return {...x,avos,value:money(salary*avos/12)};
    });
    const vacationProportional=money(salary*vacation/12),vacationFull=money(salary*full),vacationDouble=money(salary*2*double);
    const third=sum([money(vacationProportional/3),money(vacationFull/3),money(vacationDouble/3)]);
    const gross=sum([balance,notice,...bonuses.map(x=>x.value),vacationProportional,vacationFull,vacationDouble,third]);
    const payments=check('pagamentos já feitos',p.payments??0),other=check('outras deduções informadas',p.deductions??0);
    return {...t,cycle,days,suggestedDays,vacation,balance,notice,bonuses,vacationProportional,vacationFull,vacationDouble,third,gross,payments,deductions:other,total:money(gross-payments-other)};
  }
  function fgtsEstimate(p){
    const base=check('base de depósitos',p.base),paid=check('depósitos comprovados',p.paid??0);
    const fineBase=check('base rescisória da multa',p.fineBase??0),fineRate=check('percentual da multa',p.fineRate??0,0,40);
    if(![0,20,40].includes(fineRate))throw new RangeError('Multa inválida.');
    const due=money(base*.08),difference=money(Math.max(0,due-paid)),fine=money(fineBase*fineRate/100);
    return {due,paid,difference,fine,combined:sum([difference,fine])};
  }
  function overtimeEstimate(p){
    const salary=check('remuneração',p.salary,0.01),divisor=check('divisor',p.divisor,1,300);
    const hours=check('horas extras',p.hours??0,0,10000),premium=check('adicional',p.premium??50,50,1000);
    const extraHours=check('horas com segundo adicional',p.extraHours??0,0,10000),extraPremium=check('segundo adicional',p.extraPremium??100,50,1000);
    const workdays=check('dias úteis',p.workdays,1,31,true),restdays=check('repousos',p.restdays,0,30,true);
    if(workdays+restdays>31)throw new RangeError('Dias úteis e repousos devem somar até 31.');
    const hourly=salary/divisor,first=money(hourly*hours*(1+premium/100)),second=money(hourly*extraHours*(1+extraPremium/100));
    const extra=sum([first,second]),dsr=money(extra/workdays*restdays);
    return {hourly,first,second,extra,dsr,total:sum([extra,dsr])};
  }
  const api={calculate,money,dateHelper,vacationCycle,terminationEstimate,fgtsEstimate,overtimeEstimate};
  if(typeof module!=='undefined' && module.exports) module.exports=api;
  else root.VerbaLab=api;
})(typeof globalThis!=='undefined'?globalThis:this);
