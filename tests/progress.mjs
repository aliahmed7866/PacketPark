// Two complete copies of the app use separate browser stores and sessions.
// D1 queries, including retries, run through the production Worker on SQLite.
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import vm from 'node:vm'
import worker from '../access/worker.mjs'
const read=p=>readFileSync(p,'utf8')
const sql=new DatabaseSync(':memory:')
const schema=read('access/schema.sql')
sql.exec(schema)
const prepare=(s,...args)=>{
 const q=sql.prepare(s)
 return {bind:(...v)=>prepare(s,...v),run:()=>q.run(...args),first:()=>q.get(...args)||null,all:()=>({results:q.all(...args)})}
}
const origin='https://packetpark.pages.dev'
const env={ACCESS:{prepare},ASSETS:{fetch:()=>new Response(read('dist/park.html'))}}
const hash=k=>createHash('sha256').update(k).digest('hex')
const id='1'.repeat(24),other='2'.repeat(24),key='pp-progress-'+id,cache='pp-sync-v1-'+id
function client(letter,member,linked=false){
 const dev=letter.repeat(64),sid=hash(letter),expiry=Date.now()+900000
 const args=[hash('device:'+dev),hash('session:'+sid),expiry]
 if(linked)prepare("INSERT INTO linked_devices(id,member_id,label,device,session,deadline,verifier,salt,created) VALUES(?,?,'Mobile',?,?,?,'v2:test','salt',0)",letter.repeat(24),member,...args).run()
 else prepare("INSERT INTO members(id,name,badge,role,state,device,session,deadline,verifier,salt,created) VALUES(?,'Alex',2,?,'active',?,?,?,'v2:test','salt',0)",member,member===id?'owner':'guest',...args).run()
 const cookie='__Host-pp-device='+dev+'; __Host-pp-session='+sid
 async function request(path,opts={}){
  const headers={Origin:origin,cookie,'Content-Length':String(Buffer.byteLength(opts.body||'')),...opts.headers}
  const r=await worker.fetch(new Request(origin+path,{...opts,headers}),env,{})
  assert.match(r.headers.get('Cache-Control'),/no-store/)
  return r
 }
 const post=(data,url='progress',headers={})=>request('/api/'+url,{method:'POST',headers:{'X-Park':'1','Content-Type':'application/json',...headers},body:JSON.stringify(data)})
 const snapshot=async()=> (await post({profile:member})).json()
 return {member,request,post,snapshot,expiry}
}
const pc=client('a',id),phone=client('b',id,true),guest=client('c',other),tablet=client('d',other,true)
const src=Array.from(read('dist/park.html').matchAll(/<script src=([\w-]+\.js)>/g),m=>read('dist/'+m[1])).join('\n')
async function boot(c,storage={},opt={}){
 const html=await (await c.request('/')).text()
 const member=JSON.parse(html.match(/id="memberData">(.*?)<\/script>/s)[1])
 const listeners={},timers=new Map(),requests=[]
 let serial=0
 const on=(n,fn)=>(listeners[n]??=[]).push(fn)
 const screen={},node=()=>({innerHTML:'',open:false,value:'',dataset:{},insertAdjacentHTML(){},selectedOptions:[{textContent:''}],scrollIntoView(){},setAttribute(){},focus(){},
  classList:{toggle(){},add(){},contains(n){return this.owner?.className?.split(' ').includes(n)}},
  getContext:()=>({fillRect(){},clearRect(){}}),toDataURL:()=>'',querySelectorAll:()=>[],contains:()=>false})
 const find=k=>{
  if(['.hero canvas','dialog[open]','#passDialog .passStats'].includes(k))return null
  const n=screen[k]??=node();n.classList.owner=n;return n
 }
 const location={hash:'',pathname:'/'},change=(_,t,v)=>location.hash=v||''
 const ctx=vm.createContext({console,location,TextEncoder,queueMicrotask,scrollTo(){},history:{pushState:change,replaceState:change},
  setTimeout(fn,ms){timers.set(++serial,{fn,ms});return serial},clearTimeout(i){timers.delete(i)},setInterval(){},clearInterval(){},
  localStorage:storage,document:{hidden:false,documentElement:{dataset:{}},querySelector:find,querySelectorAll:()=>[],createElement:node,addEventListener:on},
  window:{parkMember:member,scrollTo(){},addEventListener:on,fetch:async(p,o)=>{
   requests.push(JSON.parse(o.body))
   if(opt.offline)throw Error('offline')
   const r=await c.request(p,o)
   if(opt.after){const fn=opt.after;delete opt.after;await fn(r)}
   if(opt.lost){opt.lost=false;throw Error('lost response')}
   if(![200,409].includes(r.status))opt.failure=[r.status,await r.clone().text()]
   return r
  }}})
 const run=s=>vm.runInContext(s,ctx,{timeout:5000})
 run(src+'\nwindow.parkSync.start();home()')
 const sync=ctx.window.parkSync
 async function tick(){
  const [i,t]=[...timers][0]||[]
  if(!t)return
  timers.delete(i);await t.fn()
  if(opt.failure)throw Error(JSON.stringify(opt.failure))
 }
 const event=async(n,e={})=>{for(const fn of listeners[n]||[])await fn(e)}
 const pull=async()=>{const v=await (await c.post({},'status')).json();sync.observe(v.progressRevision);await tick()}
 const readState=()=>JSON.parse(run('JSON.stringify(state)'))
 return {run,storage,sync,requests,readState,tick,pull,event,ctx,opt}
}
const before={done:[0,1,2],miss:[7],labs:[1],edge:[0],express:[1],study:{focus:'network',last:{network:'n0'}},
 flash:{pins:['n0'],rounds:{},pairs:{},record:{n0:{last:20000,due:20001,level:1,known:true}},size:5},
 deskBook:{cases:{0:{done:true,attempts:1,note:'Phone note',due:20002,last:[false,false,true]}},drills:[0]},
 trail:{days:{20000:{goal:2,keys:['n0'],cards:5}},mode:1,goalChosen:true},
 build:{done:[1],review:[4],correct:[2],runs:['Mixed practice · 1 / 5 correct'],release:{cards:[{step:6,values:[1],trace:['A "value"'],seen:0}],passed:1}}}
