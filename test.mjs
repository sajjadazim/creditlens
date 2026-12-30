import assert from 'node:assert/strict'
import fs from 'node:fs'
const f=n=>fs.readFileSync(n,'utf8')
const db=JSON.parse(f('public/data.js').slice(14))
const {screen,industryAssessment,peerTable}=new Function(['industry-codes','model','industry'].map(x=>f('src/'+x+'.js')).join('\n')+';return {screen,industryAssessment,peerTable}')()
let rated=0
for(const [id,{c,rows}] of Object.entries(db.companies)){
 assert.equal(id,c.id)
 assert(rows.length>0)
 const v=industryAssessment(c,screen(c,rows),db.sectors[c.code])
 if(v.grade!=='NR'){assert(v.score>=0&&v.score<=100);rated++}
}
for(const id of ['923609016','947942638','982463718'])assert(db.companies[id])
assert(rated)
assert(!f('index.html').includes('<script src='))
assert(fs.statSync('index.html').size<90000000)
console.log(Object.keys(db.companies).length,'companies,',rated,'standalone grades')
