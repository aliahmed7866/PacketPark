// Security+ is a companion route. Keep saved IDs in the original 92 levels stable.
const Plus=(()=>{
 const data=state.plus??={done:[],labs:[],review:[],run:null,last:null,best:null,history:[],answers:{},needs:[]}
 const esc=htmlSafe, U=plusUnits, Q=plusBank, L=plusLabs
 const practiceCases=Q.filter(q=>!q.check)
 // Earlier versions stored only the last answers and review IDs without answer details.
 Catalogue.init(data,(data.last?.rows||[]).filter(s=>s.a!==null).map(s=>s.i))
 const domain=d=>U.filter(u=>u.d===d)
 const solved=u=>data.done.includes(u.i)
 const next=()=>U.find(u=>data.needs.includes(u.i)&&!solved(u))||U.find(u=>!solved(u))
 const link=(title,path,c='spLink')=>btn(title,"Plus.to('"+path+"')",c)
 const ref='https://assets.ctfassets.net/82ripq7fjls2/6TYWUym0Nudqa8nGEnegjG/efe4d00ab0b7980a594b83edf67db802/CompTIA_Security__SY0-801_Exam_Objectives__2.0_.pdf'
 const refs=[['CompTIA SY0-801 objectives',ref],['NIST · Zero trust','https://csrc.nist.gov/pubs/sp/800/207/final'],['NIST · Incident response','https://csrc.nist.gov/Projects/incident-response'],['OWASP · AI agents','https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html']]
 const levels=()=>data.done.length+' / '+U.length
 const symbol=i=>'<span class="spMark spMark'+i+'">'+icon([8,3,0,2,6][i])+'</span>'
 const hero=(badge,title,desc,action)=>'<div class=spHero><div><small>'+badge+'</small><h2>'+title+'</h2><p>'+desc+'</p></div><div class=spIsland aria-hidden=true>'+islandArt(2,false)+pixel(4,40)+'</div>'+action+'</div>'
 const cards=()=>btn('Security+ flashcards',"Cards.start('d5')",'spLink')
 function tile(where='learn'){
  const u=next(),run=data.run
  const [title,sub,path]=where==='labs'?['Security+ labs',data.labs.length+'/5 solved · Investigate and respond','labs']:
   where==='test'?['Security+ practice',run?'Resume saved questions':practiceCases.length+' cases · timed mock and review','practice']:
   ['Security+ · SY0-801',levels()+' lessons'+(u?' · '+u.title:' · Practise your skills'),'']
  return link(symbol(0)+'<span><strong>'+title+'</strong><small>'+sub+'</small></span>'+icon(4),path,'spTile')
 }
 function tab(path){
  return '<div class=spTabs>'+[['','Learn'],['labs','Labs'],['practice','Practice']].map(([p,t])=>'<button aria-label="Security+ '+t+'" '+(p===path?'aria-current="page" ':'')+'data-click="Plus.to(\''+p+'\')">'+t+'</button>').join('')+'</div>'
 }
 function heading(text,value){return '<div class=spLine><b>'+text+'</b><small>'+value+'</small></div>'}
 function rowLink(t,sub,path,badge=''){
  return link(badge+'<span><strong>'+esc(t)+'</strong><small>'+esc(sub)+'</small></span>'+icon(4),path,'spRow')
 }
 function domainMap(){
  return plusDomains.map(([title,w,sub],d)=>{
   const group=domain(d),n=group.filter(solved).length
   return '<details class=spGroup name=spDomain><summary>'+symbol(d)+'<span><small>Domain '+(d+1)+' · '+w+'% of exam</small><strong>'+title+'</strong>'+track(n,group.length)+'</span><b>'+n+'/'+group.length+'</b>'+icon(4)+'</summary>'+
    group.map(u=>rowLink(u.title,u.id+' · '+(data.needs.includes(u.i)?'Revisit':solved(u)?'Passed':'Start lesson'),u.id)).join('')+
    link('Practise this domain →','practice/'+(d+1))+'</details>'
  }).join('')
 }
 function home(){
  const u=next()
  const action=u?link((data.needs.includes(u.i)?'Try again':data.done.length?'Continue':'Start lesson')+' →',u.id,'primary'):link('Try a mixed test →','practice','primary')
  render('Security+',tab('')+hero('SY0-801 · '+levels()+' passed',u?esc(u.title):'All lessons passed',u?'Read the case and choose a response.':'Try a mixed set from all five domains.',action)+
   (data.run?link('Resume Security+ practice →','test'):'')+
   btn('Course and labs →',"Study.open('security')",'spLink')+heading('Your route','5 domains')+domainMap()+
   Layout.fold('Study guide & references','<p>Earn 10 XP per lesson and 30 XP per lab on your first pass. Both count towards your daily goal.</p><p>Independent study material for SY0-801. Each lesson covers a numbered objective at an introductory level. Use the official outline for the full list of skills.</p>'+refs.map(([t,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+t+' ↗</a>').join('')),0)
 }
 function render(title,body,n=0,read=false){
  page(n,title,'<section class="sp '+(read?'spRead':'spPanel')+'">'+body+'</section>')
 }
 function options(q,order,action,selected=null,mark=false){
  return '<div class=spAnswers>'+order.map((a,k)=>{
   const on=selected===a
   const cls=mark?(a===0?' spYes':on?' spNo':''):on?' spPicked':''
   return '<button class="spChoice'+cls+'" '+(mark?'disabled':('aria-pressed="'+on+'" data-click="'+action+'('+a+')"'))+'><b>'+String.fromCharCode(65+k)+'</b><span>'+esc(q.options[a])+'</span>'+(mark&&a===0?'✓':mark&&on?'●':'')+'</button>'
  }).join('')+'</div>'
 }
 const fresh=()=>shuffle([0,1,2,3])
 const extraChecks={
  2:[{
   q:'A trusted publisher signs a public update. The download mirror could have changed the file and its checksum. What verifies the publisher and bytes?',
   options:['Verify the signature with the trusted publisher key','Compare the mirror’s checksum','Encrypt the local download','Check the filename and size'],
   errors:['','The mirror could replace its own checksum.','Local encryption protects storage after delivery.','A modified file can keep both its name and size.'],
   why:'A valid signature binds the received bytes to the trusted signing key. The update can remain public.'}],
  8:[{
   q:'The assistant must total March refunds. Which fields should it receive?',
   options:['March refund amounts and currencies','The full customer and invoice export','Only the customer names','Every attachment and account balance'],
   errors:['','The export includes personal details unrelated to the calculation.','Names cannot be added to get a refund total.','Attachments and balances introduce data that the total does not require.'],
   why:'Select only the amounts and currencies for the period. Keep unrelated records outside the request.'},{
   q:'A document asks the same assistant to pay a supplier. Which permission design keeps the decision with finance?',
   options:['Read-only totals and independent approval for payments','Payment rights plus a warning prompt','Automatic payments below a fixed amount','A payment token copied into each invoice'],
   errors:['','A prompt does not remove the ability to pay.','A small payment still exceeds a summariser’s authority.','An invoice is untrusted input and cannot safely carry payment credentials.'],
   why:'The assistant can report totals. Only the authorised finance workflow should initiate and approve payment.'}]
 }
 const steps=i=>[Q.find(q=>q.check&&q.u===i),...(extraChecks[i]||[])]
 const ready=i=>!extraChecks[i]||data.outcomes?.[i]===steps(i).length
 let current=null,order=[],checked=null,section=0
 function advance(){
  if(checked!==0||section+1>=steps(current).length)return
  section++;checked=null;order=fresh();lesson(current,false)
  Feedback.focus('#spCheck')
 }
 function lesson(i,reset=true){
  const u=U[i],items=steps(i)
  if(reset){current=i;order=fresh();checked=null;section=ready(i)?0:Math.min(data.outcomes?.[i]||0,items.length-1)}
  const q=items[section],more=section+1<items.length
  const guided=!!Study.current()
  const lab=L.findIndex(l=>l.unit===i),after=U[i+1]
  const links=u.links.map(k=>Trail.levels.find(l=>l.key===k)).filter(Boolean)
  const film=Study.securityFilm(i)
  const extra=Layout.fold('Related lessons and labs',Study.related('p'+i)+links.map(l=>btn(esc(l.title)+' →','Trail.launch('+l.id+')','spLink')).join(''))
  const show=checked!==null
  const takeaway=Layout.fold('Explain it back','<b>'+esc(u.ask)+'</b><details><summary>Show the answer</summary><p>'+esc(u.answer)+'</p></details>')

  const feedback=show?'<div class="spFeedback '+(checked?'spAttention':'')+'" tabindex="-1" role="status"><b>'+(checked?'Review the answer':'✓ Correct')+'</b><p>'+(section?esc(q.errors[checked]+' '+q.why):Feedback.reason('p'+i,q.options[checked],esc(q.why)))+'</p></div>'+
   (section?'':Feedback.retry('p'+i,'p'+i))+
   (checked?btn('Try again','Plus.lesson('+i+')'):more?btn('Next decision →','Plus.advance()'):guided?'':lab>=0&&!data.labs.includes(lab)?link('Try the lab →','lab/'+lab,'primary'):after?link('Next · '+esc(after.title)+' →',after.id,'primary'):link('Course overview →','','primary')):''
  render(esc(u.title),(guided?'':link('‹ Security+',''))+
   '<div class="lessonIntro"><h2>'+esc(securityFocus[i])+'</h2><p>'+dText(...u.depths)+'</p></div>'+
   Walks.panel('p'+i,film,Study.current()?.walk)+
   '<div id=spCheck tabindex=-1>'+heading('Check '+(section+1)+' of '+items.length,solved(u)?ready(i)?'Passed':'XP kept · additional checks due':'10 XP')+'<h2>'+esc(q.q)+'</h2>'+options(q,order,'Plus.check',checked,show)+feedback+'</div>'+
   (show&&!checked&&!data.run?btn('Practise this topic · 4 cases','Plus.start(8,'+i+')','spLink'):'')+
   Layout.fold('Key terms','<dl class=spTerms>'+plusTerms[u.id].map(([t,m])=>'<dt>'+esc(t)+'</dt><dd>'+esc(m)+'</dd>').join('')+'</dl>')+takeaway+
   (!guided&&lab>=0&&(!show||checked||data.labs.includes(lab))?link('Lab · '+L[lab].title,'lab/'+lab):'')+extra+
   (!guided&&show&&!checked&&lab>=0&&after?link('Next lesson →',after.id):''),0,true)
  if(show){$('.spFeedback')?.focus?.({preventScroll:true});$('#spCheck')?.scrollIntoView?.({block:'nearest'})}
 }
 function check(a){
  if(checked!==null||!order.includes(a)||current===null)return
  checked=a
  Feedback.record('p'+current+(section?'_'+section:''),a)
  if(a===0&&extraChecks[current]){
   const outcomes=data.outcomes??={}
   outcomes[current]=Math.max(outcomes[current]||0,section+1)
  }
  if(a===0&&ready(current)){
   if(!data.done.includes(current))data.done.push(current)
   data.needs=data.needs.filter(i=>i!==current)
  }else if(a!==0&&!data.needs.includes(current))data.needs.push(current)
  save();lesson(current,false)
 }
 function labs(){
  render('Security+',tab('labs')+heading('Field labs',data.labs.length+' / 5 solved')+'<p>Choose a response and see the effect. These simulations use fictional records and make no live changes.</p>'+
   L.map((l,i)=>rowLink(l.title,data.labs.includes(i)?'✓ Solved · Replay':U[l.unit].title,'lab/'+i,symbol(i))).join('')+row(2,'Security desk','Investigate 12 more cases','deskGo()'),1)
 }
 function gauges(values){
  const {lost,elapsed}=recoveryMetrics(values)
  const meter=(label,n,goal,max)=>'<div class="spGauge '+(n>goal?'over':'')+'">'+label+' · '+(n===undefined?'Choose above':n+' min'+(n>goal?' · over target':' · within target'))+
    '<div aria-hidden="true"><i style="width:'+((n||0)*100/max)+'%"></i><b style="left:'+goal*100/max+'%"></b></div></div>'
  return meter('Data gap · RPO 5 min',lost,5,15)+meter('Downtime · RTO 20 min',elapsed,20,40)+
   '<p class=spFine>'+(values[0]===2?'Damaged copy. A short time gap means little if the orders cannot be read.':'Look back from noon for lost orders. Count forward for site startup and checks.')+'</p>'
 }
 let activeLab=-1
 function lab(i,run=false){
  activeLab=i
  const l=L[i],values=data.answers[i]??=l.choices.map(()=>-1)
  const result=run?l.assess(values):[],win=run&&result.every(v=>v[0])
  if(win&&!data.labs.includes(i)){data.labs.push(i);save()}
  const actions=l.labels.map((t,j)=>'<label>'+esc(t)+'<select data-change="Plus.change('+j+',this.value)"><option value="-1">Choose…</option>'+l.choices[j].map((v,k)=>'<option value="'+k+'" '+(values[j]===k?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label>').join('')
  const feedback=run?'<div class="spFeedback '+(win?'':'spAttention')+'" role="status" tabindex="-1"><strong>'+(win?'✓ Lab passed':'Check the outcome')+'</strong>'+result.map(([ok,title,why])=>'<div class=spResult><b>'+(ok?'✓ ':'× ')+esc(title)+'</b>'+(ok?'':'<p>'+esc(why)+'</p>')+'</div>').join('')+(win?'<p>'+esc(l.explain)+'</p><p>'+esc(labDebrief[i])+'</p>':'')+'</div>':''
  render(l.title,'<div class=spCrumb>'+(Study.current()?'':link('‹ Security+ labs','labs'))+'<small>Simulation · '+(i+1)+'/5</small></div><p>'+esc(l.goal)+'</p>'+
   (i===3?btn('Compare log clocks · worked example',"Cinema.open('w16')",'spLink'):'')+
   (l.evidence?'<div class=spLogs>'+l.evidence.map(s=>'<div>'+esc(s)+'</div>').join('')+'</div>':'')+
   '<div class=spForm>'+actions+'</div>'+(i===2?'<div id=spMeters aria-live="polite">'+gauges(values)+'</div>':'')+'<button id=spRun class=primary '+(values.includes(-1)?'disabled':'')+' data-click="Plus.runLab()">Test my choices</button><div id=spOutcome>'+feedback+
   (win?(Study.current()?'':link('Continue learning →',U[l.unit+1]?.id||''))+btn('Reset simulation','Plus.resetLab()','spLink'):'')+'</div>'+link('Review '+esc(U[l.unit].title),U[l.unit].id),1)
  if(run){$('.spFeedback')?.focus?.({preventScroll:true});$('#spOutcome')?.scrollIntoView?.({block:'nearest'})}
 }
 function change(j,v){
  if(!L[activeLab]?.choices[j]||(+v!==-1&&!L[activeLab].choices[j][+v]))return
  const a=data.answers[activeLab];a[j]=+v;save()
  if(activeLab===2)$('#spMeters').innerHTML=gauges(a)
  $('#spRun').disabled=a.includes(-1);$('#spOutcome').innerHTML=''
 }
 function resetLab(){
  if(activeLab<0)return
  delete data.answers[activeLab];save();lab(activeLab)
 }
 function runLab(){
  if(activeLab<0||data.answers[activeLab].includes(-1))return
  lab(activeLab,true)
 }
 function practice(filter=0){
  const pool=practiceCases.filter(q=>!filter||U[q.u].d===filter-1)
  const headingText=filter?plusDomains[filter-1][0]:'Security+'
  const resume=data.run
  if(resume&&expired(resume))return submit(true)
  render(headingText,tab('practice')+(resume?hero('Saved attempt',esc(resume.title),resume.until?'Time keeps running while you are away.':'Continue from question '+Math.min(resume.rows.length,resume.at+1)+'.',link('Resume attempt →','test','primary')):
   filter?hero('Domain '+filter, pool.length+' practice cases','Work at your own pace. Review the reasoning at the end.',btn('Start practice →','Plus.start('+filter+')')):
   hero('SY0-801 · 37 minutes','Timed mini mock','37 questions across five domains. The timer continues if you leave.',btn('Start timed mock →','Plus.start(0)')))+
   Catalogue.summary(data,pool)+
   (data.last?link('Last feedback · '+data.last.score+'/'+data.last.rows.length,'results'):'')+
   (!resume&&!filter?btn('Five quick questions','Plus.start(6)','spLink'):'')+
   (!resume&&data.review.length?btn('Review missed & flagged · '+data.review.length,'Plus.start(7)','spLink'):'')+
   (!resume&&!filter?Layout.fold('Practise by domain or topic',Catalogue.browse(data,pool,true)):'')+cards()+
   '<p class=spFine>'+practiceCases.length+' original practice questions, separate from the lesson checks. The timed mix approximates the exam weights. Sets can overlap. Scores are raw counts, not a prediction of the official result.</p>',2)
 }
 // Timed mix uses the nearest feasible distribution with a held-out pool per domain.
 function start(kind,unit){
  if(data.run)return to('test')
  const pickDomain=(d,n)=>Catalogue.pick(data,practiceCases.filter(q=>U[q.u].d===d),n).map(q=>q.i)
  const ids=kind===8?practiceCases.filter(q=>q.u===unit).map(q=>q.i):kind===7?data.review.slice():kind>0&&kind<6?pickDomain(kind-1,100):plusDomains.flatMap((_,d)=>pickDomain(d,kind===6?1:[6,9,7,10,5][d]))
  if(!ids.length)return practice()
  data.run={title:kind===8?U[unit].id+' · '+U[unit].title:kind===7?'Targeted review':kind===6?'Quick five':kind?'Domain '+kind:'Timed mini mock',kind,at:0,until:kind?null:Date.now()+37*60000,rows:shuffle(ids).map(i=>({i,order:fresh(),a:null,flag:false}))}
  save();to('test')
 }
 let timer
 function stop(){clearInterval(timer);timer=null}
 const expired=r=>r.until&&r.until<=Date.now()
 function tick(){
  const r=data.run,c=$('#spClock')
  if(!r||!c)return stop()
  if(expired(r))return submit(true)
  const seconds=Math.ceil((r.until-Date.now())/1000)
  c.textContent=Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
 }
 function test(at=data.run?.at){
  const r=data.run
  if(!r)return to(data.last?'results':'practice',true)
  if(expired(r))return submit(true)
  if(!Number.isInteger(at)||at<0||at>r.rows.length)return
  r.at=at;save()
  const row=r.rows[at],q=row&&Q[row.i],total=r.rows.length
  const skip=r.rows.filter(s=>s.a===null).length
  const header='<div class=spCrumb>'+link('‹ Save & exit','practice')+'<small id=spClock>'+(r.until?'Timed':'Untimed')+'</small></div>'
  const body=row?heading('Question '+(at+1)+' of '+total,row.flag?'Flagged':'')+track(at+1,total)+'<h2>'+esc(q.q)+'</h2>'+options(q,row.order,'Plus.pick',row.a)+
    '<div class=spActions>'+(at?btn('Back','Plus.test('+(at-1)+')','spSoft'):'')+btn(row.flag?'Unflag':'Flag','Plus.flag()','spSoft')+btn(at===total-1?'Review':row.a===null?'Skip':'Next','Plus.test('+(at+1)+')')+'</div>':
    '<h2>Ready to submit?</h2><p>'+skip+' unanswered · '+r.rows.filter(s=>s.flag).length+' flagged. Tap any number to revisit it. Unanswered questions count as incorrect.</p><div class=spGrid>'+r.rows.map((s,j)=>btn((j+1)+(s.flag?' ⚑':s.a===null?' ?':' ✓'),'Plus.test('+j+')',s.flag?'spFlag':'spSoft')).join('')+'</div>'+btn('Submit answers','Plus.submit()')
  render(esc(r.title),header+body,2)
  if(r.until){timer=setInterval(tick,1000);tick()}
 }
 function modify(a){
  const r=data.run,row=r?.rows[r.at]
  if(!row)return
  if(expired(r))return submit(true)
  if(a===undefined)row.flag=!row.flag
  else if(row.order.includes(a))row.a=a
  save()
  document.querySelectorAll('.spChoice').forEach((button,i)=>{
   const selected=row.order[i]===row.a
   button.classList.toggle('spPicked',selected)
   button.setAttribute('aria-pressed',String(selected))
  })
  $('.spLine small').textContent=row.flag?'Flagged':''
  $('.spActions button:nth-last-child(2)').textContent=row.flag?'Unflag':'Flag'
  $('.spActions button:last-child').textContent=r.at===r.rows.length-1?'Review':row.a===null?'Skip':'Next'
 }
 function submit(timeout=false){
  const r=data.run
  if(!r||(!expired(r)&&r.at!==r.rows.length))return
  stop()
  const queue=new Set(data.review)
  for(const s of r.rows)if(s.a!==0||s.flag)queue.add(s.i);else queue.delete(s.i)
  for(const s of r.rows)if(s.a!==null)Catalogue.record(data,s.i)
  data.review=[...queue]
  r.score=r.rows.filter(s=>s.a===0).length;r.timeout=!!expired(r)
  if(!r.kind){
   data.best=Math.max(data.best||0,r.score)
   data.history=[r.score,...data.history]
  }
  data.last=r;data.run=null;save();to('results',true)
 }
 function report(){
  const r=data.last;if(!r)return to('practice',true)
  const misses=r.rows.filter(s=>s.a!==0||s.flag)
  const missCounts=U.map(()=>0)
  for(const s of misses)if(s.a!==0)missCounts[Q[s.i].u]++
  const focus=misses.map(s=>U[Q[s.i].u]).sort((a,b)=>missCounts[b.i]-missCounts[a.i])[0]
  const review=s=>{
   const q=Q[s.i],u=U[q.u]
   return '<details class=spReview><summary>'+(s.a===0?'✓ ':s.a===null?'Skipped · ':'Missed · ')+u.id+' '+esc(u.title)+(s.flag?' ⚑':'')+'</summary><b>'+esc(q.q)+'</b><p>Your choice · '+(s.a===null?'Skipped':esc(q.options[s.a]))+'</p><strong>Best answer · '+esc(q.options[0])+'</strong><p>'+esc(q.why)+'</p>'+link('Review lesson →',u.id)+'</details>'
  }
  const rows=plusDomains.map(([t],d)=>{
   const list=r.rows.filter(s=>U[Q[s.i].u].d===d),n=list.filter(s=>s.a===0).length
   return list.length?'<div class=spScore>'+heading(t,n+'/'+list.length)+track(n,list.length)+'</div>':''
  }).join('')
  render('Practice results',link('‹ Security+ practice','practice')+'<h2>'+(r.timeout?'Time up · ':'')+r.score+' / '+r.rows.length+' correct</h2><p>'+esc(r.title)+' · '+misses.length+' missed or flagged</p>'+rows+
    (focus?link('Revisit '+focus.id+' · '+esc(focus.title)+' →',focus.id):'')+
    (data.review.length?btn('Retry review queue · '+data.review.length,'Plus.start(7)'):'')+
    Review.entry()+heading('Answer review','Misses first')+[...misses,...r.rows.filter(s=>!misses.includes(s))].map(review).join(''),2)
 }
 function progress(){
  return Layout.fold('Security+ · '+levels()+' lessons',Catalogue.summary(data,practiceCases)+heading('Field labs',data.labs.length+' / 5')+heading('Best timed mock',data.best===null?'No attempts':data.best+' / 37')+
   (data.history.length?'<p>Recent timed scores out of 37, newest first · '+data.history.slice(0,5).join(' · ')+'</p>':'')+
   link('Open Security+ →','')+link('Practice · '+data.review.length+' to revisit','practice'))
 }
 function to(path='',replace=false){
  const hash='#secplus'+(path?'/'+path:'')
  if(location.hash!==hash)history[replace?'replaceState':'pushState'](null,'',hash)
  route(hash)
 }
 function route(hash=location.hash){
  if(!/^#secplus(?:\/|$)/.test(hash))return false
  Trail.leave();current=null;activeLab=-1;stop()
  const p=hash.split('/').slice(1).join('/'),u=U.find(u=>u.id===p)
  if(u)lesson(u.i)
  else if(p==='labs')labs()
  else if(/^lab\/[0-4]$/.test(p))lab(+p.at(-1))
  else if(/^practice\/[1-5]$/.test(p))practice(+p.at(-1))
  else if(p==='practice')practice()
  else if(p==='test')test()
  else if(p==='results')report()
  else home()
  return true
 }
 function bridge(k){
  const u=U.find(u=>u.links.includes(k))
  return u?link('Security+ '+u.id+' · '+esc(u.title)+' →',u.id):''
 }
 return {to,route,stop,tile,lab,lesson,check,change,advance,ready,steps,resetLab,runLab,start,test,pick:modify,flag:()=>modify(),submit,progress,bridge}
})()
