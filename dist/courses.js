// Course pages and work scenarios share existing activity IDs, completion and XP.
const Study=(()=>{
 const byKey=new Map(Trail.levels.map(l=>[l.key,l]))
 const keys=(...chapters)=>chapters.flatMap(i=>Trail.chapters[i].levels.map(l=>l.key))
 const plus=[]
 for(const u of plusUnits){
  const key='p'+u.i
  byKey.set(key,{key,title:u.title,kind:'Security+ '+u.id,goal:u.ask,
   partial:()=>state.plus.needs.includes(u.i),done:()=>state.plus.done.includes(u.i),run:()=>Plus.lesson(u.i)})
  plus.push(key)
  const i=plusLabs.findIndex(l=>l.unit===u.i)
  if(i<0)continue
  const lab=plusLabs[i],k='x'+i
  byKey.set(k,{key:k,title:lab.title,kind:'Security+ lab',goal:lab.goal,
   partial:()=>state.plus.answers[i]?.some(v=>v>=0),done:()=>state.plus.labs.includes(i),run:()=>Plus.lab(i)})
  plus.push(k)
 }
 const courses=[
  ['network','Network+','N10-009',0,'Trace a packet, size a subnet and find the cause of a failed connection.',keys(0,1,2,3,4),0,'Network+ exam room','examHub()'],
  ['security','Security+','SY0-801',2,'Judge a sign-in alert, limit access and check whether a fix worked.',plus,5,'Security+ practice',"Plus.to('practice')"],
  ['terraform','Terraform Associate','HashiCorp 004',4,'Read a plan, check state and investigate a change to a cache rule.',keys(7),2,'Terraform practice exam','workshop(7)'],
  ['edge','Akamai edge','Customer journey',3,'Trace a shopper’s request, then diagnose eight delivery faults.',keys(5),1,'Open the 403 desk','edge(5)'],
  ['delivery','Delivery Manager','Akamai & Terraform',5,'Set up the provider and test a shop release before it reaches customers.',keys(8),6,'Open the version sandbox','playCDN()'],
  ['desk','Security investigations','Security desk',1,'Match log entries, choose a response and write a handover.',keys(6),3,'Investigate sample logs','logBench()'],
  ['testing','Testing & release','Automation',6,'Inspect HTTP exchanges, check AI findings and decide when to roll back.',keys(9),7,'Automation lab','studio()']
 ].map(([id,title,tag,art,goal,list,deck,extra,action])=>({id,title,tag,art,goal,list,deck,extra,action}))
 const paths=[
  ['checkout','Why did checkout fail?',3,'A buyer sees a 403. Work out who stopped the request before changing a rule.',[
   ['e0','Follow a normal request first. Where could a shop refuse it?'],
   ['e1','Check which service the customer’s name actually reaches.'],
   ['e2','Identify who checks each certificate before an HTTP response is possible.'],
   ['p20','Use a request ID to connect events instead of relying on time alone.'],
   ['x3','Find which system returned the 403 and choose a narrow test.'],
   ['s0','Hand over the evidence, the action taken and what remains uncertain.']]],
  ['release','Ship a safer cache rule',5,'A shop wants a five-minute cache lifetime. Protect customer data and test the rollout.',[
   ['e3','Warm up on an independent 60-second cache. The release uses 300 seconds.'],
   ['p11','Decide which responses must stay private.'],
   ['t2','Identify the difference between previewing and applying a change.'],
   ['b8','Find the objects a Delivery Manager change connects.'],
   ['d3','Turn five minutes into the correct number of seconds in a rule.'],
   ['b11','Check what wins when two rules match the same path.'],
   ['d6','Verify the candidate on staging before allowing live traffic.'],
   ['b14','Prove both public caching and private behaviour with repeatable checks.'],
   ['b16','Choose a release and rollback plan using the evidence.']]],
  ['outage','Recover an online shop',1,'A service has stopped taking orders. Find the fault and decide what a safe recovery looks like.',[
   ['n20','Establish the scope of the incident before choosing a fix.'],
   ['n13','Compare current signals with a healthy baseline.'],
   ['s7','Check that a quiet dashboard is still receiving data.'],
   ['n14','Separate time without service from the amount of data lost.'],
   ['l5','First assume an instant backup. Which deadline would change if verification took four more minutes?'],
   ['x2','Choose a usable restore point and allow enough time for verification.']]],
  ['identity','Investigate a sign-in alert',2,'Compare separate cases S8, U7 and U2. Which evidence distinguishes unusual travel from confirmed misuse?',[
   ['n17','Separate proving identity from granting permission.'],
   ['p7','Decide what an unusual location can and cannot prove.'],
   ['s4','Compare the login with other evidence before responding.'],
   ['s5','Investigate an approval the user did not expect.'],
   ['p17','Choose access appropriate to the job and the device.'],
   ['s6','Find and remove permissions left over after a role change.']]],
  ['automation','Review an automated change',4,'An automated update differs from the plan. Decide what to trust before approving it.',[
   ['t5','Compare the live object, the recorded state and the desired settings.'],
   ['b4','Work through a change made outside Terraform.'],
   ['d7','Decide whether to keep a manual edit or bring the remote object back in line.'],
   ['p18','Limit the impact of retries and unexpected actions.'],
   ['b10','Distinguish acceptance of an API job from verification of its outcome.'],
   ['p8','Spot instructions that came from data an assistant was asked to read.'],
   ['x1','Compare the invoice and the release job. Who can authorise each action, and how would you check it independently?'],
   ['b15','Compare an AI-generated claim with the evidence before reporting it.']]]
 ].map(([id,title,art,goal,steps])=>({id,title,art,goal,steps,tag:'Work scenario',list:steps.map(s=>s[0])}))
 const all=[...courses,...paths],get=id=>all.find(c=>c.id===id)
 const owner=key=>courses.find(c=>c.list.includes(key))
 function level(c,k){
  const l=byKey.get(k)
  if(c.id==='release'&&Release.keys.includes(k))return {...l,done:()=>Release.passed(k)}
  if(c.id==='checkout'&&k==='s0')return {...l,done:()=>!!caseBook[0]?.briefVerified}
  return l
 }
 const lessonsOf=c=>c.list.map(k=>level(c,k))
 const total=()=>[...byKey.values()].filter(l=>l.done()).length
 const count=c=>lessonsOf(c).filter(l=>l.done()).length
 const memory=state.study??={last:{}}
 const focus=()=>get(memory.focus)
 const size=c=>c.list.length
 const step=(c,l)=>c.list.indexOf(l.key)+1
 const prefix=c=>c.steps?'#route/':'#course/'
 const url=(c,k)=>prefix(c)+c.id+(k?'/'+k:'')
 const jump=hash=>{if(location.hash!==hash)history.pushState(null,'',hash)}
 let current=null
 function next(c=focus()){
  if(!c)return
  const list=lessonsOf(c),saved=list.find(l=>l.key===memory.last[c.id])
  const paused=state.rescue.run&&list.find(l=>l.key==='r'+state.rescue.run.id&&!l.done())
  if(paused&&(!saved||saved.key[0]==='r'||saved.done()))return paused
  if(saved&&!saved.done())return saved
  return (saved&&list.slice(step(c,saved)).find(l=>!l.done()))||list.find(l=>!l.done())
 }
 const text=(c,l)=>c.steps?c.steps[step(c,l)-1][1]:l.goal
 const label=(c,l)=>c.title+' · '+step(c,l)+'/'+size(c)
 const openCmd=(c,anchor)=>"Study.open('"+c.id+"'"+(anchor?",'"+anchor+"'":"")+")"
 const runCmd=(c,l)=>"Study.start('"+c.id+"','"+l.key+"')"
 // Use the same hand-picked example in the course playlist and on the lesson page.
 const relatedFilms={
  p0:'s0',p1:'s9',p2:'e2',p3:'n18',p4:'s4',p5:'s5',p6:'n3',p7:'s4',p8:'b15',
  p9:'n2',p10:'n16',p11:'s3',p12:'n14',p13:'l6',p14:'n12',p15:'t6',p16:'s7',
  p17:'s6',p18:'b10',p19:'s8',p20:'e5',p21:'n12',p22:'l5',p23:'t4',p24:'s10',p25:'s9',p26:'s5'
 }
 const securityFilm=i=>relatedFilms['p'+i]
 function filmKeys(c){
  const keys=new Set()
  for(const key of c.list){
   for(const e of Walks.at(key))keys.add(e.key)
   if(key[0]==='p'){
    const linked=securityFilm(+key.slice(1))
    if(linked)keys.add(linked)
   }else if(key[0]!=='x')keys.add(key)
  }
  if(c.id==='edge'){keys.add('e4');keys.add('e5')}
  return [...keys]
 }
 const art=c=>'<span class="courseArt tone'+c.art+'">'+islandArt(c.art,count(c)===size(c))+'</span>'
 function card(c,compact=false){
  const n=count(c),here=focus()===c&&n<size(c)
  return btn(art(c)+'<span class=courseInfo><small>'+(here?'Studying now · ':'')+htmlSafe(c.tag)+'</small><strong>'+htmlSafe(c.title)+'</strong>'+
    (compact?'':'<span>'+htmlSafe(c.goal)+'</span>')+'<span class=courseMeter>'+'<span class=track><i style="width:'+100*n/size(c)+'%"></i></span><b>'+(n===size(c)?'✓ ':'')+n+'/'+size(c)+'</b></span></span>'+icon(4),openCmd(c),'courseCard'+(here?' studying':''))
 }
 function group(title,list,compact=false){
  return '<h2 class=groupTitle>'+title+'</h2><div class=courseGrid>'+list.map(c=>card(c,compact)).join('')+'</div>'
 }
 function index(){
  const scenario=location.hash==='#routes'
  return '<div class=studyHome><div class=studyTabs role=group aria-label="Learning view">'+
   ['Courses','Work scenarios'].map((t,i)=>'<button aria-pressed="'+(!!i===scenario)+'" data-click="Study.indexPage('+i+')">'+t+'</button>').join('')+'</div>'+
   (scenario?'<p class=courseIntro>Follow a problem across courses. XP is shared. Release evidence and the checkout handover must be demonstrated in their scenario.</p><div class=courseGrid>'+paths.map(c=>card(c)).join('')+'</div>':
   Layout.quickSearch()+group('Certifications',courses.slice(0,3),true)+group('On the job',courses.slice(3),true))+'</div>'
 }
 function indexPage(i=0){jump(i?'#routes':'#chapters');Trail.show(1)}
 function outline(c){
  const list=lessonsOf(c),up=next(c),n=count(c)
  const hero='<section class=courseHero><div>'+art(c)+'<small>'+htmlSafe(c.tag)+' · '+n+' of '+size(c)+' steps</small><p>'+htmlSafe(c.goal)+'</p></div>'+track(n,size(c))+
    (up?btn((memory.last[c.id]||n?'Continue':'Start')+' · '+htmlSafe(up.title)+' →',runCmd(c,up)):'<strong>✓ Complete · Replay any step below</strong>')+'</section>'
  const entries=items=>items.map(l=>{
   const i=step(c,l),tag=l.done()?'Passed':l===up?'Up next':l.partial()?'Resume':l.kind
   const type=l.key[0]==='t'?'Lesson':l.key[0]==='b'?'Workshop':''
   const caption=c.steps?[owner(l.key).title,tag.replace(/^Security[+] /,'')].join(' · '):type&&l.title==='HCP Terraform'?type+' · '+tag:tag
   return '<button class="courseStep '+(l===up?'nextStep':'')+'" id="step-'+l.key+'" data-click="'+runCmd(c,l)+'"><b>'+(l.done()?'✓':i)+'</b><span><small>'+htmlSafe(caption)+'</small><strong>'+htmlSafe(l.title)+'</strong>'+
    (c.steps?'<span>'+htmlSafe(text(c,l))+'</span>':Walks.at(l.key).length?'<span class="stepTopics">'+Walks.at(l.key).map(e=>htmlSafe(e.topic)).join(' · ')+'</span>':'')+'</span>'+icon(4)+'</button>'
  }).join('')
  const blocks=c.steps?[['Progress',list]]:({
    network:()=>domains.map((t,d)=>[t,list.filter(l=>l.chapter.i===d)]),
    security:()=>plusDomains.map(([t],d)=>[t,list.filter(l=>plusUnits[l.key[0]==='x'?plusLabs[+l.key.slice(1)].unit:+l.key.slice(1)].d===d)]),
    terraform:()=>[['Foundations & workflow',list.slice(0,4)],['Write reusable code',list.slice(4,8)],['State & maintenance',list.slice(8,12)],['HCP Terraform & exam',list.slice(12)]],
    edge:()=>[['The customer journey',list.slice(0,4)],['DNS & TLS incidents',list.slice(4,8)],['Caching & checkout incidents',list.slice(8)]],
    delivery:()=>[['Build the workspace',list.slice(0,5)],['Rules, origin & hostname',list.slice(5,10)],['Test, verify & promote',list.slice(10)]],
    desk:()=>[['Edge investigations',list.slice(0,4)],['Identity & access',list.slice(4,7)],['Operations & delivery',list.slice(7)]],
    testing:()=>[['Testing & release',list]]
  })[c.id]()
  const units=blocks.map(([name,items],i)=>{
   const n=items.filter(l=>l.done()).length,first=items.includes(up)||(!up&&i===0)
   return '<details class=courseBlock name=studyBlock '+(first?'open':'')+'><summary><span>'+htmlSafe(name)+'</span><small>'+n+' / '+items.length+'</small>'+icon(4)+'</summary>'+entries(items)+'</details>'
  }).join('')
  const films=btn('Animated lessons'+' · '+filmKeys(c).length,"Cinema.collection('"+c.id+"')",'spLink')
  const bonus=Sims.related(c)
  const extras=c.steps?btn('Scenario flashcards',"Cards.start('route-"+c.id+"')",'spLink')+films+Layout.fold('Courses in this scenario',[...new Set(c.list.map(owner))].map(v=>card(v,true)).join('')):
   Layout.fold('Practice & review',btn(c.extra,c.action,'spLink')+films+btn(['Network+','Akamai edge','Terraform','Security desk','','Security+','Delivery Manager','Testing & release'][c.deck]+' flashcards',"Cards.start('d"+c.deck+"')",'spLink')+
    (c.id==='edge'?btn('Go-live checklist','edge(4)','spLink'):'')+(c.id==='security'?btn('Domain weights & study guide',"Plus.to('')",'spLink'):'')+
    (c.id==='delivery'?btn('Terraform ticket workspace','releaseDM()','spLink'):''))
  const linked=c.steps?[]:paths.filter(p=>p.list.some(k=>c.list.includes(k)))
  return '<section class=coursePage>'+back(c.steps?'Work scenarios':'Courses','Study.indexPage('+(c.steps?1:0)+')')+hero+
   '<h2 class=groupTitle>'+(c.steps?'Scenario steps':'Course outline')+'</h2>'+units+Walks.progress(c)+extras+bonus+
   (linked.length?Layout.fold('Related work scenarios',linked.map(p=>card(p,true)).join('')):'')+'</section>'
 }
 function open(id,anchor){
  const c=get(id);if(!c)return indexPage()
  Trail.leave();jump(url(c))
  page(0,htmlSafe(c.title),outline(c))
  if(anchor&&c.list.includes(anchor)){
   const el=$('#step-'+anchor),block=el?.closest?.('details')
   if(block)block.open=true
   el?.scrollIntoView?.({block:'center'});el?.focus?.({preventScroll:true})
  }
 }
 function rememberWalk(c,l,walk){
  const child=memory.child??={}
  if(walk)child[c.id]={parent:l.key,key:Walks.get(walk)?walk:'overview'}
  else delete child[c.id]
 }
 function start(id,key,walk,resume=true){
  const c=get(id)
  if(!c)return indexPage()
  const l=key===undefined?next(c):c.list.includes(key)&&level(c,key)
  if(!l)return open(id)
  if(l.key.startsWith('r')&&state.rescue.run&&state.rescue.run.id!==+l.key.slice(1)){
   const paused=byKey.get('r'+state.rescue.run.id)
   Trail.leave()
   return page(0,'Rescue paused',back(c.title,openCmd(c))+panel('One rescue at a time','<p>Finish “'+htmlSafe(paused.title)+'” before opening a new mystery. Your evidence is saved.</p>'+btn('Resume rescue',runCmd(owner(paused.key),paused))))
  }
  Trail.leave()
  const last=memory.child?.[id]
  if(resume&&walk===undefined&&last?.parent===l.key&&memory.last[id]===l.key)walk=last.key
  if(walk==='overview'&&Walks.at(l.key).length)walk=l.key[0]==='p'?securityFilm(+l.key.slice(1)):l.key
  else if(!walk||Walks.get(walk)?.anchor!==l.key)walk=null
  current={c,l,walk};memory.focus=id;memory.last[id]=l.key;rememberWalk(c,l,walk)
  jump(url(c,l.key)+(walk?'/'+(Walks.get(walk)?walk:'overview'):''));save()
  if(l.id!=null)Trail.launch(l.id,true)
  else l.run()
 }
 function selectWalk(key){
  if(!current)return
  const {c,l}=current
  const base=l.key[0]==='p'?securityFilm(+l.key.slice(1)):l.key
  if(key!==base&&Walks.get(key)?.anchor!==l.key)return
  current.walk=key;rememberWalk(c,l,key);save()
  history.replaceState(null,'',url(c,l.key)+'/'+(key===base?'overview':key))
 }
 function route(){
  if(location.hash==='#routes'){Trail.show(1);return true}
  const match=location.hash.match(/^#(course|route)\/([a-z]+)(?:\/([a-z]\d+)(?:\/(w\d+|overview))?)?$/)
  if(!match)return false
  const c=get(match[2])
  if(!c||prefix(c)!=='#'+match[1]+'/')indexPage()
  else if(match[3])start(c.id,match[3],match[4],false)
  else open(c.id)
  return true
 }
 function context(){
  const {c,l}=current
  return '<div class=courseCrumb>'+btn('‹ '+htmlSafe(c.title),openCmd(c,l.key),'pathText')+
   '<b>Step '+step(c,l)+' / '+size(c)+'</b></div>'+(c.steps?'<div class=routeWhy>'+htmlSafe(text(c,l))+'</div>':'')
 }
 function footer(){
  const {c,l}=current
  if(!l.done())return ''
  const up=next(c)
  const title=up?'Step complete':c.steps?'Scenario complete':'Course complete'
  const review=Trail.snapshot()
  if(review.needCards&&!review.needLevel)return '<div class=pathFinish>'+pixel(6,36)+'<span><b>✓ '+title+'</b><small>Finish today’s five cards</small></span>'+btn('Daily review →','continueStudy()')+'</div>'
  return '<div class=pathFinish>'+pixel(6,36)+'<span><b>✓ '+title+'</b><small>'+htmlSafe(up?up.title:c.title)+'</small></span>'+
   btn(up?'Next step →':'View outline',up?runCmd(c,up):openCmd(c))+'</div>'
 }
 function rail(){
  const c=focus()
  return c?card(c,true)+btn(c.steps?'Change scenario':'Change course',c.steps?'Study.indexPage(1)':'Study.indexPage()','spLink'):btn(art(courses[0])+'<span class=courseInfo><strong>Choose a course</strong><small>Network+, Security+, Terraform and more</small></span>'+icon(4),'Study.indexPage()','courseCard')
 }
 function progress(){
  const n=total(),limit=byKey.size
  return '<div class=courseTotal><strong>'+n+' / '+limit+' steps</strong><small>Across seven courses</small>'+track(n,limit)+'</div>'+
   Layout.fold('Course progress',courses.map(c=>card(c,true)).join(''))+
   Layout.fold('Work scenarios',paths.map(c=>card(c,true)).join(''))
 }
 function related(k){
  const p=paths.find(c=>c.list.includes(k))
  return p&&current?.c!==p?btn('Work scenario · '+htmlSafe(p.title)+' →',openCmd(p),'spLink'):''
 }
 return {courses,paths,all,byKey,total,filmKeys,securityFilm,selectWalk,open,start,route,index,indexPage,focus,next,context,footer,rail,progress,owner,label,text,related,
  current:()=>current,end:()=>{current=null},clear:()=>{delete memory.focus;save();home()}}
})()
