// The same five destinations are used in the sidebar and on the phone.
const Layout=(()=>{
 const sections=[
  ['Today','',9,()=>home()],
  ['Courses','#chapters',0,()=>Trail.show(1)],
  ['Labs','#labs',1,()=>list()],
  ['Practice','#practice',2,()=>practice()],
  ['Progress','#progress',3,()=>stats()]
 ]
 paths[6]='M12 2 2 7l10 5 10-5-10-5M2 12l10 5 10-5M2 17l10 5 10-5'
 paths[7]='M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18'
 paths[8]='M12 2l9 4v6q-1 6-9 10-8-4-9-10V6Z M8 12l3 3 5-6'
 paths[9]='M3 11 12 3l9 8v10h-6v-7H9v7H3z'
 function go(i){
  const [,hash,,draw]=sections[i]
  if(location.hash!==hash)history.pushState(null,'',location.pathname+(location.search||'')+hash)
  Trail.leave();draw()
 }
 function route(){
  const i=sections.findIndex(s=>s[1]===location.hash)
  if(i<0)return false
  sections[i][3]();return true
 }
 function render(n,h,body,section){
  const root=section!=null
  const place=root?section:Study.current()?1:Trail.isGuided()?Trail.isReview()?3:1:
   body.startsWith('<div class="voyage">')||body.startsWith('<div class=rescue>')?3:n===0?1:n===2||h===courses[7][0]?3:n===3?4:2
  const hash=root?(section===1&&location.hash==='#routes'?'#routes':sections[section][1]):null
  if(root&&location.hash!==hash)history.replaceState(null,'',location.pathname+(location.search||'')+hash)
  if(!root&&['#labs','#progress','#practice'].includes(location.hash))history.replaceState(null,'',location.pathname+(location.search||''))
  $('nav').innerHTML=sections.map(([label,,glyph],i)=>'<button '+(i===place?'class=active aria-current=page ':'')+'onclick="Layout.go('+i+')">'+icon(glyph)+'<span>'+label+'</span></button>').join('')
  main.className=root?'hub hub'+section:'activity'
  const tools=root||['Review queue','Review complete','Simulator arcade'].includes(h)||body.startsWith('<section class=coursePage')||body.startsWith('<section class="sp spPanel')||['Stamp Trail','Read the clues','Case results','Application test','Can you apply it?','Test review','Exam room','Round complete'].includes(h)||body.includes('id=timer>')?'':readingTools()
  return '<header><h1>'+h+'</h1><button class="chip push" title="See progress" onclick="Layout.go(4)">'+Cards.badgeIcon()+' '+parkXP()+' XP</button></header>'+tools
 }
 function readingTools(){
  return '<div class="reading tools"><select aria-label="Explanation style" onchange="chooseDepth(+this.value)">'+levelNames.map((t,i)=>'<option value="'+i+'" '+(state.depth===i?'selected':'')+'>'+t+'</option>').join('')+'</select>'+btn(icon(0)+'Glossary','showWords()','openWords')+'</div>'
 }
 function fold(title,content,open=false){
  return '<details class=groupBox'+(open?' open':'')+'><summary>'+title+icon(4)+'</summary><div>'+content+'</div></details>'
 }
 function tileLink(i,label,description,action){
  return btn('<span class=miniArt>'+islandArt(i,false)+'</span><span class=grow><strong>'+label+'</strong><small>'+description+'</small></span>'+icon(4),action,'tileLink')
 }
 function quickSearch(){
  return '<div class=finder><input type=search autocomplete=off placeholder="Search topics, labs and scenarios" aria-label="Find a topic" oninput="Layout.find(this.value)"><div id=matches aria-live=polite></div></div>'
 }
 function find(text,all=false){
  const s=text.toLowerCase().trim(),box=$('#matches')
  if(!s){box.innerHTML='';return}
  const extra=plusUnits.map(u=>({l:{title:u.title,plus:u.id,key:'p'+u.i},rank:u.title.toLowerCase().includes(s)||s===u.id?1:('security+ sy0-801 '+plusDomains[u.d][0]+' '+u.depths.join(' ')+' '+u.ask+' '+plusTerms[u.id].flat().join(' ')).toLowerCase().includes(s)?3:0}))
  const labs=plusLabs.map((lab,i)=>({l:{title:lab.title,key:'x'+i,kind:'Field lab'},rank:lab.title.toLowerCase().includes(s)?1:lab.goal.toLowerCase().includes(s)?3:0}))
  const routes=Study.all.map(c=>({l:{title:c.title,kind:c.steps?'Work scenario':'Course',course:c.id},rank:(c.title+' '+c.tag).toLowerCase().includes(s)?1:c.goal.toLowerCase().includes(s)?3:0}))
  const tools=[
   ...Sims.search(),
   ['Two clocks, one shop','Interactive lab','Clocks.open()','dns ttl edge caching cache refresh purge'],
   ['Review queue','Practice','Review.open()','missed skipped flagged mistakes retry'],
   ['Flashcards','Practice','Cards.open()','recall decks'],
   ['Animated lessons','Watch and listen','Cinema.collection()','films narration animation'],
   ['Network+ exam room','Practice','examHub()','mock test timed'],
   ['Security+ practice','Practice',"Plus.to('practice')",'mock test timed'],
   ['Terraform Associate test','Practice','workshop(7)','mock exam timed']
  ].map(([title,kind,action,tags])=>({l:{title,kind,action},rank:title.toLowerCase().includes(s)?1:tags.includes(s)?2:0}))
  const matches=Trail.levels.map(l=>{
   const a=l.title.toLowerCase(),b=(Study.owner(l.key).title+' '+l.kind+' '+l.chapter.title+' '+l.goal).toLowerCase()
   const related=l.key[0]==='n'?JSON.stringify(lessons[+l.key.slice(1)]):JSON.stringify(examples[l.key])
   const rank=a.startsWith(s)?1:a.includes(s)?2:b.includes(s)?3:related?.toLowerCase().includes(s)?4:cluePairs[l.key]?.some(t=>t.toLowerCase().includes(s))?5:Object.values(StampBook.cards).some(c=>c.level===l&&[c.id,c.why,c.q,...c.options].some(t=>t.toLowerCase().includes(s)))?6:0
   return {l,rank}
  }).concat(Walks.find(s),extra,labs,routes,tools).filter(v=>v.rank).sort((a,b)=>a.rank-b.rank)
  box.innerHTML=matches.length?'<small>'+matches.length+' match'+(matches.length===1?'':'es')+(matches.length>8&&!all?' · Showing the first 8':'')+'</small>'+matches.slice(0,all?matches.length:8).map(({l})=>l.course||l.action?btn('<span class=grow>'+htmlSafe(l.title)+'<small>'+l.kind+'</small></span>'+icon(4),l.action||"Study.open('"+l.course+"')",'found'):btn('<span class=grow>'+htmlSafe(l.title)+'<small>'+htmlSafe(Study.owner(l.key).title)+' · '+(l.plus||l.kind)+'</small></span>'+icon(4),"Study.start('"+Study.owner(l.key).id+"','"+l.key+"')",'found')).join('')+(matches.length>8&&!all?btn('Show all '+matches.length+' results',"Layout.find(document.querySelector('.finder input').value,true)",'ccNext'):''):'<p>No levels found. Try a shorter name.</p>'
 }
 function labHub(){
  const sims=labs.map((t,i)=>row([0,1,2,3,1,2,4,2,5,3][i],t,(state.labs.includes(i)?'✓ Passed · ':'')+descs[i],'lab('+i+')')).join('')
  return Sims.entry()+'<div class=tileGrid>'+tileLink(3,'Akamai edge','DNS, certificates and caching','edge()')+
   tileLink(4,'Terraform','CLI, modules, state and HCP Terraform',"Study.open('terraform')")+
   tileLink(5,'Delivery Manager','Build a shop in nine Terraform tickets','releaseDM()')+
   tileLink(6,'Testing & release','HTTP, regression tests and AI review',"Study.open('testing')")+
   tileLink(2,'Security desk',cleared()+' of '+incidents.length+' cases solved','deskGo()')+
   tileLink(1,'Free play','Packet Express, games and mysteries','Trail.show(2)')+'</div>'+
   Plus.tile('labs')+row(3,'Automation lab','All workshops and the version sandbox','studio()')+fold('Network+ labs · '+state.labs.length+'/'+labs.length,sims)
 }
 function quickSet(){
  const c=Study.focus()
  if(c?.id==='security')return tileLink(2,'Security+ quick five',state.plus.run?'Resume your saved attempt':'One question per domain','Plus.start(6)')
  if(c?.id==='terraform'||c?.id==='delivery')return tileLink(4,'Terraform quick five',learn.trial?'Open your timed test':'Five topic checks with feedback',learn.trial?'workshop(7)':'workshop(7);tfStart(-5)')
  if(c&&!c.steps&&c.id!=='network')return tileLink(c.art,htmlSafe(c.title),'Review flashcards',"Cards.start('d"+c.deck+"')")
  if(c?.steps)return tileLink(c.art,'Scenario flashcards',htmlSafe(c.title),"Cards.start('route-"+c.id+"')")
  return tileLink(0,'Network+ quiz','10 questions with feedback','quiz(shuffle(bank).slice(0,10))')
 }
 function practiceHub(){
  const d=new Date(),today=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
  const due=Object.values(state.flash.record).filter(x=>x.due<=today).length
  const retries=Review.entry(true)
  const tests=state.checkpoints
  const status=tests.run?'Resume your saved test':tests.pending.length?tests.pending.length+' questions to revisit':'Network+ and Terraform scenarios'
  const resume=(q,name,action)=>q?row(6,'Continue '+name,q.at===q.ids.length?'See your results':q.at+' of '+q.ids.length+' answered',action):''
  const rounds=resume(state.quick,'Network+ quiz','resumeQuick()')+resume(state.build?.practice,'Terraform practice','tfResumeRound()')
  return '<h2 class=groupTitle>Quick practice</h2>'+rounds+retries+'<div class=tileGrid>'+
   tileLink(1,'Flashcards',Object.keys(state.flash.rounds).length?'Resume a round':due?due+' due for review':'Review a deck or play a game','Cards.open()')+
   quickSet()+'</div>'+
   btn('<span class="spMark spMark1">'+icon(6)+'</span><span><strong>Network+ exam room</strong><small>'+(examState.active?'Resume your session':scenarios.length+' cases · '+tickets.length+' tickets and timed practice')+'</small></span>'+icon(4),'examHub()','spTile')+
   Plus.tile('test')+btn('<span class="spMark spMark3">'+icon(3)+'</span><span><strong>Terraform Associate</strong><small>'+(learn.trial?'Resume your timed test':'37 questions · timed test and topic review')+'</small></span>'+icon(4),'workshop(7)','spTile')+
   fold('More exam practice',
   row(6,'Can you apply it?',status,'Checkpoint.open()'))+
   fold('Quick sets & Network+ domains',
    row(0,'Network+ · 10 questions','With explanations','quiz(shuffle(bank).slice(0,10))')+
    row(2,'Security+ · 5 questions',state.plus.run?'Resume saved attempt':'One per domain','Plus.start(6)')+
    row(4,'Terraform · 5 questions',learn.trial?'Open your timed test':'With explanations',learn.trial?'workshop(7)':'workshop(7);tfStart(-5)')+
    (state.miss.length?row(5,'Retry missed Network+ questions',state.miss.length+' to revisit','quiz(shuffle(state.miss.map(k=>bank[k])))'):'')+
    domains.map((t,i)=>row(i+1,t,group(i).length*3+' questions','quiz(shuffle(group('+i+').flatMap(l=>l.qs)))')).join(''))+
   fold('Clues & stamps',Clues.entry()+StampBook.entry())+
   fold('Games & investigations',Islands.banner()+Rescue.entry()+row(0,'Packet Express','Follow a photo through the network','Trail.show(2)'))+
   fold('Find a topic or term',quickSearch()+btn(icon(0)+'Open glossary','showWords()','openWords'))
 }
 function progress(){
  const network='<p>'+state.done.length+' of 75 checks passed · '+state.miss.length+' to review</p>'+track(state.done.length,75)+domains.map((_,i)=>domainRow(i)).join('')
  return (window.parkSync?.panel()||'')+Study.progress()+Review.entry()+Trail.summary()+Plus.progress()+
   fold('Tests & review',Checkpoint.entry()+progressEdge()+tfRow())+
   fold('Network+ · '+count()+' of 25 lessons',network)+
   fold('Stamps, XP & rewards',StampBook.entry()+parkStrip()+Rescue.report()+Islands.banner()+Cards.entry()+'<small>Each first correct answer earns 10 XP, each first Network+ lab pass earns 30 XP and a first card recall earns 5 XP. Replays help you practise.</small>')+
   (window.parkSync?.tools()||'')
 }
 return {go,route,render,readingTools,fold,quickSearch,find,labHub,practiceHub,progress,tileLink}
})()