const second={done:[1,4],miss:[9],labs:[2],paths:[1,2],build:{correct:[7],done:[2],review:[5],runs:[],release:{cards:[null,{step:6,values:[0]}]}},
 deskBook:{cases:{0:{note:'Laptop note',done:true,attempts:1,due:20003,last:[true,true,true]}},drills:[1]},
 trail:{days:{20001:{goal:1,keys:['l2'],cards:0}},mode:1,goalChosen:true}}
const oldA={[key]:JSON.stringify(before)},oldB={packetpark:JSON.stringify(second)}
const a=await boot(phone,oldA),b=await boot(pc,oldB)
assert.equal(a.requests.length,0)
await Promise.all([a.tick(),b.tick()])
assert.ok(a.requests.length+b.requests.length>=3,'create collision must retry')
await a.pull();await b.pull()
const first=(await pc.snapshot()).data
assert.deepEqual(first,a.readState())
assert.deepEqual(first,b.readState())
assert.deepEqual(first.done.slice().sort(),[0,1,2,4])
assert.deepEqual(first.miss.slice().sort(),[7,9])
assert.equal(first.build.release.passed,2)
assert.deepEqual(first.build.release.verified.slice().sort(),[0,1])
assert.equal(first.flash.record.n0.known,true)
assert.equal(first.trail.days['20000'].goal,2)
assert.equal(first.trail.days['20001'].goal,1)
assert.deepEqual([first.deskBook.cases[0].note,...first.savedCopies.deskBook_cases_0_note].sort(),['Laptop note','Phone note'])
assert.equal(oldA[key],JSON.stringify(before));assert.equal(oldB.packetpark,JSON.stringify(second))
assert.equal(a.run('parkXP()'),b.run('parkXP()'))
assert.equal(a.run('caseBook===state.deskBook.cases&&dmState===state.build.release&&learn===state.build'),true)
assert.equal(a.run('Trail.snapshot().earned'),0)
assert.ok(a.sync.tools().includes('Case 1 note'))
a.sync.restore(0);await a.tick()
assert.notEqual((await phone.snapshot()).data.deskBook.cases[0].note,first.deskBook.cases[0].note)
await b.pull()
console.log('Merged scoped and original owner journals, duplicate credits, dated streak records, tickets and recoverable notes')
const note='Study 📚 </script><img src=x> '+"$& $' $$ "+'é'.repeat(1512)
a.run('state.deskBook.cases[0].note='+JSON.stringify(note)+';state.done.push(7);state.miss=state.miss.filter(i=>i!==7);save()')
b.run('state.labs.push(3);state.edge.push(1);state.flash.pins.push("n2");save()')
await Promise.all([a.tick(),b.tick()])
await a.pull();await b.pull()
const fresh=await boot(pc)
assert.equal(fresh.readState().deskBook.cases[0].note,note)
assert.equal(fresh.readState().miss.includes(7),false)
assert.equal(fresh.readState().flash.pins.includes('n2'),true)
assert.ok(fresh.readState().edge.includes(1))
assert.ok(fresh.readState().labs.includes(3))
const idle=(await phone.snapshot()).revision
await fresh.tick();await fresh.sync.flush(true)
assert.equal((await pc.snapshot()).revision,idle)
console.log('Concurrent edits, cleared reviews, independent pins, special characters, embedded bootstrap and idle deduplication passed')
a.run('beginExam(-1);chooseAnswer(0);flagExam();renderExam(1);home()')
await a.tick();await b.pull()
const attempt=b.readState().exam.active
assert.ok(attempt.rows[0].flag&&attempt.rows[0].picks.includes(0))
assert.equal(attempt.at,1)
a.run('renderExam(1);chooseAnswer(0);home()')
b.run('renderExam(2);chooseAnswer(1);home()')
await Promise.all([a.tick(),b.tick()])
await a.pull();await b.pull()
const joined=a.readState().exam.active
assert.equal(joined.end,attempt.end);assert.equal(joined.rows[1].picks[0],0);assert.equal(joined.rows[2].picks[0],1)
b.run('submitExam(false);home()')
await b.tick();await a.pull()
assert.equal(a.readState().exam.active,undefined)
assert.equal(a.readState().exam.last.end,attempt.end)
assert.equal(a.readState().exam.runs.length,1)
a.run('Sims.open("launch"); Sims.predict(1);Sims.open("drift");Sims.predict(0);Clocks.open();Clocks.predict(0);Cards.start("mix");Cards.flip();Cards.grade(2);home()')
await a.tick();await b.pull()
assert.equal(b.run('Sims.total()'),a.run('Sims.total()'))
assert.equal(b.readState().flash.rounds.mix.at,1)
assert.equal(a.run('parkXP()'),b.run('parkXP()'))
console.log('Live test resumption, independent answers, original deadline, flags, results, lab records and flashcards passed')
// Full-flow labs, timed mocks, games and partially solved missions.
a.run(`
 Plus.lesson(0);Plus.check(0);Plus.lab(0);Plus.change(0,0);Plus.start(0);Plus.pick(0);Plus.flag()
 workshop(7);trialBegin();trialPick(1);trialFlag();trialDraw(2)
 Rescue.start(1);Rescue.probe(1)
 Clues.start();StampBook.start(0);Islands.start(1);Islands.hint(1)
 Checkpoint.start(0);Checkpoint.pick(1);openCase(1)
 state.cinema.seen.n0=1;state.cinema.seen.w14=1;state.examples.n0=true;state.cinema.voice="Alex (English – UK)"
 state.build.release.cards[3]={values:[1,0],step:4,trace:['Example = "stage"'],clock:0,seen:0}
 state.build.last=7;state.study.last.delivery="d3"
 state.plus.history=[19,14];state.plus.best=19
 state.revisit.recent=['n7'];state.revisit.cleared=5
 state.clues.seen.n0={n:2,miss:true,v:1}
 state.stamps.won=[2];state.islands.stars[3]=2;state.islands.crowns[0]=true
 state.rescue.stars[7]=3;state.rescue.attempts=2
 state.flash.pairs['3-1']=true;state.flash.awarded=[1,2];state.flash.wear=1
 state.depth=2;save();home()
`)
await a.tick();await b.pull()
assert.deepEqual(b.readState(),a.readState())
assert.equal(b.readState().plus.run.rows[0].a,0)
assert.equal(b.readState().checkpoints.run.rows[0].pick,1)
assert.equal(b.readState().build.trial.rows[0].pick,1)
assert.equal(b.readState().build.release.cards[3].step,4)
assert.equal(b.readState().depth,2)
assert.equal(b.readState().cinema.seen.w14,1)
assert.equal(b.readState().islands.runs[1].hints,1)
assert.equal(a.run('parkXP()'),b.run('parkXP()'))
assert.equal(b.run('learn.trial.until'),a.run('learn.trial.until'))
console.log('All expanded modules and in-progress tests round-tripped through D1, size',Buffer.byteLength(JSON.stringify(a.readState())),'bytes')
// The profile selector can never be used to read another learner's document.
const victim=await guest.snapshot()
assert.equal(victim.revision,0);assert.equal(victim.data,null)
const foreign=await boot(guest,oldB)
await foreign.tick()
assert.deepEqual(foreign.readState().done,[])
assert.deepEqual(foreign.readState().deskBook.cases,{})
const freshOther=await boot(tablet)
assert.equal(freshOther.run('parkXP()'),0)
assert.equal((await guest.post({profile:id})).status,403)
assert.equal((await pc.post({profile:other})).status,403)
assert.equal((await guest.post({profile:id,revision:1,data:before})).status,403)
assert.equal((await phone.post({profile:id},'progress',{Origin:'https://example.org'})).status,403)
assert.equal((await phone.post({profile:id},'progress',{'X-Park':''})).status,403)
assert.equal((await phone.post({profile:id},'progress',{cookie:''})).status,401)
assert.equal((await phone.post({profile:id},'progress',{'Sec-Fetch-Site':'cross-site'})).status,403)
assert.equal((await phone.post({profile:id},'progress',{'Content-Length':String(800*1024)})).status,413)
assert.equal((await phone.post({profile:id},'status',{'Content-Length':'4096'})).status,413)
const {revision:safeRevision,data:valid}=await pc.snapshot()
assert.equal((await pc.post({profile:id,revision:safeRevision,data:{...valid,done:[]}})).status,422)
assert.equal((await pc.post({profile:id,revision:safeRevision,data:{...valid,build:{...valid.build,release:{...valid.build.release,verified:[]}}}})).status,422)
assert.equal((await pc.post({profile:id,revision:safeRevision,data:before})).status,422)
for(const bad of [[],null,{},{...valid,token:'unexpected'},{...valid,done:[-1]},{...valid,labs:[1,1]},
 {...valid,flash:{...valid.flash,rounds:{"unsafe'":{}}}}, {...valid,trail:{days:[],mode:1}},
 {...valid,exam:{active:{rows:[{order:['alert(1)']}]}}},{...valid,clues:{constructor:{x:1}}},
 {...valid,savedCopies:{invalid:[{}]}},{...valid,examples:JSON.parse('{"__proto__":{"bad":true}}')}]){
 assert.equal((await pc.post({profile:id,revision:safeRevision,data:bad})).status,422)
}
assert.equal((await pc.snapshot()).revision,safeRevision)
console.log('Cross-profile reads and writes, wrong origin, unauthenticated sessions, oversized and unsafe requests rejected')
// Lost acknowledgements and a restart while offline must not replay rewards.
const outbox={},x=await boot(pc,outbox,{offline:true})
x.run('state.plus.done.push(6);state.labs.push(5);save()')
await x.tick()
assert.ok(x.sync.panel().includes('Waiting to sync'))
assert.ok(JSON.parse(outbox[cache]).work.labs.includes(5))
b.run('state.plus.done.push(7);state.labs.push(4);save()');await b.tick()
const y=await boot(pc,outbox,{lost:true});await y.tick()
assert.ok(y.sync.panel().includes('Waiting to sync'))
const received=(await pc.snapshot()).revision
await y.tick()
assert.equal((await pc.snapshot()).revision,received)
assert.ok(y.sync.panel().includes('Progress synced'))
for(const n of [4,5])assert.ok(y.readState().labs.includes(n))
for(const n of [6,7])assert.ok(y.readState().plus.done.includes(n))
const online=await boot(phone)
online.run('state.edge.push(2);save()')
online.opt.after=()=>online.run('state.edge.push(3);save()')
await online.tick()
assert.deepEqual((await pc.snapshot()).data.edge.sort(),[0,1,2,3])
online.run('state.study.last.delivery="d7";save()')
await online.event('pagehide')
assert.equal((await pc.snapshot()).data.study.last.delivery,'d7')
const oldXp=y.run('parkXP()')
y.run('lesson(1)')
await y.pull()
assert.equal(y.run('main.className'),'activity')
assert.equal(y.run('parkXP()'),oldXp)
y.run('state.done.push(10);save();home()')
await Promise.resolve();await y.tick()
assert.ok(y.run('parkXP()')>oldXp)
assert.ok((await phone.snapshot()).data.done.includes(10))
console.log('Offline restart, lost responses, coalesced edits, page hide and uninterrupted active lessons passed')
// Resume short quizzes from the next unanswered question.
const r1=await boot(guest),r2=await boot(tablet)
r1.run('quiz(bank.slice(0,5));answer(0);workshop(7);tfStart(-5);tfAnswer(0);home()')
await r1.tick();await r2.pull()
assert.match(r2.run('Layout.practiceHub()'),/Continue Network\+ quiz/)
r2.run('resumeQuick()')
assert.equal(r2.run('pos'),1);assert.equal(r2.run('score'),1)
r2.run('answer(1,{classList:{add(){}}});tfResumeRound()')
assert.equal(r2.run('testSet[tfPos].i'),r1.run('testSet[tfPos].i'))
r2.run('tfAnswer(0);home()')
await r2.tick();await r1.pull()
assert.equal(r1.readState().quick.wrong[0],1)
assert.equal(r1.readState().build.practice.score,2)
console.log('Short Network+ and Terraform practice sets resumed on a second device')
// Concurrency in two tabs. Mimic delivery of delayed storage events.
const browser={},t1=await boot(pc,browser),t2=await boot(pc,browser)
t1.run('state.done.push(21);save()')
const delay=browser[cache]
t2.run('state.done.push(22);save()')
await t1.event('storage',{key:cache,newValue:browser[cache]})
await Promise.all([t1.tick(),t2.tick()])
await t2.event('storage',{key:cache,newValue:delay})
await t1.pull();await t2.pull()
for(const t of [t1,t2]){
 assert.ok(t.readState().done.includes(21)&&t.readState().done.includes(22))
 assert.deepEqual(t.readState(),(await phone.snapshot()).data)
}
const settled=(await pc.snapshot()).revision
await t1.tick();await t2.tick()
assert.equal((await pc.snapshot()).revision,settled)
console.log('Shared tabs, delayed events and stable idle version passed')
const mixed={packetpark:JSON.stringify({done:[24],labs:[7],miss:[]}),[key]:JSON.stringify({done:[25],labs:[8],miss:[]}),[cache]:'unreadable'}
const legacy=await boot(pc,mixed)
await legacy.tick()
assert.ok(Object.keys(mixed).some(k=>k.startsWith(cache+'-recovery-')&&mixed[k]==='unreadable'))
for(const n of [24,25])assert.ok((await pc.snapshot()).data.done.includes(n))
assert.deepEqual(JSON.parse(mixed[key]).done,[25])
const blocked=()=>{throw Object.assign(Error(),{name:'SecurityError'})}
const minimal=await boot(phone,new Proxy({},{get:blocked,set:blocked}))
minimal.run('state.done.push(27);save()')
await minimal.tick()
assert.match(minimal.sync.panel(),/Saved online/)
assert.ok((await pc.snapshot()).data.done.includes(27))
const big=await boot(pc)
big.run(`state.deskBook.cases[0].note="📚".repeat(29000);state.deskBook.cases[1].note="hello".repeat(10500)
state.plus.done=plusUnits.map(u=>u.i);state.plus.review=plusBank.map(q=>q.i)
state.exam.seen=allItems.map(q=>q.i);state.exam.correct=state.exam.seen.slice()
state.done=bank.map(q=>q.key);state.build.correct=tfChecks.map(q=>q.i);save()`)
await big.tick()
const bigCopy=await boot(phone)
assert.equal(bigCopy.readState().deskBook.cases[0].note.length,58000)
assert.deepEqual(bigCopy.readState(),big.readState())
assert.equal(bigCopy.run('parkXP()'),big.run('parkXP()'))
console.log('Original and scoped journals, damaged cache isolation, blocked storage, large notes and full question banks passed')
// Both devices finish different practice tests while the other is out of date.
const testA=await boot(guest),testB=await boot(tablet)
testA.run('beginExam(-3);submitExam(false);home()')
testB.run('beginExam(-4);submitExam(false);home()')
await testA.tick();await testB.tick();await testA.pull()
assert.deepEqual(testA.readState(),testB.readState())
const examResults=testA.readState()
assert.equal(examResults.exam.runs.length,2)
assert.deepEqual([examResults.exam.last.name,examResults.savedCopies.exam_last[0].name].sort(),['Practical tickets','Quick five'])
assert.match(testA.sync.tools(),/Network\+ result/)
for(let j=0;j<10;j++)testA.run('beginExam(-4);submitExam(false);home()')
await testA.tick();await testB.pull()
assert.equal(testB.readState().exam.runs.length,12)
console.log('Diverging exam results and older history retained across sessions')
// The owner and a guest share a device. No removal on sync failure or failed lock.
const journal={['pp-sync-v1-'+other]:'other profile',packetpark:JSON.stringify({done:[1]}),[key]:'{}',[cache+'-recovery-12']:'old'}
const retained=await boot(pc,journal)
retained.run("state.deskBook.cases[0].note='synthetic note';save()")
retained.opt.offline=true
let locks=0
const lock=async()=>{locks++}
await assert.rejects(retained.sync.lockAndClear(lock),/confirm sync/)
assert.equal(locks,0)
assert.ok(journal[cache])
retained.opt.offline=false
await assert.rejects(retained.sync.lockAndClear(async()=>{throw Error('lock failed')}),/lock failed/)
assert.ok(journal[key])
assert.equal(await retained.sync.lockAndClear(lock),true)
assert.equal(locks,1)
await retained.event('pagehide')
assert.deepEqual(Object.keys(journal),['pp-sync-v1-'+other])
assert.equal((await pc.snapshot()).data.deskBook.cases[0].note,'synthetic note')
const guestStore={packetpark:'owner only',[cache]:'owner',[cache+'-recovery-1']:'owner'}
const sharing=await boot(guest,guestStore)
assert.equal(await sharing.sync.lockAndClear(lock),true)
assert.equal(guestStore.packetpark,'owner only')
assert.equal(Object.keys(guestStore).length,3)
console.log('Profile-scoped removal after sync and lock, legacy keys and recovery copies passed')
// Persist release records with real trace strings through the same validation as production.
const releasePhone=await boot(guest)
releasePhone.run(`
 Study.start('release','d3')
 function ticket(){
  taskDM[5].forEach((row,i)=>dmSet(i,row[2]))
  for(let i=0;i<7;i++)dmExecute()
  dmChoose(0)
 }
 ticket()
 Study.start('release','b11')
 for(const id of ['order','duration','policy'])$('#'+id).value='1'
 ruleTrace(true)
 Study.start('release','d6')
 ticket()
 Study.start('release','b14')
 for(const id of ['regKey','regOrders','regImg'])$('#'+id).value='0'
 runSuite()
 for(const id of ['regKey','regOrders','regImg'])$('#'+id).value='1'
 $('#diagnosis').value='2';runSuite()
 Study.start('network','n15','w6');state.study.variants={w6:2};save()
`)
await releasePhone.tick()
const releaseTablet=await boot(tablet)
assert.equal(releaseTablet.run("Release.passed('b14')"),true)
assert.equal(releaseTablet.run("Study.start('network','n15');Study.current().walk"),'w6')
assert.equal(releaseTablet.run("Walks.selection('w6')"),2)
console.log('Release evidence, the negative DNS example and variant resumed on another device')
const lastGuestRevision=(await guest.snapshot()).revision
sql.prepare("UPDATE linked_devices SET deadline=0 WHERE member_id=?").run(other)
assert.equal((await tablet.post({profile:other})).status,401)
r2.run('state.labs.push(8);save()')
await r2.sync.flush()
assert.match(r2.sync.panel(),/Sync paused/)
assert.equal((await guest.snapshot()).revision,lastGuestRevision)
sql.exec("UPDATE members SET state='revoked' WHERE role='guest'")
assert.equal((await guest.post({profile:other})).status,401)
assert.equal((await tablet.post({profile:other})).status,401)
assert.ok((await pc.snapshot()).revision>0)
console.log('Expiry and revocation block profile access, including on linked devices')
