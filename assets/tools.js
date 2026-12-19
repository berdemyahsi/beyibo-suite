// PriceParity reference snapshot, 2026-12-01. ISO, market, currency, FX per USD, index, tax.
export const markets = [
  ["US","United States","USD",1,1,0],
  ["GB","United Kingdom","GBP",0.79,0.92,0.2],
  ["CA","Canada","CAD",1.37,0.93,0],
  ["AU","Australia","AUD",1.52,0.88,0.1],
  ["DE","Germany","EUR",0.92,0.95,0.19],
  ["FR","France","EUR",0.92,0.93,0.2],
  ["JP","Japan","JPY",150,0.68,0.1],
  ["KR","South Korea","KRW",1380,0.72,0.1],
  ["CH","Switzerland","CHF",0.88,1.18,0.081],
  ["NO","Norway","NOK",10.8,1.1,0.25],
  ["SE","Sweden","SEK",10.5,0.98,0.25],
  ["NL","Netherlands","EUR",0.92,0.95,0.21],
  ["IE","Ireland","EUR",0.92,0.98,0.23],
  ["SG","Singapore","SGD",1.34,0.85,0.09],
  ["AE","United Arab Emirates","AED",3.6725,0.75,0.05],
  ["SA","Saudi Arabia","SAR",3.75,0.62,0.15],
  ["IT","Italy","EUR",0.92,0.88,0.22],
  ["ES","Spain","EUR",0.92,0.82,0.21],
  ["NZ","New Zealand","NZD",1.65,0.86,0.15],
  ["DK","Denmark","DKK",6.9,1.05,0.25],
  ["BR","Brazil","BRL",5.4,0.45,0],
  ["MX","Mexico","MXN",18.5,0.5,0.16],
  ["PL","Poland","PLN",4,0.55,0.23],
  ["TR","Turkey","TRY",43,0.3,0.2],
  ["CZ","Czechia","CZK",23,0.6,0.21],
  ["CL","Chile","CLP",950,0.55,0.19],
  ["CO","Colombia","COP",4200,0.4,0.19],
  ["MY","Malaysia","MYR",4.45,0.45,0.08],
  ["TH","Thailand","THB",35,0.45,0.07],
  ["ZA","South Africa","ZAR",18,0.42,0.15],
  ["RO","Romania","RON",4.6,0.5,0.19],
  ["HU","Hungary","HUF",370,0.52,0.27],
  ["IL","Israel","ILS",3.7,0.8,0.18],
  ["TW","Taiwan","TWD",32,0.55,0.05],
  ["HK","Hong Kong","HKD",7.8,0.8,0],
  ["PT","Portugal","EUR",0.92,0.72,0.23],
  ["IN","India","INR",84,0.25,0.18],
  ["ID","Indonesia","IDR",16000,0.3,0.11],
  ["PH","Philippines","PHP",57,0.32,0.12],
  ["VN","Vietnam","VND",25000,0.28,0.1],
  ["EG","Egypt","EGP",49,0.22,0.14],
  ["NG","Nigeria","NGN",1600,0.2,0.075]
];

const field = (label, value, type = 'number', max, min = 0) => ({label,value,type,max,min});
const percent = (name,x) => field(name+' (%)',x,'number',100);
const fee = field('Store fee (%)',15,[15,30]);
const area = (name,s) => field(name,s,'textarea');
const text = (name,s) => field(name,s,'text');
const number = x => Math.round((x+Number.EPSILON*Math.abs(x))*100)/100;
const money = x => x == null ? 'N/A' : '$'+number(x).toFixed(2);
export const signedMoney = x => {
  if (x == null || !Number.isFinite(x)) return 'N/A';
  const mag = number(Math.abs(x));
  return (x < 0 && mag > 0 ? '-' : '') + '$' + mag.toFixed(2);
};
const pct = x => x == null ? 'N/A' : number(x*100)+'%';
const divide = (a,b) => b ? a/b : null;
const words = s => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
const lines = s => s.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
const table = (headers,rows,summary,extra={}) => ({headers,rows,summary,...extra});
const fail = message => { throw new Error(message); };

