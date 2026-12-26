// Regression checks for the release, cache, CLI and learning evidence.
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
 const set=(id,value)=>$('#'+id).value=String(value)
 const begin=k=>Study.start('release',k)
 const finishDM=()=>{
  taskDM[5].forEach((v,i)=>dmSet(i,v[2]))
  for(let n=0;n<10&&cardDM.step<5;n++)dmExecute()
  assert.equal(cardDM.step,5)
  dmChoose(0);assert.equal(cardDM.step,6)
 }
 // Independent practice is still allowed, but its badge cannot satisfy R5.
 Study.start('testing','b14')
 assert.equal(Release.ticket().ttl,3600)
 assert.equal(Study.owner('b16').id,'testing')
 assert.match(sourceDM(0,[1]),/akamai.delivery-manager-preview/)
 assert.match(sourceDM(6,[1,1]),/akamai_deliverymanager_active_state/)
 assert.doesNotMatch(sourceDM(8,[1,1,1]),/ACTIVATE_ENVIRONMENT/)
 set('regKey',1);set('regOrders',1);set('regImg',2);runSuite()
 assert.ok(learn.done.includes(14))
 begin('b16');assert.match($('#bodywork').innerHTML,/Hold promotion/)
 assert.ok(!Release.passed('b14'))
 begin('d3')
 assert.equal(Release.ticket().ttl,300)
 assert.equal(taskDM[5][0][1][taskDM[5][0][2]],'"5m"')
 finishDM()
 begin('b11');set('order',1);set('policy',1)
 for(const ttl of [60,3600,300]){
  set('duration',lifetimes.indexOf(ttl));ruleTrace(true)
  assert.equal(Release.passed('b11'),ttl===300)
 }
 begin('d6');finishDM()
 assert.ok(Release.passed('d6'))
 const proof=state.study.releaseEvidence.d6
 for(const [name,value] of Object.entries({host:'shop.example.com',policy:'public',envVersion:2,hostVersion:2,validation:200,ttl:3600,active:false})){
  const old=proof[name];proof[name]=value;assert.equal(Release.passed('d6'),false);proof[name]=old
 }
 assert.equal(Release.inspect(299).left,1)
 assert.equal(Release.inspect(60,false,Release.ticket()).left,240)
 assert.equal(Release.inspect(300).origin,304)
 assert.equal(Release.inspect(301,true).origin,200)
 begin('b14')
 const suite=(a,b,c,d=0)=>{set('regKey',a);set('regOrders',b);set('regImg',c);set('diagnosis',d);runSuite()}
 suite(1,1,1)
 assert.ok(!Release.passed('b14'))
 suite(0,0,0)
 assert.match(failedSuite.results[3],/B gets A/)
 assert.match(suiteRows(Release.ticket(),true,true,300)[3][2],/B gets B/)
 assert.deepEqual(failedSuite.results.slice(0,2),['S S S S','L L L L'])
 for(const inputs of [[1,1,2,2],[0,1,1,2],[1,0,1,2],[1,1,1,1]]){
  suite(...inputs);assert.ok(!Release.passed('b14'))
 }
 suite(1,1,1,2);assert.ok(Release.passed('b14'))
 begin('b16');walkthrough(1)
 for(let i=0;i<8;i++){assert.ok(!Release.passed('b16'));walkthrough(0)}
 assert.ok(Release.passed('b16'))
 const credit=parkXP()
 begin('d3');restartDM()
 assert.ok(!Release.passed('b16'));assert.equal(parkXP(),credit)
 console.log('Five-minute release, independent practice, baseline, evidence, version pair and rollback passed')
`)
run(`
 Study.start('delivery','d8')
 assert.match($('#dmView').innerHTML,/Provided staging evidence/)
 dmSet(2,0);assert.match(dmEnvironment(),/Pair differs/)
 Study.start('delivery','d6')
 taskDM[5].forEach((v,i)=>dmSet(i,v[2]))
 for(let i=0;i<7;i++)dmExecute()
 assert.ok(dmProof(cardDM))
 dmChoose(0);Study.start('delivery','d8')
 assert.match($('#dmView').innerHTML,/Your staging run/)
`,'Independent')
run(`
 Study.start('delivery','d8')
 assert.match($('#dmView').innerHTML,/Your staging run/)
 state.build.release.cards[6].proof.hostVersion=9
 renderDM()
 assert.match($('#dmView').innerHTML,/Provided staging evidence/)
`,'Independent')
run(`
 const set=(id,value)=>$('#'+id).value=String(value)
 edge(3)
 const get=i=>{set('obj',i);simulate('get')}
 set('keyMode',1)
 get(0);get(1)
 assert.equal(sim.hits,1);assert.match(sim.log[0],/Wrong size/);assert.equal(sim.passed.size,0)
 set('keyMode',0)
 get(1);get(1);simulate('publish');simulate('wait');get(1);get(2)
 assert.ok(!state.edge.includes(3))
 get(1);simulate('invalidate');get(1)
 assert.match(sim.log[0],/304/);assert.ok(!sim.passed.has('REFRESH'))
 get(1);simulate('publish');simulate('invalidate');get(1)
 assert.match(sim.log[0],/origin 200/);get(2)
 assert.ok(state.edge.includes(3))
 dn=2;edge(1);dnsLab()
 assert.match($('#panel').innerHTML,/co.uk/);assert.match($('#panel').innerHTML,/Separate migration · fixed shop.example.com/)
 dchoice=4;dclock=120;dnsRead()
 assert.match($('#answers').innerHTML,/NODATA/)
 workshop(1)
 for(const n of ['-1','300.5','86401','1e2','03',''])assert.equal(exerciseSeconds(tfFile(n),n),null)
 for(const n of ['0','300','86400'])assert.equal(exerciseSeconds(tfFile(n),n),+n)
 assert.equal(exerciseSeconds('  '+tfFile(300).replace('  input','    input'),'300'),300)
 assert.equal(exerciseSeconds(tfFile(300).replace('terraform_data','terraform _data'),'300'),null)
 for(const file of [tfFile(300).replace('"image"','"im age"'),tfFile(300)+' extra',tfFile(300).replace('image.output','other.output')])assert.equal(exerciseSeconds(file,'300'),null)
 runTfCommand('init');setFiveMinutes()
 for(const command of ['validate','plan -out=shop.plan','show shop.plan','apply shop.plan','plan'])runTfCommand(command)
 assert.ok(cli.verified)
 console.log('False hit, expiry, revalidation, invalidation, DNS and bounded input passed')
