// Course-wide checks for the embedded Network+ and Security+ examples.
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
 const entries=Walks.entries,score=parkXP()
 assert.equal(entries.length,18)
 assert.equal(netFocus.length,lessons.length)
 assert.equal(securityFocus.length,plusUnits.length)
 assert.equal(new Set(securityFocus).size,plusUnits.length)
 assert.equal(lex.length,99)
 assert.deepEqual(lex.slice(81),Walks.terms)
 assert.equal(new Set(entries.map(e=>e.key)).size,18)
 for(const prefix of ['n','p'])assert.equal(entries.filter(e=>e.anchor.startsWith(prefix)).length,9)
 let outcomes=0
 for(const [i,entry] of entries.entries()){
  const {key,anchor,title,topic,scenes,check,prediction}=entry
  assert.equal(key,'w'+i)
  assert.equal(scenes.length,3)
  assert.equal(check.length,5)
  assert.notEqual(prediction.right,prediction.wrong)
  const course=Study.owner(anchor)
  assert.equal(course.id,i<9?'network':'security')
  assert.ok(Study.filmKeys(course).includes(key))
  const url='#course/'+course.id+'/'+anchor+'/'+key
  location.hash=url
  assert.ok(Study.route())
  assert.equal(Study.current().walk,key)
  assert.equal(location.hash,url)
  assert.ok(main.innerHTML.includes('data-watch="'+key+'"'))
  assert.ok(main.innerHTML.includes(htmlSafe(title)))
  assert.ok(main.innerHTML.includes('data-choice="'+key+'-0"'))
  Layout.find(topic)
  assert.ok($('#matches').innerHTML.includes(htmlSafe(topic)),topic)
  assert.ok($('#matches').innerHTML.includes(key+"'"),topic)
  const [prompt,plain,guided,technical,...choices]=Walks.experiments[key]
  assert.equal(new Set([plain,guided,technical]).size,3)
  assert.ok(choices.length>=2)
  const output={},cover={},buttons=choices.map(()=>({setAttribute:(k,v)=>{}}))
  const root={querySelectorAll:()=>buttons,querySelector:()=>output,closest:()=>({querySelector:()=>cover})}
  const expressions=[]
  choices.forEach(([name,headline,reason],n)=>{
   buttons[n].closest=()=>root
   Walks.change(buttons[n],key,n)
   assert.ok(output.innerHTML.includes(htmlSafe(headline)))
   assert.ok(output.innerHTML.includes(htmlSafe(reason)))
   assert.ok(cover.outerHTML.includes('data-choice="'+key+'-'+n+'"'))
   assert.doesNotMatch(cover.outerHTML,/NaN|undefined/)
   const drawing=Cinema.preview(key,n,true).split('font-family=')[1]
   assert.ok(drawing.includes('<text'))
   assert.doesNotMatch(drawing,/animate/)
   expressions.push(drawing)
   outcomes++
  })
  assert.equal(new Set(expressions).size,choices.length,key)
  const base=anchor.startsWith('p')?Study.securityFilm(+anchor.slice(1)):anchor
  Study.selectWalk(base)
  assert.ok(location.hash.endsWith('/overview'))
  assert.ok(Study.route())
  assert.ok(main.innerHTML.includes('data-watch="'+base+'"'))
  Study.selectWalk(key)
  assert.equal(location.hash,url)
  Study.selectWalk(i?'w0':'w1')
  assert.equal(location.hash,url)
 }
 assert.equal(outcomes,42)
 for(const id of ['n0','p0']){
  Study.start(Study.owner(id).id,id)
  assert.ok(main.innerHTML.includes('data-choice="'+id+'-0"'))
  const variants=Walks.experiments[id].slice(4)
  assert.equal(variants.length,3)
  for(const [n,option] of variants.entries()){
   assert.ok(main.innerHTML.includes(htmlSafe(option[0])))
   assert.ok(Cinema.preview(id,n,true).includes('<text'))
  }
  outcomes+=variants.length
 }
 assert.equal(outcomes,48)
 Study.start('network','n15','w0')
 assert.equal(location.hash,'#course/network/n15')
 Study.selectWalk('w6')
 assert.equal(location.hash,'#course/network/n15/w6')
 assert.equal(parkXP(),score)
 assert.equal(Study.total(),0)
 console.log('Passed two course openers, 18 worked examples, 48 outcomes, search, glossary, playlist and URL checks without changing course credit')
`)