export function parseReport(s,columns) {
  const sep = s.split('\n')[0].includes('\t') ? '\t' : ',';
  let quoted=false, item='', row=[];
  const rows=[];
  for (let i=0; i<=s.length; i++) {
    const c=s[i] ?? '\n';
    if (c==='"') {
      if (quoted && s[i+1]==='"') {item+='"'; i++;}
      else quoted=!quoted;
    } else if (!quoted && (c===sep || c==='\n')) {
      row.push(item.trim()); item='';
      if(c==='\n') {
        if(row.some(Boolean)) rows.push(row);
        row=[];
      }
    } else item+=c;
  }
  if(quoted) fail('Close the quoted CSV field.');
  const headers=(rows.shift()||[]).map(h=>h.toLowerCase().replace(/[^a-z]/g,''));
  const indices=columns.map(keys=>headers.findIndex(h=>keys.includes(h)));
  if(indices.includes(-1)||!rows.length) fail('Include the sample column names and at least one data row.');
  return rows.map((r,i)=>indices.map((idx,j)=>{
    if(!r[idx] || r.length!==headers.length) fail('Check missing or extra fields on row '+(i+2)+'.');
    if(!j) return r[idx];
    const raw=r[idx].replace(/^[$£€]/,'');
    if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(raw)|| !Number.isFinite(+raw.replaceAll(',',''))) fail('Invalid amount on row '+(i+2)+'. Use decimal points.');
    return +raw.replaceAll(',','');
  }));
}

