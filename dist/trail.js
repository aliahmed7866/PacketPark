// A level is a view of an existing achievement. The journal only records when it was earned.
const Trail=(()=>{
 const journal=state.trail??={mode:1,days:{}}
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
 const modes=[['Review','5 cards',1],['Learn','1 level',0],['Stretch','Both',6]]
 const label=l=>'Chapter '+(l.chapter.i+1)+' · Level '+l.n
 const number=l=>l.chapter.i+1+'.'+l.n
 const cards=()=>Object.values(state.flash.record).filter(r=>r.last===day()).length
 let active=null,selected=-1,renderedDay
 let last=new Set(marks()),knownPlus=new Set(state.plus?.done||[])
 function snapshot(){
  const log=journal.days[day()],earned=(log?.keys.length||0)+(log?.plus?.length||0),n=cards(),l=next()
  const mode=(!l&&!earned)?0:journal.mode
  const needCards=mode!==1&&n<5,needLevel=mode!==0&&!earned&&!!l
  return {mode,earned,n,l,needCards,needLevel,complete:!needCards&&!needLevel}
 }
 function sync(){
  const d=day(),keys=marks(),newKeys=keys.filter(k=>!last.has(k))
  last=new Set(keys)
  const log=journal.days[d]??={keys:[],cards:0}
  if(state.plus){
   const added=state.plus.done.filter(i=>!knownPlus.has(i))
   for(const i of added){knownPlus.add(i);(log.plus??=[]).push(i)}
  }
  for(const k of newKeys)if(!log.keys.includes(k))log.keys.push(k)
  log.cards=Math.max(log.cards,cards())
  const s=snapshot()
  if(s.complete&&log.goal==null)log.goal=s.mode
  if(active){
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
   let t=d-6+i,log=journal.days[t],ok=log?.goal!=null,seen=log?.cards||log?.keys.length
   return '<span class="'+(ok?'pWin':seen?'pSome':'')+(t===d?' pNow':'')+'"><small>'+date(t,{weekday:'short'})+'</small><b aria-label="'+(ok?'Goal met':seen?'Started':'No activity')+'">'+(ok?'★':seen?'◐':'·')+'</b></span>'
  }).join('')+'</div><small>Meet your daily goal for a star. Missing a day resets your streak but keeps your levels. Each day starts at local midnight.</small></div>'
 }
 function art(i,won=false){
  return '<span class=pathArt aria-hidden=true>'+islandArt(i,won)+'<span>'+islandArt(7,false,state.islands.hat)+'</span></span>'
 }
 function today(){
  const s=snapshot(),l=s.l,review=!s.needLevel&&s.needCards
  const due=Object.values(state.flash.record).filter(r=>r.due<=day()).length
  let title=s.complete?'Goal complete!':review?'Recall five cards':l.title
  let tag=s.complete?date(day(),{weekday:'long',day:'numeric',month:'short'}):review?'Daily review':label(l)
  let task=s.complete?(s.earned?s.earned+' level'+(s.earned===1?'':'s')+' cleared. ':'')+s.n+' card'+(s.n===1?'':'s')+' reviewed. '+(l?'Up next · '+htmlSafe(l.title):'All chapters complete!'):review?(due?'Due cards come first. ':'')+'Try answering before you flip. Rate five different cards.':l.goal
  let action=s.complete?(l?'Next level →':'Practise again'):review?(s.n||state.flash.rounds.daily?.date===day()?'Resume review →':'Start review →'):l.partial()?'Resume level →':'Start level →'
  let choices='<div class=pathModes role=group aria-label="Choose a daily goal">'+modes.map(([name,sub,p],i)=>'<button '+(!s.l&&!s.earned&&i?'disabled ':'')+'aria-pressed="'+(s.mode===i)+'" onclick="Trail.choose('+i+')">'+pixel(p,31)+'<span>'+name+'<small>'+sub+'</small></span></button>').join('')+'</div>'
  let counter=(s.mode!==0?'<span class="'+(s.earned?'met':'')+'">'+(s.earned?'✓':'○')+' '+Math.min(1,s.earned)+'/1 level</span>':'')+(s.mode!==1?'<span class="'+(s.n>=5?'met':'')+'">'+(s.n>=5?'✓':'○')+' '+Math.min(5,s.n)+'/5 cards</span>':'')
  let hero='<div class="pathHero '+(s.complete?'pathWon':'')+'"><div class=pathSky>'+art(s.complete?6:review?1:l.chapter.art,s.complete)+'<div><div class=tag>'+tag+'</div><h2>'+title+'</h2><div class=pathCounters>'+counter+'</div></div></div><div class=pathLaunch><p>'+task+'</p>'+btn(action,'Trail.go()')+'</div></div>'
  const goal=['5 flashcards','1 level','1 level + 5 cards'][s.mode]
  const prefs='<details class="groupBox goalPicker"><summary><span>Daily goal</span><b>'+goal+'</b><span class=changeGoal>Change</span>'+icon(4)+'</summary><div>'+choices+'<small>Pick a goal for today. We’ll remember it for tomorrow. Changing your goal keeps any star you’ve earned.</small></div></details>'
  return '<div id=todayPath>'+hero+Cinema.entry(null,true)+Plus.tile()+prefs+'<div class=todayLinks>'+(l?rail(l):Checkpoint.entry())+
    btn('<span class=smallBadge>'+pixel(6,32)+'</span><span class=grow><strong>'+(streak()?streak()+' day'+(streak()===1?'':'s')+' in a row':'Start a streak')+'</strong><small>'+(streak()?'View weekly progress':'Meet your daily goal to earn a star')+'</small></span>'+icon(4),'Layout.go(4)','todayLink')+'</div></div>'
 }
 function rail(l){
  const c=l.chapter,n=count(c)
  return btn('<span class=smallBadge>'+islandArt(c.art,false)+'</span><span class=grow><strong>'+c.title+'</strong><small>Chapter '+(c.i+1)+' · '+n+' of '+c.levels.length+' levels done</small>'+track(n,c.levels.length)+'</span>'+icon(4),'Trail.map('+c.i+','+l.id+')','todayLink')
 }
 function chapterMap(){
  const n=last.size
  return Layout.quickSearch()+Plus.tile()+'<div class="pathLine pathSummary"><b>'+chapters.filter(c=>count(c)===c.levels.length).length+' / '+chapters.length+' chapters</b><small>'+n+' / '+levels.length+' levels</small></div>'+track(n,levels.length)+'<p class=pathIntro>Choose a chapter to see its levels.</p>'+chapters.map(c=>{
   const completed=count(c),passed=completed===c.levels.length
   return '<details name="chapters" id="chapter'+c.i+'" class="pathChapter '+(next()?.chapter===c?'currentChapter':'')+'" '+(c.i===selected?'open':'')+'><summary>'+islandArt(c.art,passed)+'<span><small>Chapter '+(c.i+1)+' · '+completed+'/'+c.levels.length+(passed?' ✓':next()?.chapter===c?' · Up next':'')+'</small><strong>'+c.title+'</strong>'+track(completed,c.levels.length)+'</span>'+icon(4)+'</summary><p>'+c.goal+'</p>'+c.levels.map(l=>'<button id="way'+l.id+'" class="pathLevel '+(l.done()?'cleared':next()===l?'current':'')+'" onclick="Trail.launch('+l.id+')"><b>'+(l.done()?'✓':l.n)+'</b><span><strong>'+htmlSafe(l.title)+'</strong><small>'+(l.done()?'Level '+l.n+' · Replay':next()===l?'Up next':l.partial()?'Resume':l.kind)+'</small></span>'+icon(4)+'</button>').join('')+'</details>'
  }).join('')+'<small>You can revisit any level. Replaying a level keeps your original XP.</small>'
 }
 function show(i=0,chapter=-1){
  active=null;selected=chapter
  if(i===2&&location.hash!=='#free')history.pushState(null,'','#free')
  renderedDay=day();save()
  if(i===2)return page(1,'Free play',playground())
  if(i===1)return page(0,'Chapters',chapterMap(),1)
  const hot=(state.plus?.run?btn('Resume Security+ practice →',"Plus.to('test')",'pathAlert'):'')+
   (examState.active?btn('Resume Network+ exam →','examHub()','pathAlert'):'')+
   (learn.trial?btn('Resume Terraform test →','workshop(7)','pathAlert'):'')+
   (state.checkpoints?.run?btn('Resume practice test →','Checkpoint.open()','pathAlert'):'')
  page(0,'Today',pinUpgrade()+hot+today(),0)
 }
 function map(c,id){
  show(1,c)
  $(id!=null?'#way'+id:'#chapter'+c)?.scrollIntoView({block:'center'})
  if(id!=null)$('#way'+id)?.focus?.({preventScroll:true})
 }
 function choose(i){
  if(!modes[i])return
  journal.mode=i;show()
  document.querySelector?.('.goalPicker summary')?.focus?.({preventScroll:true})
 }
 function go(){
  let s=snapshot()
  if(!s.needLevel&&s.needCards){
   active='daily';Cards.start('daily')
  }else if(s.l)launch(s.l.id)
  else {active=null;practice()}
 }
 function launch(i){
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
  if(!active)return ''
  let text=active==='daily'?'Review · '+Math.min(cards(),5)+'/5 cards':label(active)+(active.done()?' ✓':'')
  const back=active==='daily'?btn('‹ Today','home()','pathText'):btn('‹ Chapters','Trail.map('+active.chapter.i+','+active.id+')','pathText')
  return '<div class=pathContext>'+back+'<strong>'+text+'</strong></div>'
 }
 function footer(){
  if(!active||!(active==='daily'?cards()>=5:active.done()))return ''
  const s=snapshot(),title=active==='daily'?'Review complete':count(active.chapter)===active.chapter.levels.length?'Chapter '+(active.chapter.i+1)+' complete':'Level '+number(active)+' complete'
  const review=s.needCards&&!s.needLevel
  const nextLevel=active==='daily'?s.l:active.chapter.levels.find(l=>l.id>active.id&&!l.done())||s.l
  const action=review?'Review cards →':nextLevel?'Next level →':'See today →'
  const upcoming=review?'Review five cards':nextLevel?label(nextLevel)+' · '+htmlSafe(nextLevel.title):'All chapters complete!'
  return '<div class=pathFinish>'+pixel(6,36)+'<span><b>'+title+'</b><small>'+(s.complete?'★ Daily goal met · ':'')+upcoming+'</small></span>'+btn(action,review?'Trail.go()':nextLevel?'Trail.launch('+nextLevel.id+')':'home()')+'</div>'
 }
 function summary(){
  return btn('<span><strong>'+last.size+' / '+levels.length+' levels</strong><small>'+(next()?label(next())+' up next':'All chapters complete')+'</small></span>'+icon(4),'Trail.show(1)','pathProgress')+week()
 }
 function topics(){
  let keys=journal.days[day()]?.keys||[]
  const recent=journal.days[day()]?.plus
  if(recent?.length)return recent.map(i=>'p'+i)
  const k=keys.at(-1)||next()?.key||''
  if(k.startsWith('n'))return lessons[+k.slice(1)].qs.map(q=>'n'+q.key)
  if(k.startsWith('t'))return tfChecks.filter(q=>q.d===+k.slice(1)).map(q=>'t'+q.i)
  return []
 }
 function refreshDay(){
  if(renderedDay!==day()&&document.querySelector('#todayPath'))show()
 }
 document.addEventListener?.('visibilitychange',()=>{if(!document.hidden)refreshDay()})
 window.setInterval?.(refreshDay,60000)
 function leave(){active=null}
 function follow(key){
  if(active&&active.key!==key)active=levels.find(l=>l.key===key)||null
  return active
 }
 return {show,map,launch,go,choose,follow,isReview:()=>active==='daily',context,footer,sync,summary,topics,leave,chapters,levels,next,snapshot,streak,isTopic:i=>active?.key==='t'+i,isLesson:i=>active?.key==='n'+i,isGuided:()=>!!active}
})()
window.parkJourney=Trail
