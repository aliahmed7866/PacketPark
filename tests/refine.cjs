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
 assert.equal(examState.runs[0].score,84)
 assert.equal(examState.correct.length,84)
}
trialReview=()=>{}
for(let n=0;n<2;n++){
 learn.trial={at:0,until:Date.now()-1,rows:tfChecks.map(q=>({id:q.i,pick:q.i?0:null}))}
 trialPick(0)
 assert.equal(learn.lastTest.expired,true)
 assert.equal(learn.lastTest.score,36)
 assert.equal(learn.correct.length,36)
}
assert.equal(parkXP(),560+830+360+30)
save()
`)
run(`
assert.equal(parkXP(),1780)
assert.equal(dmState.passed,9)
assert.equal(state.rescue.attempts,24)
assert.match(Rescue.report(),/24 \\/ 24 rescue stars/)
`)
run(`
home()
assert.doesNotMatch(main.innerHTML,/goalPicker|pathModes|Trail\.choose|Change daily goal/)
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
run(`assert.equal(state.express.length,4);assert.equal(parkXP(),1820)`)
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

saved.packetpark='{}'
session(`
 const questions=[...bank,...tfChecks]
 assert.equal(Object.keys(examples).length,94)
 assert.deepEqual(Object.keys(examples).sort(),Object.keys(filmChecks).sort())
 for(const [key,row] of Object.entries(examples)){
  assert.equal(row.length,5,key)
  assert.ok(row.every(t=>t.trim()),key)
  assert.notEqual(row[2],row[3],key)
 }
 assert.equal(bites.length,questions.length)
 assert.equal(plainChecks.length,112)
 assert.equal(new Set(plainChecks).size,112)
 assert.ok(bites.every(a=>a.length===2 && a[1].length>30))
 for(const [j,q] of questions.entries()){
   const id=j<75?'n'+q.key:'t'+q.i
   assert.ok(Coach.ask(id,q.ask||q.q).includes(htmlSafe(plainChecks[j])))
   assert.ok(Coach.why(id,q.why).includes(htmlSafe(bites[j][1])))
 }
 for(const l of Trail.levels){
  const [s,q,a,b,w]=examples[l.key]
  assert.ok(s&&q&&a&&b&&a!==b&&w,l.key)
  const predict=Coach.view(l.key,1)
  assert.ok(predict.includes(htmlSafe(s))&&predict.includes(htmlSafe(q)),l.key)
  assert.ok(predict.includes(htmlSafe(a))&&predict.includes(htmlSafe(b)))
  for(const [j,[title]] of Coach.notes(l.key).entries()){
   assert.ok(Coach.view(l.key,2,j).includes(htmlSafe(title)))
  }
  if(l.key.startsWith('r'))state.rescue.run=null
  Trail.launch(l.id)
  const html=main.innerHTML+$('#bodywork').innerHTML
  assert.ok(html.includes('data-example="'+l.key+'"'),l.key)
 }
 assert.match(Coach.output('n0',7),/Layer 7 · Application/)
 assert.match(Coach.output('n0',1),/Layer 1 · Physical/)
 assert.match(Coach.output('n6',26),/62 devices/)
 assert.match(Coach.output('n6',27),/30 devices/)
 assert.match(Coach.output('e3',4),/Fresh/)
 assert.match(Coach.output('e3',5),/Stale/)
 assert.match(Coach.output('n21',4),/Over by 12/)
 assert.match(Coach.output('t0',2),/No difference/)
 assert.match(Coach.lookup('router'),/Router/)
 assert.equal(Checkpoint.bank.length,41)
 for(const q of Checkpoint.bank){
  assert.equal(q.options.length,4)
  assert.equal(new Set(q.options).size,4)
  assert.ok(!questions.some(old=>(old.ask||old.q)===q.ask))
  assert.ok(Trail.levels.some(l=>l.key===q.key))
 }
`)
saved.packetpark='{}'
session(`
 Checkpoint.open();Checkpoint.start(0)
 const a=state.checkpoints.run
 assert.equal(a.rows.length,25)
 assert.ok(!main.innerHTML.includes(Checkpoint.bank[a.rows[0].id].why))
 Checkpoint.pick(0);Checkpoint.flag()
 Checkpoint.draw(1);Checkpoint.pick(1);Checkpoint.draw(2)
`)
session(`
 const d=state.checkpoints
 Checkpoint.open();assert.equal(d.run.at,2)
 assert.equal(d.run.rows[0].pick,0)
 assert.ok(d.run.rows[0].unsure)
 Checkpoint.submit();assert.ok(d.run)
 for(let j=3;j<25;j++){Checkpoint.draw(j);Checkpoint.pick(0)}
 Checkpoint.draw(25);Checkpoint.submit()
 assert.equal(d.pending.length,3)
 assert.equal(d.first[0],23)
 assert.match(main.innerHTML,/1 correct but unsure/)
 assert.equal(parkXP(),0)
 Checkpoint.visit(d.pending[0]);assert.match(main.innerHTML,/data-example=/)
 Checkpoint.open();Checkpoint.start(0,true)
 assert.equal(d.run.rows.length,3)
 for(let j=0;j<3;j++){Checkpoint.draw(j);Checkpoint.pick(0)}
 Checkpoint.draw(3);Checkpoint.submit()
 assert.equal(d.first[0],23);assert.equal(d.last[0].length,25)
 assert.equal(d.pending.length,0)
 Checkpoint.start(1)
 assert.equal(d.run.rows.length,16)
 Checkpoint.draw(16);Checkpoint.submit()
 assert.equal(d.pending.length,16)
 assert.equal(d.first[1],0)
 Checkpoint.start(1)
 for(let j=0;j<16;j++){Checkpoint.draw(j);Checkpoint.pick(0)}
 Checkpoint.draw(16);Checkpoint.submit()
 assert.equal(d.first[1],0)
 assert.equal(d.pending.length,0)
 assert.equal(Trail.snapshot().earned,0)
 assert.equal(parkXP(),0)
`)
console.log('Passed 92 interactive examples, 112 plain questions and explanations, sliders, glossary, 41 independent scenarios, pause, confidence and retakes')