const reviews=[
  ['Access',/login|log in|sign in|locked|password|account/i,4,'Test account recovery on a fresh device and show a retry path.'],
  ['Reliability',/crash|freeze|froze|stuck|lost|deleted|won.t open/i,5,'Replay the reported action after a cold launch and check saved state.'],
  ['Billing',/charg|refund|subscri|trial|cancel|purchase|paid/i,5,'Reconcile receipts with access and test restoration after reinstall.'],
  ['Performance',/slow|lag|battery|loading/i,3,'Measure time to first usable screen on the affected device.'],
  ['Interruptions',/\bads?\b|pop.?up|notification/i,2,'Test delaying the interruption until after a completed task.'],
  ['Usability',/confus|hard|difficult|can.t find|missing/i,2,'Observe a first-time user trying the reported task.'],
  ['Other',/.*/,1,'Request the version, device and steps to reproduce.']
];
const angles=[['Time',/minute|second|hour|faster|instant/i],['Cost',/free|save|price|cost|\$/i],['Pain',/stop|tired|struggle|stuck|lost/i],['Proof',/watch|see how|demo|before/i]];
const metaLabels=['iOS title','iOS subtitle','iOS keywords','Android title','Short description','Full description'];
export const calculators={
  bid:{
    fields:{value:field('Net lifetime value per payer ($)',40),paid:percent('Install to paid',10),margin:percent('Safety margin',20),csv:area('CSV · Keyword, Taps, Installs, Spend','Keyword,Taps,Installs,Spend\nhabit tracker,100,40,120\ndaily reminder,50,10,55\nfocus journal,20,0,12')},
    run({value,paid,margin,csv}) {
      const cpa=value*paid/100;
      const rows=parseReport(csv,[['keyword','keywordtext'],['taps','clicks'],['installs','installstapthrough','tapthroughinstalls'],['spend','cost']]).map(([name,taps,installs,spend])=>{
        if(installs>taps || !Number.isInteger(taps)|| !Number.isInteger(installs)) fail('Use whole counts with installs at or below taps.');
        const max=taps ? cpa*installs/taps : null;
        const bid=x=>max==null?'N/A':Math.floor((max*x+1e-10)*100)/100;
        return [name,money(divide(spend,taps)),money(divide(spend,installs)),bid(.6),bid(1-margin/100),bid(1)];
      });
      return table(['Keyword','Avg CPT','Install CPA','60% cap','Target CPT','Max CPT'],rows,'Break-even CPA per install '+money(cpa)+' · '+money(value)+' per payer. Review zero bids before making changes.');
    }
  },
  intro:{
    fields:{
      fullPrice:field('Full monthly price ($)',9.99),
      introPrice:field('Intro monthly price ($)',2.99),
      introMonths:field('Intro duration (months)',3,'number',6,1),
      basePaid:percent('Baseline install to paid',10),
      introPaid:percent('Intro install to paid',15),
      retention:field('Monthly retention (%)',80,'number',99.99),
      fee
    },
    run({fullPrice,introPrice,introMonths,basePaid,introPaid,retention,fee}){
      if(!(Number.isInteger(introMonths) && introMonths>=1 && introMonths<=6)) fail('Enter a whole number of months from 1 to 6.');
      const r=retention/100, keep=1-fee/100;
      let offerMonths=0, renewalMonths=0;
      for(let m=0;m<12;m++){
        if(m<introMonths) offerMonths+=r**m;
        else renewalMonths+=r**m;
      }
      const fullPayerNet=fullPrice*keep*(offerMonths+renewalMonths);
      const introPayerNet=keep*(introPrice*offerMonths+fullPrice*renewalMonths);
      const baseNet=100*(basePaid/100)*fullPayerNet, introNet=100*(introPaid/100)*introPayerNet;
      const delta=signedMoney(introNet-baseNet);
      const breakEvenRate=introPayerNet>0 ? divide(basePaid*fullPayerNet,introPayerNet*100) : null;
      const breakEven=pct(Number.isFinite(number(breakEvenRate*100)) ? breakEvenRate : null);
      const breakEvenNet=breakEven==='N/A' ? 'N/A' : money(baseNet);
      return table(['Scenario','Paid','Payer','Per 100','Delta'],[
        ['Baseline',pct(basePaid/100),money(fullPayerNet),money(baseNet),'$0.00'],
        ['Intro (in)',pct(introPaid/100),money(introPayerNet),money(introNet),delta],
        ['Break-even',breakEven,money(introPayerNet),breakEvenNet,breakEven==='N/A'?'N/A':'$0.00']
      ],`Break-even: ${breakEven} intro conversion (net delta ${delta} per 100 installs)`);
    }
  },
  ppp:{
    fields:{base:field('US price ($)',9.99),weight:percent('PPP adjustment',65),floor:percent('Minimum share of US price',35),fee},
    run({base,weight,floor,fee}){
      const rows=markets.map(([iso,name,cur,fx,index,tax])=>{
        const share=1+weight/100*(index-1), unit=['JPY','KRW','VND','CLP','IDR','HUF'].includes(cur)?1:100;
        const gross=Math.max(Math.ceil(base*fx*floor/100*unit-1e-8), Math.round(base*fx*share*unit))/unit;
        return [name,cur,gross,pct(tax),number(gross/(1+tax)*(1-fee/100)),number(gross/fx),share<floor/100?'Floor':'PPP'];
      });
      return table(['Market','Currency','Price','Tax','Local net','USD gross','Rule'],rows,'42 markets · '+rows.filter(r=>r[6]==='Floor').length+' at the floor · PriceParity snapshot, 1 Dec 2026.');
    }
  },
  waste:{
    fields:{min:field('Minimum spend',15),size:field('Maximum phrase length',2,[1,2,3]),csv:area('CSV · Search term, Cost, Conversions','Search term,Cost,Conversions\nfree journal template,22,0\nfree journal download,18,0\npaid journal app,38,3\njournal template,20,1')},
    run({min,size,csv}){
      const groups=new Map();
      const input=parseReport(csv,[['searchterm','query','term'],['cost','spend'],['conversions','conv']]);
      input.forEach(([term,cost,conv],i)=>{
        const tokens=words(term),seen=new Set();
        for(let n=1;n<=size;n++) for(let j=0;j+n<=tokens.length;j++) seen.add(tokens.slice(j,j+n).join(' '));
        for(const phrase of seen){
          const g=groups.get(phrase)||{spend:0,conversions:0,ids:[]};
          g.spend+=cost; g.conversions+=conv; g.ids.push(i); groups.set(phrase,g);
        }
      });
      const ids=new Set();
      const rows=[...groups].filter(([,g])=>!g.conversions && g.spend>=min && g.spend>0).map(([k,g])=>{
        g.ids.forEach(id=>ids.add(id)); return [k,'Phrase',number(g.spend),g.ids.length];
      }).sort((a,b)=>b[2]-a[2]);
      return table(['Negative keyword','Match type','Spend','Rows'],rows,rows.length+' candidates · '+number([...ids].reduce((s,i)=>s+input[i][1],0))+' spend across distinct rows. Check brand and delayed conversions first.',{csv:[['Negative keyword','Match type'],...rows.map(r=>r.slice(0,2))]});
    }
  },
  reviews:{
    fields:{input:area('One low-star review per line','Paid twice and no access\nCrashes when I export\nCharged after cancelling my trial\nToo many popups and ads')},
    run({input}){
      const groups=new Map();
      for(const review of lines(input)){
        const [theme,,weight,fix]=reviews.find(([,re])=>re.test(review));
        const g=groups.get(theme)||{count:0,weight,review,fix}; g.count++; groups.set(theme,g);
      }
      const rows=[...groups].map(([name,g])=>[name,g.count,g.count*g.weight,g.review,g.fix]).sort((a,b)=>b[2]-a[2]);
      return table(['Theme','Reports','Severity','Example','Fix to test'],rows,'Product fix brief · Investigate '+rows[0][0].toLowerCase()+' first.',{md:rows.map(([name,n,score,q,fix])=>'## '+name+' ('+n+' reports, score '+score+')\n> '+q+'\n\n'+fix).join('\n\n')});
    }
  },
  hooks:{
    fields:{input:area('One ad per line','Still sorting receipts? See how to file in 30 seconds. Try it now.\nStop losing receipts. Watch a scan. Download today.\nYour receipt organizer.')},
    run({input}){
      const rows=lines(input).map(copy=>{
        const hook=copy.match(/^[^.!?]*[.!?]?/)[0];
        const angle=angles.find(([,re])=>re.test(copy))?.[0]||'General';
        const cta=copy.match(/\b(try|install|download|start|join|get|sign up|learn more|shop)\b/i)?.[0];
        const score=25*(Number(/\?|\d|^stop/i.test(hook))+Number(angle!=='General')+Number(!!cta)+Number(/watch|demo|see how|before|after/i.test(copy)));
        return [score,hook,angle,cta||'Missing',copy];
      }).sort((a,b)=>b[0]-a[0]);
      const [score,hook,angle,cta]=rows[0];
      return table(['Score','Hook','Angle','CTA','Ad copy'],rows,'Creative brief · '+score+'/100 for visible copy signals.',{md:'# '+angle+' concept\n\nOpen with a new version of “'+hook+'”\n\nShow the exact task on screen. Verify any time or price claim.\n\nCTA: '+(cta==='Missing'?'Choose one action':cta)+'\n\nTest one alternate opener with the same footage.'});
    }
  },
  meta:{
    fields:Object.fromEntries(['Pocket Notes','Notes & Task Planner','diary,notes,planner,日記','Pocket Notes','Plan your day and capture ideas','Capture a note offline. Find it by tag later.'].map((s,i)=>['f'+i,(i===5?area:text)(metaLabels[i],s)])),
    run(values){
      const seen=new Set(),dupes=new Set();
      const rows=[30,30,100,30,80,4000].map((limit,i)=>{
        const v=values['f'+i],count=[...v].length,bytes=new TextEncoder().encode(v).length;
        if(i<3) for(const w of words(v)){ if(seen.has(w)) dupes.add(w); seen.add(w); }
        return [metaLabels[i],count,bytes,limit,limit-count,count>limit?'Over':i===2&&bytes>100?'Check bytes':'Within count'];
      });
      return table(['Field','Characters','UTF-8 bytes','Limit','Left','Status'],rows,'Repeated iOS words · '+([...dupes].join(', ')||'None'));
    }
  },
  pay:{
    fields:{cpi:field('Cost per install ($)',2),trial:percent('Install to trial',25),paid:percent('Trial to paid',40),price:field('Monthly price before fee ($)',10),fee,refund:percent('Refunds',5),retention:field('Monthly retention (%)',80,'number',99.99),cr:percent('Tap to install',40)},
    run({cpi,trial,paid,price,fee,refund,retention,cr}){
      const rate=trial*paid/10000,r=retention/100,monthly=price*(1-fee/100)*(1-refund/100),ltv=monthly/(1-r),cac=divide(cpi,rate);
      const months=!rate?'No payers':cpi===0?0:cac<=monthly?1:cac>=ltv?'Never':Math.ceil(Math.log(1-cac/ltv)/Math.log(r)-1e-10);
      const ratio=divide(ltv,cac);
      return table(['Install to paid','Payer CAC','Net payer LTV','LTV/CAC','Payback cycles','Max CPI','Max CPT'],[[pct(rate),money(cac),money(ltv),ratio===null?'N/A':number(ratio),months,money(ltv*rate),money(ltv*rate*cr/100)]],'Break-even install cost '+money(ltv*rate)+' · '+money(monthly)+' net per paid month.');
    }
  },
  funnel:{
    fields:{imps:field('Impressions',10000),taps:field('Taps',500),installs:field('Installs',200),paid:field('Payers',20),spend:field('Spend ($)',500),value:field('Net revenue per payer ($)',40)},
    run({imps,taps,installs,paid,spend,value}){
      if(![imps,taps,installs,paid].every(Number.isInteger)||imps<taps||taps<installs||installs<paid) fail('Use decreasing whole counts from impressions to payers.');
      const cr=divide(installs,taps),rate=divide(paid,installs);
      const rows=[.8,1,1.2].map(factor=>{
        const adjusted=Math.min(1,cr*factor), n=taps*adjusted,p=n*rate;
        return [factor===1?'Observed':factor<1?'CR -20%':'CR +20%',pct(cr===null?null:adjusted),number(n),number(p),money(divide(spend,n)),money(divide(spend,p)),pct(divide(p*value,spend))];
      });
      return table(['Scenario','CR','Installs','Payers','Install CPA','Payer CPA','ROAS'],rows,'TTR '+pct(divide(taps,imps))+' · Install to paid '+pct(rate)+' · Average CPT '+money(divide(spend,taps)));
    }
  },
  proceeds:{
    fields:{market:field('Storefront','GB',markets.map(([code,name,cur])=>[code,name+' ('+cur+')'])),gross:field('Tax-inclusive local price',12),tax:field('VAT or GST override (%)','', 'number',100)},
    run({market,gross,tax}){
      const [,,cur,,,vat]=markets.find(m=>m[0]===market);
      const rate=tax===''?vat:tax/100,base=gross/(1+rate);
      return table(['Commission','Gross','Tax','Excl. tax','Fee','Net proceeds'],[.15,.30].map(f=>[pct(f),gross,number(gross-base),number(base),number(base*f),number(base*(1-f))]),cur+' · '+pct(rate)+' tax included · '+number(base*.15)+' more per sale at 15%.');
    }
  },
  brief:{
    fields:{app:text('App','Pocket Notes'),audience:text('Audience','Students between classes'),hook:text('Opening line','Where did that lecture idea go?'),angle:text('Angle','Capture before the next class'),proof:text('On-screen proof','Record a note in airplane mode and reopen it.'),cta:text('Call to action','Save your first note'),shots:area('Shots in sequence, one per line','Show a crowded notebook\nOpen quick capture\nSave and search the note\nEnd on the saved note')},
    run({app,audience,hook,angle,proof,cta,shots}){
      const json={app,audience,hook,angle,proof,cta,shots:lines(shots)};
      const rows=json.shots.map((s,i)=>[i+1,s]);
      const md=['# '+app+' · UGC brief','Audience: '+audience,'Hook: '+hook,'Angle: '+angle,'Proof: '+proof,'CTA: '+cta,'## Shot list',rows.map(r=>r.join('. ')).join('\n')].join('\n\n');
      return table(['Shot','Direction'],rows,app+' · '+rows.length+' shots',{md,json});
    }
  },
  country:{
    fields:{market:field('Country','US',markets.map(([code,name,cur])=>[code,name+' ('+cur+')'])),base:field('US base price ($)',9.99),weight:percent('PPP adjustment',65),floor:percent('Minimum share of US price',35),tax:field('VAT or GST override (%)','','number',100)},
    run({market,base,weight,floor,tax}){
      const [,name,cur,fx,index,vat]=markets.find(m=>m[0]===market);
      const rate=tax===''?vat:tax/100;
      const share=1+weight/100*(index-1), unit=['JPY','KRW','VND','CLP','IDR','HUF'].includes(cur)?1:100;
      const rule=share<floor/100?'Floor':'PPP';
      const tiers=[...new Set([4.99,number(base),19.99,49.99,99.99])].sort((a,b)=>a-b);
      const rows=tiers.map(usd=>{
        const gross=Math.max(Math.ceil(usd*fx*floor/100*unit-1e-8),Math.round(usd*fx*share*unit))/unit;
        const exTax=gross/(1+rate), net15=exTax*0.85, net30=exTax*0.70;
        return [money(usd),cur+' '+gross,pct(rate),number(net15),number(net30),money(net15/fx)];
      });
      const focus=rows.find(r=>r[0]===money(number(base)))||rows[0];
      return table(['US tier','Local price','Tax','Net 15%','Net 30%','USD net'],rows,name+' ('+cur+'): '+focus[1]+' for '+focus[0]+' US ('+focus[2]+' tax, '+rule+') · '+cur+' '+focus[3]+' ('+focus[5]+') net at 15% vs '+cur+' '+focus[4]+' at 30%.');
    }
  }
};

