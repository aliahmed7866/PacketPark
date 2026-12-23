// Check Security+ content, simulations, scoring and per-profile persistence.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const html=fs.readFileSync('dist/park.html','utf8')
const src=Array.from(html.matchAll(/<script src=([\w-]+\.js)>/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).filter(s=>!s.includes('beforeinstallprompt')).join('\n')
const saved={}
function boot(){
 const els={},node=()=>({innerHTML:'',value:'0',selectedIndex:0,selectedOptions:[{textContent:'staging'}],focus(){},setAttribute(){},scrollIntoView(){},insertAdjacentHTML(){},classList:{toggle(){},add(){}},
  getContext:()=>({fillRect(){},clearRect(){}}),toDataURL:()=>''})
 const location={hash:''}
 const change=(_,t,v)=>location.hash=v||''
 return vm.createContext({assert,console,localStorage:saved,scrollTo(){},clearInterval(){},setInterval(){},window:{},location,history:{pushState:change,replaceState:change},
  document:{documentElement:{dataset:{}},createElement:node,querySelectorAll:()=>[],querySelector:k=>k==='.hero canvas'?null:(els[k]??=node())}})
}
function run(code,user='Learner1'){
 const ctx=boot()
 ctx.window.parkMember={id:user,role:'guest'}
 vm.runInContext(src+'\n{const data=state.plus;'+code+'}',ctx,{timeout:10000})
}
run(`
 const unique=a=>assert.equal(a.length,new Set(a).size)
 assert.equal(scenarios.length,80)
 assert.equal(allItems.length,84)
 assert.equal(plusBank.filter(q=>!q.check).length,108)
 unique([...allItems,...plusBank].map(q=>q.q.toLowerCase()))
 for(const [i,q] of allItems.entries()){
  assert.equal(i,q.i)
  assert.ok(lessons.some(l=>l.id===q.id))
  if(i>=30&&i<=33){assert.equal(q.parts.length,3);continue}
  assert.equal(q.a.length,q.n===2?5:4)
  assert.ok(q.a.every(([name,why])=>name&&why.length>10))
  unique(q.a.map(([label])=>label))
  if(q.n===2)assert.match(q.q,/TWO/)
 }
 for(const [i,q] of plusBank.entries()){
  assert.equal(q.i,i)
  assert.equal(q.check,i<81&&i%3===0)
  assert.equal(q.id,plusUnits[q.u].id)
  assert.equal(q.options.length,4)
  unique(q.options)
  assert.ok(q.why.length>50)
 }
 for(const l of lessons){
  assert.equal(networkCases.filter(q=>q.id===l.id).length,2)
  beginExam(20,l.i)
  assert.deepEqual(examState.active.rows.map(r=>r.id).sort(),scenarios.filter(q=>q.id===l.id).map(q=>q.i).sort())
  for(const [i,r] of examState.active.rows.entries()){
   renderExam(i)
   const q=allItems[r.id]
   assert.ok(main.innerHTML.includes(q.q))
   chooseAnswer(0)
   if(q.n===2){assert.equal(complete(r),false);chooseAnswer(1)}
   assert.ok(passed(r))
  }
  submitExam(false)
  assert.equal(examState.runs[0].score,examState.last.rows.length)
 }
 assert.equal(examState.correct.length,80)
 assert.equal(examState.miss.length,0)
 for(const u of plusUnits){
  Plus.start(8,u.i)
  assert.equal(data.run.rows.length,4)
  for(let i=0;i<4;i++){
   Plus.test(i)
   const q=plusBank[data.run.rows[i].i]
   assert.ok(!q.check&&q.id===u.id)
   Plus.pick(0)
  }
  Plus.test(4);Plus.submit()
  assert.equal(data.last.score,4)
 }
 assert.equal(Object.keys(data.attempts).length,108)
 assert.equal(data.review.length,0)
`)
run(`
 for(let d=0;d<5;d++){
  beginExam(10+d)
  assert.equal(examState.active.rows.length,scenarios.filter(q=>q.id[0]==d+1).length)
  assert.ok(examState.active.rows.every(r=>allItems[r.id].id[0]==d+1))
  submitExam(false)
 }
 assert.equal(Object.keys(examState.attempts).length,0)
 for(let n of [-1,-4]){
  let last=[]
  for(let t=0;t<2;t++){
   beginExam(n)
   const a=examState.active
   assert.equal(a.rows.length,n===-1?12:5)
   assert.equal(new Set(a.rows.map(r=>r.id)).size,a.rows.length)
   for(let d=1;d<=5;d++)assert.equal(a.rows.filter(r=>!allItems[r.id].parts&&allItems[r.id].id[0]==d).length,n===-1?2:1)
   if(n===-1)assert.ok(a.rows.every(r=>!last.includes(r.id)))
   last=a.rows.map(r=>r.id)
   for(const r of a.rows)r.picks=allItems[r.id].parts?[0,0,0]:allItems[r.id].n===2?[0,1]:[0]
   submitExam(false)
  }
 }
 let last=[]
 for(let k=0;k<2;k++){
  Plus.start(0)
  const a=data.run
  assert.ok(a.rows.every(r=>!last.includes(r.i)))
  last=a.rows.map(r=>r.i)
  for(const r of a.rows)r.a=0
  Plus.test(37);Plus.submit()
 }
 Plus.start(6);Plus.test(5);Plus.submit()
 assert.equal(Object.keys(data.attempts).length,74)
 assert.equal(data.review.length,5)
`,'Learner2')
saved['pp-progress-migrate']=JSON.stringify({exam:{seen:[1,30],miss:[1],runs:[],active:{name:'Old ticket',at:0,rows:[{id:30,picks:[0,-1,-1],order:[[0,1,2],[0,1,2],[0,1,2]]}]}},plus:{done:[],labs:[],review:[1],last:{rows:[{i:1,a:2}]},run:{title:'Old case',kind:6,at:0,rows:[{i:80,a:3,order:[1,2,3,0]}]},needs:[],history:[],answers:{}}})
run(`
 renderExam()
 assert.match(main.innerHTML,/Publish a new shop/)
 assert.equal(examState.attempts[30],1)
 Plus.to('test')
 assert.ok(main.innerHTML.includes(htmlSafe(plusBank[80].q)))
 assert.equal(data.attempts[1],1)
 assert.equal(data.run.rows[0].a,3)
`,'migrate')
console.log('Passed catalogue coverage, 52 topic drills, IDs, answer keys, two fresh mock draws and old saved attempts')