session(`
 assert.match(Coach.revision([{id:0,picks:[],flag:false}]),/DNS and domains/)
 assert.match(Coach.revision([{id:9,picks:[],flag:false}]),/Certificates and trust/)
 assert.match(Coach.revision([{id:0,pick:0,flag:true}],true),/Infrastructure as code/)
 assert.match(Coach.revision([{id:0,pick:0,flag:false}],true),/another day/)
 assert.ok(!Coach.block('n0').includes('undefined'))
 assert.match(plainChecks[97],/module setting.*code/)
 assert.ok(everydayTerms.every(t=>t.length===2&&t.every(Boolean)))
`)

saved.packetpark='{}'
session(`
 const pages=['Today','Courses','Labs','Practice','Progress']
 for(const [i,hash] of ['','#chapters','#labs','#practice','#progress'].entries()){
  location.hash=hash
  assert.equal(Layout.route(),true)
  assert.ok(main.innerHTML.includes('<h1>'+pages[i]+'</h1>'))
  const nav=$('nav').innerHTML
  assert.equal(nav.split('<button ').length-1,5)
  assert.equal(nav.split('aria-current=page').length-1,1)
  assert.ok(nav.includes('aria-current=page data-click="Layout.go('+i+')"'))
  assert.ok(!main.innerHTML.includes('class=ccTabs'))
  if(!i){
   assert.equal(main.innerHTML.split('class="primary"').length-1,1)
   assert.ok(!main.innerHTML.includes('Extra practice'))
  }
 }
 Layout.go(1)
 assert.equal(main.innerHTML.split('name="chapters"').length-1,10)
 assert.equal(main.innerHTML.split('id="way').length-1,92)
 Layout.find('  dNs  ')
 assert.ok($('#matches').innerHTML.includes('DNS and domains'))
 assert.ok($('#matches').innerHTML.includes('Show all'))
 Layout.find('DNS',true)
 assert.ok(!$('#matches').innerHTML.includes('Show all'))
 Layout.find('no-matching-topic')
 assert.match($('#matches').innerHTML,/No levels found/)
 Layout.find('')
 assert.equal($('#matches').innerHTML,'')
 const dns=Trail.levels.find(l=>l.key==='e1')
 Trail.launch(dns.id)
 assert.match(main.innerHTML,/<h1>DNS and domains/)
 assert.ok(!main.innerHTML.includes('class=tabs'))
 assert.ok(main.innerHTML.includes('Trail.map(5,'+dns.id+')'))
 earned(1)
 assert.ok(Trail.footer().includes('Certificates and trust'))
 Trail.map(5,dns.id)
 assert.ok(main.innerHTML.includes('id="chapter5" class="pathChapter " open'))
 Layout.go(2);edge()
 assert.match(main.innerHTML,/class=tabs/)
 const t=Trail.levels.find(l=>l.key==='t4')
 Trail.launch(t.id)
 assert.ok(main.innerHTML.includes("<h1>Reusable modules</h1>"))
 assert.ok($('#bodywork').innerHTML.includes('Take the quiz')&&$('#bodywork').innerHTML.includes('tfStart(4)'))
 assert.match(main.innerHTML,/Explanation style/)
 Layout.go(3)
 assert.match(main.innerHTML,/Flashcards/)
 assert.match(main.innerHTML,/Can you apply it/)
 assert.ok(main.innerHTML.includes("Network+ exam room"))
 Layout.go(4)
 assert.match(main.innerHTML,/Tests & review/)
 assert.match(main.innerHTML,/Last 7 days/)
`)
console.log('Passed five destinations, level search, guided navigation, lab menus and chapter return links')

