// Run the real goal and learning handlers with a small dialog and profile surface.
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
function visit(id,dailyGoal=null,save,setup='home()'){
 const ctx=boot(),doc=ctx.document,find=doc.querySelector,dom=Object.create(null)
 const el=key=>dom[key]??=find(key)
 const d=el('#goalDialog'),form=el('#dailyForm'),target={value:'1'},events=[]
 const row={querySelector:el,setAttribute(k,v){this[k]=v}}
 const panel={querySelectorAll:()=>[row]}
 const calls=[]
 d.dataset={}
 d.querySelector=()=>form
 form.elements={namedItem:()=>target}
 form.querySelector=el
 el('#todayPath').prepend=n=>events.push(n.textContent)
 doc.querySelector=k=>k==='dialog[open]'?(d.open?d:null):k==='#passDialog .passStats'?null:find(k)
 doc.querySelectorAll=k=>k==='#passDialog .goalLink'?[row]:[]
 doc.getElementById=k=>el('#'+k)
 ctx.window.parkMember={id,role:'guest',dailyGoal}
 ctx.window.saveParkGoal=async(mode,first)=>{
  calls.push([mode,first])
  return save?save(mode,first):{mode,revision:1+(ctx.window.parkMember.dailyGoal?.revision||0)}
 }
 const run=code=>vm.runInContext(code,ctx,{timeout:5000})
 run(src+'\n'+setup)
 const goals=ctx.window.parkGoals
 const submit=mode=>{
  target.value=String(mode)
  return form.onsubmit({preventDefault(){}})
 }
 const profile=()=>{goals.bindProfile(panel);row.onclick()}
 return {d,el,goals,submit,profile,run,row,events,calls}
}
async function test(){
 const fresh=visit('new')
 assert.equal(fresh.d.open,true)
 assert.match(fresh.d.innerHTML,/Choose your daily goal/)
 assert.equal((fresh.d.innerHTML.match(/type="radio"/g)||[]).length,3)
 assert.doesNotMatch(fresh.run('main.innerHTML'),/goalPicker|Change daily goal|Trail\.choose/)
 await fresh.submit(0)
 assert.deepEqual(fresh.calls,[[0,true]])
 assert.equal(fresh.d.open,false)
 assert.match(fresh.el('#todayPath').outerHTML,/Start review/)
 fresh.run('home();home()')
 assert.equal(fresh.d.open,false)
 assert.match(fresh.run('main.innerHTML'),/Recall five cards/)
 const returning=visit('new',{mode:0,revision:1})
 assert.equal(returning.d.open,false)
 returning.profile()
 assert.match(returning.d.innerHTML,/value="0" checked/)
 returning.el('.goalCancel').onclick()
 assert.equal(returning.calls.length,0)
 assert.equal(returning.run('state.trail.mode'),0)
 returning.profile()
 await returning.submit(2)
 assert.deepEqual(returning.calls,[[2,false]])
 assert.match(returning.row['aria-label'],/Stretch/)
 assert.match(returning.el('#todayPath').outerHTML,/0\/1 level.*0\/5 cards/)
 // A stale response cannot roll back a more recent change in the same tab.
 returning.goals.receive({mode:1,revision:1})
 assert.equal(returning.run('state.trail.mode'),2)
 returning.goals.receive({mode:0,revision:3})
 assert.equal(returning.run('state.trail.mode'),0)
 const other=visit('unrelated')
 assert.equal(other.d.open,true)
 other.d.oncancel({preventDefault(){}})
 assert.equal(other.d.open,false)
 other.run('home()')
 assert.equal(other.d.open,false)
 assert.deepEqual(other.calls,[[1,true]])
 const active=visit('pending',null,null,'examState.active=true;home()')
 assert.equal(active.d.open,false)
 active.run('examState.active=false;home()')
 assert.equal(active.d.open,true)
 active.goals.receive({mode:1,revision:1})
 assert.equal(active.d.open,false)
 active.run('Trail.go();quizFor(0);answer(0,{})')
 const before=active.run('main.innerHTML')
 active.profile()
 await active.submit(2)
 assert.equal(active.run('main.innerHTML'),before)
 assert.equal(active.run('Trail.isGuided()'),true)
 assert.equal(active.run('Trail.snapshot().mode'),2)
 const fail=async()=>{throw Error('connection interrupted')}
 const offline=visit('offline',null,fail)
 await offline.submit(0)
 assert.equal(offline.d.open,false)
 assert.match(offline.events[0],/saved here/)
 const retry=visit('offline')
 assert.equal(retry.d.open,false)
 assert.deepEqual(retry.calls,[[0,true]])
 const failedEdit=visit('offline',{mode:0,revision:1},fail)
 failedEdit.profile()
 await failedEdit.submit(2)
 assert.equal(failedEdit.d.open,true)
 assert.match(failedEdit.el('#goalError').textContent,/retry/)
 assert.equal(failedEdit.el('button[type=submit]').disabled,false)
 assert.equal(failedEdit.run('state.trail.mode'),0)
 // Existing goals and earned stars survive the preference migration.
 for(const old of [0,1,2]){
  const key='pp-progress-old'+old
  saved[key]=JSON.stringify({trail:{mode:old,days:{19000:{keys:[],cards:5,goal:0}}}})
  const legacy=visit('old'+old)
  assert.equal(legacy.d.open,false)
  assert.deepEqual(legacy.calls,[[old,true]])
  assert.equal(legacy.run('state.trail.days[19000].goal'),0)
  const synced=visit('old'+old,{mode:2,revision:7})
  assert.equal(synced.run('state.trail.mode'),2)
  assert.deepEqual(synced.calls,[])
  synced.profile()
  await synced.submit(1)
  assert.equal(synced.run('state.trail.days[19000].goal'),0)
 }
 console.log('Daily goal setup, profile editing, migration, reload, sync, failure recovery and active lessons passed')
}
test().catch(err=>{console.error(err);process.exitCode=1})
