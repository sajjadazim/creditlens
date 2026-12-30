// A portable, client-generated PDF based exclusively on the selected registry report.
// The PDF library is installed with the repository and served from this same Site.
async function creditPdf(lib,co,v,memo,stamp,identityMethod,accountError=''){
 const {PDFDocument,StandardFonts,rgb}=lib,doc=await PDFDocument.create()
 const normal=await doc.embedFont(StandardFonts.Helvetica),bold=await doc.embedFont(StandardFonts.HelveticaBold)
 const W=595.28,H=841.89,M=37,content=W-M*2,ink=rgb(.09,.17,.24),muted=rgb(.29,.38,.45),navy=rgb(.06,.17,.25),green=rgb(.0,.40,.34),light=rgb(.94,.96,.97),line=rgb(.82,.87,.90),white=rgb(1,1,1)
 const x=v.years[0]||{},scope=x.scope==='KONSERN'?'Consolidated group':x.scope==='SELSKAP'?'Standalone legal entity':'No usable filing';const c=x.currency||''
 const clean=(value,f=normal)=>Array.from(String(value??'Not reported').replace(/[‐‑‒–—−]/g,'-').replace(/→/g,' to ').replace(/\u00a0/g,' ').replace(/[\r\n\t]/g,' ')).map(ch=>{try{f.encodeText(ch);return ch}catch{const base=ch.normalize('NFKD').replace(/\p{M}/gu,'');try{f.encodeText(base);return base}catch{return '?'}}}).join('')
 const wrap=(value,max,size,f=normal)=>{const words=clean(value,f).split(/\s+/),lines=[];let current='';for(let word of words){if(f.widthOfTextAtSize(word,size)>max){if(current){lines.push(current);current=''}let segment='';for(let ch of word){if(segment&&f.widthOfTextAtSize(segment+ch,size)>max){lines.push(segment);segment=''}segment+=ch}current=segment;continue}const test=current?current+' '+word:word;if(current&&f.widthOfTextAtSize(test,size)>max){lines.push(current);current=word}else current=test}if(current)lines.push(current);return lines.length?lines:['']}
 let page,y
 function txt(s,x,y,size=10,f=normal,color=ink){page.drawText(clean(s,f),{x,y,size,font:f,color})}
 function rect(x,y,w,h,fill=light,stroke=null){page.drawRectangle({x,y,width:w,height:h,color:fill,...(stroke?{borderColor:stroke,borderWidth:.6}:{})})}
 function rule(y){page.drawLine({start:{x:M,y},end:{x:W-M,y},thickness:.6,color:line})}
 function newPage(label){page=doc.addPage([W,H]);rect(0,H-52,W,52,navy);rect(0,H-55,W,3,green);txt('CreditLens',M,H-33,19,bold,white);const s='NORWAY  |  '+label.toUpperCase();txt(s,W-M-bold.widthOfTextAtSize(s,9),H-31,9,bold,white);y=H-72}
 function ensure(h){if(y-h<55)newPage('Credit memorandum / continued')}
 function paragraph(s,opts={}){const size=opts.size||10,f=opts.bold?bold:normal,color=opts.color||ink,leading=opts.leading||size*1.35;for(const l of wrap(s,opts.width||content,size,f)){ensure(leading);txt(l,opts.x??M,y-size,size,f,color);y-=leading}y-=opts.gap??5}
 function rowCells(cells,widths,options={}){const h=options.h||15;ensure(h+2);if(options.head||options.shade)rect(M,y-h,content,h,options.head?rgb(.88,.92,.94):light);let start=M;cells.forEach((s,i)=>{const ww=widths[i],f=options.head?bold:normal,size=options.size||9;const ss=clean(s,f),xx=i===0?start+6:start+ww-6-f.widthOfTextAtSize(ss,size);txt(ss,Math.max(start+4,xx),y-h+4,size,f,options.head?navy:ink);start+=ww});y-=h;rule(y)}
 function heading(s){ensure(23);txt(s,M,y-13,12,bold,green);y-=20}
 function bulletList(label,items,fallback){heading(label);for(const q of items.length?items:[fallback]){const lines=wrap(q,content-13,9.5);ensure(lines.length*12+4);txt('•',M,y-9.5,9.5,bold,green);for(const l of lines){txt(l,M+12,y-9.5,9.5);y-=12}y-=2}y-=3}
 function columns(leftTitle,left,rightTitle,right){const gap=17,w=(content-gap)/2;const list=(items,fallback)=>(items.length?items:[fallback]).map(t=>wrap(t,w-13,9.3));const L=list(left,'No specific strength evidenced.'),R=list(right,'No material risk flagged by this limited screen; this is not a clearance.');const ht=21+Math.max(L.reduce((a,b)=>a+b.length*11.7+3,0),R.reduce((a,b)=>a+b.length*11.7+3,0));if(ht>260){bulletList(leftTitle,left,'No specific strength evidenced.');bulletList(rightTitle,right,'No material risk flagged by this limited screen; this is not a clearance.');return}ensure(ht+8);for(const [title,ls,xx] of [[leftTitle,L,M],[rightTitle,R,M+w+gap]]){txt(title,xx,y-12,11.4,bold,green);let yy=y-20;for(const l of ls){txt('•',xx,yy-9.3,9,bold,green);for(const t of l){txt(t,xx+12,yy-9.3,9.3);yy-=11.7}yy-=3}}y-=ht+6}
 function value(s){return s==null?'Not reported':s}
 const fnum=(n,d=1)=>n==null?'—':n.toLocaleString('en-GB',{minimumFractionDigits:0,maximumFractionDigits:d})
 newPage('01 / Credit opinion')
 paragraph(co.name,{size:21,bold:true,leading:24,gap:3})
 paragraph([`Org. no. ${co.id}`,co.formName||co.form,co.city,co.start?'Formed '+co.start.slice(0,4):null,co.employees!=null?fnum(co.employees,0)+' registered employees':null].filter(Boolean).join('  |  '),{size:10,color:muted,gap:2})
 paragraph(`${v.industry}${co.code?' / '+co.code:''}  |  ${identityMethod||'Selected registry entity'}`,{size:9,color:muted,gap:6})
 const overview=companyOverview(co)
 heading('Company overview')
 paragraph(overview.summary,{size:9.5,gap:3})
 if(overview.activity&&!co.activities?.some(a=>a.code===co.code&&a.english))paragraph('Registered activity (Norwegian): '+excerpt(overview.activity),{size:9,color:muted,gap:3})
 paragraph('Source: company register; SSB SIC 2025 industry labels. Profile describes the legal entity.',{size:8,color:muted,gap:6})
 const audit=x.audit||'Not reported',period=x.end?`${x.start||'Unknown'} - ${x.end} (${c||'currency missing'})`:'Period unavailable';
 paragraph(`${scope}  |  ${period}  |  Assessed ${stamp?stamp.slice(0,10):'Unknown'}`,{size:9.5,bold:true,gap:3})
 paragraph(`Filing: ${x.journal?'journal '+x.journal:'reference unavailable'}  |  ${audit}`,{size:9,color:muted,gap:8})
 ensure(66);rect(M,y-61,content,61,navy);const cell=content/3;for(const [i,title,val,sub] of [[0,'INDICATIVE GRADE',v.grade,'Experimental, not agency-rated'],[1,'MODEL SCORE',v.score==null?'NR':v.score+' / 100','Financial score, before cap/notch'],[2,'DATA COVERAGE',`${v.quality} / ${v.coverage}%`,'Available model weight']]){const xx=M+i*cell+11;txt(title,xx,y-13,8.5,bold,white);txt(val,xx,y-36,i===0?25:19,bold,white);txt(sub,xx,y-51,7.8,normal,white)}y-=69
 if(v.industryEvidence)paragraph('Original grade '+v.baseGrade+(v.baseScore!=null?' ('+v.baseScore+'/100)':'')+' | Industry-aware financial grade '+v.industryEvidence.financialGrade+' | Cycle adjustment '+(v.industryEvidence.notch||0)+' notch',{size:8.7,bold:true,gap:3})
 paragraph(v.grade==='NR'?v.reason:'Screening opinion, not credit approval. '+v.reason,{size:9,color:muted,gap:7})
 ensure(53);const cards=[['Operating revenue',money(x[v.field],c)],['Operating profit',money(x.ebit,c)],['Equity',money(x.equity,c)],['Working capital',money(x.current!=null&&x.due!=null?x.current-x.due:null,c)]];const gap=6,w=(content-gap*3)/4;for(const [i,[lab,val]] of cards.entries()){const xx=M+i*(w+gap);rect(xx,y-43,w,43,light,line);txt(lab,xx+7,y-14,8,normal,muted);let size=11;while(bold.widthOfTextAtSize(clean(val,bold),size)>w-13&&size>7.5)size-=.5;txt(val,xx+7,y-30,size,bold)}y-=51
 columns('Key strengths',memo.strengths,'Key risks and limitations',[...(accountError?[accountError]:[]),...memo.risks.filter(r=>!x.end||v.grade!=='NR'||r!==v.reason),...v.warnings])
 if(x.end){bulletList('Financial trend',memo.trends,'Comparable prior-year data is unavailable.')
 heading('Illustrative earnings stress');paragraph(memo.stress?`Operating profit / finance costs: ${display(memo.stress.base,2)}x base, ${display(memo.stress.downside,2)}x after 25% earnings deterioration. Finance costs held constant; excludes contractual principal and cash flows.`:'Not available: operating profit and positive reported finance costs are required.',{size:9.5,gap:4})}else paragraph('No usable financial filing: trends and earnings stress cannot be assessed.',{size:9.5,color:muted,gap:6})
 bulletList('Further underwriting',memo.follow,'Review supporting documentation before any lending decision.')
 if(x.end){
 newPage('02 / Financial analysis')
 const scale=reportingScale(v.years)
 paragraph(co.name+'  |  '+scope,{size:14,bold:true,gap:2});paragraph('Historical figures in '+scale.label.toLowerCase()+' of each reported currency. No FX translation. — indicates missing, not zero.',{size:9,color:muted,gap:9})
 const years=v.years||[],columnsCount=years.length||1
 const cols=[M,M+195,...Array.from({length:columnsCount},(_,i)=>M+195+(content-195)*(i+1)/columnsCount)]

 const width=[195,...Array.from({length:columnsCount},()=> (content-195)/columnsCount)]
 rowCells(['Financial statement',...(years.length?years.map(z=>`${z.end?.slice(0,4)||'—'} ${z.currency||''}`):['No filing'])],width,{head:true})
 const fields=[[v.field,'Revenue used for model'],['ebit','Operating profit'],['profit','Net income'],['assets','Total assets'],['equity','Equity'],['liabilities','Total liabilities'],['current','Current assets'],['due','Current liabilities'],['cash','Cash and deposits'],['cost','Finance costs']]
 for(const [i,[key,label]] of fields.entries())rowCells([label,...(years.length?years.map(z=>scaledValue(z[key],scale)):['—'])],width,{shade:i%2===1})
 y-=10;heading('Rating scorecard');paragraph('Targets are research assumptions, with SSB ratio references blended where eligible; not calibrated. MD = missing data; N/A = not applicable; NR = rating withheld.',{size:9,color:muted,gap:5})
 const widths=[183,82,86,57,51,content-459]
 rowCells(['Measure','Actual','Reference','Weight','Points','Band'],widths,{head:true})
 for(const [i,m] of v.metrics.entries()){const actual=m.value==null?m.band:m.unit===''?(m.value?'Clear':'Flagged'):fnum(m.value,2)+m.unit;const target=m.unit===''?'Clear':fnum(m.target,2)+m.unit;rowCells([m.label,actual,target,m.weight+'%',m.points==null?'—':String(m.points),m.band],widths,{shade:i%2===1})}
 y-=10;}else{y-=10}
 if(v.industryEvidence){
 heading('Industry comparison')
 const e=v.industryEvidence
 for(const l of industryLines(e))paragraph(l,{size:8.5,leading:10.2,gap:1.5})
 paragraph('SSB StatBank: 14792 ratios; 14728 bankruptcies; 14966 market; 13756 survival. CC BY 4.0. Retrieved '+(e.fetched||'unavailable')+'.',{size:8.4,color:muted,gap:4})
 }
 if(v.peerStatus){
 newPage('03 / Peer analysis')
 paragraph(co.name,{size:17,bold:true,leading:20})
 paragraph(scope+'  |  '+v.peerStatus,{size:10,color:green,gap:12})
 if(v.peerRows){
 const pw=[135,70,69,69,69,66,content-478]
 rowCells(peerHead,pw,{head:true,h:21})
 v.peerRows.forEach((r,i)=>rowCells(r,pw,{shade:i%2===0,h:20}))
 y-=10
 paragraph(peerNote+' Positive assets and operating income required. N counts valid observations.',{size:9,color:muted})
 if(v.peerIds.length)paragraph('Peer organisation numbers: '+v.peerIds.join(', '),{size:8.5,color:muted})
 }
 y-=12
 heading('Model calibration / independent ratings')
 paragraph(validationText,{size:9.5})
 const aw=[130,60,65,65,55,content-375]
 rowCells(['Issuer','Score','Model','S&P','Gap','Reference'],aw,{head:true,h:19})
 agencyChecks.forEach((a,i)=>rowCells([a.name,a.score,a.model,a.rating,(a.gap>0?'+':'')+a.gap,a.date],aw,{shade:i%2===0,h:19}))
 y-=10
 paragraph(trialText,{size:9.5})
 paragraph('Sources: issuer disclosures and Brønnøysund group filings. See Model calibration on CreditLens for links.',{size:8.5,color:muted})
 }
 heading('Sources and model limitations');paragraph(`Company record: https://data.brreg.no/enhetsregisteret/api/enheter/${co.id}`,{size:8.7,color:muted,gap:2});paragraph(`Accounts: https://data.brreg.no/regnskapsregisteret/regnskap/${co.id}`,{size:8.7,color:muted,gap:4});paragraph('Industry labels: https://dataportal.ssb.no/classifications/6/details',{size:8.7,color:muted,gap:2});paragraph(`Brønnøysundregistrene (NLOD). Prepared ${stamp||'time unavailable'}. Snapshot or imported data. Verify the reporting period and source before use. CreditLens ${VERSION} uses reported financial figures and an illustrative, unvalidated scorecard. It does not assess contractual debt service, agency rating, probability of default, payment behaviour or an approved credit limit.`,{size:8.4,color:muted,gap:2})
 for(const [i,p] of doc.getPages().entries()){page=p;rule(43);txt('CreditLens  |  Indicative research, not a lending decision',M,28,8,normal,muted);const s=`${i+1} / ${doc.getPageCount()}`;txt(s,W-M-normal.widthOfTextAtSize(s,8),28,8,normal,muted)}
 doc.setTitle(`CreditLens - ${co.name} - ${scope}`);doc.setSubject('Indicative financial risk report');doc.setCreator(`CreditLens ${VERSION}`);if(stamp&&Number.isFinite(Date.parse(stamp)))doc.setCreationDate(new Date(stamp));return doc.save()
}