`,'Cache')
run(`
 Study.start('security','p17','w14');state.study.variants={w14:1};save();home()
`,'Resume')
run(`
 Study.start('security','p17');assert.equal(Study.current().walk,'w14')
 assert.equal(Walks.selection('w14'),1)
 state.study.child.security.key='w0';Study.start('security','p17')
 assert.equal(Study.current().walk,null)
 state.study.variants.w14=999;assert.equal(Walks.selection('w14'),0)
 Study.start('network','n3','overview');home();Trail.go()
 assert.equal(location.hash,'#course/network/n3/overview')
 Study.start('network','n3','w0')
 assert.doesNotMatch(main.innerHTML,/connect back/i)
 for(state.depth of [0,1,2]){
  const ipv6=Walks.get('w2');assert.equal(ipv6.scenes[2].move,'1')
  for(const still of [false,true])assert.match(Cinema.art(ipv6,2,still,true),/no off-link frame sent/)
 }
 Study.start('checkout','s0')
 const x=caseBook[0]
 x.run.step=2;x.run.feedback='pass';advanceCase(0);assert.ok(!x.done)
 checkBrief();assert.ok(!x.briefVerified)
 home();deskGo(0);assert.match($('#caseBody').innerHTML,/Hand over checkout/)
 ;[2,1,3].forEach((n,i)=>$('#brief'+i).value=String(n));checkBrief()
 assert.ok(x.briefVerified&&x.done)
 console.log('Child restoration, invalid variants, no-route still and motion, checkout handover passed')
`,'Resume')
run(`
 assert.equal(Walks.selection('w14'),0)
 const catalogue=[
  ...bank.map(q=>['n'+q.key,q.a]),
  ...tfChecks.map(q=>['t'+q.i,q.choices]),
  ...plusBank.filter(q=>q.check).map(q=>['p'+q.u,q.options])]
 function answerOption(index){answer(index,{classList:{add(){}}})}
 let total=0
 assert.equal(catalogue.length,139)
 for(const [id,options] of catalogue){
  const reasons=Feedback.reasons[id]
  assert.ok(reasons,id)
  for(const answer of shuffle(options.slice(1))){
   assert.ok(reasons[answer]?.length>20,id+' '+answer)
   assert.ok(Feedback.reason(id,answer,'shared').includes(htmlSafe(reasons[answer])))
   // Exercise the real shuffled question render and its corresponding handler.
   const i=Number(id.slice(1)),j=options.indexOf(answer)
   let output
   if(id[0]==='n'){
    quiz([bank[i]])
    answerOption(j)
    output=$('#feedback').innerHTML
   }else if(id[0]==='t'){
    testSet=[tfChecks[i]];activity=7;tfChapter=-1;tfPos=tfHit=0;tfErrors=[]
    tfQuestion();tfAnswer(j,{classList:{add(){}}})
    output=$('#explain').innerHTML
   }else{
    Plus.lesson(i);Plus.check(j);output=main.innerHTML
   }
   assert.ok(output.includes(htmlSafe(reasons[answer])),id+' rendered '+answer)
   total++
  }
  assert.equal(new Set(Object.values(reasons)).size,options.length-1)
 }
 assert.equal(total,305)
 delete state.study.responses.p20
 Feedback.record('p20',1);Feedback.record('p20',0)
 const row=state.study.responses.p20
 assert.equal(row.first,1);assert.equal(row.last,0);assert.equal(row.delayed,undefined)
 row.day--;Feedback.record('p20',2);Feedback.record('p20',0);assert.equal(row.delayed,2)
 assert.match(Feedback.retry('p20','p20'),/Q19/)
 Feedback.record('p17',1)
 assert.match(Feedback.retry('p17','p17'),/Try a different case/)
 console.log('All 139 checks, 305 distinct wrong-option responses and delayed recall passed')
`,'Feedback')

run(`
 let cases=0
 for(const [key,[title,items]] of Object.entries(Decisions.cases)){
  assert.ok(Decisions.panel(key).includes(title))
  for(const [step,[prompt,...options]] of items.entries()){
   const output={focus(){}},root={querySelector:()=>output,querySelectorAll:()=>[]},button={closest:()=>root}
   for(const j of [1,0]){
    Decisions.choose(button,key,step,j)
    assert.ok(output.innerHTML.includes(htmlSafe(options[j][1])))
   }
   cases++
  }
 }
 assert.equal(cases,20)
 assert.equal(parkXP(),0)
 console.log('20 unscored evidence comparisons cover route policy, translation, TLS, cache, rate limits and state')
`,'Comparison')
