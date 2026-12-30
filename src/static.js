const db=window.CLData, catalog=Object.values(db.companies),imports=new Map()
$('coverage').textContent=catalog.length+' companies with filings · Built '+db.updated.slice(0,10)+' UTC'
function sourceLabel(id){
 return imports.has(id)?'Local JSON · unverified':db.companies[id]?'Snapshot '+db.companies[id].asof:'Outside snapshot'
}
async function api(path){
 const [kind,key,id,scope,end]=path.split('/')
 if(path.startsWith('search?')){
 const q=new URLSearchParams(path.split('?')[1]).get('q'),term=searchKey(q)
 const hits=catalog.map(r=>r.c).filter(c=>c.id===q||searchKey(c.name).includes(term)||domain(c.website).split('.')[0]===q.toLowerCase())
 if(hits.length)return hits
 const url=registryBase+'enhetsregisteret/api/enheter'+(/^\d{9}$/.test(q)?'/'+q:'?size=50&navn='+encodeURIComponent(q))
 const r=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)})
 if(!r.ok)throw Error('No snapshot match. Registry lookup unavailable.')
 const raw=await r.json()
 return (raw._embedded?.enheter|| (raw.organisasjonsnummer?[raw]:[])).map(entity).filter(c=>supportedForms.includes(c.form)&&/^\d{9}$/.test(c.id))
 }
 if(kind==='accounts'){
 const rows=imports.get(key)||db.companies[key]?.rows
 if(rows)return rows
 if(!/^\d{9}$/.test(key))throw Error('Invalid organisation number.')
 try{
 const res=await fetch(registryBase+'regnskapsregisteret/regnskap/'+key,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:AbortSignal.timeout(12000)})
 if(!res.ok)throw Error()
 return checkedAccounts(await res.json(),key)
 }catch{throw Error('Could not load usable registry accounts. Import the official JSON below.')}

 }
 if(kind==='industry')return db.sectors[key]||{errors:['Sector unavailable']}
 if(kind==='peers'){
 const rows=[]
 for(const {c,rows:files} of catalog){
 if(c.id===id||c.code!==key)continue
 const x=files.find(f=>f.end===end&&f.scope===scope)
 if(x&&annual(x)&&!x.closed&&x.assets>0&&x.income>0)rows.push({id:c.id,name:c.name,start:x.start,currency:x.currency,assets:x.assets,income:x.income,values:peerRatios(x)})
 }
 return {rows,failed:0}
 }
 throw Error('Unsupported request')
}
function checkedAccounts(raw,id){
 if(!Array.isArray(raw)||raw.some(r=>r.virksomhet?.organisasjonsnummer!==id))throw Error('Organisation number mismatch.');const rows=normalize(raw,id)
 if(!rows.length||rows.some(r=>!/^\d{4}-\d{2}-\d{2}$/.test(r.end)||!/^\d{4}-\d{2}-\d{2}$/.test(r.start)||!/^[A-Z]{3}$/.test(r.currency)))throw Error('No valid filings for this organisation number.')
 return rows
}
$('importFile').onchange=async e=>{
 const co=selected,file=e.target.files[0]
 if(!co||!file)return
 e.target.value=''
 try{
 if(file.size>5000000)throw Error('Maximum file size is 5 MB.')
 const raw=JSON.parse(await file.text());const rows=checkedAccounts(raw,co.id)
 if(co!==selected)return
 imports.set(co.id,rows)
 await choose(co,'User-supplied JSON · unverified')
 }catch(err){say('Import failed. '+err.message)}
}
$('revert').onclick=()=>{if(selected){imports.delete(selected.id);choose(selected,'Registry record')}}
for(const b of document.querySelectorAll('[data-example]'))b.onclick=()=>{$('query').value=b.dataset.example;document.querySelector('form').requestSubmit()}
$('browse').onclick=()=>{clear();lastCandidates=catalog.map(r=>r.c).sort((a,b)=>a.name.localeCompare(b.name));showCandidates(lastCandidates);say('Select a company from the snapshot.')}
