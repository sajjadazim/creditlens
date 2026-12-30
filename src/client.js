let serial=0,selected=null,records=[],assessment=null,stamp='',accountError=''
let currentMemo=null,lastCandidates=[],identityMethod='',industryContext=null
const say=s=>$('msg').textContent=s
const fmt=x=>x==null?'—':x.toLocaleString('en-GB',{maximumFractionDigits:2})
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const searchKey=x=>String(x||'').trim().normalize('NFKC').toUpperCase().replace(/\s+/g,' ')
const domain=x=>{if(typeof x!=='string'||!x.trim())return '';try{return new URL(/^https?:\/\//i.test(x)?x:'https://'+x).hostname.toLowerCase().replace(/^www\./,'')}catch{return ''}}
const registryBase='https://data.brreg.no/'
function draw(){
 const co=selected,scope=$('scope').value
 const v=assessment=industryAssessment(co,screen(co,records,scope,new Date(),accountError),industryContext),x=v.years[0]||{},ie=v.industryEvidence
 compareScopes(co,v,scope,x)
 v.peerTask=loadPeers(co,v,x)
 $('answer').hidden=false
 $('revert').hidden=!imports.has(co.id)
 $('jsonSource').href=registryBase+'regnskapsregisteret/regnskap/'+co.id
 $('subject').textContent=co.name
 $('meta').textContent=[co.id,co.city,co.formName||co.form,co.start?'Formed '+co.start.slice(0,4):null,co.employees!=null?co.employees.toLocaleString('en-GB')+' registered employees':null].filter(Boolean).join(' · ')
 $('sector').textContent=[v.industry,co.code,co.industry,co.website?domain(co.website):null].filter(Boolean).join(' · ')
 $('band').textContent=v.grade
 $('raw').textContent=v.score==null?'—':v.score+' / 100'
 $('quality').textContent=v.quality+' · '+v.coverage+'%'
 $('note').textContent=v.reason
 $('baselineGrade').textContent='Original financial grade '+v.baseGrade+(v.baseScore!=null?' ('+v.baseScore+'/100)':'')+' · Industry-aware financial grade '+ie.financialGrade+' · Cycle adjustment '+(ie.notch||0)+' notch'
 $('industryHeading').textContent='Industry comparison'+(ie.section?' · '+ie.sector:'')
 $('industryDetails').innerHTML=industryLines(ie).map(t=>'<li>'+esc(t)+'</li>').join('')
 $('industryTable').innerHTML=ie.ratios?'<tr><th>Financial ratio</th><th>Company</th><th>Sector aggregate</th><th>Model target used</th></tr>'+ie.metrics.map(m=>'<tr><td>'+esc(m.label)+'</td><td>'+esc(m.actual==null?'Not reported':display(m.actual,2)+m.unit)+'</td><td>'+esc(m.peer==null?'Not reported':display(m.peer,2)+m.unit)+'</td><td>'+esc(display(m.adjustedReference??m.reference,2)+m.unit)+'</td></tr>').join(''):''
 $('industryStamp').textContent=ie.fetched?'Retrieved '+ie.fetched+' · Statistics Norway, CC BY 4.0. Aggregate context, not a peer ranking or PD.':'Industry data unavailable; original grade retained.'
 const memo=currentMemo=memorandum(co,v),overview=companyOverview(co)
 $('companyOverview').textContent=overview.summary
 $('registeredActivity').textContent=overview.activity||'No activity description supplied.'
 $('registeredPurpose').textContent=overview.purpose||'No statutory purpose supplied.'
 $('memoir').textContent=memo.summary
 $('statusBadge').textContent=v.grade==='NR'?'Needs review':'Indicative assessment'
 $('statusBadge').dataset.state=v.grade==='NR'?'review':'ready'
 $('identityMethod').textContent=identityMethod||'Selected entity'
 $('reportScope').textContent=scope==='KONSERN'?'Consolidated group':'Standalone legal entity'
 $('reportPeriod').textContent=x.end?(x.start||'Unknown')+' – '+x.end:'No usable filing'
 $('reportCurrency').textContent=x.currency||'Not reported'
 $('reportAudit').textContent=x.audit||'Not reported'
 $('reportDate').textContent=stamp?new Date(stamp).toLocaleDateString('en-GB'):'—'
 $('reportFiling').textContent=x.journal?('Journal '+x.journal):'Filing reference unavailable'
 $('snapshot').innerHTML=[['Operating revenue',money(x[v.field],x.currency)],['Operating profit',money(x.ebit,x.currency)],['Equity',money(x.equity,x.currency)],['Working capital',money(x.current!=null&&x.due!=null?x.current-x.due:null,x.currency)]].map(([label,val])=>'<div class="metricCard"><small>'+esc(label)+'</small><b>'+esc(val)+'</b></div>').join('')
 const fillList=(id,lines,fallback)=>$(id).innerHTML=(lines.length?lines:[fallback]).map(t=>'<li>'+esc(t)+'</li>').join('')
 fillList('strengths',memo.strengths,'No specific strengths supported by available figures.')
 fillList('risks',[...(accountError?[accountError]:[]),...memo.risks,...v.warnings],'No specific adverse metric flagged by this limited screen; this is not a clearance.')
 fillList('trends',memo.trends,'Comparable prior-year data is not available.')
 fillList('follow',memo.follow,'Review supporting documentation before any lending decision.')
 memo.drivers=scoreDrivers(v)
 $('drivers').textContent=memo.drivers
 function updateStress(){
 const loss=+$('fall').value,rise=+$('rise').value
 $('fallOut').textContent=loss+'%'
 $('riseOut').textContent=rise+'%'
 $('stressSummary').textContent=memo.scenario=sensitivity(x,loss,rise)
 }
 $('fall').oninput=$('rise').oninput=updateStress
 $('fall').parentElement.parentElement.hidden=!memo.stress
 updateStress()
 $('scoreBar').value=v.score??0
 $('coverageBar').value=v.coverage
 $('breakdown').innerHTML='<tr><th>Measure</th><th>Actual</th><th>Target</th><th>Weight</th><th>Points</th><th>Band</th></tr>'+v.metrics.map(m=>'<tr><td>'+m.label+'</td><td>'+(m.value==null?m.band:m.unit===''?(m.value?'Clear':'Flagged'):fmt(m.value)+m.unit)+'</td><td>'+(m.unit===''?'Clear':m.target+m.unit)+'</td><td>'+m.weight+'%</td><td>'+fmt(m.points)+'</td><td>'+m.band+'</td></tr>').join('')
 const scale=reportingScale(v.years)
 $('units').textContent=scale.label+' in each reported currency · '+(v.field==='income'?'Total operating revenue':'Sales revenue')+' used for scoring'
 $('history').innerHTML='<tr><th>Accounts</th>'+v.years.map(y=>'<th>'+esc(y.end)+'<br>'+esc(y.currency||'')+'</th>').join('')+'</tr>'+Object.entries({income:'Operating revenue',sales:'Sales',ebit:'Operating profit',cost:'Finance costs',profit:'Net income',assets:'Total assets',equity:'Equity',liabilities:'Total liabilities',current:'Current assets',due:'Current liabilities',longTerm:'Long-term liabilities',cash:'Cash and deposits',inventory:'Inventory',receivables:'Receivables',goodwill:'Goodwill'}).map(([k,label])=>'<tr><td>'+label+'</td>'+v.years.map(y=>'<td>'+esc(scaledValue(y[k],scale))+'</td>').join('')+'</tr>').join('')
 $('profileRegistry').href=registryBase+'enhetsregisteret/api/enheter/'+co.id
 $('registry').href=registryBase+'enhetsregisteret/api/enheter/'+co.id
 $('filings').href=registryBase+'regnskapsregisteret/regnskap/'+co.id
 $('stamp').textContent=stamp+' · Data source: '+(identityMethod.includes('Live Brønnøysund')?'Live Brønnøysund accounts':sourceLabel(co.id))
 load({company:co.name+(scope==='KONSERN'?' (group)':''),country:'NO',reg:co.id,currency:x.currency,year:x.end?.slice(0,4),age:v.metrics[7].value,label:'Brønnøysund · '+scope,url:$('filings').href,date:stamp,f:{0:x.assets,1:x.equity,4:x[v.field],5:x.profit,6:x.current,7:x.due}})
}
async function choose(co,method='Selected registry candidate'){
 const token=++serial
 identityMethod=method+' · '+sourceLabel(co.id)
 $('matches').replaceChildren()
 $('answer').hidden=true
 $('advanced').open=false
 assessment=null;load()
 say('Reading accounts for '+co.name+'…')
 let rows=[],error='',context=null
 const accountTask=(async()=>{try{if(sector(co.code)[1]&&supportedForms.includes(co.form))rows=await api('accounts/'+co.id)}catch(e){error=e.message}})()
 const industryTask=(async()=>{try{if(/^\d{2}\.\d{3}$/.test(co.code))context=await api('industry/'+co.code)}catch(e){context={errors:['Industry lookup unavailable']}}})()
 await Promise.all([accountTask,industryTask])
 if(token!==serial)return
 if(rows.length&&!imports.has(co.id)&&!db.companies[co.id])identityMethod=method+' · Live Brønnøysund accounts'
 records=rows;selected=co;industryContext=context;stamp=new Date().toISOString()
 accountError=error
 $('scope').options[0].disabled=!rows.some(y=>y.scope==='SELSKAP')&&rows.some(y=>y.scope==='KONSERN')
 $('scope').options[1].disabled=!rows.some(y=>y.scope==='KONSERN')
 $('scope').value=$('scope').options[0].disabled?'KONSERN':'SELSKAP'
 draw()
 say(error?''+error+' · Retry search or open the source below.':co.name+' · '+(rows.length?'Assessment ready':(!sector(co.code)[1]?'Specialized sector: rating withheld':'No standard accounts returned')))
}
$('scope').onchange=draw
function showCandidates(list){$('matches').replaceChildren();for(const c of list){const b=document.createElement('button');b.type='button';b.textContent=[c.name,c.id,c.form,c.city,c.last?'FY '+c.last:'No year listed',c.website?domain(c.website):''].filter(Boolean).join(' · ');b.onclick=()=>choose(c);$('matches').append(b)}}
$('otherEntity').onclick=()=>{if(!lastCandidates.length){$('query').focus();return}showCandidates(lastCandidates);say('Select a different legal entity.');$('matches').scrollIntoView?.({behavior:'smooth'})}
$('scale').textContent=thresholds.map(t=>grade(t)+' ≥ '+t).join(' · ')
function clear(){
 serial++;assessment=null;selected=null;records=[];accountError='';currentMemo=null;industryContext=null;lastCandidates=[];identityMethod='';$('answer').hidden=true;$('matches').replaceChildren();load()
}
$('manual').onclick=()=>{clear();$('advanced').open=true;say('Enter financials below for the separate analyst rating.');$('company').focus()}
$('reset').onclick=()=>{clear();$('query').value='';say('Case cleared.')}
$('retry').onclick=()=>selected?choose(selected,identityMethod.split(" · ")[0]):document.querySelector('form').requestSubmit()
let pdfLibraryPromise
function loadPdfLibrary(){if(globalThis.PDFLib)return Promise.resolve(globalThis.PDFLib);if(!pdfLibraryPromise)pdfLibraryPromise=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='./pdf-lib.min.js';script.onload=()=>globalThis.PDFLib?resolve(globalThis.PDFLib):reject(Error('PDF library failed to initialize'));script.onerror=()=>reject(Error('PDF library could not load'));document.head.append(script)}).catch(e=>{pdfLibraryPromise=null;throw e});return pdfLibraryPromise}
$('downloadPdf').onclick=async()=>{if(!assessment||!currentMemo||!selected)return;const data=[selected,assessment,{...currentMemo},stamp,identityMethod,accountError],button=$('downloadPdf');button.disabled=true;button.textContent='Creating PDF…';try{button.textContent='Preparing report…';await data[1].peerTask;const bytes=await creditPdf(await loadPdfLibrary(),...data);const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));const a=document.createElement('a');a.href=url;a.download='CreditLens-'+data[0].id+'-'+(data[1].years[0]?.end||'review')+'.pdf';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);say('Credit report PDF downloaded.')}catch(e){say('PDF export failed. Use Print / save PDF instead. '+e.message)}finally{button.disabled=false;button.textContent='Download credit report (PDF)'}}
$('copyReport').onclick=async()=>{if(!assessment||!currentMemo||!selected)return;const x=assessment.years[0]||{},memo=currentMemo;const body=[`CREDITLENS | ${selected.name}`,`Org. no. ${selected.id} · ${x.scope==='KONSERN'?'Consolidated':'Standalone'} · ${x.end||'No filing'}`,'COMPANY OVERVIEW',companyOverview(selected).summary,...(selected.activity?['Registered activity (Norwegian): '+selected.activity]:[]),...(selected.purpose?['Registered purpose (Norwegian): '+selected.purpose]:[]),companyOverview(selected).source,'FINANCIAL ASSESSMENT',memo.summary,memo.drivers,memo.scenario,identityMethod,assessment.scopeLine,assessment.cashNote,assessment.scenario||'','INDUSTRY COMPARISON',...industryLines(assessment.industryEvidence),assessment.peerStatus||'',...(assessment.peerRows?[peerHead,...assessment.peerRows].map(r=>r.join(' | ')):[]),...(assessment.peerRows?[peerNote,'Peer IDs: '+assessment.peerIds.join(', ')]:[]),...Object.values(industrySources),`Grade ${assessment.grade} · Coverage ${assessment.quality} (${assessment.coverage}%)`,'STRENGTHS',...memo.strengths,'RISKS',...(accountError?[accountError]:[]),...memo.risks,...assessment.warnings,'TRENDS',...memo.trends,'DILIGENCE',...memo.follow,`Source: ${$('filings').href}`].join('\n');try{await navigator.clipboard.writeText(body);say('Credit memorandum copied.')}catch{download('txt',body)}}
document.querySelector('form').onsubmit=async e=>{
 e.preventDefault()
 let q=$('query').value.trim(),website=false,host=''
 if(!q)return
 clear();$('advanced').open=false
 const token=serial
 if(/^\d[\d .-]+$/.test(q))q=q.replace(/[ .-]/g,'')
 if(/^https?:\/\//i.test(q)||/^[^\s/]+\.[a-z]{2,}(\/|$)/i.test(q)){
 try{host=domain(q);if(!host)throw Error('Invalid URL');q=host.split('.')[0].replaceAll('-',' ');website=true}catch{say('Check the website address.');return}
 }
 say('Searching snapshot and registry…')
 try{
 let list=await api('search?q='+encodeURIComponent(q))
 if(!list.length&&!website&&/ (AS|ASA|SA)$/i.test(q))list=await api('search?q='+encodeURIComponent(q.replace(/ (AS|ASA|SA)$/i,'')))
 if(token!==serial)return
 lastCandidates=list
 const exact=list.filter(c=>c.id===q||searchKey(c.name)===searchKey(q))
 const siteMatch=website?list.filter(c=>domain(c.website)===host):[]
 const baseName=c=>searchKey(c.name).replace(/ (AS|ASA|SA)$/,'')
 const baseMatches=list.filter(c=>baseName(c)===searchKey(q))
 if(website&&siteMatch.length===1)return choose(siteMatch[0],'Website match in results; verify legal entity')
 if(!website&&exact.length===1)return choose(exact[0],/^\d{9}$/.test(q)?'Exact organisation-number match':'Exact name in results')
 if(!website&&baseMatches.length===1)return choose(baseMatches[0],'One match in results excluding legal suffix; verify entity')
 say(list.length?(website?'Website hint: select the legal entity. Multiple or no exact registered website matches.':'Select the legal entity to assess.'):'No eligible AS, ASA or SA match. Try a shorter name or the nine-digit organisation number.')
 showCandidates(list)
 }catch(e){if(token===serial)say(e.message+' · Retry or use manual entry.')}
}

