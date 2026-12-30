import fs from 'node:fs'
const read=n=>fs.readFileSync('src/'+n+'.js','utf8')
const {registry,entity,normalize,industryData,supportedForms,sector}=new Function(['industry-codes','model','industry'].map(read).join('\n')+'\n'+read('server').split('async function route')[0]+';return {registry,entity,normalize,industryData,supportedForms,sector}')()
const root='enhetsregisteret/api/enheter',old=fs.existsSync('public/data.js')?JSON.parse(fs.readFileSync('public/data.js','utf8').slice(14)):{companies:{},sectors:{}}
const ids=new Set(fs.readFileSync('watchlist.txt','utf8').trim().split(/\s+/).filter(x=>/^\d{9}$/.test(x)))
const candidates=new Map()
const extra='43.120 58.290 81.210 09.109 78.200 69.202 41.000 62.200 43.210 69.201 93.130 56.220'.split(' ').map(code=>'naeringskode='+code)
for(const filter of [...extra,'fraAntallAnsatte=1000','naeringskode=06.100','naeringskode=47.110','naeringskode=10.510','naeringskode=61.100','naeringskode=24.420','fraAntallAnsatte=30&tilAntallAnsatte=500&organisasjonsform=AS']){
 try{
 const list=await registry(root+'?size=100&konkurs=false&'+filter,3600)
 let n=0
 for(const x of list._embedded.enheter){
 const c=entity(x)
 if(!supportedForms.includes(c.form)||!c.last||!sector(c.code)[1]||filter.startsWith('naeringskode')&&c.code!==filter.slice(13))continue
 candidates.set(c.id,c);ids.add(c.id)
 if(++n>=(filter.startsWith('fra')?60:20))break
 }
 console.log(filter,n)
 }catch(e){console.warn(filter,e.message)}
}
const queue=[...ids].filter(id=>!process.argv.includes("--expand")||!old.companies[id]),companies={...old.companies},sectors={...old.sectors}
const expected=queue.length
let count=0
async function collect(){
 while(queue.length){
 const id=queue.shift()
 try{
 const c=candidates.get(id)||entity(await registry(root+'/'+id,3600))
 if(c.id!==id||!supportedForms.includes(c.form))continue
 const rows=normalize(await registry('regnskapsregisteret/regnskap/'+id,21600),id)
 if(!rows.length)continue
 companies[id]={c,rows,asof:new Date().toISOString().slice(0,10)}
 if(++count%20===0)console.log(count)
 }catch(e){console.warn(id,e.message)}
 await new Promise(r=>setTimeout(r,300))
 }
}
await Promise.all([collect(),collect(),collect()])
if(count<Math.max(3,expected*.5))throw Error('Insufficient successful updates')
for(const code of new Set(Object.values(companies).map(r=>r.c.code))){
 const d=await industryData(code)
 if(!d.errors.length||!sectors[code])sectors[code]=d
}
fs.writeFileSync('public/data.js','window.CLData='+JSON.stringify({companies,sectors,updated:new Date().toISOString()}).replaceAll('<','\\u003c'))
console.log('Snapshot',Object.keys(companies).length,Object.keys(sectors).length)
