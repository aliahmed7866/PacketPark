// A level is a view of an existing achievement. The journal only records when it was earned.
const Trail=(()=>{
 // Older journals have a saved mode but no setup flag. Keep that preference.
 const journal=state.trail??={mode:1,days:{},goalChosen:false}
 if(journal.goalChosen==null)journal.goalChosen=[0,1,2].includes(journal.mode)
 if(![0,1,2].includes(journal.mode))journal.mode=1
 const stored=window.parkMember?.dailyGoal
 if([0,1,2].includes(stored?.mode)){
  journal.mode=stored.mode
  journal.goalChosen=true
 }
 const day=()=>{const d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
 const date=(n,opts)=>new Date(n*86400000).toLocaleDateString('en-GB',{...opts,timeZone:'UTC'})
 const chapters=[
  ['Networking basics','Follow a packet, learn the layers and work out addresses.',0],
  ['Building networks','Connect devices, route traffic and plan wireless coverage.',1],
  ['Network operations','Monitor services and bring them back after a failure.',4],
  ['Network security','Recognise risks and decide which traffic to allow.',5],
  ['Troubleshooting','Find the cause of a fault using evidence.',6],
  ['Akamai at the edge','Trace real-world scenarios from a DNS lookup to a cache response.',3],
  ['Security investigations','Investigate simulated incidents and practise handovers.',2],
  ['Terraform foundations','Write, plan and verify infrastructure changes.',4],
  ['Akamai Delivery Manager','Build the shop, test on staging and promote the release.',0],
  ['Testing and release','Check requests and rehearse a safe launch.',6]
 ].map(([title,goal,art],i)=>({title,goal,art,i,levels:[]}))
 const levels=[]
 function add(c,key,title,kind,goal,done,run,partial=()=>0){
  let chapter=chapters[c]
  const l={id:levels.length,chapter,n:chapter.levels.length+1,key,title,kind,goal,done,run,partial}
  chapter.levels.push(l);levels.push(l)
 }
 const labAfter={1:[0],3:[9],6:[1],8:[2],9:[3],10:[4],11:[8],14:[5],19:[6],20:[7]}
 for(const l of lessons){
  const hits=()=>l.qs.filter(q=>state.done.includes(q.key)).length
  add(l.d,'n'+l.i,l.title,'Objective '+l.id,'Study the example, then pass all three checks. Correct answers carry over.',()=>done(l.i),()=>lesson(l.i),hits)
  for(const i of labAfter[l.i]||[])add(l.d,'l'+i,labs[i],'Network+ lab',descs[i],()=>state.labs.includes(i),()=>lab(i))
 }
 for(let i=0;i<4;i++)add(5,'e'+i,['The customer journey','DNS and domains','Certificates and trust','Edge caching'][i],'Akamai lab',
  ['Follow a successful request and compare it with a different journey.','Correct the DNS destination and account for cached answers.','Match the requested name to a trusted certificate.','Complete the three cache experiments.'][i],()=>state.edge.includes(i),()=>edge(i))
 rescueFiles.forEach((v,i)=>add(5,'r'+i,v.title,'Trace Rescue','Find the evidence, respond and verify the result.',()=>!!state.rescue.stars[i],()=>Rescue.start(i),()=>Number(state.rescue.run?.id===i)))
 incidents.forEach((v,i)=>add(6,'s'+i,v[0][1],'Security case','Select the evidence, respond and verify the outcome.',()=>!!caseBook[i]?.done,()=>deskGo(i),()=>caseBook[i]?.run?.step||0))
 const build=(c,i)=>add(c,'b'+i,courses[i][0],'Workshop',i===7?'Score 80% or more on at least 12 mixed practice questions.':courses[i][1],()=>learn.done.includes(i),()=>workshop(i))
 tfTopics.forEach((t,i)=>{
  const checks=tfChecks.filter(q=>q.d===i),hits=()=>checks.filter(q=>learn.correct.includes(q.i)).length
  add(7,'t'+i,t,'Terraform '+(i+1),'Study the examples and pass all '+checks.length+' topic checks.',()=>hits()===checks.length,()=>workshop(0,i),hits)
  const lab=[0,0,1,2,3,4,5,6][i]
  if(lab)build(7,lab)
 })
 build(7,7)
 build(8,8)
 shopPath.forEach((t,i)=>{
  add(8,'d'+i,t[1],'Delivery ticket '+(i+1),'Run the simulated Terraform change, verify it and answer the checkpoint.',()=>dmState.verified.includes(i),()=>releaseDM(i),()=>dmState.cards[i]?.step||0)
  if(i===2)build(8,9)
  if(i===3)build(8,11)
  if(i===5)build(8,10)
  if(i===6)build(8,12)
 })
 for(let i=13;i<=16;i++)build(9,i)
 const marks=()=>levels.filter(l=>l.done()).map(l=>l.key)
 const next=()=>levels.find(l=>!l.done())
 const count=c=>c.levels.filter(l=>l.done()).length
 const label=l=>'Chapter '+(l.chapter.i+1)+' · Level '+l.n
 const number=l=>l.chapter.i+1+'.'+l.n
 const cards=()=>Object.values(state.flash.record).filter(r=>r.last===day()).length
 let active=null,selected=-1,renderedDay
 let last=new Set(marks()),knownPlus=new Set(state.plus?.done||[]),knownLabs=new Set(state.plus?.labs||[])
 function rebase(){
  last=new Set(marks())
  knownPlus=new Set(state.plus?.done||[])
  knownLabs=new Set(state.plus?.labs||[])
 }
 function snapshot(){
  const log=journal.days[day()],earned=(log?.keys.length||0)+(log?.plus?.length||0)+(log?.plusLabs?.length||0),n=cards()
  const course=Study.focus(),l=course?Study.next(course):next()
  const mode=(!l&&!earned)?0:journal.mode
  const needCards=mode!==1&&n<5,needLevel=mode!==0&&!earned&&!!l
  return {mode,earned,n,l,course,needCards,needLevel,complete:!needCards&&!needLevel}
 }
 function sync(){
  const d=day(),keys=marks(),newKeys=keys.filter(k=>!last.has(k))
  last=new Set(keys)
  const log=journal.days[d]??={keys:[],cards:0}
  if(state.plus){
   for(const i of state.plus.labs)if(!knownLabs.has(i)){knownLabs.add(i);(log.plusLabs??=[]).push(i)}
   const added=state.plus.done.filter(i=>!knownPlus.has(i))
   for(const i of added){knownPlus.add(i);(log.plus??=[]).push(i)}
  }
  for(const k of newKeys)if(!log.keys.includes(k))log.keys.push(k)
  log.cards=Math.max(log.cards,cards())
  const s=snapshot()
  if(s.complete&&log.goal==null)log.goal=s.mode
  if(active||Study.current()){
   const top=$('#pathContext'),end=$('#pathEnd')
   if(top)top.innerHTML=context()
   if(end)end.innerHTML=footer()
  }
 }
 function streak(){
  let d=day(),n=0
  if(journal.days[d]?.goal==null)d--
  while(journal.days[d--]?.goal!=null)n++
  return n
 }
 function week(){
  const d=day(),n=streak()
  return '<div class=pathWeek><div class=pathLine><b>Last 7 days</b><strong>'+pixel(6,23)+n+' day'+(n===1?'':'s')+' in a row</strong></div><div class=pathDays>'+Array.from({length:7},(_,i)=>{
   let t=d-6+i,log=journal.days[t],ok=log?.goal!=null,seen=log?.cards||log?.keys.length||log?.plus?.length||log?.plusLabs?.length
   return '<span class="'+(ok?'pWin':seen?'pSome':'')+(t===d?' pNow':'')+'"><small>'+date(t,{weekday:'short'})+'</small><b aria-label="'+(ok?'Goal met':seen?'Started':'No activity')+'">'+(ok?'★':seen?'◐':'·')+'</b></span>'
  }).join('')+'</div><small>Meet your daily goal for a star. Missing a day resets your streak but keeps your levels. Each day starts at local midnight.</small></div>'
 }
 function art(i,won=false){
  return '<span class=pathArt aria-hidden=true>'+islandArt(i,won)+'<span>'+islandArt(7,false,state.islands.hat)+'</span></span>'
 }
 function today(){
  const s=snapshot(),l=s.l,c=s.course,review=!s.needLevel&&s.needCards
  const due=Object.values(state.flash.record).filter(r=>r.due<=day()).length
  let title=s.complete?'Goal complete!':review?'Recall five cards':l.title
  let tag=s.complete?date(day(),{weekday:'long',day:'numeric',month:'short'}):review?'Daily review':c?Study.label(c,l):label(l)
  let task=s.complete?(s.earned?s.earned+' level'+(s.earned===1?'':'s')+' cleared. ':'')+s.n+' card'+(s.n===1?'':'s')+' reviewed. '+(l?'Up next · '+htmlSafe(l.title):c?'Route complete!':'All chapters complete!'):review?(due?'Due cards come first. ':'')+'Try answering before you flip. Rate five different cards.':c?Study.text(c,l):l.goal
  let action=s.complete?(l?'Next level →':c?'Choose another course':'Practise again'):review?(s.n||state.flash.rounds.daily?.date===day()?'Resume review →':'Start review →'):l.partial()||c?'Resume level →':'Start level →'
  let counter=(s.mode!==0?'<span class="'+(s.earned?'met':'')+'">'+(s.earned?'✓':'○')+' '+Math.min(1,s.earned)+'/1 level</span>':'')+(s.mode!==1?'<span class="'+(s.n>=5?'met':'')+'">'+(s.n>=5?'✓':'○')+' '+Math.min(5,s.n)+'/5 cards</span>':'')
  let hero='<div class="pathHero '+(s.complete?'pathWon':'')+'"><div class=pathSky>'+art(s.complete?6:review?1:c?c.art:l.chapter.art,s.complete)+'<div><div class=tag>'+tag+'</div><h2>'+title+'</h2><div class=pathCounters>'+counter+'</div></div></div><div class=pathLaunch><p>'+task+'</p>'+btn(action,'Trail.go()')+'</div></div>'
  return '<div id=todayPath>'+hero+Study.rail()+Cinema.entry(null,true)+'<div class=todayLinks>'+(c?btn('<span class=smallBadge>'+pixel(3,32)+'</span><span class=grow><strong>Work scenarios</strong><small>Apply skills from several courses</small></span>'+icon(4),'Study.indexPage(1)','todayLink'):l?rail(l):Checkpoint.entry())+
    btn('<span class=smallBadge>'+pixel(6,32)+'</span><span class=grow><strong>'+(streak()?streak()+' day'+(streak()===1?'':'s')+' in a row':'Start a streak')+'</strong><small>'+(streak()?'View weekly progress':'Meet your daily goal to earn a star')+'</small></span>'+icon(4),'Layout.go(4)','todayLink')+'</div></div>'
 }
 function rail(l){
  const c=l.chapter,n=count(c)
  return btn('<span class=smallBadge>'+islandArt(c.art,false)+'</span><span class=grow><strong>'+c.title+'</strong><small>Chapter '+(c.i+1)+' · '+n+' of '+c.levels.length+' levels done</small>'+track(n,c.levels.length)+'</span>'+icon(4),'Trail.map('+c.i+','+l.id+')','todayLink')
 }
 function chapterMap(){
  const n=last.size
  return '<div class="pathLine pathSummary"><b>'+chapters.filter(c=>count(c)===c.levels.length).length+' / '+chapters.length+' chapters</b><small>'+n+' / '+levels.length+' levels</small></div>'+track(n,levels.length)+'<p class=pathIntro>Choose a chapter to see its levels.</p>'+chapters.map(c=>{
   const completed=count(c),passed=completed===c.levels.length
   return '<details name="chapters" id="chapter'+c.i+'" class="pathChapter '+(next()?.chapter===c?'currentChapter':'')+'" '+(c.i===selected?'open':'')+'><summary>'+islandArt(c.art,passed)+'<span><small>Chapter '+(c.i+1)+' · '+completed+'/'+c.levels.length+(passed?' ✓':next()?.chapter===c?' · Up next':'')+'</small><strong>'+c.title+'</strong>'+track(completed,c.levels.length)+'</span>'+icon(4)+'</summary><p>'+c.goal+'</p>'+c.levels.map(l=>'<button id="way'+l.id+'" class="pathLevel '+(l.done()?'cleared':next()===l?'current':'')+'" onclick="Trail.launch('+l.id+')"><b>'+(l.done()?'✓':l.n)+'</b><span><strong>'+htmlSafe(l.title)+'</strong><small>'+(l.done()?'Level '+l.n+' · Replay':next()===l?'Up next':l.partial()?'Resume':l.kind)+'</small></span>'+icon(4)+'</button>').join('')+'</details>'
  }).join('')+'<small>You can revisit any level. Replaying a level keeps your original XP.</small>'
 }
 function show(i=0,chapter=-1){
  leave();selected=chapter
  if(i===2&&location.hash!=='#free')history.pushState(null,'','#free')
  renderedDay=day();save()
  if(i===2)return page(1,'Free play',playground())
  if(i===1){
   const scenarios=location.hash==='#routes'
   return page(0,scenarios?'Work scenarios':'Courses',Study.index()+(scenarios?'':Layout.fold('Original chapter map',chapterMap()+btn('Follow the original order','Study.clear()','spLink'),chapter>=0)),1)
  }
  const hot=(state.plus?.run?btn('Resume Security+ practice →',"Plus.to('test')",'pathAlert'):'')+
   (examState.active?btn('Resume Network+ exam →','examHub()','pathAlert'):'')+
   (learn.trial?btn('Resume Terraform test →','workshop(7)','pathAlert'):'')+
   (state.checkpoints?.run?btn('Resume practice test →','Checkpoint.open()','pathAlert'):'')
  const pending=[state.plus?.run,examState.active,learn.trial,state.checkpoints?.run].filter(Boolean).length
  const alerts=pending>1?Layout.fold(pending+' saved tests · timers keep running',hot):hot
  page(0,'Today',pinUpgrade()+alerts+today()+(state.revisit?.run?Review.entry():''),0)
  if(!pending&&(!location.hash||location.hash==='#today'))window.parkGoals?.firstVisit()
 }
 function map(c,id){
  if(location.hash!=='#chapters')history.pushState(null,'','#chapters')
  show(1,c)
  $(id!=null?'#way'+id:'#chapter'+c)?.scrollIntoView({block:'center'})
  if(id!=null)$('#way'+id)?.focus?.({preventScroll:true})
 }
 function choose(i){
  if(![0,1,2].includes(i))return
  journal.mode=i
  journal.goalChosen=true
  save()
  // Editing a preference must not restart a lesson, test or current card.
  const path=$('#todayPath')
  if(path&&main.className==='hub hub0')path.outerHTML=today()
  const weekView=$('.pathWeek')
  if(weekView&&main.className==='hub hub4')weekView.outerHTML=week()
 }
 function go(){
  let s=snapshot()
  if(!s.needLevel&&s.needCards){
   active='daily';Cards.start('daily')
  }else if(s.course){if(s.l)Study.start(s.course.id,s.l.key);else Study.indexPage()}
  else if(s.l)launch(s.l.id)
  else {active=null;practice()}
 }
 function launch(i,inCourse=false){
  if(!inCourse)Study.end()
  const l=levels[i];if(!l)return
  if(l.key[0]==='r'&&state.rescue.run&&state.rescue.run.id!==+l.key.slice(1)){
   active=null
   return page(0,'Rescue paused',back('Today','home()')+panel('Finish your current case',ptext('You have a saved attempt for “'+rescueFiles[state.rescue.run.id].title+'”. Finish it or discard it in How scoring works before starting a different mystery.')+btn('Resume case','Trail.launch('+levels.find(v=>v.key==='r'+state.rescue.run.id).id+')')))
  }
  active=l
  if(['#chapters','#free'].includes(location.hash))history.pushState(null,'',location.pathname+(location.search||''))
  l.run()
 }
 function context(){
  if(Study.current())return Study.context()
  if(!active)return ''
  let text=active==='daily'?'Review · '+Math.min(cards(),5)+'/5 cards':label(active)+(active.done()?' ✓':'')
  const back=active==='daily'?btn('‹ Today','home()','pathText'):btn('‹ Chapters','Trail.map('+active.chapter.i+','+active.id+')','pathText')
  return '<div class=pathContext>'+back+'<strong>'+text+'</strong></div>'
 }
 function footer(){
  if(Study.current())return Study.footer()
  if(!active||!(active==='daily'?cards()>=5:active.done()))return ''
  const s=snapshot(),title=active==='daily'?'Review complete':count(active.chapter)===active.chapter.levels.length?'Chapter '+(active.chapter.i+1)+' complete':'Level '+number(active)+' complete'
  const review=s.needCards&&!s.needLevel
  const nextLevel=active==='daily'?s.l:active.chapter.levels.find(l=>l.id>active.id&&!l.done())||next()
  if(active==='daily'&&s.course&&nextLevel)return '<div class=pathFinish><strong>Review complete</strong>'+btn('Continue · '+htmlSafe(nextLevel.title),'Trail.go()')+'</div>'
  const action=review?'Review cards →':nextLevel?'Next level →':'See today →'
  const upcoming=review?'Review five cards':nextLevel?label(nextLevel)+' · '+htmlSafe(nextLevel.title):'All chapters complete!'
  return '<div class=pathFinish>'+pixel(6,36)+'<span><b>'+title+'</b><small>'+(s.complete?'★ Daily goal met · ':'')+upcoming+'</small></span>'+btn(action,review?'Trail.go()':nextLevel?'Trail.launch('+nextLevel.id+')':'home()')+'</div>'
 }
 function summary(){
  return week()
 }
 function topics(){
  let keys=journal.days[day()]?.keys||[]
  const recent=journal.days[day()]?.plus
  const labs=journal.days[day()]?.plusLabs
  const c=Study.focus()
  if(c){
   const list=c.list.filter(k=>keys.includes(k)||(k[0]==='x'&&labs?.includes(+k.slice(1)))||(k[0]==='p'&&recent?.includes(+k.slice(1))))
   if(list.length){
    const result=list.flatMap(k=>decks(k))
    if(result.length)return result
   }
   return decks(Study.next(c)?.key||'')
  }
  if(recent?.length)return recent.map(i=>'p'+i)
  return decks(keys.at(-1)||next()?.key||'')
 }
 function decks(k){
  if(k.startsWith('x'))return ['p'+plusLabs[+k.slice(1)].unit]
  if(k.startsWith('s'))return fieldCards.flatMap((x,i)=>i>=24&&+x[3]===+k.slice(1)?['f'+i]:[])
  if(k==='e0')return ['f1','f3','f8','f11']
  if(k==='e3')return ['f4','f5','f6','f7','f11','f22','f23']
  if(k.startsWith('e'))return fieldCards.flatMap((x,i)=>i<12&&+x[3]===+k.slice(1)?['f'+i]:[])
  if(k.startsWith('b')&&+k.slice(1)<=6)return decks('t'+[0,2,3,4,5,6,7][+k.slice(1)])
  if(k.startsWith('b')&&+k.slice(1)>=8&&+k.slice(1)<=12)return decks('d'+[2,0,6,3,5][+k.slice(1)-8])
  if(k==='l5')return decks('n14')
  if(k.startsWith('d')||k.startsWith('b'))return Cards.practiceIds(k)
  if(k.startsWith('p'))return [k]
  if(k.startsWith('n'))return lessons[+k.slice(1)].qs.map(q=>'n'+q.key)
  if(k.startsWith('t'))return tfChecks.filter(q=>q.d===+k.slice(1)).map(q=>'t'+q.i)
  return []
 }
 function refreshDay(){
  if(renderedDay!==day()&&document.querySelector('#todayPath'))show()
 }
 document.addEventListener?.('visibilitychange',()=>{if(!document.hidden)refreshDay()})
 window.setInterval?.(refreshDay,60000)
 function leave(){active=null;Study.end()}
 function follow(key){
  if(Study.current()&&Study.current().l.key!==key)leave()
  if(active&&active.key!==key)active=levels.find(l=>l.key===key)||null
  return active
 }
 return {show,map,decks,launch,go,choose,follow,rebase,isReview:()=>active==='daily',context,footer,sync,summary,topics,leave,chapters,levels,next,snapshot,streak,isTopic:i=>active?.key==='t'+i,isLesson:i=>active?.key==='n'+i,isGuided:()=>!!active||!!Study.current()}
})()
window.parkJourney=Trail
