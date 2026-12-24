// Exercise complete lab flows with a fresh browser profile for each learner.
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
 const expected={
  launch:(tester,dns,active)=>tester?[3,1,3,1][active]:dns?[3,3,2,2][active]:0,
  rollout:(network,error,instant)=>!error&&instant===2?network+1:0,
  drift:(desired,actual,operation)=>[[0,2,3,1][desired*2+actual],actual][operation===3?1:0]*(operation%2),
  order:(reference,slow,late)=>late?3:!slow?0:reference?2:1,
  locks:(sub,exact,miss,wrong)=>sub&&!exact?0:miss?wrong?2:3:1,
  denied:(match,deny,rejected)=>deny&&match?0:rejected?1:2,
  access:(proof,compliant,editor)=>proof?compliant?editor?3:2:1:0,
  routes:(ip,lab,town)=>[[2,1,0,0],[2,1,2,1],[2,2,2,2]][ip][lab*2+town]
 }
 const answers={launch:'10323',rollout:'00102',drift:'00123',order:'01233',locks:'12023',denied:'12012',access:'01230',routes:'01212'}
 const xp=parkXP()
 let runs=0
 assert.equal(Sims.labList.length,8)
 assert.equal(Sims.total(),0)
 Sims.hub()
 assert.equal(location.hash,'#sims')
 for(const lab of Sims.labList){
  const {id,controls,cases}=lab
  assert.ok(main.innerHTML.includes(lab.name))
  assert.equal(cases.length,5)
  assert.equal(lab.intro.length,3)
  for(const course of lab.courses)assert.ok(Study.all.find(c=>c.id===course),course)
  let goal=null
  const vectors=controls.reduce((list,opts)=>list.flatMap(v=>opts.slice(1).map((_,j)=>v.concat(j))),[[]])
  for(const v of vectors){
   const o=lab.run(...v)
   assert.equal(typeof o.goal,'boolean')
   assert.ok(o.beats.every(([s,t],i)=>t&&s>=0&&(!i||o.beats[i-1][0]<=s)))
   assert.equal(o.id,expected[id](...v),id+' '+v)
   assert.ok(lab.answers[o.id]&&o.why.length>45&&o.trace.length>10)
   if(o.goal)goal=v
   const before=o.scene(false),after=o.scene(true)
   assert.ok(!before.includes('animateMotion'),id+' revealed early')
   assert.ok(after.includes('animateMotion'),id+' no animation '+v)
   assert.doesNotMatch(after,/undefined|NaN|Infinity/)
   window.matchMedia=()=>({matches:true})
   assert.ok(!o.scene(true).includes('animateMotion'))
   delete window.matchMedia
   runs++
  }
  assert.ok(goal&&!lab.run(...cases[0].slice(1)).goal,id+' experiment should start unsolved')
  location.hash='#sims/'+id;assert.ok(Sims.route())
  const r=state.simulators[id]
  for(let i=0;i<cases.length;i++){
   assert.equal(r.at,i)
   const key=+answers[id][i]
   assert.equal(lab.run(...cases[i].slice(1)).id,key,id+' prompt '+i)
   assert.equal(new Set(r.order).size,lab.answers.length)
   Sims.predict((key+1)%lab.answers.length)
   Sims.predict(key)
   assert.equal(r.won.length,i)
   assert.ok($('#simGame').innerHTML.includes('Try again'))
   Sims.retry();Sims.predict(key)
   assert.equal(r.won.length,i+1)
   assert.ok($('#simGame').innerHTML.includes('Correct prediction'))
   Sims.replay();assert.ok($('#simScene').innerHTML.includes('animateMotion'))
   Sims.copy()
   assert.equal(r.free,true)
   assert.equal(String(r.values),String(cases[i].slice(1)))
   assert.equal(r.star,false)
   Sims.mode(0);assert.equal(r.pick,key)
   if(i<4)Sims.next()
  }
  Sims.next();assert.ok(r.free)
  Sims.reset()
  assert.equal(String(r.values),String(cases[0].slice(1)))
  Sims.change(0,-1);Sims.change(1,200)
  assert.equal(String(r.values),String(cases[0].slice(1)))
  goal.forEach((v,j)=>Sims.change(j,v))
  assert.ok($('#simGame').innerHTML.includes('simCompare'))
  assert.equal(r.star,true)
  assert.ok($('#simGame').innerHTML.includes('All six solved'))
  Sims.step(0);Sims.predict(+answers[id][0])
  assert.equal(r.won.length,5)
  Sims.hub()
 }
 assert.equal(runs,96);assert.equal(Sims.total(),48);assert.equal(parkXP(),xp)
 for(const c of Study.all){
  Study.open(c.id)
  assert.ok(main.innerHTML.includes('Interactive simulators'),c.id)
 }
 for(const lab of Sims.labList){
  Layout.find(lab.name)
  assert.ok($('#matches').innerHTML.includes(lab.name))
 }
 location.hash='#sims/unrecognised'
 assert.ok(Sims.route());assert.equal(location.hash,'#sims')
 Sims.open('locks');Sims.reset();Sims.change(3,0)
 assert.ok($('#simGame').innerHTML.includes('Same outcome'))
 Sims.change(2,1)
 assert.ok($('#simGame').innerHTML.includes('Previously · Edge serves photo'))
 Sims.reset()
 assert.ok(!$('#simGame').innerHTML.includes('simCompare'))
 Sims.open('order');Sims.mode(1);Sims.change(0,0)
 Layout.go(2)
 assert.ok(main.innerHTML.includes('Simulator arcade'))
 assert.ok(!location.hash.includes('sims'))
`)
run(`
 assert.equal(Sims.total(),48)
 Sims.open('order')
 assert.ok(state.simulators.order.free)
 assert.equal(state.simulators.order.values[0],0)
 assert.equal(state.simulators.order.star,true)
 assert.ok(main.innerHTML.includes('All six solved'))
`)
run(`
 assert.equal(Sims.total(),0)
 Sims.open('order')
 assert.equal(state.simulators.order.star,false)
 assert.equal(state.simulators.order.free,false)
`,'Learner2')
console.log('Passed eight animated simulators, 96 configurations, 40 predictions, eight goals, reduced motion, retries, resume, profile isolation and course links')
