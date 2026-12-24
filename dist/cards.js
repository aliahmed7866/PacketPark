const Cards=(()=>{
 const book=state.flash??={record:{},pins:[],rounds:{},pairs:{},size:5}
 const names=['Network+','Akamai edge','Terraform','Security desk','Key terms','Security+','Delivery Manager','Testing & release']
 const titles=['Network+ · 25 topics','Akamai · DNS, TLS & caching','Terraform · Associate 004','Security · Incident decisions','Glossary · Explain a term','Security+ · 27 objectives','Delivery Manager · Shop rollout','Testing & release · Review changes']
 const repairs={10:'Which UDP port does NTP normally use on a time server?',19:'Which is the private IPv4 example among 172.30.4.1, 172.32.4.1 and 169.254.4.1?',25:'Which installed route wins for 10.1.2.3 when 10.0.0.0/8 and 10.1.2.0/24 both match?'}
 const tickets=[3,6,6,5,6,4,0,2,7,8]
 const checks=[
  [13,'In the shop lab, where would you look to see what the browser sent and what the shop returned?','Find the matching request and response in HTTP history.','Use the hostname, path and time to find the right exchange. A single page can load dozens of files.'],
  [13,'Why change only one thing when comparing two simulated requests?','So you can tell which change might explain the difference.','Keep the original as a baseline. If the response varies even on a repeat, investigate that variation first.'],
  [13,'A fictional shop returns 200, but the page says the basket is unavailable. Did checkout work?','The page loaded, but the business task failed.','Check the response content and the expected basket state as well as the status code.'],
  [14,'A new shop rule should keep images for five minutes. What would you compare?','Compare the same image before and after the change, including its lifetime and cache behaviour.','Five minutes is 300 seconds. Check repeat requests under the same conditions and confirm which version served them.'],
  [14,'The public image test passes. What else could a broad cache rule affect?','Check that private pages such as receipts stay out of the shared cache.','Include an example the rule must leave alone. A working image cannot prove that customer information stays private.'],
  [14,'A check fails on both the old and new versions. Can you blame the new version?','You need more evidence.','Check the test setup and the old behaviour. A pre-existing fault can still be serious enough to stop a release.'],
  [15,'An AI report claims that the demo leaked data but includes no supporting response. How should you label it?','Unverified. Ask for evidence before treating it as confirmed.','A convincing description alone cannot show who saw what. Compare the expected and observed behaviour in the simulation.'],
  [15,'An AI summary disagrees with the original lab event. What should you check first?','Match the event identifier and inspect the original record.','A summary can merge separate events. Check the time, source and context before deciding what happened.'],
  [15,'An AI tool gives a finding a high confidence score. Does that tell you how bad the impact is?','No. Check what could be affected and how seriously.','Confidence describes certainty about a claim. Impact depends on the possible harm to people, data and services.'],
  [16,'Before releasing the shop, how can you tell which version passed testing?','Record the tested version identifiers and compare them with the proposed release.','A label like latest can point to a different build later. A changed candidate needs another check.'],
  [16,'When should the team agree how to stop a rollout?','Before starting, agree on a measurable stop condition and who will act.','For example, decide what checkout error rate over what time window would trigger a pause.'],
  [16,'The previous version is active again. How do you know the rollback worked for shoppers?','Repeat the affected journey and check whether errors have returned to normal.','The deployment record confirms a version change. A successful checkout and healthy service signals help confirm recovery.']
 ]
 const all=[
  ...bank.map(q=>({id:'n'+q.key,d:0,label:'Network+ '+lessons[q.i].id,ask:repairs[q.key]||q.ask,a:q.a[0],why:q.why,go:'lesson('+q.i+')',lesson:q.i})),
  ...tfChecks.map(q=>({id:'t'+q.i,d:2,chapter:q.d,label:'Terraform '+q.id,ask:q.q,a:q.choices[0],why:q.why,go:'workshop(0,'+q.d+')'})),
  ...fieldCards.map(([ask,a,why,j],i)=>({id:'f'+i,d:tickets[i-12]!=null?6:i<24?1:3,label:tickets[i-12]!=null?'Delivery Manager':i<24?'Akamai':'Security',ask,a,why,go:i>=24?'deskGo('+j+')':i>=12&&i<=21?'releaseDM('+tickets[i-12]+')':'edge('+j+')'})),
  ...checks.map(([workshop,ask,a,why],i)=>({id:'v'+i,d:7,label:'Testing & release',ask,a,why,go:"Study.start('testing','b"+workshop+"')"})),
  ...plusUnits.map(u=>({id:'p'+u.i,d:5,label:'Security+ '+u.id,ask:u.ask,a:u.answer,why:u.depths[0],go:"Plus.to('"+u.id+"')"})),
  ...lex.map(([term,...defs],i)=>({id:'w'+i,d:4,label:'Explain it',ask:'What does “'+term+'” mean here?',a:defs[0],defs,why:defs[1]}))
 ]
 const index=Object.fromEntries(all.map(v=>[v.id,v]))
 const today=()=>{let d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
 const dateLabel=n=>new Date(n*86400000).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
 const known=id=>!!book.record[id]?.known
 const due=id=>book.record[id]?.due<=today()
 const weak=id=>id[0]==='p'?!!(state.plus?.needs.includes(+id.slice(1))||state.plus?.review.some(q=>plusBank[q]?.u===+id.slice(1))):id[0]==='n'?state.miss.includes(+id.slice(1)):id[0]==='t'&&learn.review.includes(+id.slice(1))
 const countDue=()=>all.filter(c=>due(c.id)).length
 const earned=()=>Object.values(book.record).filter(x=>x.known).length
 const xp=()=>earned()*5+Object.keys(book.pairs).length*2
 const daily=()=>Object.values(book.record).filter(v=>v.last===today()).length
 const stamps=()=>[
  ['First flip',0,earned(),1],['Packet scout',1,earned(),15],['Day trip',5,book.trailWon?5:daily(),5],['Sharp eye',4,Object.keys(book.pairs).length,8],['Full circuit',3,new Set(all.filter(c=>known(c.id)).map(c=>c.d)).size,5],['Star keeper',6,Object.values(book.record).filter(v=>v.level>=2).length,10]]
 function badgeIcon(){
  return pixel(book.wear??6,23)
 }
 function wear(i){
  if(i==null)delete book.wear
  else if(stamps().some(([,id,n,m])=>id===i&&n>=m))book.wear=i
  save()
  $('.chip').innerHTML=badgeIcon()+' '+parkXP()+' XP'
  document.querySelectorAll('.fcAlbum button').forEach(el=>el.setAttribute('aria-pressed',Number(el.dataset.id)===book.wear))
 }
 const spriteArt=(i=0,n=44)=>'<span class="fcBuddy" aria-hidden="true">'+pixel(i,n)+'</span>'
 const fan='<svg class="fcFan" aria-hidden="true" viewBox="0 0 80 70"><g stroke="#182748" stroke-width="3.2"><rect x="9" y="12" width="39" height="49" rx="7" fill="#80dfcf" transform="rotate(-15 28 36)"/><rect x="24" y="9" width="39" height="50" rx="7" fill="#fff" transform="rotate(10 43 34)"/><path fill="#ffcf49" stroke-linejoin="round" d="M45 18l3 10 11 3-9 6v11l-9-7-10 3 5-10-6-9 11 2Z"/></g></svg>'
 function entry(){
  let n=countDue(),resume=Object.keys(book.rounds).length
  return btn(fan+'<span class=grow><strong>Flashcards & games</strong><small>'+(resume?'Resume a round · ':n?n+' due · ':'')+Math.min(5,daily())+'/5 today · '+all.length+' cards</small></span>'+icon(4),'Cards.open()','row fcEntry')
 }
 function open(){
  if(location.hash!=='#cards')history.pushState(null,'','#cards')
  typed='';hub()
 }
 function nav(h,b){page(2,h,'<div class=fc>'+b+'</div>')}
 const badge=(n,t)=>'<span class=fcBadge>'+n+' '+t+'</span>'
 function trail(n,total){
  let k=Math.min(n,total)
  return '<div class=fcTrail aria-hidden=true><div class=fcWorld><i style="width:'+100*k/total+'%"></i>'+Array.from({length:total+1},(_,j)=>'<b class="'+(j<=k?'lit':'')+'" style="left:'+100*j/total+'%"></b>').join('')+'<div class=fcWalker style="left:'+100*k/total+'%;--step:'+100/total+'%">'+spriteArt(k===total?6:0,46)+'</div></div></div>'
 }
 function hub(){
  if(typeof Trail!=='undefined')Trail.leave()
  let dueN=countDue(),todayN=daily(),miss=all.filter(c=>weak(c.id)).length
  let resume=Object.entries(book.rounds).map(([key,r])=>btn('Resume · '+htmlSafe(r.title)+' ('+r.at+'/'+r.ids.length+') →',"Cards.resume('"+key+"')",'fcResume')).join('')
  let hero='<div class="fcSky"><div class=fcKicker>Daily trail · '+Math.min(todayN,5)+' / 5</div><h2>'+(todayN>=5?'Trail complete!':'Take five with Pip')+'</h2><p>'+(dueN?dueN+' ready to revisit. ':'')+(todayN>=5?'Come back tomorrow or explore another deck.':'Recall five different cards today. Give each one a go before you flip it.')+'</p>'+trail(todayN,5)+btn(book.rounds.mix?'Continue daily mix →':'Play daily mix →',"Cards.start('mix')")+'</div>'
  let game=btn(spriteArt(5,46)+'<span class=grow><strong>Which switch?</strong><small>Pick between two lookalikes · 6 turns</small></span>'+icon(4),'Cards.play()','row fcGame')
  let quick=[['due','Due',dueN],['miss','Quiz misses',miss],['saved','Saved',book.pins.length]].map(([k,t,n])=>'<button '+(k==='saved'?'id=fcSaved ':'')+(n||book.rounds[k]?'':'disabled')+' onclick="Cards.start(\''+k+'\')">'+n+' '+t+'</button>').join('')
  let decks=titles.map((t,i)=>{let a=all.filter(c=>c.d===i),n=a.filter(c=>known(c.id)).length,d=a.filter(c=>due(c.id)).length
    return row([1,0,2,4,3,5,6,2][i],t,n+' / '+a.length+' recalled'+(d?' · '+d+' due':''),"Cards.start('d"+i+"')",'<span class=fcMini>'+track(n,a.length)+'</span>')}).join('')
  let stickers=stamps().map(([name,id,n,max])=>'<button data-id="'+id+'" class="'+(n>=max?'won':'')+'" '+(n>=max?'':'disabled')+' aria-pressed="'+(book.wear===id)+'" onclick="Cards.wear('+id+')">'+pixel(id,40)+'<strong>'+name+'</strong><small>'+Math.min(n,max)+' / '+max+'</small></button>').join('')
  let size=[5,10,15].map(n=>'<button aria-pressed="'+(book.size===n)+'" onclick="Cards.size('+n+',this)">'+n+'</button>').join('')
  nav('Flashcards',back('Practice','practice()')+resume+hero+game+'<div class=fcHeading><h2>Choose a deck</h2><small>'+earned()+' / '+all.length+' recalled</small></div><div class=fcTools>'+quick+'</div><div class=fcSize><small>New deck round · up to</small>'+size+'<small>cards</small></div>'+decks+
    '<div class=fcHeading><h2>Sticker book</h2><small>'+stamps().filter(a=>a[2]>=a[3]).length+' / 6</small></div><small>Tap an earned sticker to wear it beside your XP.</small><div class=fcAlbum>'+stickers+'</div><button class=fcLink onclick="Cards.wear()">Use default star</button>'+
    '<details class="card briefing"><summary>How to play and earn stickers</summary><p>Try to say the answer before revealing it. Compare meaning, not exact wording. Use Again for a miss. It returns once in this round and comes back tomorrow. Almost also returns tomorrow. Got it schedules a review after 1, 3, 7, 14 then 30 days as you recall it on due dates. Early practice never pushes a review later.</p><p>The daily mix prioritises due cards and missed Network+ and Terraform study questions. Quiz misses clear when you answer in the original quiz. Your cards and rounds sync with your profile.</p><p>Earn 5 XP on the first Got it for each card and 2 XP per unique game prompt answered correctly. First flip and Packet scout reward 1 and 15 recalled cards. Day trip celebrates five distinct cards today. Sharp eye needs eight unique game prompts correct. Full circuit takes one recall in each deck. Star keeper needs ten cards at the second review level or higher.</p><p>These intervals are a training choice. See the <a href="https://ies.ed.gov/ncee/wwc/PracticeGuide/1" target=_blank rel=noopener>learning practice guide</a> and <a href="https://pubmed.ncbi.nlm.nih.gov/31556629/" target=_blank rel=noopener>research on contrasting examples</a>.</p></details>')
 }
 function size(n,el){book.size=n;save();el.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===el))}
 let key,typed='',game
 function select(k){
  if(k==='daily'){
   const focus=Trail.topics(),pool=all.filter(c=>book.record[c.id]?.last!==today())
   const course=typeof Study!=='undefined'&&Study.focus()
   const priority=c=>due(c.id)?0:weak(c.id)?1:focus.includes(c.id)?2:course?c.d===course.deck?3:4:c.d===0&&c.lesson<2?3:4
   const route=course?.steps?new Set(course.list.flatMap(Trail.decks)):null
   const rank=c=>Math.min(priority(c),route?.has(c.id)?3:4)
   return shuffle(pool).sort((a,b)=>rank(a)-rank(b)).slice(0,Math.max(0,5-daily())).map(c=>c.id)
  }
  const route=k.startsWith('route-')&&Study.paths.find(c=>k==='route-'+c.id)
  const related=route?new Set(route.list.flatMap(Trail.decks)):null
  let pool=all.filter(c=>related?.has(c.id)||k==='mix'||(k==='due'&&due(c.id))||(k==='miss'&&weak(c.id))||(k==='saved'&&book.pins.includes(c.id))||k==='d'+c.d||k==='l'+c.lesson||k==='t'+c.chapter)
  let rank=c=>due(c.id)?0:weak(c.id)&&!book.record[c.id]?1:!book.record[c.id]?2:book.record[c.id].last===today()?4:3
  let list=shuffle(pool).sort((a,b)=>rank(a)-rank(b)||(book.record[a.id]?.due||0)-(book.record[b.id]?.due||0))
  if(route){
   // Cover distinct stops before repeating one, keeping overdue and missed cards early.
   const groups=route.list.map(Trail.decks),seen=new Set(),first=[]
   for(const card of list){
    if(!groups.some((g,i)=>!seen.has(i)&&g.includes(card.id)))continue
    groups.forEach((g,i)=>{if(g.includes(card.id))seen.add(i)})
    first.push(card)
   }
   list=first.concat(list.filter(c=>!first.includes(c)))
  }
  if(k==='mix'){
   let picked=[]
   for(let c of list)if(rank(c)<2||rank(c)<4&&!picked.some(x=>x.d===c.d))picked.push(c)
   list=[...picked,...list.filter(c=>!picked.includes(c))]
   if(!Object.keys(book.record).length&&!list.some(c=>weak(c.id)))list=[index.f0,...list.filter(c=>c.id!=='f0'&&c.d!==1),...list.filter(c=>c.id!=='f0'&&c.d===1)]
  }
  return list.slice(0,k==='mix'?5:book.size).map(c=>c.id)
 }
 function start(k){
  if(k!=='daily'&&typeof Trail!=='undefined')Trail.leave()
  if(location.hash!=='#cards')history.pushState(null,'','#cards')
  if(k==='daily'&&book.rounds[k]?.date!==today())delete book.rounds[k]
  if(!book.rounds[k]){
   let ids=select(k);if(!ids.length)return hub()
   const route=k.startsWith('route-')&&Study.paths.find(c=>k==='route-'+c.id)
   let title=route?route.title:({daily:'Daily review',mix:'Daily mix',saved:'Saved cards',miss:'Quiz misses',due:'Due now'})[k]||(k[0]==='l'?'Objective '+lessons[+k.slice(1)].id:k[0]==='t'?'Terraform '+(+k.slice(1)+1):names[+k.slice(1)])
   book.rounds[k]={ids,title,date:today(),at:0,first:ids.length,firstPass:0,points:0,retry:[],flip:false}
   save()
  }
  resume(k)
 }
 function resume(k){if(k==='daily'&&book.rounds[k]?.date!==today())return start(k);key=k;typed='';paint()}
 function paint(){
  let r=book.rounds[key];if(!r)return hub()
  let id=r.ids[r.at],c=index[id],pinned=book.pins.includes(id)
  let top='<div class=fcHeading>'+back('Decks','Cards.open()')+'<small>'+htmlSafe(r.title)+' · '+(r.at+1)+' / '+r.ids.length+'</small></div>'
  let status=r.retry.includes(id)?'Try it again':due(id)?'Review':weak(id)?'Quiz miss':book.record[id]?'Practice':'New'
  let front='<div class=fcHeading><div class=fcKicker>'+c.label+' · '+status+'</div><button id=fcPin aria-pressed="'+pinned+'" onclick="Cards.pin()">'+(pinned?'★ Saved':'☆ Save')+'</button></div><h2>'+(typeof Coach==='undefined'?htmlSafe(c.ask):Coach.ask(c.id,c.ask))+'</h2>'
  let answer=c.defs?'<p class=fcDefinition>'+dText(...c.defs)+'</p>':'<h3>'+htmlSafe(c.a)+'</h3><p>'+(typeof Coach==='undefined'?htmlSafe(c.why):Coach.why(c.id,c.why))+'</p>'
  let question='<p>'+dText('Say your answer out loud or try typing below.','Recall the answer, then explain your reasoning.','State your answer and the evidence or assumption behind it.')+'</p><input id=fcNote aria-label="Optional practice answer" maxlength=240 autocomplete=off placeholder="Optional · type your guess" onkeydown="if(event.key===\'Enter\'&&!event.isComposing)Cards.flip()">'+btn('Flip card ↻','Cards.flip()')
  let reverse=(typed?'<p class=fcTyped>Your guess · '+htmlSafe(typed)+'</p>':'')+'<div class=fcAnswer>'+answer+'</div>'+ (c.go?btn('Explore the lesson ↗',c.go,'fcLink'):'')+'<p>How did you do? Grade yourself on meaning.</p><div class=fcGrade>'+['Again','Almost','Got it'].map((s,i)=>btn(s+'<small>'+when(id,i)+'</small>','Cards.grade('+i+')','fcG'+i)).join('')+'</div>'
  nav('Flashcards',top+trail(r.at,r.ids.length)+'<div class="fcFace tone'+c.d+(r.flip?' flipped':'')+'">'+front+(r.flip?reverse:question)+'</div><div class=fcWhisper>'+spriteArt(0,36)+'<span>'+(r.flip?'Teach it back. What would change your answer?':'No timer. Your guess stays on this screen. You check it yourself.')+'</span></div>')
 }
 function pin(){
  let r=book.rounds[key]
  togglePin(r.ids[r.at],$('#fcPin'))
 }
 function togglePin(id,el){
  let flag=book.pins.includes(id)
  book.pins=flag?book.pins.filter(n=>n!==id):book.pins.concat(id)
  el.textContent=flag?'☆ Save':'★ Saved';el.setAttribute('aria-pressed',!flag);save()
  if($('#fcPin')&&book.rounds[key]?.ids[book.rounds[key].at]===id){
   $('#fcPin').textContent=el.textContent;$('#fcPin').setAttribute('aria-pressed',!flag)
  }
  const saved=$('#fcSaved')
  if(saved){saved.textContent=book.pins.length+' Saved';saved.disabled=!book.pins.length&&!book.rounds.saved}
 }
 function glossaryButton(term){
  let id='w'+lex.indexOf(term),pinned=book.pins.includes(id)
  return '<button class=fcWord aria-label="Save '+htmlSafe(term[0])+' to flashcards" aria-pressed="'+pinned+'" onclick="Cards.togglePin(\''+id+'\',this)">'+(pinned?'★ Saved':'☆ Save')+'</button>'
 }
 function flip(){
  let r=book.rounds[key];if(!r||r.flip)return
  typed=$('#fcNote').value.trim();r.flip=true;save();paint()
  $('.fcAnswer, .fcDefinition').setAttribute('tabindex','-1');$('.fcAnswer, .fcDefinition').focus({preventScroll:true})
 }
 function schedule(id,g){
  let prev=book.record[id],level=g===2?Math.min(5,(prev?.level||0)+1):0,next=today()+[1,1,3,7,14,30][level]
  if(g===2&&prev?.due>today()){level=Math.max(1,prev.level);next=prev.due}
  return {level,due:next,last:today(),known:g===2||known(id)}
 }
 function when(id,g){
  if(!g)return book.rounds[key].retry.includes(id)?'Tomorrow':'Retry'
  let n=schedule(id,g).due-today()
  return n===1?'Tomorrow':n+' days'
 }
 function grade(g){
  let r=book.rounds[key];if(!r?.flip)return
  let id=r.ids[r.at]
  if(g===2&&!known(id))r.points+=5
  if(g===2&&!r.retry.includes(id))r.firstPass++
  if(g===0&&!r.retry.includes(id)){r.retry.push(id);r.ids.splice(Math.min(r.at+3,r.ids.length),0,id)}
  book.record[id]=schedule(id,g);if(daily()>=5)book.trailWon=true;typed='';r.flip=false;r.at++
  if(r.at===r.ids.length){
   delete book.rounds[key];save()
   let n=Math.min(...r.ids.map(id=>book.record[id].due))
   let review=[...new Set(r.ids)].filter(id=>book.record[id].level===0)
   nav('Round complete',celebrate(r.firstPass+' / '+r.first+' recalled first try',r.points,'Next review in this set · '+dateLabel(n))+
    (review.length?'<h3>Revisit tomorrow</h3>'+review.map(id=>'<details class="card briefing"><summary>'+htmlSafe(index[id].ask)+'</summary><p>'+htmlSafe(index[id].a)+'</p></details>').join(''):'')+
    (key.startsWith('route-')?btn('Return to scenario →',"Study.open('"+Study.paths.find(c=>key==='route-'+c.id).id+"')",'spLink'):'')+
    '<div class=fcActions>'+btn('Back to decks','Cards.open()')+btn('Play Which switch?','Cards.play()','active')+'</div>')
  }else{save();paint()}
 }
 function celebrate(title,points,sub){
  const rewards=stamps().filter(([,id,n,m])=>n>=m&&!(book.awarded||[]).includes(id))
  if(rewards.length){
   book.awarded=(book.awarded||[]).concat(rewards.map(r=>r[1]))
   save()
  }
  const unlocked=rewards.map(([name,id])=>'<div class="fcUnlock">'+pixel(id,30)+' New sticker · '+name+'</div>').join('')
  return '<div class="fcSky fcWin"><div class=fcBurst aria-hidden=true>'+Array.from({length:14},(_,i)=>'<i style="left:'+(4+i*7)+'%;background:'+colors[i%7]+';animation-delay:'+(i%4)*.08+'s"></i>').join('')+'</div>'+spriteArt(6,76)+'<div class=fcKicker>+'+points+' XP</div><h2>'+title+'</h2><p>'+sub+'</p>'+unlocked+'</div>'}
 function play(){
  if(location.hash!=='#switch')history.pushState(null,'','#switch')
  const played=i=>[0,1,2,3].filter(j=>book.pairs[i+'-'+j]).length
  const ids=shuffle(contrastPairs.map((_,i)=>i)).sort((a,b)=>played(a)-played(b)).slice(0,3)
  const turns=ids.map(i=>shuffle([0,2].map(n=>{
    const [a,b]=shuffle([n,n+1])
    return [i,book.pairs[i+'-'+a]&&!book.pairs[i+'-'+b]?b:a]
  })))
  const first=shuffle(turns.map(x=>x[0])),second=shuffle(turns.map(x=>x[1]))
  if(first[2][0]===second[0][0])second.push(second.shift())
  game={ids:first.concat(second),at:0,hit:0,points:0,wrong:[],chain:0}
  drawGame()
 }
 function drawGame(){
  let g=game
  if(g.at===6){
   nav('Game complete',celebrate(g.hit+' / 6 routed correctly',g.points,g.hit===6?'Perfect circuit!':'Try explaining the difference in your own words.')+g.wrong.map(([a,b])=>'<div class="card briefing"><b>'+contrastPairs[a][b+3]+'</b><p>'+contrastPairs[a][Math.floor(b/2)]+' · '+contrastPairs[a][2]+'</p></div>').join('')+'<div class=fcActions>'+btn('Play again','Cards.play()')+btn('All decks','Cards.open()','active')+'</div>');return
  }
  let [a,b]=g.ids[g.at],p=contrastPairs[a];g.lock=false
  nav('Which switch?',back('Flashcards','Cards.open()')+'<div class="fcHeading"><b>Turn '+(g.at+1)+' / 6</b>'+badge(g.hit,'correct')+'</div>'+trail(g.at,6)+'<div class="fcFace tone1"><div class=fcKicker>Route Pip to the right answer</div><h2>'+p[b+3]+'</h2><div class=fcFork>'+spriteArt(0,48)+'</div><div class=fcSwitch>'+shuffle([0,1]).map(n=>btn(p[n],'Cards.choose('+n+',this)','fcPick')).join('')+'</div><div id=fcExplain role=status></div></div><small>Six turns · 2 XP per new correct prompt · no timer</small>')
 }
 function choose(n,b){
  if(game.lock)return;game.lock=true
  let [i,j]=game.ids[game.at],p=contrastPairs[i],a=Math.floor(j/2),hit=n===a,id=i+'-'+j
  const fresh=hit&&!book.pairs[id]
  game.chain=hit?game.chain+1:0
  if(hit){game.hit++;if(!book.pairs[id]){game.points+=2;book.pairs[id]=true;save()}}
  else game.wrong.push([i,j])
  document.querySelectorAll('.fcSwitch button').forEach(el=>{el.disabled=true;if(el.textContent===p[a])el.classList.add('right');else if(el===b)el.classList.add('oops')})
  $('.fcFork').classList.add($('.fcSwitch button:first-child').textContent===p[a]?'goLeft':'goRight')
  $('.chip').innerHTML=badgeIcon()+' '+parkXP()+' XP'
  $('#fcExplain').innerHTML='<div class=fcAnswer><b>'+(hit?'Correct! ':'Answer · ')+p[a]+(fresh?' · +2 XP':'')+(game.chain>1?' · '+game.chain+' in a row':'')+'</b><p>'+p[2]+'</p></div>'+btn(game.at===5?'See score':'Next turn →','Cards.next()')
  $('.fcBadge').textContent=game.hit+' correct';$('#fcExplain').scrollIntoView({block:'nearest'})
 }
 function next(){if(game.lock){game.at++;drawGame()}}
 function practiceIds(key){
  if(key.startsWith('d'))return tickets.flatMap((t,i)=>'d'+t===key?['f'+(12+i)]:[])
  if(key.startsWith('b'))return checks.flatMap(([n],i)=>'b'+n===key?['v'+i]:[])
  return []
 }
 return {practiceIds,togglePin,glossaryButton,wear,badgeIcon,open,hub,start,resume,grade,flip,pin,entry,play,choose,next,size,xp}
})()