run(`
 const keys=Trail.levels.map(l=>l.key)
 assert.equal(Object.keys(cluePairs).length,94)
 const original=parkXP(),doneCount=Trail.levels.filter(l=>l.done()).length
 for(const k of keys.concat('e4','e5')){
  const data=cluePairs[k]
  assert.equal(data.length,8,k)
  assert.ok(data.every(t=>t.trim()),k)
  assert.notEqual(data[1],data[4])
  assert.notEqual(data[2],data[5])
  assert.ok(Coach.block(k).includes('Read the clues'),k)
  for(let v=0;v<2;v++){
   const q=Clues.exercise(k,v)
   for(const n of [2,5])assert.ok(q.includes(htmlSafe(data[n])),k)
   assert.ok(q.includes(htmlSafe(data[v*3+1])))
   assert.ok(!q.includes(htmlSafe(data[7])))
   for(let i=0;i<2;i++){
    const a=Clues.exercise(k,v,i)
    assert.ok(a.includes(v===i?'✓ Correct':'Review the answer'))
    assert.ok(a.includes(htmlSafe(data[v*3+3])))
    assert.ok(a.includes(htmlSafe(data[7]))&&a.includes('https://'))
    assert.equal(a.includes('Side by side'),!!v)
   }
  }
 }
 Layout.find('airtime')
 assert.ok($('#matches').innerHTML.includes('Wireless planning'))
 Layout.go(3);assert.ok(main.innerHTML.includes('Clues.start()'))
 Clues.start()
 const r=state.clues.run
 assert.equal(new Set(r.rows.map(q=>q.k)).size,5)
 Clues.next();assert.equal(r.at,0)
 for(let i=0;i<3;i++){
   const q=r.rows[i]
   assert.equal(Clues.record(i===0?1-q.v:q.v),true)
   assert.equal(Clues.record(q.v),false)
   if(i<2)Clues.next()
 }
 assert.equal(Clues.review().length,1)
 assert.equal(parkXP(),original)
 assert.equal(Trail.levels.filter(l=>l.done()).length,doneCount)
`)
run(`
 const r=state.clues.run
 assert.equal(r.at,2)
 Clues.start()
 assert.ok(main.innerHTML.includes('✓ Correct'))
 const miss=r.rows[0]
 Clues.next()
 for(let i=3;i<5;i++){Clues.record(r.rows[i].v);Clues.next()}
 assert.equal(state.clues.run,null)
 assert.ok(main.innerHTML.includes('4 of 5 correct'))
 assert.ok(main.innerHTML.includes('Review level'))
 Clues.start()
 assert.equal(state.clues.run.rows[0].k,miss.k)
 assert.equal(state.clues.run.rows[0].v,miss.v)
 Clues.record(miss.v)
 assert.equal(Clues.review().length,0)
`)
console.log('Passed 94 case pairs, 188 decisions, answer explanations, search, round recovery and targeted retries')
saved.packetpark='{}'
run(`
 Clues.start()
 assert.ok(state.clues.run.rows.every(r=>Trail.chapters[0].levels.some(l=>l.key===r.k)))
 assert.ok(main.innerHTML.includes('Show a related case'))
 for(let i=0;i<5;i++){Clues.record(state.clues.run.rows[i].v);Clues.next()}
 assert.ok(main.innerHTML.includes('5 of 5 correct'))
 assert.equal(parkXP(),0)
 assert.equal(Trail.levels.filter(l=>l.done()).length,0)
`)

