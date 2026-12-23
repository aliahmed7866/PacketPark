// The same five destinations are used in the sidebar and on the phone.
const Layout=(()=>{
 const sections=[
  ['Today','',9,()=>home()],
  ['Chapters','#chapters',0,()=>Trail.show(1)],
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
  const place=root?section:Trail.isGuided()?Trail.isReview()?3:1:
   body.startsWith('<div class="voyage">')||body.startsWith('<div class=rescue>')?3:n===0?1:n===2||h===courses[7][0]?3:n===3?4:2
  const hash=root?sections[section][1]:null
  if(root&&location.hash!==hash)history.replaceState(null,'',location.pathname+(location.search||'')+hash)
  if(!root&&['#labs','#progress','#practice'].includes(location.hash))history.replaceState(null,'',location.pathname+(location.search||''))
  $('nav').innerHTML=sections.map(([label,,glyph],i)=>'<button '+(i===place?'class=active aria-current=page ':'')+'onclick="Layout.go('+i+')">'+icon(glyph)+'<span>'+label+'</span></button>').join('')
  main.className=root?'hub hub'+section:'activity'
  const tools=root||body.startsWith('<section class="sp spPanel')||['Stamp Trail','Read the clues','Case results','Application test','Can you apply it?','Test review','Exam room','Round complete'].includes(h)||body.includes('id=timer>')?'':readingTools()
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
  return '<div class=finder><input type=search autocomplete=off placeholder="Find a topic, e.g. DNS or Terraform" aria-label="Find a topic" oninput="Layout.find(this.value)"><div id=matches aria-live=polite></div></div>'
 }
 function find(text,all=false){
  const s=text.toLowerCase().trim(),box=$('#matches')
  if(!s){box.innerHTML='';return}
  const extra=plusUnits.map(u=>({l:{title:u.title,plus:u.id},rank:u.title.toLowerCase().includes(s)||s===u.id?1:('security+ sy0-801 '+plusDomains[u.d][0]+' '+u.depths.join(' ')+' '+u.ask+' '+plusTerms[u.id].flat().join(' ')).toLowerCase().includes(s)?3:0}))
  const matches=Trail.levels.map(l=>{
   const a=l.title.toLowerCase(),b=(l.kind+' '+l.chapter.title+' '+l.goal).toLowerCase()
   const related=l.key[0]==='n'?JSON.stringify(lessons[+l.key.slice(1)]):JSON.stringify(examples[l.key])
   const rank=a.startsWith(s)?1:a.includes(s)?2:b.includes(s)?3:related?.toLowerCase().includes(s)?4:cluePairs[l.key]?.some(t=>t.toLowerCase().includes(s))?5:Object.values(StampBook.cards).some(c=>c.level===l&&[c.id,c.why,c.q,...c.options].some(t=>t.toLowerCase().includes(s)))?6:0
   return {l,rank}
  }).concat(extra).filter(v=>v.rank).sort((a,b)=>a.rank-b.rank)
  box.innerHTML=matches.length?'<small>'+matches.length+' match'+(matches.length===1?'':'es')+(matches.length>8&&!all?' · Showing the first 8':'')+'</small>'+matches.slice(0,all?matches.length:8).map(({l})=>l.plus?btn('<span class=grow>'+htmlSafe(l.title)+'<small>Security+ · '+l.plus+'</small></span>'+icon(4),"Plus.to('"+l.plus+"')",'found'):btn('<span class=grow>'+htmlSafe(l.title)+'<small>Chapter '+(l.chapter.i+1)+' · Level '+l.n+'</small></span>'+icon(4),'Trail.launch('+l.id+')','found')).join('')+(matches.length>8&&!all?btn('Show all '+matches.length+' results',"Layout.find(document.querySelector('.finder input').value,true)",'ccNext'):''):'<p>No levels found. Try a shorter name.</p>'
 }
 function labHub(){
  const sims=labs.map((t,i)=>row([0,1,2,3,1,2,4,2,5,3][i],t,(state.labs.includes(i)?'✓ Passed · ':'')+descs[i],'lab('+i+')')).join('')
  return '<div class=tileGrid>'+tileLink(3,'Akamai edge','DNS, certificates and caching','edge()')+
   tileLink(4,'Terraform & automation','Delivery Manager, APIs and testing','studio()')+
   tileLink(2,'Security desk',cleared()+' of '+incidents.length+' cases solved','deskGo()')+
   tileLink(1,'Free play','Packet Express, games and mysteries','Trail.show(2)')+'</div>'+
   Plus.tile('labs')+fold('Network+ labs · '+state.labs.length+'/'+labs.length,sims)
 }
 function practiceHub(){
  const d=new Date(),today=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000
  const due=Object.values(state.flash.record).filter(x=>x.due<=today).length
  const retries=state.miss.length?row(5,'Retry missed questions',state.miss.length+' Network+ questions','quiz(shuffle(state.miss.map(k=>bank[k])))'):''
  const tests=state.checkpoints
  const status=tests.run?'Resume your saved test':tests.pending.length?tests.pending.length+' questions to revisit':'Network+ and Terraform scenarios'
  return '<h2 class=groupTitle>Quick practice</h2>'+retries+'<div class=tileGrid>'+
   tileLink(1,'Flashcards',Object.keys(state.flash.rounds).length?'Resume a round':due?due+' due for review':'Review a deck or play a game','Cards.open()')+
   tileLink(0,'Mixed quiz','10 Network+ questions with feedback','quiz(shuffle(bank).slice(0,10))')+'</div>'+
   btn('<span class="spMark spMark1">'+icon(6)+'</span><span><strong>Network+ exam room</strong><small>'+(examState.active?'Resume your session':scenarios.length+' cases · '+tickets.length+' tickets and timed practice')+'</small></span>'+icon(4),'examHub()','spTile')+
   Plus.tile('test')+fold('More exam practice',
   row(6,'Can you apply it?',status,'Checkpoint.open()')+
   row(3,'Terraform Associate',learn.trial?'Resume your timed test':'Timed test and topic review','workshop(7)'))+
   fold('Quiz by Network+ domain',domains.map((t,i)=>row(i+1,t,group(i).length*3+' questions','quiz(shuffle(group('+i+').flatMap(l=>l.qs)))')).join(''))+
   fold('Clues & stamps',Clues.entry()+StampBook.entry())+
   fold('Games & investigations',Islands.banner()+Rescue.entry()+row(0,'Packet Express','Follow a photo through the network','Trail.show(2)'))+
   fold('Find a topic or term',quickSearch()+btn(icon(0)+'Open glossary','showWords()','openWords'))
 }
 function progress(){
  const network='<p>'+state.done.length+' of 75 checks passed · '+state.miss.length+' to review</p>'+track(state.done.length,75)+domains.map((_,i)=>domainRow(i)).join('')
  return Trail.summary()+Plus.progress()+
   fold('Tests & review',Checkpoint.entry()+progressEdge()+tfRow())+
   fold('Network+ · '+count()+' of 25 lessons',network)+
   fold('Stamps, XP & rewards',StampBook.entry()+parkStrip()+Rescue.report()+Islands.banner()+Cards.entry()+'<small>Each first correct answer earns 10 XP, each first Network+ lab pass earns 30 XP and a first card recall earns 5 XP. Replays help you practise.</small>')+
   '<p class=saveTip>Progress is saved in this browser on this device.</p>'
 }
 return {go,route,render,readingTools,fold,quickSearch,find,labHub,practiceHub,progress,tileLink}
})()
