// Small steps stay independent of the graded quiz. Never mark a level for reading a hint.
const Coach=(()=>{
 const book=state.examples??={}
 const notes=k=>k[0]==='n'?lessons[+k.slice(1)].qs.map(q=>bites[q.key]):k[0]==='t'?tfChecks.filter(q=>q.d===+k.slice(1)).map(q=>bites[bank.length+q.i]):[]
 const steps=[
 ['Application','Your browser sends an HTTP request for the receipt.'],
 ['Presentation','The browser uses the text encoding to read the receipt, including the pound sign.'],
 ['Session','The session layer keeps track of the conversation between the browser and the shop.'],
 ['Transport','When the shop uses TCP, sequence numbers let the browser put the bytes back in order. Ports help distinguish connections.'],
 ['Network','Add the destination IP address so routers can choose the next network.'],
 ['Data link','The Ethernet frame carries the next device’s MAC address. A router builds a new frame for the next link.'],
 ['Physical','Carry the bits as radio waves, light or electrical signals.']
 ]
 const explore={
  n0:['Layer',1,7,7,n=>['Layer '+n+' · '+steps[7-n][0],steps[7-n][1]+(n===7?' Real protocols can span several layers.':'')]],
  n6:['Prefix length',24,30,27,n=>{const total=2**(32-n);return ['/'+n+' · '+(total-2)+' devices',(32-n)+' free bits give '+total+' addresses. Reserve the network and broadcast addresses. '+(total-2>=31?'31 devices fit.':'31 devices will not fit.')]}],
  n14:['Minutes between backups',1,30,10,n=>['Up to '+n+' min of orders at risk','If a failure happens just before the next copy, '+(n>5?'you could lose more than the 5 minutes allowed.':'you can meet a 5 minute limit.')+' Measure downtime separately.']],
  n21:['18 W cameras',0,5,3,n=>[18*n+' W requested',n*18>60?'Over by '+(n*18-60)+' W. The switch cannot supply all cameras at full demand.':(60-18*n)+' W left out of 60. '+(60-18*n>=12?'A 12 W camera fits.':'No room for another 12 W camera.')]],
  e3:['Minutes since saving',0,8,3,n=>['12:0'+n+' · '+(n<5?'Fresh':'Stale'),n<5?'Reuse is allowed for '+(5-n)+' more minute'+(n===4?'':'s')+'. The menu may have changed at the shop.':'The five minutes are up. In this example the edge checks with the shop before reuse.']],
  t0:['Target number of image services',0,5,3,n=>[n+' requested · 2 managed',n===2?'No difference. Both existing services already match.':n>2?'Plan to create '+(n-2)+'. Nothing changes during a preview.':'Plan to remove '+(2-n)+'. Stop and review why the target is lower before applying.']],
  t3:['Minutes',1,10,5,n=>[n+' × 60 = '+n*60+' seconds','Only the input changed. The expression stays minutes × 60.']]
 }
 for(const [key,base] of Object.entries({l1:'n6',d3:'e3',b1:'t3'}))explore[key]=explore[base]
 function output(k,n){const [a,b]=explore[k][4](n);return '<strong>'+htmlSafe(a)+'</strong><p>'+htmlSafe(b)+'</p>'}
 function slider(k){
  if(!explore[k])return ''
  const [name,min,max,n]=explore[k]
  return '<div class=ccDial><label>'+name+'<input type=range min='+min+' max='+max+' value='+n+' data-input="Coach.adjust(this)"></label><output aria-live=polite>'+output(k,n)+'</output></div>'
 }
 function adjust(el){const k=el.closest('[data-example]').dataset.example;el.parentElement.nextElementSibling.innerHTML=output(k,+el.value)}
 function block(k,includeFilm=true){
  if(!examples[k])return ''
  const has=notes(k).length
  const content='<section class=coach data-example="'+k+'" aria-label="Practice case"><div class=ccHead>'+pixel(0,34)+'<b>Practice case</b>'+(book[k]?'<small>✓ Tried</small>':'')+'</div><div class=ccTabs role=group aria-label="Case and related terms">'+['Case','Question',...(has?['Terms']:[])].map((label,i)=>'<button aria-pressed="'+(!i)+'" data-click="Coach.move(this,'+i+')">'+label+'</button>').join('')+'</div><div class=ccPage tabindex=-1>'+view(k,0)+'</div></section>'+Clues.inline(k)
  return includeFilm?Cinema.entry(k)+'<details class="coachFold"><summary>Practise with a case'+(book[k]?' · Tried':'')+'</summary>'+content+'</details>':content
 }
 function view(k,stage,index=0){
  const [story,question,a,b,why]=examples[k]
  if(stage===3){
   const [problem,left,ans1,why1,right,ans2,why2,rule]=cluePairs[k]
   return '<h3>Compare two cases</h3><p>'+htmlSafe(problem)+'</p><div class=ccTeach><b>Case A</b><p>'+htmlSafe(left)+'</p><b>Case B</b><p>'+htmlSafe(right)+'</p>'+
    '<label>Which detail changes your answer?<textarea rows="2" maxlength="400" autocomplete="off" placeholder="What changed between A and B?"></textarea></label>'+
    '<small>This draft stays on this screen.</small><details><summary>Show both answers</summary>'+
    '<b>A · '+htmlSafe(ans1)+'</b><p>'+htmlSafe(why1)+'</p><b>B · '+htmlSafe(ans2)+'</b><p>'+htmlSafe(why2)+'</p><p>'+htmlSafe(rule)+'</p>'+
    Plus.bridge(k)+'</details></div>'+btn('Back to the case','Coach.move(this,0)','spLink')
  }
  if(stage===0)return '<p>'+htmlSafe(story)+'</p>'+slider(k)+btn('Answer the question →','Coach.move(this,1)','ccNext')
  if(stage===1)return '<p>'+htmlSafe(story)+'</p><h3>'+htmlSafe(question)+'</h3>'+shuffle([0,1]).map(i=>btn(htmlSafe(i?b:a),'Coach.answer(this,'+i+')','ccOption')).join('')+'<div class=ccExplain aria-live=polite></div>'
  const list=notes(k),[term,text]=list[index]
  return '<small>Term '+(index+1)+' of '+list.length+'</small><h3>'+htmlSafe(term)+'</h3><p>'+htmlSafe(text)+'</p><div class=ccNav>'+(index?btn('‹ Back','Coach.move(this,2,'+(index-1)+')','ccNext'):'')+(index<list.length-1?btn('Next term →','Coach.move(this,2,'+(index+1)+')','ccNext'):btn('Back to case','Coach.move(this,0)','ccNext'))+'</div>'
 }
 function move(el,stage,index=0){
  const root=el.closest('[data-example]'),page=root.querySelector('.ccPage')
  root.querySelectorAll('.ccTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',stage===i))
  page.innerHTML=view(root.dataset.example,stage,index);page.focus({preventScroll:true})
  if(root.getBoundingClientRect().top<65)root.scrollIntoView({block:'start'})
 }
 function answer(el,i){
  const root=el.closest('[data-example]'),k=root.dataset.example,box=root.querySelector('.ccExplain')
  const [,,a,b,why]=examples[k]
  if(el.disabled)return
  book[k]=true;save()
  root.querySelectorAll('.ccOption').forEach(v=>{v.disabled=true;v.classList.add(v.textContent===a?'ccYes':'ccNo')})
  box.innerHTML='<div class=ccWhy><b>'+(i?'Answer · '+htmlSafe(a):'✓ Correct')+'</b><p>'+htmlSafe(why)+'</p></div>'+
   btn('Compare two cases →','Coach.move(this,3)','ccNext')+(notes(k).length?btn('Terms','Coach.move(this,2)','spLink'):'')
  box.scrollIntoView({block:'nearest'})
 }
 function why(id,full){
  if(!/^[nt]\d+$/.test(id))return htmlSafe(full)
  const bit=bites[(id[0]==='t'?bank.length:0)+Number(id.slice(1))]
  return bit?dText(bit[1],full,full):htmlSafe(full)
 }
 function ask(id,full){
  const match=/^([nt])(\d+)$/.exec(id)
  const plain=match&&plainChecks[(match[1]==='t'?bank.length:0)+Number(match[2])]
  return plain?dText(plain,full,full):htmlSafe(full)
 }
 function lookup(key){
  if(!key)return ''
  return everydayTerms.concat(bites).filter(([title])=>title.toLowerCase().includes(key)&&!lex.some(l=>l[0].toLowerCase()===title.toLowerCase())).sort((a,b)=>a[0].length-b[0].length).map(([term,explanation])=>'<div class=keyline><b>'+htmlSafe(term)+'</b><p>'+htmlSafe(explanation)+'</p></div>').join('')
 }
 function networkKey(q){
  return ({DNS:'e1',TLS:'e2',Cache:'e3',Policy:q.i===22?'n17':'s0'})[q.t]||'n'+lessons.findIndex(l=>l.id===q.id)
 }
 function revision(rows,tf=false){
  const counts=new Map()
  for(const r of rows){
   const missed=tf?r.pick!==0:!passed(r)
   if(!missed&&!r.flag)continue
   const q=tf?tfChecks[r.id]:allItems[r.id]
   const key=tf?'t'+q.d:networkKey(q)
   const l=Trail.levels.find(l=>l.key===key)
   if(l)counts.set(l,(counts.get(l)||0)+(missed?rows.length+1:1))
  }
  const ranked=[...counts.keys()].sort((a,b)=>counts.get(b)-counts.get(a))
  if(!ranked.length)return '<p>No missed or flagged questions. Try the same topics on another day.</p>'
  return '<section class=ccRepair><strong>Review these topics</strong><p>Topics with missed answers come first. Flagged answers count too.</p>'+ranked.slice(0,3).map(l=>btn(htmlSafe(l.title)+' →',"Study.start('"+Study.owner(l.key).id+"','"+l.key+"')",'ccNext')).join('')+'</section>'
 }
 return {networkKey,revision,lookup,ask,block,move,answer,why,adjust,notes,view,output}
})()
