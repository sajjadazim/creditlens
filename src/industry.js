// Statistics Norway open data, CC BY 4.0. Industry evidence is aggregate context,
// not a peer distribution, calibrated default probability or lending decision.
const industrySources={
 ratios:'https://www.ssb.no/en/statbank/table/14792/',
 bankruptcies:'https://www.ssb.no/en/statbank/table/14728/',
 market:'https://www.ssb.no/en/statbank/table/14966/',
 survival:'https://www.ssb.no/en/statbank/table/13756/'
}
const industryBands=thresholds.map(t=>grade(t))
function industryAssessment(co,base,data){
 const v={...base,baseGrade:base.grade,baseScore:base.score}
 const x=base.years[0]||{},year=x.end?.slice(0,4)
 const allRatios=data?.ratios?.rows||[],matched=allRatios.find(r=>r.year===year),r=matched||allRatios.filter(r=>!year||r.year<=year).at(-1)||allRatios.at(-1),q=data?.bankruptcies?.rows||[]
 const sectorName=data?.ratios?.label||data?.bankruptcies?.label||data?.section||'Unclassified'
 const metrics=[
 {i:0,label:'Equity / assets',peer:r?.equity,unit:'%',floor:30},
 {i:1,label:'Current ratio',peer:r?.liquidity,unit:'×',floor:1},
 {i:2,label:'EBIT margin',peer:r?.margin,unit:'%',floor:1}
 ].map(m=>({...m,actual:m.i===2&&base.field!=='income'?null:base.metrics[m.i].value,reference:base.metrics[m.i].target}))
 const eligible=base.grade!=='NR'&&['AS','ASA'].includes(co.form)&&x.scope==='SELSKAP'&&x.end?.slice(5)==='12-31'&&matched&&matched.count>=100
 const comparable=metrics.filter(m=>Number.isFinite(m.actual)&&Number.isFinite(m.peer)&&m.peer>0)
 const use=eligible&&comparable.length>=2
 const scoring=base.metrics.map(m=>({...m}))
 if(use){
  for(const m of comparable){
   const ref=Math.max(m.floor,(m.reference+m.peer)/2)
   const points=Math.round(Math.max(0,Math.min(100,m.actual/ref*100)))
   scoring[m.i]={...scoring[m.i],target:ref,points,band:grade(points)}
   m.adjustedReference=ref
  }
  v.score=Math.round(scoring.reduce((s,m)=>s+(m.points??0)*m.weight,0)/base.denominator)
  v.metrics=scoring
  v.grade=grade(Math.min(base.cap??100,v.score))
 }
 const financialGrade=v.grade,financialScore=v.score
 // Compare identical quarters in the same SIC2025 series. No cross-classification
 // splice, no seasonality-blind q/q notch. Counts are not PD or incidence rates.
 const prior=(period)=>String(Number(period.slice(0,4))-1)+period.slice(4)
 const pairs=q.slice(-2).map(row=>({row,previous:q.find(z=>z.period===prior(row.period))}))
 const latest=q.at(-1),quarterEnd=latest&&/^\d{4}K[1-4]$/.test(latest.period)?Date.UTC(Number(latest.period.slice(0,4)),Number(latest.period.at(-1))*3,0):null
 const current=quarterEnd!=null&&Date.now()-quarterEnd>=0&&Date.now()-quarterEnd<=185*86400000
 const comparableCycle=current&&pairs.length===2&&pairs.every(p=>Number.isFinite(p.row.count)&&p.previous&&Number.isFinite(p.previous.count)&&p.previous.count>=20)
 const deteriorating=comparableCycle&&pairs.every(p=>p.row.count>=p.previous.count*1.2)
 let notch=0
 if(use&&deteriorating&&financialGrade!=='NR'){
  const pos=industryBands.indexOf(financialGrade)
  if(pos>=0&&pos<industryBands.length-1){v.grade=industryBands[pos+1];notch=-1}
 }
 // Ensure the original insolvency/negative-equity guardrails cannot be improved.
 if(base.grade==='NR'){v.grade='NR';v.score=null}
 const reasons=[
 use?'Comparable ratio references use 50% original target and 50% SSB sector aggregate, subject to absolute floors (equity 30%, liquidity 1.0x, margin 1%). At least two comparable metrics are required.':'Industry ratios are contextual only; eligible scoring requires annual calendar-year AS/ASA standalone accounts, matching benchmark year, at least 100 sector companies and two comparable metrics.',
 comparableCycle?(deteriorating?'Two latest same-quarter comparisons show at least 20% higher bankruptcies; eligible cases receive at most one downside notch.':'No persistent >=20% same-quarter bankruptcy increase; no cycle notch.'):'Insufficient comparable year-over-year bankruptcy history; no cycle notch.'
 ]
 if(!data?.section)reasons.unshift('No matched SIC2025 industry dataset.')
 if(!r)reasons.unshift('No usable SSB financial ratios for this code.')
 if(r&&year&&year!==r.year)reasons.unshift('Benchmark reporting year differs from the company filing.')
 const result={sector:sectorName,section:data?.section,ratios:r,metrics,market:data?.market,survival:data?.survival,bankruptcies:q,errors:data?.errors||[],fetched:data?.fetched,reasons,use,financialGrade,financialScore,notch,baseGrade:base.grade,finalGrade:v.grade}
 v.industryEvidence=result
 if(v.grade!=='NR')v.reason=base.guard+(use?'Industry-aware financial score: '+financialScore+' / 100; original '+base.score+' / 100. ':'Original financial-risk score retained. ')+(notch?'Industry-cycle downside: one notch. ':'No industry-cycle notch. ')+'Preliminary financial screen only; not calibrated or approved credit.'
 return v
}
function industryLines(e){
 if(!e)return []
 const out=[]
 if(e.ratios){
  out.push(e.sector+' ('+e.ratios.year+', '+display(e.ratios.count,0)+' limited companies): sector aggregates, not medians.')
  out.push(e.metrics.map(m=>m.label+' '+(m.actual==null?'not reported':display(m.actual,2)+m.unit)+' vs '+(m.peer==null?'not reported':display(m.peer,2)+m.unit)).join('; ')+'.')
 }
 if(e.market){const z=e.market;out.push(z.label+' ('+z.year+'): '+display(z.enterprises,0)+' enterprises; turnover '+money(z.turnover==null?null:z.turnover*1e6,'NOK')+'; '+display(z.employed,0)+' employed. Preliminary market data, not a financial peer sample.')}
 if(e.bankruptcies?.length)out.push('Enterprise bankruptcies excluding sole proprietorships: '+e.bankruptcies.slice(-4).map(z=>z.period+' '+display(z.count,0)).join('; ')+'. Counts, not default rates.')
 if(e.survival?.length)out.push('Enterprise birth cohorts (joint standard: '+e.survival[0].label+'): '+e.survival.map(z=>z.age+'-year survival '+display(z.rate,1)+'% ('+z.year+' cohort, n='+display(z.total,0)+')').join('; ')+'. Not a borrower PD.')
 out.push(...e.reasons)
 if(e.errors?.length)out.push('Unavailable datasets: '+e.errors.join(', ')+'.')
 return out
}

