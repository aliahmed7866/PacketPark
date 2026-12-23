const Rescue=(()=>{
 const data=state.rescue??={stars:{},days:[],attempts:0}
 const titles=['Resolver','Setup','Browser TLS','Edge','Origin']
 const art=[1,5,4,2,3]
 const plain=['Which address did this visitor get?','What should be running?','Did the browser trust the site?','What did the edge do?','What happened upstream?']
 const vocab=['Read the visitor’s DNS result.','Check the intended configuration.','Inspect the visitor handshake.','Read the delivery decision.','Inspect the source server evidence.']
 const pro=['Recursive DNS and endpoint selection','Authoritative or release configuration','Client TLS session and identity','Edge response and forwarding decision','Upstream records and representation history']
 const day=()=>{let d=new Date();return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000}
 const daily=()=>day()%rescueFiles.length
 const points=()=>Object.values(data.stars).reduce((n,x)=>n+x,0)
 const xp=()=>points()*10
 const week=()=>Array.from({length:7},(_,i)=>day()-6+i)
 function entry(){
  return row(5,'Trace Rescue',points()+' / 24 stars · '+(data.run?'Resume investigation':rescueFiles[daily()].title),'Rescue.open()')
 }
 function next(){
  if(examState.active)return ['Exam room',examState.active.end&&Date.now()>=examState.active.end?'See your timed result':'Submit or continue your open session','examHub()']
  if(learn.trial)return ['Terraform timed test',Date.now()>=learn.trial.until?'See your timed result':'Your test clock continues while away','workshop(7)']
  let due=Object.values(state.flash.record).filter(c=>c.due<=day()).length
  if(due||state.flash.rounds.due)return ['Review flashcards',state.flash.rounds.due?'Finish your review round':due+' due today','Cards.start(\'due\')']
  let r=Object.keys(state.flash.rounds)[0]
  if(r&&/^(mix|miss|saved|[dlt]\d+)$/.test(r))return ['Resume flashcards','Pick up your saved round',"Cards.start('"+r+"')"]
  if(state.miss.length)return ['Fix a missed check',state.miss.length+' Network+ answers to retry','quiz(shuffle(state.miss.map(k=>bank[k])))']
  if(learn.review.length)return ['Terraform review',learn.review.length+' checks to retry','workshop(7);tfStart(-3)']
  if(examState.miss.length)return ['Exam corrections',examState.miss.length+' items to review','beginExam(-2)']
  if(Object.keys(state.islands.runs).length)return ['Resume your voyage','You have an unfinished puzzle','Islands.map()']
  if(incidents.some((_,i)=>['Resume','Review due'].includes(caseStatus(i))))return ['Security desk','Follow up on a case','deskGo()']
  if(parkXP()===0)return ['Follow a packet','Start here · laptop to server','lab(0)']
  if(!state.edge.includes(0)&&!dmState.passed)return ['Akamai journey','Follow a shopper to the edge','edge(0)']
  if(dmState.passed<9)return ['Delivery Manager',shopPath[dmNext()][1],'releaseDM()']
  if(state.edge.length<4)return ['Edge mission',etabs[[0,1,2,3].find(i=>!state.edge.includes(i))],'edge('+[0,1,2,3].find(i=>!state.edge.includes(i))+')']
  return ['Five-card mix','Recall a concept from each deck',"Cards.start('mix')"]
 }
 function todayPanel(){
  let [label,tip,action]=next()
  const title=data.run?'Continue the rescue':data.days.includes(day())?'Try another rescue':'Today’s rescue'
  return '<div class=rdToday>'+btn('<span class=rdOrb>'+pixel(0,42)+'</span><span><small>'+title+' · '+points()+'/24 ★</small><b>'+(data.run?rescueFiles[data.run.id].title:data.days.includes(day())?'Play another mystery':rescueFiles[daily()].title)+'</b></span>'+icon(4),'Rescue.open()','rdPick')+btn('<span><small>Up next · '+tip+'</small><b>'+label+'</b></span>'+icon(4),action,'rdPick')+'</div>'
 }
 function report(){
  const rows=xpTotals(),weekCount=week().filter(d=>data.days.includes(d)).length
  return '<div class="card rdReport"><div class=rdBar><h2>XP rank '+(Math.floor(parkXP()/100)+1)+'</h2><b>'+ (100-parkXP()%100)+' XP to go</b></div>'+track(parkXP()%100,100)+'<p>'+weekCount+' / 7 days with a rescue solved · '+points()+' / 24 rescue stars</p><div class=rdWeek>'+week().map(d=>'<span class="'+(data.days.includes(d)?'yes':'')+'">'+new Date(d*86400000).toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'})+'<b>'+(data.days.includes(d)?'★':'·')+'</b></span>').join('')+'</div><details><summary>Where did my XP come from?</summary>'+rows.map(([t,v])=>'<div class=rdBar>'+t+' <b>'+v+'</b></div>').join('')+'<p>10 XP for each new check, Express stop, log task or star. 30 for a lab, case, edge mission or delivery ticket. Cards earn 5 on first recall and switch prompts earn 2 on first success. Past completions count too.</p></details></div>'+todayPanel()
 }
 function open(){
  Trail.leave()
  if(location.hash!=='#rescue')history.pushState(null,'','#rescue')
  if(data.run)return draw()
  const cards=rescueFiles.map((c,i)=>row(art[i%5],c.title,(i===daily()?'Today · ':'')+c.path,'Rescue.start('+i+')','<b class=rdStars>'+('★'.repeat(data.stars[i]||0)+'☆'.repeat(3-(data.stars[i]||0)))+'</b>')).join('')
  let n=daily()
  if(data.days.includes(day()))n=shuffle(rescueFiles.map((_,i)=>i)).sort((a,b)=>(data.stars[a]||0)-(data.stars[b]||0))[0]
  page(1,'Trace Rescue','<div class=rescue>'+back('Learning path','home()')+'<section class=rdHero>'+pixel(0,70)+'<div class=tag>'+points()+'/24 stars · '+(data.days.includes(day())?'Bonus mystery':'Daily mystery')+'</div><h2>'+rescueFiles[n].title+'</h2><p>Find two clues that belong together. Diagnose the fault, choose a safe response and check the result.</p>'+btn('Start rescue →','Rescue.start('+n+')')+'</section><div class=rdLegend>★ Solve the case &nbsp; ★ No wrong calls &nbsp; ★ Use at most three checks</div><h2 class=section>Choose a mystery</h2>'+cards+'<small>All records are fictional. A different mystery is featured each day. Replays keep your highest star count.</small></div>')
 }
 function start(id){
  if(data.run)return draw()
  data.run={id,seen:[],focus:-1,phase:0,miss:0,feedback:'',choices:[shuffle([0,1,2]),shuffle([0,1,2])]}
  save();draw()
 }
 function draw(){
  const r=data.run,c=rescueFiles[r.id]
  const guide='<details class="rdGuide"><summary>Where should I look first?</summary><p>'+rescueLeads[r.id]+'</p>'+titles.map((t,i)=>'<p><b>'+t+'</b> · '+dText(plain[i],vocab[i],pro[i])+'</p>').join('')+'<small>This guide costs no stars.</small></details>'
  page(1,'Trace Rescue','<div class=rescue><div class=rdBar>'+back('Pause','home()')+'<b>Simulation · '+c.path+'</b></div><h2>'+c.title+'</h2><p>'+c.symptom+'</p>'+Coach.block('r'+r.id)+guide+'<div class=rdMap>'+titles.map((name,i)=>'<button class="rdStation" id="probe'+i+'" onclick="Rescue.probe('+i+')" aria-label="'+name+'">'+pixel(art[i],40)+'<span>'+name+'</span></button>').join('')+'</div><div id=reading aria-live=polite></div><div id=rdDecision></div><div id=rdCoach role=status></div><details class="briefing card"><summary>How scoring works</summary>One star for solving, one for no wrong diagnosis or response, one for opening at most three different panels before diagnosing. Reopen any panel for free. Your best result counts. '+btn('Discard this attempt','Rescue.leave()','active')+'</details></div>')
  refresh()
 }
 function refresh(){
  const r=data.run,c=rescueFiles[r.id],n=r.focus
  titles.forEach((title,i)=>{
   let el=$('#probe'+i);el.setAttribute('aria-pressed',n===i);el.classList.toggle('found',r.seen.includes(i))
   el.setAttribute('aria-label',title+(r.seen.includes(i)?' checked':''))
  })
  let note=rescueNotes[r.id],explanation=note.plain[c.proof.indexOf(n)]
  let meaning=explanation?dText(explanation,'In other words, '+explanation,''):''
  $('#reading').innerHTML='<div class=rdBar><strong>'+(n<0?'Choose a check':titles[n])+'</strong><small>'+r.seen.length+' / 5 opened</small></div>'+(n<0?'<p>Tap a station above to uncover a record. Look for two that support the same explanation.</p>':'<small>'+dText(plain[n],vocab[n],pro[n])+'</small><div class=rdLog>'+c.clues[n]+'</div>'+meaning)+(r.seen.length>1?'<details class=rdHistory><summary>Compare opened records</summary>'+r.seen.map(i=>'<p><b>'+titles[i]+'</b> · '+c.clues[i]+'</p>').join('')+'</details>':'')
  let proof=c.proof.every(i=>r.seen.includes(i))
  let choices=r.phase===0?c.labels:c.repair
  $('#rdDecision').innerHTML=r.phase===2?'<div class=rdDone><b>Response selected</b><p>'+c.repair[0]+'</p>'+btn(c.test+' →','Rescue.verify()')+'</div>':proof?'<h3>'+(r.phase?'How would you respond?':'What explains the evidence?')+'</h3>'+r.choices[r.phase].map(i=>btn(choices[i],'Rescue.choose('+i+')','option')).join(''):'<p class=rdHint>'+(!r.seen.length?'Each new check opens one record.':r.seen.length===1?'One record is a lead. Check a second source.':'You need more evidence. '+(r.seen.length>=3?'Try '+titles[c.proof.find(i=>!r.seen.includes(i))]+'.':'Check the site setup or compare another part of the request path.'))+'</p>'
  $('#rdCoach').innerHTML=r.feedback?'<div class="rdHint '+(r.feedback==='retry'?'again':'')+'">'+(r.feedback==='retry'?'Try again. '+note.hints[r.hint]:'Good diagnosis. '+c.why)+'</div>':''
 }
 function probe(i){
  let r=data.run
  if(!r.seen.includes(i))r.seen.push(i)
  r.focus=i;save();refresh()
 }
 function choose(n){
  let r=data.run,c=rescueFiles[r.id]
  if(!Number.isInteger(n)||n<0||n>2||r.phase>=2||!c.proof.every(i=>r.seen.includes(i)))return
  if(n){r.miss++;r.feedback='retry';r.hint=2*r.phase+n-1}
  else {if(r.phase===0)r.used=r.seen.length;r.phase++;r.feedback='yes'}
  save();refresh();$('#rdCoach').scrollIntoView({block:'nearest'})
 }
 function verify(){
  let r=data.run;if(!r||r.phase!==2)return
  let c=rescueFiles[r.id],score=1+Number(!r.miss)+Number(r.used<=3),old=data.stars[r.id]||0
  data.stars[r.id]=Math.max(old,score);data.attempts++
  data.days=Array.from(new Set(data.days.concat(day()))).slice(-365)
  delete data.run;save()
  page(1,'Rescue complete','<div class=rescue><div class="rdHero rdTrophy">'+pixel(6,58)+'<div class=tag>+'+Math.max(0,score-old)*10+' XP · Best '+Math.max(score,old)+'/3</div><h2>'+c.title+'</h2><div class=rdRating>'+'★'.repeat(score)+'☆'.repeat(3-score)+'</div><p>'+r.used+' checks before diagnosis · '+r.miss+' wrong calls</p>'+(score===3?'<b>Perfect investigation!</b>':'<p>For three stars, '+[r.used>3?'open three or fewer checks before diagnosis':'',r.miss?'get both decisions right first time':''].filter(Boolean).join(' and ')+'.</p>'+btn('Try for three stars','Rescue.start('+r.id+')'))+'</div><div class="card briefing"><div class=tag>Handover · Simulation</div><h3>'+c.labels[0]+'</h3><p>'+c.why+'</p><b>Response</b><p>'+c.repair[0]+'</p><b>Verification result</b><div class=rdLog>'+c.verify+'</div><p>Two useful checks · '+c.proof.map(i=>titles[i]).join(' + ')+'</p></div>'+row(5,c.lab,'Practise this skill in the lab',c.link)+(Trail.isGuided()?'':btn('Choose another mystery →','Rescue.open()'))+'</div>')
 }
 function leave(){delete data.run;save();open()}
 return {entry,todayPanel,report,xp,open,start,probe,choose,verify,leave}
})()
