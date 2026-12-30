const root='https://data.brreg.no/'
const memory=new Map(),inflight=new Map()
class RegistryError extends Error{constructor(status,message){super(message);this.status=status}}
async function registry(path,ttl){
 const old=memory.get(path)
 if(old&&old.until>Date.now())return old.value
 if(inflight.has(path))return inflight.get(path)
 const promise=(async()=>{
  let error
  for(let attempt=0;attempt<2;attempt++){
   try{
    const res=await fetch(root+path,{headers:{Accept:'application/json'},redirect:'error',signal:AbortSignal.timeout(attempt?6500:8500),cf:{cacheTtlByStatus:{'200-299':ttl,'400-599':0},cacheEverything:true}})
    if(!res.ok){const msg=res.status===404?'No matching registry record.':res.status===429?'Registry rate limit. Retry later.':'Registry HTTP '+res.status;throw new RegistryError(res.status,msg)}
    const result=await res.json()
    if(memory.size>60)memory.delete(memory.keys().next().value)
    memory.set(path,{until:Date.now()+ttl*1000,value:result})
    return result
   }catch(e){error=e;if(e instanceof RegistryError&&(e.status<500||e.status===503&&attempt))break;if(!attempt)await new Promise(r=>setTimeout(r,200))}
  }
  throw error
 })()
 inflight.set(path,promise)
 try{return await promise}finally{inflight.delete(path)}
}
const ssbCache=new Map(),ssbInflight=new Map()
async function ssb(table,vars){
 const u=new URL('https://data.ssb.no/api/pxwebapi/v2/tables/'+table+'/data')
 u.searchParams.set('lang','en')
 for(const [k,v] of Object.entries(vars))u.searchParams.set('valueCodes['+k+']',v)
 const key=u.href,old=ssbCache.get(key)
 if(old&&old.until>Date.now())return old.value
 if(ssbInflight.has(key))return ssbInflight.get(key)
 const promise=(async()=>{const r=await fetch(key,{headers:{Accept:'application/json'},signal:AbortSignal.timeout(6000),redirect:'error',cf:{cacheTtlByStatus:{'200-299':86400,'400-599':0},cacheEverything:true}})
 if(!r.ok)throw Error('SSB '+table+' HTTP '+r.status)
 const j=await r.json();if(!Array.isArray(j.id)||!Array.isArray(j.size)||!j.value||!j.dimension)throw Error('Unexpected StatBank dataset')
 if(ssbCache.size>=150)ssbCache.delete(ssbCache.keys().next().value)
 ssbCache.set(key,{until:Date.now()+86400000,value:j});return j})()
 ssbInflight.set(key,promise)
 try{return await promise}finally{ssbInflight.delete(key)}
}
// JSON-stat2 ordered category indexes: data may be sparse, null or suppressed.
function cell(j,values){
 let idx=0
 for(let i=0;i<j.id.length;i++){const k=j.id[i],categories=j.dimension[k].category.index,w=values[k],p=Array.isArray(categories)?categories.indexOf(w):categories[w];if(!Number.isInteger(p)||p<0)return null;idx=idx*j.size[i]+p}
 const value=j.value[idx];return Number.isFinite(value)?value:null
}
const keys=(j,k)=>Object.keys(j.dimension[k].category.label||{})
const latestYear=(j)=>keys(j,'Tid').filter(k=>/^\d{4}$/.test(k)).sort().at(-1)
// Conservative crosswalk only for broad joint-standard industries with comparable names.
// Detailed code-to-section mapping comes from official SIC2025 classification snapshot.
const joint={B:'02',C:'03',E:'04b',F:'05',G:'06',H:'07',I:'08',M:'11',N:'12',O:'12'}
async function industryData(code){
 const section=industrySections[code]
 if(!section)return {section:null,errors:['No SIC2025 match'],fetched:new Date().toISOString()}
 const out={section,fetched:new Date().toISOString(),errors:[]}
 const run=async(name,fn)=>{try{out[name]=await fn()}catch(e){out.errors.push(name)}}
 await Promise.all([
 run('ratios',async()=>{const j=await ssb('14792',{NACE2025:'*',ContentsCode:'Drift,EgenkapAnd,Likvid,Antall',Tid:'*'});if(!j.dimension.NACE2025.category.label[section])throw Error('Sector not covered');return {label:j.dimension.NACE2025.category.label[section],updated:j.updated,rows:keys(j,'Tid').sort().map(year=>{const f=ContentsCode=>cell(j,{NACE2025:section,ContentsCode,Tid:year});return {year,margin:f('Drift'),equity:f('EgenkapAnd'),liquidity:f('Likvid'),count:f('Antall')}})}}),
 run('bankruptcies',async()=>{const j=await ssb('14728',{NACE2025:'*',Konkurstypar:'11',ContentsCode:'Konkursar',Tid:'*'});return {label:j.dimension.NACE2025.category.label[section],updated:j.updated,rows:keys(j,'Tid').sort().map(period=>({period,count:cell(j,{NACE2025:section,Konkurstypar:'11',ContentsCode:'Konkursar',Tid:period})}))}}),
 run('market',async()=>{const j=await ssb('14966',{NACE2025:'*',SyssGrp:'000',ContentsCode:'Foretak,NettoOmsetning,Sysselsetting',Tid:'*'}),year=latestYear(j);for(const group of [code.slice(0,4),code.slice(0,2)]){const f=ContentsCode=>cell(j,{NACE2025:group,SyssGrp:'000',ContentsCode,Tid:year});if(j.dimension.NACE2025.category.label[group]&&f('Foretak')!=null)return {code:group,label:j.dimension.NACE2025.category.label[group],year,enterprises:f('Foretak'),turnover:f('NettoOmsetning'),employed:f('Sysselsetting'),updated:j.updated}}throw Error('No usable market data')}),
 ...(joint[section]?[run('survival',async()=>{const g=joint[section],j=await ssb('13756',{Alder:'001,003,005',ForetakVer:'akt',Overleving:'00,01',Storleik:'l00',NaringFordem:'*',ContentsCode:'Foretak',Tid:'*'});return ['001','003','005'].flatMap(age=>{for(const year of keys(j,'Tid').sort().reverse()){const f=Overleving=>cell(j,{Alder:age,ForetakVer:'akt',Overleving,Storleik:'l00',NaringFordem:g,ContentsCode:'Foretak',Tid:year}),total=f('00'),survived=f('01');if(total>=30&&survived!=null&&survived<=total)return [{age:Number(age),year,total,survived,rate:100*survived/total,label:j.dimension.NaringFordem.category.label[g]}]}return []})})]:[])
 ])
 return out
}

