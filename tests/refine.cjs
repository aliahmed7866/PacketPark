// Run the app's own handlers with a minimal UI surface and saved progress.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/park.html','utf8')
const src=Array.from(html.matchAll(/<script src=([\w-]+\.js)>/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).filter(s=>!s.includes('beforeinstallprompt')).join('\n')
const saved={packetpark:JSON.stringify({
 done:[0],miss:[],labs:[1],exam:{seen:[2,3],miss:[3],runs:[]},
 build:{done:[],review:[],correct:[],runs:[],release:{passed:7,cards:[{step:6},null,null,null,null,null,{step:6}]}}
})}
function boot(){
 const els={},node=()=>({innerHTML:'',setAttribute(){},scrollIntoView(){},insertAdjacentHTML(){},classList:{toggle(){}},
  getContext:()=>({fillRect(){},clearRect(){}}),toDataURL:()=>''})
 const location={hash:''}
 const change=(_,t,v)=>location.hash=v||''
 return vm.createContext({assert,console,localStorage:saved,scrollTo(){},clearInterval(){},setInterval(){},window:{},location,history:{pushState:change,replaceState:change},
  document:{documentElement:{dataset:{}},createElement:node,querySelectorAll:()=>[],querySelector:k=>k==='.hero canvas'?null:(els[k]??=node())}})
}
function run(test){vm.runInContext(src+'\n'+test,boot(),{timeout:5000})}
run(`
assert.equal(dmNext(),1)
assert.equal(dmState.passed,2)
assert.equal(parkXP(),110)
for(let drawScreen of [home,stats,practice,list,studio,deskHub,examHub,Cards.hub,Islands.map,Rescue.open]){
 drawScreen(); assert.ok(main.innerHTML.includes('<h1>'))
}
Rescue.start(2)
Rescue.probe(1)
save()
`)
run(`
assert.equal(state.rescue.run.focus,1)
Rescue.open()
assert.match($('#reading').innerHTML,/pay.eu.example.com/)
Rescue.leave()
for(let [i,c] of rescueFiles.entries()){
 assert.equal(new Set(c.proof).size,2)
 assert.equal(c.clues.length,5)
 assert.equal(new Set(rescueNotes[i].hints).size,4)
 for(let mistakes of [true,false,true]){
  Rescue.start(i)
  let a=state.rescue.run
  Rescue.probe(c.proof[0]);Rescue.probe(c.proof[0])
  Rescue.choose(0);Rescue.verify()
  assert.equal(a.phase,0)
  assert.equal(a.seen.length,1)
  if(mistakes)for(let p=0;p<5;p++)Rescue.probe(p)
  Rescue.probe(c.proof[1])
  for(let phase=0;phase<2;phase++){
   if(mistakes)for(let choice of [1,2]){
    Rescue.choose(choice)
    assert.ok($('#rdCoach').innerHTML.includes(rescueNotes[i].hints[phase*2+choice-1]))
    assert.equal(a.phase,phase)
   }
   Rescue.choose(0)
   assert.equal(a.phase,phase+1)
  }
  Rescue.verify();Rescue.verify()
  assert.ok(main.innerHTML.includes(c.verify))
  assert.equal(state.rescue.days.length,1)
  assert.equal(state.rescue.stars[i],mistakes&&state.rescue.attempts%3===1?1:3)
 }
}
assert.equal(Rescue.xp(),240)
assert.equal(parkXP(),350)
// A deep link to production must not grant the eight preceding tickets.
for(let i of [8,0,1,2,3,4,5,6,7,8]){
 stageDM=i;taskDM=shopPath[i]
 cardDM=dmState.cards[i]={values:taskDM[5].map(v=>v[2]),step:i?1:0,trace:[],seen:0,clock:0}
 dmChoose(0)
 for(let k=0;k<12;k++)dmExecute()
 assert.equal(cardDM.step,5)
 dmChoose(1);assert.equal(cardDM.step,5)
 dmChoose(0);dmChoose(0)
 assert.equal(cardDM.step,6)
 if(i===8&&dmState.passed<9){assert.equal(dmState.passed,3);assert.equal(dmNext(),1)}
}
assert.equal(dmState.passed,9)
assert.equal(parkXP(),560)
resultsExam=expired=>assert.equal(!!expired,expiredTest)
let expiredTest=true
for(let id of [0,items.length]){
 const picks=id?[-1,-1,-1]:[]
 examState.active={at:0,end:Date.now()-1,rows:[{id,picks}]}
 if(id)choosePart(0,0);else chooseAnswer(0)
 assert.equal(examState.active,undefined)
 assert.equal(examState.runs[0].score,0)
 assert.equal(picks[0],id?-1:undefined)
}
expiredTest=false
for(let n=0;n<2;n++){
 examState.active={at:0,end:0,rows:allItems.map(q=>({id:q.i,picks:q.parts?[0,0,0]:Array.from({length:q.n},(_,j)=>j)}))}
 submitExam(false)
 assert.equal(examState.runs[0].score,34)
 assert.equal(examState.correct.length,34)
}
trialReview=()=>{}
for(let n=0;n<2;n++){
 learn.trial={at:0,until:Date.now()-1,rows:tfChecks.map(q=>({id:q.i,pick:q.i?0:null}))}
 trialPick(0)
 assert.equal(learn.lastTest.expired,true)
 assert.equal(learn.lastTest.score,36)
 assert.equal(learn.correct.length,36)
}
assert.equal(parkXP(),560+330+360+30)
save()
`)
run(`
assert.equal(parkXP(),1280)
assert.equal(dmState.passed,9)
assert.equal(state.rescue.attempts,24)
assert.match(Rescue.report(),/24 \\/ 24 rescue stars/)
`)
run(`
home()
assert.match(main.innerHTML,/Packet Express/)
for(let i of [2,0,1,3]){
 const initial=parkXP()
 Express.select(i)
 Express.pick(1)
 assert.match($('#express').innerHTML,/Try again/)
 assert.equal(parkXP(),initial)
 Express.pick(0)
 assert.equal(parkXP(),initial+10)
 Express.select(i)
 Express.pick(0)
 assert.match($('#express').innerHTML,/Replay/)
 assert.equal(parkXP(),initial+10)
}
assert.match($('#express').innerHTML,/Route complete/)
`)
run(`assert.equal(state.express.length,4);assert.equal(parkXP(),1320)`)
console.log('Passed the four Packet Express stops, replay limit, saved progress, screen renders, 24 rescues, 9 delivery tickets, both exam timers and XP checks')
