const VERSION='3.1'
const thresholds=[97,94,91,88,85,82,79,76,73,70,67,64,61,57,53,49,43,37,31,21,0]
const grade=n=>Number.isFinite(n)?'AAA AA+ AA AA- A+ A A- BBB+ BBB BBB- BB+ BB BB- B+ B B- CCC+ CCC CCC- CC C'.split(' ')[thresholds.findIndex(t=>n>=t)]||'C':'NR'
const num=x=>Number.isFinite(x)?x:null
const supportedForms=['AS','ASA','SA']
const daysBetween=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000
const registeredText=(x)=>Array.isArray(x)?x.filter(t=>typeof t==='string').join(' ').replace(/\s+/g,' ').trim():typeof x==='string'?x.replace(/\s+/g,' ').trim():''
function entity(x){
 return {id:x.organisasjonsnummer,name:x.navn,form:x.organisasjonsform?.kode,formName:x.organisasjonsform?.beskrivelse,code:x.naeringskode1?.kode||'',industry:x.naeringskode1?.beskrivelse||'',activities:[x.naeringskode1,x.naeringskode2,x.naeringskode3].filter(a=>a?.kode).map(a=>({code:a.kode,label:a.beskrivelse||'',english:industryTitles[a.kode]||''})),activity:registeredText(x.aktivitet),purpose:registeredText(x.vedtektsfestetFormaal),start:x.stiftelsesdato,registered:x.registreringsdatoEnhetsregisteret,city:x.forretningsadresse?.kommune,website:x.hjemmeside,last:x.sisteInnsendteAarsregnskap,employees:x.antallAnsatte,bankrupt:x.konkurs,closing:x.underAvvikling,forced:x.underTvangsavviklingEllerTvangsopplosning}
}
// The profile describes the registered legal entity, even when group figures are selected.
function companyOverview(co){
 const form={AS:'private limited company',ASA:'public limited company',SA:'co-operative'}[co.form]||'registered entity'
 const facts=[co.start?'established in '+co.start.slice(0,4):null,co.city?'registered in '+co.city:null].filter(Boolean)
 const intro='A Norwegian '+form+(facts.length?' '+facts.join(' and '):'')+'.'
 const activities=co.activities||[]
 const primary=activities.find(a=>a.code===co.code)||activities[0]
 const secondary=activities.filter(a=>a!==primary&&a.code!=='00.000'&&a.english).map(a=>a.english)
 const activity=primary?.english?'Primary registered activity: '+primary.english.replace(/\.$/,'')+'.':co.code&&co.code!=='00.000'&&co.industry?'Primary registered activity (Norwegian): '+co.industry.replace(/\.$/,'')+'.':'Primary industry not classified in the register.'
 const summary=[intro,activity,secondary.length?'Other registered activities: '+secondary.map(x=>x.replace(/\.$/,'')).join('; ')+'.':null].filter(Boolean).join(' ')
 return {summary,activity:co.activity||'',purpose:co.purpose||'',source:'Brønnøysund company register; Statistics Norway SIC 2025 English industry labels.'}
}
const excerpt=(s,max=165)=>s.length<=max?s:s.slice(0,max+1).replace(/\s+\S*$/,'').replace(/[.,;: ]+$/,'')+'…'
function normalize(rows,id){
 if(!Array.isArray(rows))throw Error('Unexpected filing format')
 return rows.filter(x=>x.virksomhet?.organisasjonsnummer===id&&['SELSKAP','KONSERN'].includes(x.regnskapstype)&&x.regnskapsperiode?.tilDato).map(x=>{
 const a=x.eiendeler,b=x.egenkapitalGjeld,r=x.resultatregnskapResultat,d=r?.driftsresultat,t=d?.driftsinntekter
 return {scope:x.regnskapstype,end:x.regnskapsperiode.tilDato,start:x.regnskapsperiode.fraDato,currency:x.valuta,closed:x.avviklingsregnskap,filingId:x.id??null,journal:x.journalnr??null,audit:x.revisjon?.ikkeRevidertAarsregnskap===true||x.revisjon?.fravalgRevisjon===true?'Unaudited / audit waived':x.revisjon?.ikkeRevidertAarsregnskap===false&&x.revisjon?.fravalgRevisjon===false?'Audit not waived (opinion not verified)':'Audit status not supplied',accounting:x.regnkapsprinsipper?.regnskapsregler??null,assets:num(a?.sumEiendeler),equity:num(b?.egenkapital?.sumEgenkapital),liabilities:num(b?.gjeldOversikt?.sumGjeld),current:num(a?.omloepsmidler?.sumOmloepsmidler),due:num(b?.gjeldOversikt?.kortsiktigGjeld?.sumKortsiktigGjeld),longTerm:num(b?.gjeldOversikt?.langsiktigGjeld?.sumLangsiktigGjeld),cash:num(a?.sumBankinnskuddOgKontanter),goodwill:num(a?.goodwill),inventory:num(a?.sumVarer),receivables:num(a?.sumFordringer),sales:num(t?.salgsinntekter),income:num(t?.sumDriftsinntekter),ebit:num(d?.driftsresultat),profit:num(r?.aarsresultat),pretax:num(r?.ordinaertResultatFoerSkattekostnad),cost:num(r?.finansresultat?.finanskostnad?.sumFinanskostnad)}
 }).sort((a,b)=>b.end.localeCompare(a.end)||String(b.journal??'').localeCompare(String(a.journal??''))||Number(b.filingId??0)-Number(a.filingId??0))
}
function sector(code){
 const n=parseInt(code,10)
 if(/^64\.2/.test(code||''))return ['Holding companies',0,0]
 if(n>=64&&n<=66)return ['Financial services',0,0]
 if(n>=10&&n<=33)return ['Manufacturing',10,1.8]
 if(n>=41&&n<=43)return ['Construction',8,1.6]
 if(n===47)return ['Retail',5,1.1]
 if(n===46)return ['Wholesale',6,1.5]
 if(n>=49&&n<=53)return ['Transport',10,1.4]
 if(n===55||n===56)return ['Hospitality',10,1.2]
 if(n>=58&&n<=63)return ['Media & technology',18,1.8]
 if(n===68)return ['Real estate',30,1.4]
 if(n>=69&&n<=75)return ['Professional services',15,1.6]
 if(n===6||n===35)return ['Energy',18,1.5]
 return ['General business',12,1.6]
}
const div=(a,b)=>Number.isFinite(a)&&Number.isFinite(b)&&b>0?a/b:null
const pct=(a,b)=>div(a,b)==null?null:100*a/b
const annual=z=>{const days=daysBetween(z.start,z.end);return days>=350&&days<=380}
const money=(n,c='')=>n==null?'Not reported':`${c} ${Math.abs(n)>=1e9?(n/1e9).toLocaleString('en-GB',{maximumFractionDigits:2})+'bn':Math.abs(n)>=1e6?(n/1e6).toLocaleString('en-GB',{maximumFractionDigits:2})+'m':n.toLocaleString('en-GB',{maximumFractionDigits:0})}`.trim()
const display=(n,d=1)=>n==null?'Not reported':n.toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d})
// Keep small-company amounts legible without rounding a nonzero amount to zero.
function reportingScale(years){
 const max=Math.max(0,...years.flatMap(y=>['assets','income','sales','liabilities','equity'].map(k=>Math.abs(y[k]??0))))
 return max>=10000000?{divisor:1e6,label:'Millions'}:max>=10000?{divisor:1e3,label:'Thousands'}:{divisor:1,label:'Units'}
}
function scaledValue(n,scale){
 if(n==null)return '—'
 const v=n/scale.divisor,abs=Math.abs(v)
 if(abs>0&&abs<.005)return v>0?'<0.01':'>-0.01'
 return v.toLocaleString('en-GB',{maximumFractionDigits:2})
}
function screen(co,all,scope='SELSKAP',today=new Date(),accountError=''){
 const [industry,marginTarget,currentTarget]=sector(co.code)
 const years=all.filter(x=>x.scope===scope).sort((a,b)=>b.end.localeCompare(a.end)||String(b.journal??'').localeCompare(String(a.journal??''))).filter((x,i,a)=>a.findIndex(y=>y.end===x.end)===i).slice(0,3)
 const x=years[0]||{},year=parseInt(x.end),field=x.income!=null?'income':'sales'
 const comparable=[]
 for(let i=0;i<years.length;i++){
  const y=years[i],last=comparable.at(-1)
  if(!annual(y)||y.currency!==x.currency||parseInt(y.end)!==year-i||last&&Math.abs(daysBetween(y.end,last.start)-1)>7)break
  comparable.push(y)
 }
 const prev=comparable.at(-1),count=comparable.length
 const growth=count>=2&&prev[field]>0&&x[field]>=0&&x[field]!=null?100*((x[field]/prev[field])**(1/(count-1))-1):null
 const stable=count>=2&&comparable.every(y=>y.ebit!=null)?100*comparable.filter(y=>y.ebit>0).length/count:null
 const formed=Date.parse(co.start),age=Number.isFinite(formed)&&x.end?Math.floor(daysBetween(co.start,x.end)/365.2425):null
 const flag=co.bankrupt===true||co.forced===true||co.closing===true||x.closed===true
 const clear=[co.bankrupt,co.forced,co.closing].every(v=>v===false)
 const metrics=[
 ['Equity / assets',30,pct(x.equity,x.assets),45,'%'],
 ['Current ratio',15,div(x.current,x.due),currentTarget,'×'],
 ['Operating margin',15,pct(x.ebit,x[field]),marginTarget,'%'],
 ['Net income / assets',10,pct(x.profit,x.assets),10,'%'],
 ['EBIT / finance costs',10,div(x.ebit,x.cost),5,'×'],
 ['Annual revenue growth',5,growth,10,'%'],
 ['Profitable operating years',5,stable,100,'%'],
 ['Years since formation',5,age!=null&&age>=0?age:null,10,' yr'],
 ['Registry flags',5,flag?0:clear?1:null,1,'']
 ].map(([label,weight,value,target,unit],i)=>{
 const points=!x.end||value==null?null:Math.round(Math.max(0,Math.min(100,i===5?50+5*value:value/target*100)))
 return {label,weight,value,target,unit,points,band:points==null?(!x.end?'NR':i===4&&x.cost===0||i===1&&x.due===0?'N/A':'MD'):grade(points)}
 })
 const coverage=metrics.reduce((s,m)=>s+(m.points==null?0:m.weight),0)
 const quality='Q'+(coverage>=90?5:coverage>=75?4:coverage>=60?3:coverage>=40?2:coverage?1:0)
 const warnings=[]
 if(x.end&&daysBetween(x.end,today)>540)warnings.push('Accounts are more than 18 months old; request interim figures.')
 if(co.form==='SA')warnings.push('Co-operative legal form: member capital and distributions require review.')
 if(!clear&&!flag)warnings.push('The registry did not explicitly clear all legal-status flags.')
 if(x.audit&&x.audit!=='Audit not waived (opinion not verified)')warnings.push(x.audit+'.')
 if(co.last&&year&&Number(co.last)>year)warnings.push('Registry indicates a newer filing year than the usable selected accounts.')
 if(years.length>1&&count<years.length)warnings.push('Trend excludes non-consecutive, mismatched-currency or irregular periods.')
 if(scope==='SELSKAP'&&all.some(y=>y.scope==='KONSERN'))warnings.push('Group accounts are available. Standalone figures may reflect holding-company/intercompany activity; do not assume group support for the legal entity.')
 if(x.end&&x.cost==null)warnings.push('Finance costs are not reported in structured accounts; debt-service capacity remains unverified.')
 if(x.cost===0)warnings.push('Reported finance costs are zero; coverage ratio not applicable.')
 if(x.due===0)warnings.push('Reported current liabilities are zero; current ratio not applicable.')
 if(x.cost<0)warnings.push('Negative finance costs are excluded from coverage calculations.')
 if(!co.code||/^00(?:\.|$)/.test(co.code))warnings.push('Industry code not classified; general-business assumptions used.')
 const holdingHint=/holdings?|holdingvirksomhet/i.test([co.name,co.industry].filter(Boolean).join(' '))
 const holdingReview=scope==='SELSKAP'&&holdingHint&&x.end&&!(x[field]>0)
 if(x.end&&holdingHint&&!holdingReview)warnings.push('Holding-company name or activity: confirm operating business, intercompany exposures and cash-flow access.')
 const result={industry,field,years,comparable,metrics,coverage,quality,grade:'NR',score:null,warnings}
 const stop=reason=>({...result,reason})
 if(industry==='Holding companies')return stop('Outside scope. Holding companies require an investment and group-support assessment.')
 if(!marginTarget||!supportedForms.includes(co.form))return stop('Outside scope. Standard non-financial AS, ASA and SA accounts only.')
 if(flag)return stop('Bankruptcy or winding-up indicator. Refer for individual review.')
 if(!x.end){if(accountError)return stop('No usable accounts retrieved. Import official JSON to assess this company.')
  if(all.length)return stop('No usable accounts for the selected reporting scope.')
  if(!co.last&&co.start&&daysBetween(co.start,today)>=0&&daysBetween(co.start,today)<365)return stop('No standard accounts returned for this relatively new entity; the first annual filing may not yet be due.')
  if(co.last)return stop('Registry lists a filing year but no usable structured accounts were returned; obtain the original filing.')
  return stop('No standard accounts returned. Filing availability is not established; obtain the original statements.')}
 if(!/^[A-Z]{3}$/.test(x.currency||'')||!annual(x)||Date.parse(x.end)>+today||daysBetween(x.end,today)>730)return stop('Missing currency, nonstandard period or accounts over two years old.')
 if(x.assets==null||x.assets<=0||x.equity>x.assets||x.current>x.assets||x.current<0||x.due<0||x.liabilities<0)return stop('Check balance sheet consistency; positive assets are required.')
 if(x.liabilities!=null&&x.equity!=null&&Math.abs(x.assets-x.equity-x.liabilities)>Math.max(1,Math.abs(x.assets)*0.005))return stop('Balance sheet does not reconcile within 0.5%; review the original filing.')
 if(holdingReview)return stop('Potential non-operating holding entity: no positive reported operating revenue in standalone accounts. Review investments, distributions and standalone cash access; use group scope if available.')
 if(coverage<75||x.equity==null||x.liabilities==null||x.current==null||x.due==null||x.ebit==null||!(x[field]>0))return stop('Requires 75% coverage, reconciled equity and liabilities, current assets and liabilities, positive revenue and EBIT data.')
 const denominator=100-metrics.filter(m=>m.band==='N/A').reduce((n,m)=>n+m.weight,0)
 const score=Math.round(metrics.reduce((s,m)=>s+(m.points??0)*m.weight,0)/denominator)
 const cap=x.equity<0?43:x.cost==null||x.cost<0||coverage<85?67:coverage<95?79:100
 const guard=(cap<100?'Grade ceiling '+grade(cap)+' for '+(x.equity<0?'negative equity':x.cost==null||x.cost<0?'unverified finance costs':'limited coverage')+'. ':'')+(denominator>coverage?'Missing measures earn no points. ':'')
 return {...result,score,cap,guard,denominator,grade:grade(Math.min(cap,score)),reason:guard+'Indicative financial screen only.'}
}
// All language is derived from the exact selected filing; no unsupported business claims.
function memorandum(co,v){
 const x=v.years[0]||{},p=v.comparable?.[1],m=v.metrics,c=x.currency||'',strengths=[],risks=[],follow=[],trends=[]
 if(v.grade==='NR')risks.push(v.reason)
 if(!x.end){if(v.industry==='Holding companies')follow.push('Assess investee values, distributions, guarantees, structural subordination, debt and access to cash. Obtain both parent and consolidated statements.');else if(v.industry==='Financial services')follow.push('Use a financial-institution-specific assessment: regulatory capital, funding and liquidity, asset quality and loss provisions.');else follow.push('Obtain the latest complete financial statements, confirm their legal-entity scope, period, currency and reporting framework.');follow.push('Do not infer a low grade or credit limit from absent or unsupported accounts.');return {summary:`Rating withheld: ${v.reason}`,strengths,risks,follow,trends,stress:null}}
 const fin=(i,label)=>m[i]?.value==null?null:`${label}: ${display(m[i].value)}${m[i].unit}.`
 if(x.end){
  if(m[0].value!=null){const t=fin(0,'Equity / assets');(m[0].value>=m[0].target?strengths:risks).push(t+ (m[0].value<0?' Negative net assets.':` Model full-score reference: ${m[0].target}%.`))}
  if(m[1].value!=null){const t=`Current ratio ${display(m[1].value,2)}×.`;(m[1].value>=m[1].target?strengths:risks).push(t+ (m[1].value<1?' Short-term liabilities exceed current assets.':` Working capital ${money(x.current-x.due,c)}; model reference ${m[1].target}×.`))}
  if(x.ebit!=null)(x.ebit>0?strengths:risks).push(`${x.ebit>0?'Positive operating profit':'Non-positive operating result'} of ${money(x.ebit,c)}${m[2].value!=null?` (${display(m[2].value)}% margin; model reference ${m[2].target}%)`:''}.`)
  if(m[2].value!=null&&m[2].value>0&&m[2].value<m[2].target*.8)risks.push(`Operating margin ${display(m[2].value)}% is below the illustrative ${m[2].target}% reference.`)
  if(x.equity>0&&m[0].value<m[0].target)strengths.push(`Positive net assets of ${money(x.equity,c)}, though the equity ratio is below the illustrative reference.`)
  if(m[1].value>1&&m[1].value<m[1].target)strengths.push(`Positive working capital of ${money(x.current-x.due,c)}; this is not proof of cash availability.`)
  if(x.profit!=null&&x.profit<=0)risks.push(`Net result ${money(x.profit,c)}.`)
  if(m[4].value!=null){(m[4].value>=2?strengths:risks).push(`${display(m[4].value)}× operating profit / finance costs; not a debt-service coverage ratio.`)}
  if(p){for(const [k,l] of [[v.field,'Revenue'],['ebit','Operating profit'],['equity','Equity']])if(p[k]!=null&&x[k]!=null)trends.push(`${l}: ${money(p[k],c)} → ${money(x[k],c)}${p[k]>0?` (${display((x[k]/p[k]-1)*100)}% YoY)`:''}.`)}
 }
 if(/holding/i.test(v.reason))follow.push('Obtain investment holdings, dividend history, intercompany balances, guarantees and standalone cash flow; assess structural subordination.')
 if(m[4].value==null)follow.push('Obtain debt schedules and contractual interest, principal and lease payments; no reliable finance-cost coverage.')
 else follow.push('Reconcile finance costs to interest and debt maturities; obtain operating cash flow and scheduled principal payments.')
 if(v.coverage<90)follow.push('Obtain missing financial inputs listed in the scorecard; do not treat absent fields as zero.')
 if(m[1].value==null||m[1].value<1)follow.push('Review receivables ageing, available facilities and supplier payment terms.')
 if(x.audit!=='Audit not waived (opinion not verified)')follow.push('Verify audited statements and any audit qualifications.')
 follow.push('Confirm current payment history, latest interim accounts and requested exposure before setting a credit limit.')
 const stress=x.ebit!=null&&x.cost>0?{base:div(x.ebit,x.cost),downside:div(x.ebit>0?x.ebit*.75:x.ebit-Math.abs(x.ebit)*.25,x.cost)}:null
 const summary=v.grade==='NR'?`Rating withheld: ${v.reason}`:`${co.name} has an indicative ${v.grade} financial-risk grade (${v.quality}, ${v.coverage}% weighted coverage) using ${v.industry.toLowerCase()} scorecard assumptions. ${x.end?'Latest '+(x.scope==='KONSERN'?'consolidated group':'standalone legal-entity')+' filing ends '+x.end+'. ':''}This is a screening opinion, not an agency rating or credit approval.`
 return {summary,strengths,risks,follow,trends,stress}
}

