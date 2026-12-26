// Check the cutover model and all six sources of review questions.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/park.html','utf8')
const src=Array.from(html.matchAll(/<script src=([\w-]+\.js)>/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).filter(s=>!s.includes('beforeinstallprompt')).join('\n')
const saved={}
function boot(){
 const els={},node=()=>({innerHTML:'',value:'0',open:false,showModal(){this.open=true},close(){this.open=false},selectedIndex:0,selectedOptions:[{textContent:'staging'}],focus(){},setAttribute(){},scrollIntoView(){},insertAdjacentHTML(){},classList:{toggle(){},add(){}},
  getContext:()=>({fillRect(){},clearRect(){}}),toDataURL:()=>''})
 const location={hash:''}
 const change=(_,t,v)=>location.hash=v||''
 return vm.createContext({assert,console,clearTimeout(){},localStorage:saved,scrollTo(){},clearInterval(){},setInterval(){},window:{},location,history:{pushState:change,replaceState:change},
  document:{documentElement:{dataset:{}},createElement:node,querySelectorAll:()=>[],querySelector:k=>k==='.hero canvas'?null:(els[k]??=node())}})
}
function run(code,user='Learner1'){
 const ctx=boot()
 ctx.window.parkMember={id:user,role:'guest'}
 vm.runInContext(src+'\n{const data=state.plus;'+code+'}',ctx,{timeout:10000})
}
run(`
 for(let m=0;m<=6;m++)for(const dns of [false,true])for(const purge of [false,true]){
  const o=Clocks.compute(m,dns,purge)
  assert.equal(o.id,!dns&&m<2?0:!purge&&m<5?1:2)
  assert.equal(o.address,dns?0:Math.max(120-60*m,0))
  assert.equal(o.image,purge?0:Math.max(300-60*m,0))
 }
 const xp=parkXP()
 Clocks.open()
 assert.equal(location.hash,'#clocks')
 const ids=[0,1,2,0,1,2]
 for(let i=0;i<6;i++){
  assert.equal(state.clocks.at,i)
  assert.ok(!main.innerHTML.includes('class=clockPulse'))
  Clocks.predict((ids[i]+1)%3)
  assert.ok(main.innerHTML.includes('Try again'))
  Clocks.predict(ids[i]);assert.equal(state.clocks.won.length,i)
  Clocks.retry();Clocks.predict(ids[i])
  assert.match(main.innerHTML,/Correct/)
  assert.equal(state.clocks.won.length,i+1)
  if(i<5)Clocks.next()
 }
 Clocks.step(4);Clocks.predict(1)
 assert.equal(state.clocks.won.length,6)
 assert.equal(parkXP(),xp)
 Clocks.mode(1);Clocks.move(4);Clocks.toggle('purge')
 assert.match(main.innerHTML,/edge MISS/)
`)
run(`
 Clocks.open()
 assert.equal(state.clocks.won.length,6)
 assert.match(main.innerHTML,/12:04/)
 Clocks.reset()
 assert.equal(state.clocks.sandbox.minute,1)
 assert.equal(state.clocks.sandbox.purge,false)
 Study.open('edge');assert.ok(main.innerHTML.includes('Two clocks'))
 Layout.go(2);assert.ok(main.innerHTML.includes('Two clocks'))
`)
run(`
 assert.equal(state.clocks.won.length,0)
 state.miss=bank.map(q=>q.key)
 examState.miss=allItems.map(q=>q.i)
 data.needs=plusUnits.map(u=>u.i)
 data.review=plusBank.filter(q=>!q.check).map(q=>q.i)
 learn.review=tfChecks.map(q=>q.i)
 state.checkpoints.pending=Checkpoint.bank.map(q=>q.id)
 const pool=Review.queue()
 assert.equal(pool.length,372)
 assert.equal(new Set(pool.map(x=>x.id)).size,372)
 for(const q of pool){
  assert.ok(Study.byKey.has(q.key),q.id)
  assert.ok(q.ask&&!q.ask.includes('undefined'))
  assert.ok(q.parts||q.why&&q.options.every(Boolean))
 }
 Review.start()
 const first=state.revisit.run
 assert.equal(first.rows.length,5)
 assert.equal(new Set(first.rows.slice(0,3).map(r=>Review.describe(r.id[0],+r.id.slice(1)).course)).size,3)
 Review.pick(1);Review.flag();Review.hub()
 assert.ok(main.innerHTML.includes('Continue round'))
`,'all')
run(`
 Review.open()
 assert.equal(location.hash,'#review')
 assert.ok(state.revisit.run.rows[0].unsure)
 assert.deepEqual(state.revisit.run.rows[0].picks,[1])
 Review.check();Review.check()
 assert.ok(main.innerHTML.includes('Check the highlighted answer'))
 assert.equal(state.revisit.cleared,0)
 Review.next()
 for(let j=0;j<380&&state.revisit.cleared<372;j++){
  if(!state.revisit.run)Review.start()
  let r=state.revisit.run.rows[state.revisit.run.at],q=Review.describe(r.id[0],+r.id.slice(1))
  assert.doesNotMatch(main.innerHTML,/undefined|NaN/,r.id)
  Review.check()
  assert.equal(r.mark,undefined)
  if(q.parts)for(let i=0;i<3;i++)Review.pick(0,i)
  else for(let i=0;i<q.count;i++)Review.pick(i)
  Review.check()
  assert.equal(r.mark,'pass')
  assert.ok(main.innerHTML.includes('Watch · '),q.id)
  assert.doesNotMatch(main.innerHTML,/undefined|NaN/)
  Review.next()
 }
 assert.equal(state.revisit.cleared,372)
 assert.equal(Review.queue().length,0)
 assert.equal(state.done.length,75)
 assert.equal(examState.correct.length,84)
 assert.equal(data.done.length,25)
 for(const i of [2,8]){
  assert.ok(!data.done.includes(i),'review cannot skip independent evidence')
  Plus.lesson(i);Plus.check(0)
  for(const step of Plus.steps(i).slice(1)){Plus.advance();Plus.check(0)}
 }
 assert.equal(data.done.length,27)
 assert.equal(learn.correct.length,37)
 assert.equal(examState.runs.length,0)
 assert.equal(learn.runs.length,0)
 assert.equal(data.best,null)
 assert.equal(learn.done.includes(7),false)
 Review.open();assert.match(main.innerHTML,/All caught up/)
`,'all')
run(`
 beginExam(2)
 const r=examState.active.rows[0]
 r.flag=true
 r.picks=Array.from({length:allItems[r.id].n},(_,i)=>i)
 submitExam(false)
 assert.ok(examState.miss.includes(r.id))
 assert.equal(examState.runs[0].score,1)
 const prev=JSON.stringify(examState.last),xp=parkXP()
 Review.start('network')
 for(const j of r.picks)Review.pick(j)
 Review.flag();Review.check()
 assert.equal(state.revisit.run.rows[0].mark,'keep')
 assert.equal(parkXP(),xp)
 assert.equal(prev,JSON.stringify(examState.last))
 assert.ok(examState.miss.includes(r.id))
 beginExam(2)
 assert.ok(Review.queue().every(q=>q.busy))
 Review.open()
 assert.ok(!main.innerHTML.includes('revOptions'))
 assert.ok(examState.active)
`,'flag')
run(`
 learn.trial={at:0,until:Date.now()+500000,rows:tfChecks.map(q=>({id:q.i,pick:0,flag:q.i===2}))}
 workshop(7);trialSubmit(false)
 assert.deepEqual(learn.review,[2])
 Review.start('terraform');Review.pick(0);Review.check();Review.next()
 assert.equal(learn.review.length,0)
 assert.equal(learn.lastTest.score,37)
 assert.ok(learn.lastTest.rows[2].flag)
`,'tf')
run(`
 assert.equal(Review.queue().length,0)
 Study.start('delivery','d1');practice()
 assert.ok(main.innerHTML.includes('Terraform quick five'))
 workshop(7);tfStart(-5);assert.equal(testSet.length,5)
 Study.start('security','p10');practice();assert.ok(main.innerHTML.includes("Security+ quick five"))
`,'tf')
console.log('Passed all 372 review items, pause, scoring, flags, overlap protection, 28 clock combinations and six predictions')
run(`
 for(const c of Study.paths){
  Study.open(c.id)
  assert.match(main.innerHTML,/Scenario flashcards/)
  const k='route-'+c.id
  Cards.start(k)
  const r=state.flash.rounds[k],ids=new Set(c.list.flatMap(Trail.decks))
  assert.equal(r.ids.length,5)
  assert.ok(r.ids.every(id=>ids.has(id)))
  assert.equal(new Set(r.ids).size,5)
  for(let i=0;i<5;i++){Cards.flip();Cards.grade(2)}
  assert.match(main.innerHTML,/Return to scenario/)
 }
 for(const [term,action] of [['clocks','Clocks.open()'],['missed','Review.open()'],['animated','Cinema.collection()']]){
  Layout.find(term)
  assert.ok($('#matches').innerHTML.includes(action))
 }
`,'ScenarioCards')
run(`
 Trail.choose(2)
 Study.start('security','p5');Plus.check(0)
 assert.match(Trail.footer(),/Daily review/)
 home();Trail.go()
 assert.equal(state.flash.rounds.daily.first,5)
 for(let i=0;i<5;i++){Cards.flip();Cards.grade(2)}
 assert.match(Trail.footer(),/Continue/)
 Trail.go();assert.equal(Study.current().c.id,'security')
`,'Stretch')
console.log('Passed all five scenario decks, search shortcuts and the Stretch learning loop')