// Frozen FY2025 consolidated screens. Positive gaps indicate conservative scores.
const agencyChecks=[
 ['Avinor','985198292',78,'A+','Dec 2026 check','https://om.avinor.no/en/Investor/rating/'],
 ['Aker BP','989795848',70,'BBB','FY2025 report','https://akerbp.com/wp-content/uploads/2026/03/akerbp-annual-report-2025.pdf#page=26'],
 ['Equinor','923609016',79,'AA-','Sep 2026','https://www.equinor.com/investors/debt-and-credit'],
 ['Telenor','982463718',73,'A-','Jun 2026','https://www.telenor.com/investors/debt-financing/credit-ratings/sp-credit-rating-history/'],
 ['Norsk Hydro','914778271',87,'BBB','Investor Day 2026','https://www.hydro.com/globalassets/06-investors/reports-and-presentations/capital-markets-day/investor-day-2026/nhy-investor-day-2026.pdf#page=31']
].map(([name,id,score,rating,date,url])=>({name,id,score,rating,date,url,model:grade(score),gap:industryBands.indexOf(grade(score))-industryBands.indexOf(rating)}))
const avgAbs=values=>values.reduce((sum,n)=>sum+Math.abs(n),0)/values.length
const gaps=agencyChecks.map(a=>a.gap)
const validationText='FY2025 group accounts vs published S&P long-term ratings. Mean absolute gap '+avgAbs(gaps).toFixed(1)+' notches. Positive gaps mean CreditLens rates lower. Equinor includes one notch of state support in its agency rating.'
const trialError=avgAbs(gaps.map((gap,i)=>gap-Math.round(gaps.filter((_,j)=>j!==i).reduce((a,b)=>a+b)/(gaps.length-1))))
const trialText='A common shift fitted on four issuers and tested on the fifth averaged '+trialError.toFixed(1)+' notches of error across five tests. No shift applied. Five large issuers cannot establish accuracy for private companies or default risk.'
function distribution(values,actual){
 const a=values.filter(Number.isFinite).sort((a,b)=>a-b),n=a.length
 const q=p=>{const t=(n-1)*p,i=Math.floor(t);return a[i]+(a[Math.ceil(t)]-a[i])*(t-i)}
 return n<5?{n}:{n,lower:q(.25),median:q(.5),upper:q(.75),rank:Number.isFinite(actual)?Math.round(100*a.reduce((s,z)=>s+(z<actual?1:z===actual?.5:0),0)/n):null}
}
function peerRatios(x){return [pct(x.equity,x.assets),div(x.current,x.due),pct(x.ebit,x.income),pct(x.profit,x.assets),div(x.ebit,x.cost)]}
function peerTable(x,rows){
 return peerRatios(x).map((actual,i)=>{
 const d=distribution(rows.map(r=>r.values[i]),actual)
 const fmt=n=>Number.isFinite(n)?n.toFixed(i===1||i===4?2:1)+(i===1||i===4?'x':'%'):'—'
 return [['Equity / assets','Current ratio','EBIT margin','Net income / assets','EBIT / finance costs'][i],fmt(actual),fmt(d.lower),fmt(d.median),fmt(d.upper),d.rank==null?'—':'P'+d.rank,String(d.n)]
 })
}
const peerHead=['Measure','Subject','P25','Median','P75','Rank','N']
const peerNote='Brønnøysund register sample, not the full sector. Same primary activity, scope and annual period. Prefer same-currency peers with revenue and assets each within 0.25–4x the subject. Below five, use the broader industry sample. Coverage is selective and may be biased. Ratios need five valid peers. Quartiles use linear interpolation. Rank counts half of ties. No grade impact.'