function scoreDrivers(v){
 if(v.grade==='NR')return 'Score withheld. Resolve the filing or eligibility issue before interpreting score contributions.'
 const gaps=v.metrics.filter(m=>m.band!=='N/A'&&(m.points??0)<100)
 .map(m=>({name:m.label+(m.points==null?' (missing)':''),gap:(100-(m.points??0))*m.weight/(v.denominator||v.coverage)}))
 .sort((a,b)=>b.gap-a.gap).slice(0,3)
 return gaps.length?'Largest gaps from a full financial score, before grade caps and sector notches: '+gaps.map(g=>g.name+' (−'+g.gap.toFixed(1)+' pts)').join(', ')+'.':'All scored measures reached their targets.'
}
function sensitivity(x,loss=25,rise=10){
 if(!Number.isFinite(x.ebit)||!(x.cost>0))return 'Unavailable. This test needs operating profit and positive finance costs.'
 const e=x.ebit,c=x.cost,stressed=e-Math.abs(e)*loss/100
 const head=e>c?'Operating profit could fall '+((e-c)*100/e).toFixed(1)+'% before reaching 1× cover at current costs.':e===c?'Operating profit just covers finance costs.':'Operating profit is already below finance costs.'
 return 'EBIT / finance costs moves from '+(e/c).toFixed(2)+'× to '+(stressed/(c*(1+rise/100))).toFixed(2)+'× if EBIT falls by '+loss+'% of its absolute value and costs rise '+rise+'%. '+head+' This test excludes principal payments and leaves the grade unchanged.'
}
function repayment(cash,interest,principal){
 if(![cash,interest,principal].every(Number.isFinite)||interest<0||principal<0||!Number.isFinite(interest+principal))return 'Enter available cash flow, interest and principal in the same units.'
 const due=interest+principal
 if(!due)return 'No scheduled payments entered. DSCR is undefined.'
 const down=cash-.25*Math.abs(cash)
 return 'User scenario · CFADS '+cash+' / (interest '+interest+' + principal '+principal+'). DSCR '+(cash/due).toFixed(2)+'x base, '+(down/due).toFixed(2)+'x after a 25% cash-flow shock. '+(cash<due?'Base payments exceed cash flow.':down<due?'Stress produces a shortfall.':'Both cases cover scheduled payments.')+' No grade impact.'
}
function repaymentScreen(x){
 if(!x.end)return 'No usable annual filing.'
 const cover=div(x.ebit,x.cost),wc=x.current!=null&&x.due!=null?money(x.current-x.due,x.currency):'unknown'
 const base=cover==null?'Finance-cost cover unavailable':('EBIT covers finance costs '+display(cover,2)+'x, falling to '+display(cover-.25*Math.abs(cover),2)+'x under stress')
 return base+'. Working capital '+wc+'. '+(cover!=null&&cover<1?'Operating earnings fall short of finance costs. ':'')+'Cash flow and scheduled principal require separate verification.'
}
