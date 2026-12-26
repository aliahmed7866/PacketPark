// The source queues own each question. Store only an in-progress round and retry priority here.
const Review=(()=>{
 const log=state.revisit??={recent:[],cleared:0}
 const names={network:'Network+',security:'Security+',terraform:'Terraform'}
 const sources={
  n:()=>state.miss, e:()=>examState.miss, p:()=>state.plus.needs,
  s:()=>state.plus.review, t:()=>learn.review, c:()=>state.checkpoints.pending
 }
 const unique=a=>[...new Set(a)]
 const label={n:'Lesson',p:'Lesson',s:'Exam practice',e:'Exam practice',t:'Topic check',c:'Application test'}
 function describe(type,i){
  let key,q,parts,count=1,options,ask,why,detail
  if(type==='n'){
   q=bank[i];if(!q)return
   key='n'+q.i;ask=Coach.ask('n'+i,q.ask);options=q.a;why=Coach.why('n'+i,q.why)
  }else if(type==='e'){
   q=allItems[i];if(!q)return
   key=Coach.networkKey(q)
   ask=htmlSafe(q.q)
   if(q.parts){parts=q.parts;detail=htmlSafe(q.intro)}
   else{options=q.a.map(a=>a[0]);count=q.n;why=q.a.slice(0,q.n).map(a=>htmlSafe(a[1])).join(' ')}
  }else if(type==='t'){
   q=tfChecks[i];if(!q)return
   key='t'+q.d;ask=Coach.ask('t'+i,q.q);options=q.choices;why=Coach.why('t'+i,q.why)
  }else if(type==='c'){
   q=Checkpoint.bank[i];if(!q)return
   key=q.key;options=q.options;ask=htmlSafe(q.ask);why=htmlSafe(q.why)
  }else{
   q=type==='p'?plusBank.find(a=>a.u===i&&a.check):plusBank[i]
   if(!q)return
   key='p'+q.u;ask=htmlSafe(q.q);options=q.options;why=htmlSafe(q.why)
  }
  const course=type==='e'?'network':Study.owner(key).id
  const busy=type==='e'?examState.active?.rows.some(r=>r.id===i):
   type==='t'?learn.trial?.rows.some(r=>r.id===i):
   type==='s'?state.plus.run?.rows.some(r=>r.i===i):
   type==='c'?state.checkpoints.run?.rows.some(r=>r.id===i):false
  return {id:type+i,type,i,course,key,busy,ask,count,parts,options,why,detail}
 }
 function queue(){
  return Object.entries(sources).flatMap(([type,read])=>unique(read()).filter(Number.isInteger).map(i=>describe(type,i))).filter(Boolean)
 }
 const get=id=>id&&sources[id[0]]&&describe(id[0],+id.slice(1))
 const ready=()=>queue().filter(x=>!x.busy)
 const live=()=>log.run&&log.run.at<log.run.rows.length
 // Use the previous local submissions once, as older builds dropped correct-but-flagged answers.
 if(!log.flagsImported){
  for(const row of examState.last?.rows||[])if(row.flag&&passed(row)&&!examState.miss.includes(row.id))examState.miss.push(row.id)
  for(const row of learn.lastTest?.rows||[])if(row.flag&&row.pick===0&&!learn.review.includes(row.id))learn.review.push(row.id)
  log.flagsImported=true
 }
 function entry(always=false){
  const n=Object.values(sources).reduce((n,read)=>n+read().length,0)
  if(!n&&!live()&&!always)return ''
  const sub=live()?'Resume · '+(log.run.at+1)+' of '+log.run.rows.length:n?n+' due for recall · earned XP stays':'Missed and flagged questions appear here'
  return btn('<span class=revIcon>'+pixel(4,36)+'</span><span><b>'+(live()?'Resume review':'Review queue')+'</b><small>'+sub+'</small></span>'+icon(4),'Review.open()','revLink')
 }
 function paint(title,body){
  Trail.leave()
  if(location.hash!=='#review')history.pushState(null,'','#review')
  page(2,title,'<section class=revPage>'+body+'</section>')
 }
 const backLink=()=>back('Practice','Layout.go(3)')
 function hub(){
  const pool=queue(),free=pool.filter(x=>!x.busy),locked=pool.length-free.length
  const intro=live()?btn('Continue round →','Review.open()'):free.length?btn('Review '+Math.min(5,free.length)+' →','Review.start()'):btn('Go to practice →','Layout.go(3)')
  const head=live()?'Your round is saved':free.length?free.length+' ready to practise':locked?'Finish your saved test':'All caught up'
  const copy=free.length?'Retry questions you missed, skipped or flagged. If you guessed, tap “Keep for review” before you check the answer.':'Questions you miss, skip or flag will appear here.'
  const topics=Object.keys(names).map(c=>{
   const rows=free.filter(x=>x.course===c)
   if(!rows.length)return ''
   const ranked=unique(rows.map(x=>x.key)).map(key=>[key,rows.filter(x=>x.key===key).length]).sort((a,b)=>b[1]-a[1])
   return Layout.fold(names[c]+' · '+rows.length,(!live()?btn('Practise '+names[c]+" →","Review.start('"+c+"')",'spLink'):'')+
    ranked.map(([key,n])=>btn('<span><small>'+n+' to revisit · Study lesson</small><b>'+htmlSafe(Study.byKey.get(key).title)+'</b></span>'+icon(4),"Study.start('"+Study.owner(key).id+"','"+key+"')",'revTopic')).join(''))
  }).join('')
  paint('Review queue',backLink()+'<div class="revPanel revIntro">'+pixel(4,46)+'<small>All time · '+log.cleared+' cleared</small><h2>'+head+'</h2><p>'+copy+'</p>'+intro+'</div>'+
   (locked?'<p>'+locked+' held back until you submit the matching test. '+btn('Saved tests →','home()','pathText')+'</p>':'')+
   (topics?'<h2 class=groupTitle>By subject</h2>'+topics:'')+
   '<small>Review keeps your original scores. A first correct answer on an eligible check still earns credit. Flashcards keep their own schedule.</small>')
 }
 function start(course){
  if(live())return open()
  const all=ready().filter(x=>!course||x.course===course)
  const priority=new Map(log.recent.map((id,i)=>[id,i+1]))
  const buckets=Object.keys(names).map(c=>all.filter(x=>x.course===c).sort((a,b)=>(priority.get(a.id)||0)-(priority.get(b.id)||0))).filter(a=>a.length)
  const rows=[]
  while(rows.length<5&&buckets.some(a=>a.length)){
   for(const a of buckets){
    if(!a.length||rows.length===5)continue
    const pending=new Set(rows.map(r=>get(r.id).key))
    const index=a.findIndex(item=>!pending.has(item.key))
    const x=a.splice(Math.max(0,index),1)[0],order=x.parts?x.parts.map(()=>shuffle([0,1,2])):shuffle(x.options.map((_,i)=>i))
    rows.push({id:x.id,order,picks:x.parts?[-1,-1,-1]:[],unsure:false})
   }
  }
  if(!rows.length)return hub()
  log.run={rows,at:0};save();open()
 }
 const complete=(q,r)=>q.parts?r.picks.every(v=>v>=0):r.picks.length===q.count
 const correct=(q,r)=>complete(q,r)&&(q.parts?r.picks.every(v=>v===0):r.picks.every(v=>v<q.count))
 function open(){
  if(!live())return hub()
  const run=log.run,r=run.rows[run.at],q=get(r.id)
  if(q?.busy){
   paint('Review queue',backLink()+'<div class=revPanel><h2>Finish your saved test first</h2><p>This question is in an unfinished test. Submit the test to see the answer, or skip this question for now.</p>'+btn('Show saved tests','home()')+btn('Skip for now','Review.skip()','revWatch')+'</div>')
   return
  }
  if(!q||(!r.mark&&!sources[q.type]().includes(q.i)))return skip()
  showQuestion(run,r,q)
 }
 function skip(){
   if(!live())return hub()
   const run=log.run
   run.rows.splice(run.at,1);save()
   if(!run.rows.length){delete log.run;save();return hub()}
   if(run.at>=run.rows.length)return finish()
   return open()
 }
 function showQuestion(run,r,q){
  const top='<div class=revTop>'+btn('‹ Pause','Review.hub()','pathText')+'<b>'+names[q.course]+' · '+(run.at+1)+' / '+run.rows.length+'</b></div>'+track(run.at+(r.mark?1:0),run.rows.length)
  const choices=q.parts?q.parts.map((part,j)=>'<label>'+htmlSafe(part[0])+'<select id="revPart'+j+'" '+(r.mark?'disabled':'')+' data-change="Review.pick(+this.value,'+j+')"><option value="-1">Choose…</option>'+r.order[j].map(v=>'<option value="'+v+'" '+(v===r.picks[j]?'selected':'')+'>'+htmlSafe(part[v+1])+'</option>').join('')+'</select></label>').join(''):
   r.order.map((v,j)=>{
    const selected=r.picks.includes(v),result=r.mark?(v<q.count?' right':selected?' wrong':''):''
    return '<button type=button id="revPick'+v+'" class="revPick'+result+'" aria-pressed="'+selected+'" '+(r.mark?'disabled':'data-click="Review.pick('+v+')"')+'><b>'+(r.mark&&v<q.count?'✓':r.mark&&selected?'×':String.fromCharCode(65+j))+'</b><span>'+htmlSafe(q.options[v])+'</span></button>'
   }).join('')
  const action='<div class=revActions>'+btn((r.unsure?'✓ ':'')+'Keep for review','Review.flag()','revFlag').replace('<button ','<button aria-pressed="'+r.unsure+'" ')+'<button class=primary id=checkReview '+(complete(q,r)?'':'disabled')+' data-click="Review.check()">Check answer</button></div>'
  paint('Quick review',top+'<div class=revPanel><small>'+label[q.type]+' · '+(q.parts?'Complete all three':q.count===2?'Choose two':'Choose one')+'</small><h2>'+q.ask+'</h2>'+(q.detail?'<p>'+q.detail+'</p>':'')+'<div class=revOptions>'+choices+'</div>'+(r.mark?feedback(q,r,run):action)+'</div>')
  if(r.mark){
   $('#revFeedback')?.focus?.({preventScroll:true})
   $('#revFeedback')?.scrollIntoView?.({block:'nearest'})
  }
 }
 function feedback(q,r,run){
  const title=r.mark==='pass'?'✓ Cleared':r.mark==='keep'?'✓ Correct · due for recall':'Check the highlighted answer'
  const reason=q.parts?q.parts.map((p,j)=>'<p><b>'+(r.picks[j]===0?'✓ ':'× ')+htmlSafe(p[0])+'</b><br>'+htmlSafe(p[1])+' · '+htmlSafe(p[4])+'</p>').join(''):
   '<p>'+(r.mark==='retry'&&['n','p','t'].includes(q.type)?Feedback.reason(q.type+q.i,q.options[r.picks[0]],q.why):q.why)+'</p>'+(q.type==='e'?r.picks.filter(j=>j>=q.count).map(j=>'<p><b>'+htmlSafe(q.options[j])+'</b> · '+htmlSafe(allItems[q.i].a[j][1])+'</p>').join(''):'')
  const film=q.key[0]==='p'?plusUnits[+q.key.slice(1)].links.find(k=>Study.byKey.has(k)&&Cinema.films.some(f=>f.key===k)):q.key
  return '<div class="revFeedback '+r.mark+'" tabindex="-1" id=revFeedback role=status><strong>'+title+'</strong>'+reason+
   btn(run.at+1===run.rows.length?'Finish round':'Next question →','Review.next()')+
   (film?btn('Watch · '+htmlSafe(Study.byKey.get(film).title),"Cinema.open('"+film+"')",'revWatch'):'')+'</div>'
 }
 function change(fn,selector){
  const y=window.scrollY,r=log.run?.rows[log.run.at]
  if(!r||r.mark)return
  fn(r,get(r.id));save();open()
  if(y)scrollTo(0,y)
  $(selector)?.focus?.({preventScroll:true})
 }
 function pick(v,j){
  change((r,q)=>{
   if(q.parts){
    if(r.order[j]&&(v===-1||r.order[j].includes(v)))r.picks[j]=v
   }else if(r.order.includes(v)){
    if(r.picks.includes(v))r.picks=r.picks.filter(x=>x!==v)
    else if(q.count===1)r.picks=[v]
    else {if(r.picks.length===q.count)r.picks.shift();r.picks.push(v)}
   }
  },j==null?'#revPick'+v:'#revPart'+j)
 }
 function flag(){change(r=>{r.unsure=!r.unsure},'.revFlag')}
 function check(){
  const r=log.run?.rows[log.run.at]
  if(!r||r.mark)return
  const q=get(r.id)
  if(q.busy||!sources[q.type]().includes(q.i))return open()
  if(!complete(q,r))return
  const ok=correct(q,r),i=q.i
  r.mark=ok?r.unsure?'keep':'pass':'retry'
  if(r.mark==='pass'){
   const list=sources[q.type]()
   list.splice(list.indexOf(i),1);log.cleared++
  }
  if(['n','p','t'].includes(q.type))Feedback.record(q.type+i,r.picks[0],r.unsure)
  const award={n:state.done,t:learn.correct,p:Plus.ready(i)?state.plus.done:null,e:examState.correct}[q.type]
  if(ok&&award&&!award.includes(i))award.push(i)
  if(q.type==='t'&&learn.correct.length===tfChecks.length&&!learn.done.includes(0))learn.done.push(0)
  if(q.type==='e'){
   Catalogue.record(examState,i)
   if(!examState.seen.includes(i))examState.seen.push(i)
  }
  if(q.type==='s')Catalogue.record(state.plus,i)
  log.recent=[...log.recent.filter(id=>id!==q.id),q.id].slice(-400)
  save();open()
 }
 function next(){
  if(!live()||!log.run.rows[log.run.at].mark)return
  log.run.at++;if(live()){save();open()}else finish()
 }
 function finish(){
  const rows=log.run.rows,solved=rows.filter(r=>r.mark==='pass').length
  const keys=unique(rows.filter(r=>r.mark!=='pass').map(r=>get(r.id)?.key).filter(Boolean))
  delete log.run;save()
  const n=ready().length
  const links=keys.map(k=>btn('Revisit · '+htmlSafe(Study.byKey.get(k).title),"Study.start('"+Study.owner(k).id+"','"+k+"')",'spLink')).join('')
  paint('Review complete',backLink()+'<div class="revPanel revIntro">'+pixel(6,48)+'<small>Round complete</small><h2>'+solved+' of '+rows.length+' cleared</h2><p>'+(n?n+' left to review. Which detail led you to each answer?':'You’ve cleared the review queue.')+'</p>'+
   btn('Continue learning →','home()')+(n?btn('Review queue','Review.hub()','revWatch'):'')+'</div>'+links)
 }
 return {open,hub,entry,start,pick,flag,check,next,skip,queue,describe}
})()
