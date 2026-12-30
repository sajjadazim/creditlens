import assert from 'node:assert/strict'
import fs from 'node:fs'
const f=n=>fs.readFileSync(n,'utf8')
const db=JSON.parse(f('public/data.js').slice(14))
const {screen,industryAssessment,peerTable,repayment,industryBands,agencyChecks}=new Function(['industry-codes','model','industry'].map(x=>f('src/'+x+'.js')).join('\n')+';return {screen,industryAssessment,peerTable,repayment,industryBands,agencyChecks}')()
let rated=0
for(const [id,{c,rows}] of Object.entries(db.companies)){
 assert.equal(id,c.id)
 assert(rows.length>0)
 const v=industryAssessment(c,screen(c,rows),db.sectors[c.code])
 if(v.grade!=='NR'){
 const z=industryAssessment(c,screen(c,rows.map(r=>({...r,cost:null}))),db.sectors[c.code])
 assert(z.grade==='NR'||industryBands.indexOf(z.grade)>=industryBands.indexOf(v.grade),id+' improved when finance costs removed')
 assert(v.coverage>=75)
 assert(v.score>=0&&v.score<=100);rated++}
}
for(const id of ['923609016','947942638','982463718'])assert(db.companies[id])
assert(rated)
assert(!f('index.html').includes('<script src='))
assert(fs.statSync('index.html').size<90000000)
console.log(Object.keys(db.companies).length,'companies,',rated,'standalone grades')

assert.match(repayment(120,20,80),/1.20x base, 0.90x/)
assert.match(repayment(100,0,0),/undefined/)
assert.match(repayment(100,-10,5),/Enter/)
for(const a of agencyChecks){
 const e=db.companies[a.id]
 if(!e)continue
 const group=screen(e.c,e.rows.filter(r=>r.end<='2025-12-31'),'KONSERN',new Date('2026-12-30'))
 if(group.years.length===3&&group.years[0].end==='2025-12-31')assert.equal(group.score,a.score,a.name+' historical reference changed')
}
const {sensitivity,scoreDrivers}=new Function(f('src/model.js')+';return {sensitivity,scoreDrivers}')()
assert.match(sensitivity({ebit:200,cost:100},25,50),/2.00× to 1.00×.*50.0%/)
assert.match(sensitivity({ebit:-100,cost:100},25,0),/-1.25×/)
assert.match(sensitivity({ebit:5,cost:0}),/Unavailable/)
assert.match(scoreDrivers({grade:'NR'}),/withheld/)
assert.match(scoreDrivers({grade:'A',coverage:80,metrics:[{points:50,label:'Test',weight:20},{points:null,band:'N/A',weight:20}]}),/12.5 pts/)
