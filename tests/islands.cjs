const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const src=['islands-data','islands'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join('\n')
let lastPage=''
const state={done:[1],labs:[1],flash:{pins:['n0']}}
const el={scrollIntoView(){}}
const env={assert,state,console,htmlSafe:s=>String(s),location:{hash:'#islands'},window:{},scrollY:0,scrollTo(){},
 page:(n,t,html)=>{lastPage=html},last:()=>lastPage,save(){},islandArt:()=>'',parkXP:()=>0,
 shuffle:a=>a.slice().sort(()=>Math.random()-.5),$:()=>el,dText:a=>a,
 back:()=>'',row:()=>'',btn:x=>x,icon:()=>'',pixel:()=>'',Cards:{badgeIcon:()=>'',entry:()=>''}}
vm.runInNewContext(src+`
const j=state.islands
Islands.map()
assert.equal(islandLevels.length,6)
Islands.start(6)
assert.equal(j.runs[6],undefined)
Islands.wear(1)
assert.equal(j.hat,0)
function solve(i,help){
 Islands.start(i)
 const r=j.runs[i]
 if(i===6)assert.equal(new Set(r.route).size,3)
 for(let s=0;s<3;s++){
   assert.equal(r.stage,s)
   const w=islandLevels[r.route[s]]
   for(let a of [w.pairs,w.parcels,w.path])assert.equal(a.length,4)
   if(help){
     Islands.hint(i)
     assert.ok(r.message)
     if(s===0)Islands.move(i,4)
     Islands.move(i,s===2?1-w.parcels[r.order[0]][1]:1)
     assert.equal(r.done.length,0)
     assert.equal(r.status,'oops')
   }
   for(let n=0;n<4;n++){
    if(s===0)Islands.move(i,n+4)
    Islands.move(i,s===2?w.parcels[r.order[n]][1]:n)
    assert.equal(r.done.length,n+1)
    if(n===1){Islands.map();Islands.start(i);assert.equal(j.runs[i].done.length,2)}
   }
   assert.ok(j.stars[i]>=s+1)
   Islands.advance(i)
 }
 assert.equal(j.runs[i],undefined)
 assert.ok(last().includes('12 moves solved'))
}
for(let i=0;i<7;i++){
 solve(i,true)
 assert.ok(!j.crowns[i])
 assert.equal(Islands.xp(),30*(i+1))
 solve(i,false)
 assert.ok(j.crowns[i])
 assert.equal(Islands.xp(),30*(i+1))
}
Islands.wear(3)
assert.equal(j.hat,3)
assert.equal(state.flash.pins[0],'n0')
assert.equal(state.done[0],1)
console.log('All 21 island rounds cleared with hints, retries, resumes, perfect replays, 210 XP cap and outfit unlocks.')
`,env)