// Separate profile IDs must never share progress, even when display names match.
saved.packetpark=JSON.stringify({done:[2],labs:[],miss:[]})
saved.removeItem=k=>delete saved[k]
function asMember(id,role,body){
 const ctx=boot()
 ctx.window.parkMember={id,role,name:'Shared name',badge:2}
 vm.runInContext(src+'\n'+body,ctx,{timeout:5000})
}
asMember('ada','guest',`
 assert.equal(state.done.length,0)
 state.done.push(7);state.miss.push(9);state.trail.mode=2
 state.flash.record.example={due:123};state.clues.seen.n0={n:1,miss:true,v:0}
 save()
`)
asMember('lin','guest',`
 assert.equal(state.done.length,0);assert.equal(state.miss.length,0)
 assert.equal(state.trail.mode,1);assert.equal(state.flash.record.example,undefined)
 assert.equal(Clues.review().length,0)
 state.done.push(5);save()
`)
asMember('host','owner',`assert.deepEqual(Array.from(state.done),[2]);save()`)
asMember('ada','guest',`
 assert.deepEqual(Array.from(state.done),[7]);assert.deepEqual(Array.from(state.miss),[9])
 assert.equal(state.flash.record.example.due,123)
 assert.equal(Clues.review().length,1)
 assert.equal(state.trail.mode,2)
`)
asMember('lin','guest',`assert.deepEqual(Array.from(state.done),[5])`)
console.log('Passed profile isolation, separate saved progress and owner-only legacy import')

saved.packetpark='{}'
run(`
 const all=Object.values(StampBook.cards)
 assert.equal(all.length,79)
 assert.equal(StampBook.routes.length,16)
 const expectedNet=['1','2','3','4','5'].flatMap((n,i)=>Array.from({length:[8,4,5,3,5][i]},(_,j)=>n+'.'+(j+1)))
 const expectedTf=Array.from({length:8},(_,i)=>Array.from({length:[3,4,7,8,4,4,3,4][i]},(_,j)=>String(i+1)+String.fromCharCode(97+j))).flat()
 assert.deepEqual(lessons.map(l=>l.id),expectedNet)
 assert.deepEqual(tfChecks.map(q=>q.id),expectedTf)
 assert.deepEqual(all.filter(c=>c.route<13).map(c=>c.id),expectedNet.concat(expectedTf))
 for(const c of all){
  assert.ok(c.level,c.id)
  assert.equal(new Set(c.options).size,3,c.id)
  assert.ok(c.why.length>50&&c.options.every(Boolean))
  assert.ok(StampBook.brief(c.level.key).includes(htmlSafe(c.why)))
 }
 StampBook.open()
 assert.equal(main.innerHTML.split('class="routeTile"').length-1,16)
 StampBook.theme(2);StampBook.start(0)
 const r=state.stamps.runs[0]
 StampBook.answer(2);StampBook.answer(0)
 assert.equal(r.miss,1)
 assert.equal(r.choice,2)
 assert.ok(main.innerHTML.includes('Try this stop again'))
 StampBook.study()
 assert.ok(Trail.isGuided())
`)
run(`
 assert.equal(StampBook.theme(),2)
 StampBook.start(0)
 assert.ok(main.innerHTML.includes('Try this stop again'))
 const r=state.stamps.runs[0],first=r.left[0]
 StampBook.advance()
 assert.equal(r.left.at(-1),first)
 for(const route of StampBook.routes){
  StampBook.start(route.i)
  for(const id of route.items){
   assert.equal(main.innerHTML.split('StampBook.answer(').length-1,3)
   StampBook.answer(0);StampBook.advance()
  }
  assert.equal(StampBook.count(),route.i+1)
  assert.ok(main.innerHTML.includes('stamp earned'))
 }
 assert.match(main.innerHTML,/All 16 stamps collected/)
 assert.ok(StampBook.awards().includes('Collector'))
 assert.ok(StampBook.pass().includes('16/16'))
 StampBook.start(5)
 for(const id of StampBook.routes[5].items){StampBook.answer(0);StampBook.advance()}
 assert.equal(StampBook.count(),16)
 assert.equal(parkXP(),0)
 assert.equal(Trail.levels.filter(l=>l.done()).length,0)
`)
asMember('newpass','guest',`assert.equal(StampBook.count(),0);assert.equal(StampBook.theme(),0)`)
console.log('Passed 25 Network+ and 37 Terraform mappings, 79 stops, 16 routes, retry, resume, replay and profile separation')
