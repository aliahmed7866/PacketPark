// Test course navigation, shared scenarios, saved progress, playlists and review.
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
 const ids=Study.courses.flatMap(c=>c.list)
 assert.equal(ids.length,124)
 assert.equal(new Set(ids).size,124)
 assert.equal(Study.courses.length,7)
 assert.equal(Study.paths.length,5)
 for(const c of Study.all){
  Study.open(c.id)
  const url=location.hash
  assert.equal(url,(c.steps?'#route/':'#course/')+c.id)
  assert.deepEqual([...main.innerHTML.matchAll(/id="step-([a-z][0-9]+)"/g)].map(m=>m[1]),c.list)
  assert.equal(new Set(c.list).size,c.list.length)
  assert.doesNotMatch(main.innerHTML,/NaN|undefined/)
  for(const [i,key] of c.list.entries()){
   if(key.startsWith('r'))state.rescue.run=null
   location.hash=url+'/'+key
   assert.equal(Study.route(),true)
   assert.equal(Study.current()?.l.key,key)
   assert.equal(location.hash,url+'/'+key)
   assert.ok(main.innerHTML.includes('Step '+(i+1)+' / '+c.list.length),key)
   assert.match(main.innerHTML,/class=courseCrumb/)
   assert.match($('nav').innerHTML,/aria-current=page data-click="Layout.go\\(1\\)"/)
   assert.doesNotMatch(main.innerHTML,/undefined|NaN/,key)
   if(c.steps)assert.ok(main.innerHTML.includes(htmlSafe(c.steps[i][1])))
  }
 }
 assert.equal(parkXP(),0)
 Study.start('delivery','d4')
 home()
 assert.equal(Trail.snapshot().l.key,'d4')
 assert.ok(main.innerHTML.includes('Publish an environment version'))
 Trail.go()
 assert.equal(location.hash,'#course/delivery/d4')
 Study.open('network')
 assert.equal(Study.focus().id,'delivery')
 Study.start('network','n1')
 quizFor(1);answer(0,{})
 home();save()
`)
run(`
 assert.equal(Study.focus().id,'network')
 assert.equal(Trail.snapshot().l.key,'n1')
 Trail.go();quizFor(1)
 assert.equal(queue.length,2)
 answer(0,{});question();answer(0,{})
 assert.equal(Trail.snapshot().l.key,'l0')
 assert.ok(Trail.footer().includes('Follow a packet'))
`)
run(`
 assert.equal(Study.focus(),undefined)
 Study.start('checkout','p20')
 Plus.check(0)
 assert.ok(Trail.footer().includes('Trace a failed checkout'))
 assert.equal(Trail.snapshot().l.key,'x3')
 assert.equal(parkXP(),10)
 home();Trail.go()
 assert.equal(Study.current().l.key,'x3')
 ;[1,2,1].forEach((v,i)=>Plus.change(i,v))
 Plus.runLab()
 assert.ok(Trail.footer().includes('Checkout returns 403'))
 assert.equal(parkXP(),40)
 assert.equal(Trail.snapshot().earned,2)
 Study.start('security','x3')
 Plus.runLab()
 assert.equal(parkXP(),40)
 assert.equal(Trail.snapshot().earned,2)
 Study.start('checkout','s0')
 assert.equal(Study.current().l.key,'s0')
 assert.equal(location.hash,'#route/checkout/s0')
 Layout.go(4)
 assert.equal(Study.current(),null)
 assert.match(main.innerHTML,/2 \\/ 124 steps/)
`,'Learner2')
run(`
 for(const c of Study.all){
  const ids=Study.filmKeys(c)
  assert.ok(ids.length>0&&ids.every(k=>Cinema.films.some(f=>f.key===k)),c.id)
  Cinema.collection(c.id)
  assert.equal($('#filmResults').innerHTML.split('class="filmRow"').length-1,ids.length)
 }
 Cinema.close()
 data.review=[134]
 Cards.start('miss')
 assert.deepEqual(state.flash.rounds.miss.ids,['p26'])
 Study.indexPage(1);assert.equal(location.hash,'#routes')
 Layout.find('Why did checkout fail');assert.ok($('#matches').innerHTML.includes('Why did checkout fail?'))
 Study.start('security','p0');Plus.check(0)
 assert.ok(StampBook.pass().includes('1/124'))
 Study.clear();assert.equal(Study.focus(),undefined)
`,'Learner3')
run(`
 for(const [id,prefix] of [['delivery',/^f(1[2-9]|2[01])$/],['testing',/^v/]]){
  const c=Study.courses.find(c=>c.id===id)
  Study.open(id)
  Cards.start('d'+c.deck)
  assert.ok(state.flash.rounds['d'+c.deck].ids.every(k=>prefix.test(k)))
 }
 for(const n of [13,14,15,16]){
  Study.start('testing','b'+n)
  assert.equal(Trail.topics().length,3)
  assert.ok(Trail.topics().every(id=>Math.floor(+id.slice(1)/3)===n-13))
 }
 home();Trail.choose(0);Trail.go()
 assert.ok(state.flash.rounds.daily.ids.every(k=>k.startsWith('v')))
`,'Learner4')
console.log('Passed 124 steps across seven courses, five shared scenarios, playlist links, progress, resume and review')
