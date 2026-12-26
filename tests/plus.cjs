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
 const expected=[3,6,4,8,6].flatMap((n,d)=>Array.from({length:n},(_,i)=>(d+1)+'.'+(i+1)))
 assert.deepEqual(plusUnits.map(u=>u.id),expected)
 assert.deepEqual(plusDomains.map(d=>d[1]),[16,24,19,27,14])
 assert.equal(plusBank.length,135)
 assert.equal(new Set(plusBank.map(q=>q.q)).size,135)
 assert.equal(parkXP(),0)
 home();assert.ok(main.innerHTML.includes('Security+'))
 Layout.find('prompt injection')
 assert.match($('#matches').innerHTML,/Security.*2.6/)
 Plus.to();assert.match(main.innerHTML,/SY0-801/)
 for(const u of plusUnits){
  assert.ok(u.depths.every(t=>t.length>50)&&u.answer&&u.ask)
  assert.ok(u.links.some(k=>Trail.levels.some(l=>l.key===k)))
  assert.ok(u.links.every(k=>Cinema.films.some(l=>l.key===k)))
  for(const q of plusBank.slice(3*u.i,3*u.i+3)){
   assert.equal(q.u,u.i)
   assert.equal(q.options.length,4)
   assert.equal(new Set(q.options).size,4)
   assert.ok(q.why.length>50&&q.options.every(Boolean))
  }
  Plus.to(u.id)
  assert.ok(plusTerms[u.id].length>=2&&plusTerms[u.id].every(([t,m])=>main.innerHTML.includes(htmlSafe(t))&&main.innerHTML.includes(htmlSafe(m))))
  assert.doesNotMatch(main.innerHTML,/undefined|NaN/)
  assert.ok(u.depths.every(t=>main.innerHTML.includes(htmlSafe(t))))
  Plus.check(2);Plus.check(0)
  assert.ok(data.needs.includes(u.i)&&!data.done.includes(u.i))
  Plus.lesson(u.i);Plus.check(0)
  for(let n=1;n<Plus.steps(u.i).length;n++){
   assert.ok(!data.done.includes(u.i))
   Plus.advance();Plus.check(0)
  }
  assert.ok(data.done.includes(u.i)&&!data.needs.includes(u.i))
  Plus.lesson(u.i);Plus.check(0)
  assert.equal(parkXP(),10*(u.i+1))
 }
 assert.equal(Trail.snapshot().earned,27)
 assert.equal(Trail.streak(),1)
 assert.equal(Trail.next().key,'n0')
 for(const k of Object.keys(cluePairs)){
  const v=Coach.view(k,3)
  assert.match(v,/Compare two cases/)
  for(const n of [1,2,3,4,5,6,7])assert.ok(v.includes(htmlSafe(cluePairs[k][n])))
 }
 Cards.start('d5')
 assert.ok(state.flash.rounds.d5.ids.every(id=>id[0]==='p'))
 Cards.flip();Cards.grade(2)
 assert.equal(parkXP(),275)
 for(const [i,l] of plusLabs.entries()){
  Plus.to('lab/'+i)
  Plus.runLab()
  assert.equal(data.labs.length,i)
  const combinations=l.choices.reduce((a,choices)=>a.flatMap(row=>choices.map((_,v)=>[...row,v])),[[]])
  const wins=combinations.filter(values=>l.assess(values).every(v=>v[0]))
  assert.equal(wins.length,1)
  for(const v of [combinations.find(v=>!wins.includes(v)),wins[0],wins[0]]){
   v.forEach((x,j)=>Plus.change(j,String(x)))
   if(i===2&&wins.includes(v)){
    assert.match($('#spMeters').innerHTML,/3 min · within target/)
    assert.match($('#spMeters').innerHTML,/16 min · within target/)
   }
   Plus.runLab()
   assert.equal(main.innerHTML.includes('Lab passed'),wins.includes(v))
  }
  Plus.resetLab()
  assert.ok(data.answers[i].every(v=>v===-1))
  assert.equal(data.labs.length,i+1)
 }
 assert.equal(parkXP(),425)
 Plus.to('practice')
 Plus.start(0)
 assert.deepEqual(plusDomains.map((_,d)=>data.run.rows.filter(s=>plusUnits[plusBank[s.i].u].d===d).length),[6,9,7,10,5])
 assert.equal(new Set(data.run.rows.map(r=>r.i)).size,37)
 assert.ok(data.run.rows.every(s=>!plusBank[s.i].check&&new Set(s.order).size===4))
 Plus.pick(0);Plus.flag();Plus.test(1);Plus.pick(3)
 Plus.test(2);Plus.to('practice')
`)
run(`
 assert.equal(data.done.length,0)
 assert.equal(data.run,null)
 assert.equal(Trail.snapshot().earned,0)
 assert.equal(parkXP(),0)
`,'Learner2')
run(`
 assert.equal(Trail.snapshot().earned,32)
 Plus.to('test')
 assert.equal(data.run.at,2)
 assert.equal(data.run.rows[0].flag,true)
 assert.equal(data.run.rows[1].a,3)
 for(let j=3;j<37;j++){Plus.test(j);Plus.pick(0)}
 Plus.test(37);Plus.submit()
 assert.equal(data.last.score,35);assert.equal(data.best,35);assert.equal(data.review.length,3)
 assert.ok(main.innerHTML.includes('Answer review'))
 Plus.start(7)
 assert.equal(data.run.rows.length,3)
 for(let j=0;j<3;j++){Plus.test(j);Plus.pick(0)}
 Plus.test(3);Plus.submit()
 assert.equal(data.review.length,0)
 for(let i=1;i<=6;i++){
  Plus.start(i)
  assert.equal(data.run.rows.length,[0,12,24,16,32,24,5][i])
  Plus.test(data.run.rows.length);Plus.submit()
 }
 Plus.start(0);data.run.until=Date.now()-1
 Plus.pick(0)
 assert.ok(!data.run&&data.last.timeout)
 assert.equal(data.last.score,0);assert.equal(data.best,35)
 assert.equal(parkXP(),425)
`)
console.log('Passed all Security+ units, three depths, 135 scenarios, five lab solutions, XP, resume, timeout, review, isolation and 94 teach-back prompts')
