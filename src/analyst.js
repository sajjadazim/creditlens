const $=id=>document.getElementById(id)
const labels=['Total assets','Total equity','Cash available for debt service','Annual principal + interest','Revenue','Net income','Current assets','Current liabilities']
const categories=['Equity / assets','Debt service coverage','Net margin','Current ratio','Operating history','External review']
const defaults=[25,25,15,15,10,10]
const ids=['company','country','reg','year','currency','notes','age','risk','status','shock']
labels.forEach((s,i)=>$('fields').insertAdjacentHTML('beforeend','<label>'+s+'<input type=number step=any id=f'+i+'><small id=p'+i+'></small></label>'))
categories.forEach((s,i)=>$('weights').insertAdjacentHTML('beforeend','<label>'+s+'<input type=number min=1 max=100 id=w'+i+' value='+defaults[i]+'></label>'))
const number=id=>$(id).value===''?null:Number($(id).value)
let caseOrigin={},report
function assess(f,w,drop){
 const [a,e,c,d,r,n,u,l]=f, risk=number('risk'),age=number('age')
 const ratio=div
 const v=[ratio(e,a),ratio(c==null?null:c*(1-drop/100),d),ratio(n,r),ratio(u,l),age,risk]
 const points=v.map((x,i)=>x==null?null:Math.round(Math.max(0,Math.min(100,x/[.5,2,.15,2,10,100][i]*100))))
 let result={grade:'NR',score:null,values:v,points,coverage:points.filter(x=>x!=null).length}
 const stop=reason=>({...result,reason})
 if(!['NO'].includes($('country').value))return stop('Select Norway.')
 if(!$('verified').checked||!$('company').value.trim())return stop('Confirm the legal entity before rating.')
 if($('status').value==='default')return {...result,grade:'D',reason:'Confirmed default override. Verify documentation.'}
 if(w.some(x=>!Number.isInteger(x)||x<1)||w.reduce((a,b)=>a+b,0)!==100)return stop('Positive integer weights must total 100%.')
 if([a,d,r,u,l,age].some(x=>x<0)||(a!=null&&(e>a||u>a))||drop<0||drop>100||drop==null)return stop('Check financial consistency, operating years and stress percentage.')
 if(!Number.isInteger(number('year'))||number('year')<1900||number('year')>new Date().getFullYear()||!$('currency').value.trim()||!$('status').value)return stop('Complete year, currency and default review.')
 if(points.includes(null))return stop('Complete all six categories. Ratios require positive denominators.')
 const score=Math.round(points.reduce((s,x,i)=>s+x*w[i],0)/100)
 const cap=$('status').value==='distress'?30:e<0||risk===0?60:100
 return {...result,score,grade:grade(Math.min(cap,score)),reason:'Provisional. '+(cap<100?'Rating capped at '+grade(cap)+'. Escalate for review. ':score<70?'Elevated risk. Review repayment capacity. ':'Review supporting documents. ')+'Weakest category: '+categories[points.indexOf(Math.min(...points))]+'.'}
}
function render(){
 const f=labels.map((_,i)=>number('f'+i)),w=categories.map((_,i)=>number('w'+i))
 const base=assess(f,w,0), stressed=assess(f,w,number('shock'))
 $('grade').textContent=base.grade
 $('score').textContent=base.score==null?'':base.score+' / 100 raw'
 $('memo').textContent=base.reason
 $('coverage').textContent=base.coverage+' of 6 categories available'
 $('bars').innerHTML=categories.map((s,i)=>{
 const x=base.values[i], v=x==null?'—':i===0||i===2?(100*x).toFixed(1)+'%':i===4?x+' yr':i===5?x+'/100':x.toFixed(2)+'×'
 return '<div class=row><small>'+s+' · '+w[i]+'%</small><b>'+v+'</b></div><progress max=100 value="'+(base.points[i]??0)+'"></progress>'
 }).join('')
 $('stress').textContent='Stressed rating · '+stressed.grade
 const inputs=Object.fromEntries(ids.map(k=>[k,$(k).value]))
 const data=Object.fromEntries(labels.map((s,i)=>{
 const src=f[i]==null?'Missing':caseOrigin.f?.[i]===f[i]?caseOrigin.label:'Manual'
 $('p'+i).textContent=src==='Missing'?'':src
 return [s,{value:f[i],source:src}]
 }))
 report={version:VERSION,selected,assessment,memorandum:currentMemo,stamp,inputs,verified:$('verified').checked,data,base,stressed,weights:w}
}
document.addEventListener('input',e=>{if(e.target.id==='query'||e.target.id==='scope')return;if(['company','country','reg','year','currency'].includes(e.target.id))$("verified").checked=false;render()})
function load(o={}){

 caseOrigin=o
 ids.forEach(k=>$(k).value=o[k]??(k==='shock'?25:k==='country'?'NO':''))
 $('verified').checked=!!o.demo
 labels.forEach((_,i)=>$('f'+i).value=o.f?.[i]??'')
 $('source').textContent=o.label||'Manual entry'
 if(o.url){let link=document.createElement('a');link.href=o.url;link.textContent=' · View record · '+o.date;link.target='_blank';link.rel='noreferrer';$('source').append(link)}
 $('matches').replaceChildren()
 render()
}
function download(ext,body){
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([body],{type:ext==='csv'?'text/csv':ext==='txt'?'text/plain':'application/json'}))
 a.download='creditlens.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
$('json').onclick=()=>download('json',JSON.stringify(report,null,2))
$('csv').onclick=()=>{
 const rows=[['Field','Value','Source'],['Registry name',selected?.name],['Scope',assessment?.years[0]?.scope],['Preliminary',assessment?.grade],['Coverage',assessment?.quality],...(assessment?.metrics||[]).map(m=>[m.label,m.value,m.band]),...Object.entries(report.inputs),...Object.entries(report.data).map(([k,v])=>[k,v.value,v.source]),['Comprehensive',report.base.grade],['Stress',report.stressed.grade],['Source',caseOrigin.url]]
 download('csv',rows.map(row=>row.map(x=>'"'+(typeof x==='string'&&/^\s*[=+@-]/.test(x)?"'":'')+String(x??'').replaceAll('"','""')+'"').join(',')).join('\r\n'))
}