export const sample=id=>Object.fromEntries(Object.entries(calculators[id].fields).map(([k,f])=>[k,f.value]));
export function calculate(id,input){
  const {fields,run}=calculators[id], values={};
  for (const [k,f] of Object.entries(fields)){
    const s=String(input[k]??'');
    if(id==='meta'){values[k]=s;continue;}
    if((id==='proceeds'||id==='country') && k==='tax' && !s.trim()){values[k]='';continue;}
    if(!s.trim()) fail('Enter '+f.label.toLowerCase()+'.');
    if(Array.isArray(f.type)&&!f.type.some(opt=>String(Array.isArray(opt)?opt[0]:opt)===s)) fail('Select '+f.label+'.');
    if(typeof f.value==='number'||f.type==='number'){
      if(!Number.isFinite(+s)||+s<f.min||+s>(f.max??1e12)) fail('Check '+f.label+'.');
      values[k]=+s;
    } else values[k]=s;
  }
  return run(values);
}

export function csvText(result){
  return (result.csv||[result.headers,...result.rows]).map(row=>row.map(value=>{
    let s=String(value);
    if(typeof value==='string' && /^\s*[=+@\-]/.test(s)) s="'"+s;
    return '"'+s.replaceAll('"','""')+'"';
  }).join(',')).join('\r\n');
}