function researchTable(head,rows){
 return '<thead><tr>'+head.map(s=>'<th>'+esc(s)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(s=>'<td>'+esc(s)+'</td>').join('')+'</tr>').join('')+'</tbody>'
}
function showCalibration(){
 $('agencyTable').innerHTML=researchTable(['Issuer','Score','Model','S&P','Gap','Reference'],agencyChecks.map(a=>[a.name,a.score,a.model,a.rating,(a.gap>0?'+':'')+a.gap,a.date]))
 $('study').textContent=validationText+' '+trialText
 $('references').innerHTML=agencyChecks.map(a=>'<a target="_blank" rel="noopener" href="'+a.url+'">'+a.name+' rating</a> · <a target="_blank" rel="noopener" href="'+registryBase+'regnskapsregisteret/regnskap/'+a.id+'">Accounts</a>').join(' &nbsp; / &nbsp; ')
}
showCalibration()
async function loadPeers(co,v,x){
 const box=$('peerSection')
 box.hidden=true
 if(v.grade==='NR'||!annual(x)||!industrySections[co.code]||co.code==='00.000')return
 box.hidden=false
 $('peerGrid').innerHTML='';$('peerFiles').innerHTML=''
 $('peerMethod').textContent=peerNote+' Requires positive assets and operating income. N varies by measure.'
 $('peerStatus').textContent=v.peerStatus='Retrieving comparable filings…'
 try{
 const data=await api('peers/'+[co.code,co.id,x.scope,x.end].join('/'))
 if(assessment!==v)return
 const pool=data.rows.filter(r=>r.start===x.start)
 const similar=pool.filter(r=>r.currency===x.currency&&['income','assets'].every(k=>x[k]>0&&r[k]>=x[k]/4&&r[k]<=x[k]*4))
 const rows=similar.length>=5?similar:pool
 v.peerStatus=co.code+' · '+x.end+' · '+rows.length+(similar.length>=5?' size-matched filings':' industry filings ('+similar.length+' size matches)')+(data.failed?' · '+data.failed+' lookups failed':'')+(rows.length<5?' · Too few for percentiles':'')
 v.peerRows=peerTable(x,rows)
 v.peerIds=rows.map(r=>r.id)
 $('peerGrid').innerHTML=researchTable(peerHead,v.peerRows)
 $('peerFiles').innerHTML=rows.length?'<summary>Review peer filings ('+rows.length+')</summary>'+rows.map(r=>'<p><a target="_blank" rel="noopener" href="'+registryBase+'regnskapsregisteret/regnskap/'+r.id+'">'+esc(r.name)+' · '+r.id+'</a></p>').join(''):''
 }catch{v.peerStatus='Peer lookup unavailable. The financial grade is unchanged.'}
 if(assessment===v)$('peerStatus').textContent=v.peerStatus
}
function compareScopes(co,v,scope,x){
 const both=['SELSKAP','KONSERN'].map(s=>s===scope?v:industryAssessment(co,screen(co,records,s,new Date(),accountError),industryContext))
 const [a,b]=both
 const labels=['Standalone','Group']
 const available=both.map(t=>t.years[0]?.end)
 const diff=industryBands.indexOf(a.grade)-industryBands.indexOf(b.grade)
 const note=!available.every(Boolean)?'Only available filings can be compared.':available[0]!==available[1]?'Different financial year ends. Compare with caution.':both.some(t=>t.grade==='NR')?'One or both grades withheld.':diff?'Group screens '+Math.abs(diff)+' notch'+(Math.abs(diff)>1?'es':'')+(diff>0?' higher.':' lower.'):'Same grade in both scopes.'
 v.scopeLine=both.map((t,i)=>labels[i]+' '+(available[i]?t.grade+' ('+available[i]+')':'unavailable')).join(' / ')+'. '+note+' No group support assumed.'
 $('scopeCompare').innerHTML=both.map((t,i)=>'<div class="'+(v===t?'chosen':'')+'"><small>'+labels[i]+(v===t?' · selected':'')+'</small><strong>'+(available[i]?t.grade:'—')+'</strong><small>'+(available[i]||'No filing')+'</small></div>').join('')
 $('scopeExplain').textContent=note+' Check which entity owes the debt. Group support requires evidence of an enforceable guarantee.'
 $('cashNote').textContent=v.cashNote=repaymentScreen(x)
 const fields=['cfads','interestDue','principalDue'].map(id=>$(id))
 const update=()=>{$('cashResult').textContent=v.scenario=repayment(...fields.map(f=>f.valueAsNumber))}
 for(const f of fields){f.value='';f.oninput=update}
 $('cashResult').textContent='Enter all three figures to calculate DSCR. Inputs reset when changing scope or company.'
}
