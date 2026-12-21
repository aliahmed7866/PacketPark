// Run the app's own handlers with a minimal UI surface and saved progress.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/park.html','utf8')
const src=Array.from(html.matchAll(/<script src=([\w-]+\.js)>/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).filter(s=>!s.includes('beforeinstallprompt')).join('\n')
const saved={packetpark:JSON.stringify({
 done:[0],miss:[],labs:[1],exam:{seen:[2,3],miss:[3],runs:[]},
 build:{done:[],review:[],correct:[],runs:[],release:{passed:7,cards:[{step:6},null,null,null,null,null,{step:6}]}}
})}
function boot(){
 const els={},node=()=>({innerHTML:'',value:'0',selectedIndex:0,selectedOptions:[{textContent:'staging'}],focus(){},setAttribute(){},scrollIntoView(){},insertAdjacentHTML(){},classList:{toggle(){},add(){}},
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
assert.match(main.innerHTML,/Daily goal/)
Trail.show(2)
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

// Advance through local calendar days, reloading the app between sessions.
let offset=0
class Clock extends Date{
 constructor(...args){if(args.length)super(...args);else super(2026,1,27+offset,12)}
 static now(){return new Clock().getTime()}
}
function session(test){
 const env=boot()
 env.Date=Clock
 vm.runInContext(src+'\nhome();\n'+test,env,{timeout:5000})
}
saved.packetpark='{}'
session(`
 assert.equal(Trail.chapters.length,10)
 assert.equal(Trail.levels.length,92)
 assert.equal(new Set(Trail.levels.map(x=>x.key)).size,92)
 assert.equal(Trail.next().key,'n0')
 Trail.choose(2);Trail.go();quizFor(0);answer(0,{})
 assert.equal(Trail.snapshot().earned,0)
`)
session(`
 assert.match(main.innerHTML,/Resume level/)
 assert.equal(Trail.snapshot().mode,2)
 Trail.go();quizFor(0);assert.equal(queue.length,2)
 answer(0,{});question();answer(1,$('button'));question()
 assert.equal(Trail.snapshot().earned,0)
 home();Trail.go();quizFor(0);assert.equal(queue.length,1)
 answer(0,{});question()
 assert.equal(Trail.snapshot().earned,1)
 assert.equal(Trail.snapshot().complete,false)
 assert.equal(Trail.next().key,'n1')
 Trail.go();assert.equal(state.flash.rounds.daily.first,5)
 Cards.flip();Cards.grade(2);assert.equal(Trail.snapshot().n,1)
`)
session(`
 Trail.go();assert.equal(state.flash.rounds.daily.at,1)
 for(let i=0;i<4;i++){Cards.flip();Cards.grade(2)}
 assert.equal(Trail.snapshot().complete,true)
 assert.equal(Trail.streak(),1)
 assert.equal(parkXP(),55)
 Trail.launch(0);quizFor(0)
 for(let i=0;i<3;i++){answer(0,{});question()}
 assert.equal(Trail.snapshot().earned,1)
 assert.equal(parkXP(),55)
`)
offset++
session(`
 assert.equal(Trail.streak(),1)
 assert.equal(Trail.snapshot().earned,0)
 assert.equal(Trail.snapshot().n,0)
 assert.equal(Trail.next().key,'n1')
 Trail.choose(0);Trail.go()
 for(let i=0;i<5;i++){Cards.flip();Cards.grade(i===0?0:2)}
 assert.equal(Trail.snapshot().n,4)
 assert.equal(Trail.snapshot().complete,false)
 Cards.flip();Cards.grade(2)
 assert.equal(Trail.streak(),2)
 Trail.choose(2);assert.equal(Trail.streak(),2)
 assert.equal(Trail.snapshot().needLevel,true)
`)
offset+=2
session(`
 assert.equal(Trail.streak(),0)
 assert.equal(Trail.next().key,'n1')
 Trail.choose(1);Trail.show(2)
 state.done=bank.map(q=>q.key)
 state.labs=labs.map((_,i)=>i)
 save()
 assert.equal(Trail.next().key,'e0')
 assert.equal(Trail.snapshot().earned,34)
 state.edge=[0,1,2,3]
 rescueFiles.forEach((_,i)=>state.rescue.stars[i]=3)
 incidents.forEach((_,i)=>caseBook[i]={done:true})
 assert.equal(Trail.next().key,'t0')
 learn.correct=tfChecks.map(q=>q.i)
 learn.done=courses.map((_,i)=>i)
 assert.equal(Trail.next().key,'d0')
 dmState.verified=shopPath.map((_,i)=>i)
 save()
 assert.equal(Trail.next(),undefined)
 assert.equal(Trail.snapshot().earned,91)
 Trail.show(1);assert.match(main.innerHTML,/92 \\/ 92 levels/)
`)
offset++
session(`
 assert.equal(Trail.snapshot().mode,0)
 assert.equal(Trail.snapshot().earned,0)
 assert.equal(Trail.snapshot().needCards,true)
 Trail.go();assert.equal(state.flash.rounds.daily.first,5)
`)
console.log('Passed all 92 level mappings, daily modes, partial quizzes, review retries, streaks, calendar rollover and graduation')

saved.packetpark='{}'
session(`
 for (const l of Trail.levels) {
  if(l.key.startsWith('r'))state.rescue.run=null
  Trail.launch(l.id)
  assert.ok(main.innerHTML.includes('Chapter '+(l.chapter.i+1)+' · Level '+l.n),l.key)
 }
 const topic=Trail.levels.find(x=>x.key==='t1')
 Trail.launch(topic.id);tfStart(1)
 let n=testSet.length
 tfAnswer(0,{});home();Trail.launch(topic.id);tfStart(1)
 assert.equal(testSet.length,n-1)
`)
console.log('Opened every guided activity and resumed a partial Terraform topic')
