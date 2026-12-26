const Islands=(()=>{
 const journal=state.islands??={stars:{},runs:{},crowns:{},hat:0,sound:false}
 const names=islandLevels.map(x=>x.name).concat('Last Light')
 const hats=['Classic','Captain','Headphones','Crown']
 const requirements=[0,3,9,18]
 const total=()=>Object.values(journal.stars).reduce((sum,x)=>sum+x,0)
 const xp=()=>total()*10
 const star=n=>journal.stars[n]||0
 const pilot=()=>islandArt(7,false,journal.hat)
 const lit=()=>names.slice(0,6).every((_,i)=>star(i)===3)
 const rating=i=>'<span class=isStars aria-label="'+star(i)+' out of 3 stars">'+'★'.repeat(star(i))+'<span aria-hidden=true>'+'☆'.repeat(3-star(i))+'</span>'+'</span>'
 let sound
 function ring(notes){
  if(!journal.sound||!window.AudioContext)return
  try{
   sound??=new AudioContext()
   if(sound.state==='suspended')sound.resume().catch(()=>{})
   notes.forEach((freq,i)=>{
    let osc=sound.createOscillator(),gain=sound.createGain(),t=sound.currentTime+i*.09
    osc.type='triangle';osc.frequency.value=freq
    gain.gain.setValueAtTime(.001,t);gain.gain.exponentialRampToValueAtTime(.09,t+.012);gain.gain.exponentialRampToValueAtTime(.001,t+.18)
    osc.connect(gain);gain.connect(sound.destination);osc.start(t);osc.stop(t+.19)
   })
  }catch{}
 }
 function toggle(el){journal.sound=!journal.sound;save();el.textContent=journal.sound?'Sound on':'Sound off';el.setAttribute('aria-pressed',journal.sound);ring([523,784])}
 const soundButton=()=>'<button class=isMute aria-pressed="'+journal.sound+'" data-click="Islands.toggle(this)">Sound '+(journal.sound?'on':'off')+'</button>'
 function nextStop(){
  if(journal.runs[journal.recent])return journal.recent
  let n=names.findIndex((_,i)=>star(i)<3)
  if(n===-1)n=names.findIndex((_,i)=>!journal.crowns[i])
  return n===-1?6:n
 }
 function banner(){
  let i=nextStop()
  return btn('<span class=isPromoArt>'+islandArt(i,star(i)===3)+'<span>'+pilot()+'</span></span><span class=grow><small>PACKET ISLANDS · ★ '+total()+'/21</small><strong>'+(total()===21?'Sail again':total()?'Continue the voyage':'Set sail with Pip')+'</strong><span>'+names[i]+' · '+(journal.runs[i]?'Resume':'Explore the map')+'</span></span>'+icon(4),'Islands.map()','row isPromo')
 }
 const base=(title,html)=>page(0,title,'<div class="voyage">'+html+'</div>')
 function map(){
  if(location.hash!=='#islands')history.pushState(null,'','#islands')
  let i=nextStop()
  const places=names.map((name,j)=>{
   const locked=j===6&&!lit()
   return '<button class="isPlace spot'+j+(j===i?' isNext':'')+'" data-click="Islands.start('+j+')" '+(locked?'disabled':'')+'>'+islandArt(j,star(j)===3)+'<b>'+name+'</b>'+(locked?'<small>18 ★ to open</small>':rating(j))+(journal.crowns[j]?'<em title="Perfect voyage">♛</em>':'')+'</button>'
  }).join('')
  let wardrobe=hats.map((name,j)=>'<button aria-pressed="'+(journal.hat===j)+'" data-click="Islands.wear('+j+')" '+(total()<requirements[j]?'disabled':'')+'>'+islandArt(7,false,j)+'<b>'+name+'</b><small>'+(total()<requirements[j]?requirements[j]+' ★':journal.hat===j?'Wearing':'Wear')+'</small></button>').join('')
  base('Packet Islands','<div class=isBar>'+back('Learn','home()')+'<b>★ '+total()+'/21</b>'+soundButton()+'</div>'+
   '<div class=isOcean><div class=isLegend><b>'+(star(6)===3?'Beacon lit':lit()?'Last Light is open':'Light the lighthouse')+'</b><span>'+(lit()?'Try for a perfect voyage.':'Earn three stars on each island.')+'</span></div>'+
   '<svg aria-hidden="true" class=isRoute viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M16 80 Q30 73 50 80 T84 80 Q104 60 84 48 Q68 40 50 48 T16 48 Q8 19 50 16"/></svg>'+places+'</div>'+
   '<div class=isSail>'+pilot()+'<div><b>'+names[i]+'</b><small>'+(journal.runs[i]?'Your puzzle is saved.':i===6?'Three surprise puzzles':islandLevels[i].tag)+'</small></div>'+btn(journal.runs[i]?'Resume →':star(i)===3?'Replay →':'Sail →','Islands.start('+i+')')+'</div>'+
   '<div class="card isLocker"><h2>Dress Pip</h2><p>Earn stars to collect outfits. Changing outfits costs no stars.</p><div class=isLooks>'+wardrobe+'</div></div>'+
   '<details class="card briefing"><summary>How to play</summary><p>Choose any of the six islands. Wire four pairs, rebuild a sequence and sort four parcels. Each new round cleared earns a star and 10 XP. You can retry freely.</p><p>Clear all three rounds without a mistake or hint in one run to earn a crown. You can replay for a crown without losing progress. The final lighthouse draws three different islands at random.</p></details>')
 }
 function wear(j){
  if(total()<requirements[j])return
  let top=scrollY;journal.hat=j;save();map();scrollTo(0,top);ring([660,880])
 }
 function puzzle(r){return islandLevels[r.route[r.stage]]}
 function prepare(r){
  r.done=[];r.left=null;r.message='';r.status='';r.wrong=-1;r.combo=0
  r.order=shuffle([0,1,2,3]);r.right=shuffle([0,1,2,3])
  if(r.right.join()===r.order.join())r.right.push(r.right.shift())
  if(r.stage===1&&r.order.every((n,i)=>n===i))r.order.push(r.order.shift())
 }
 function start(i){
  if(i===6&&!lit())return
  if(location.hash!=='#islands')history.pushState(null,'','#islands')
  journal.recent=i
  let r=journal.runs[i]
  if(!r){
   r={i,stage:0,mistakes:0,hints:0,points:0,route:i===6?shuffle([0,1,2,3,4,5]).slice(0,3):[i,i,i]}
   prepare(r);journal.runs[i]=r
  }
  save();board(r)
 }
 function board(r){
  const w=puzzle(r),s=r.stage
  base(names[r.i],'<div class=isBar>'+back('Map','Islands.map()')+'<b id=isRating>'+rating(r.i)+'</b>'+soundButton()+'</div>'+
   '<div class=isMission><div>'+islandArt(r.route[s],r.done.length===4)+pilot()+'</div><div><div class=tag>Round '+(s+1)+' / 3 · '+w.tag+'</div><h2>'+['Wire the pairs','Rebuild the route','Sort the parcels'][s]+'</h2></div></div>'+
   '<div class=isBoard><details class=isGuide><summary>How it works · '+w.name+'</summary><p>'+dText(...islandGuides[r.route[s]])+'</p></details><p class=isTask>'+[w.brief,w.task,w.sort][s]+'</p><div id=isField></div><div id=isFeedback role=status></div></div>')
  repaint(r)
 }
 function control(r,n,text,style){
  return '<button class="'+style+(r.wrong===n?' misstep':'')+'" data-click="Islands.move('+r.i+','+n+')">'+text+'</button>'
 }
 function wiring(r,w){
  const tile=(n,right)=>{
   let k=r.done.indexOf(n),chosen=!right&&r.left===n
   return '<button class="isJack '+(k>=0?'wired cable'+k:'')+(r.wrong===n&&right?' misstep':'')+'" '+(right?'':'aria-pressed="'+chosen+'" ')+(k>=0?'disabled':'')+' data-click="Islands.move('+r.i+','+(right?n:n+4)+')">'+w.pairs[n][right?1:0]+'</button>'
  }
  let lines=r.done.map((n,k)=>{
   let a=12.5+25*r.order.indexOf(n),b=12.5+25*r.right.indexOf(n)
   return '<path class="cable'+k+'" d="M0 '+a+' C50 '+a+' 50 '+b+' 100 '+b+'"/>'
  }).join('')
  return '<div class=isWire><div>'+r.order.map(n=>tile(n,false)).join('')+'</div><svg class=isLeads viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+lines+'</svg><div>'+r.right.map(n=>tile(n,true)).join('')+'</div></div>'
 }
 function sequence(r,w){
  let complete=r.done.map((n,j)=>'<span><b>'+(j+1)+'</b>'+w.path[n][0]+'</span>').join('')
  return '<div class=isChain>'+complete+'</div>'+r.order.filter(n=>!r.done.includes(n)).map(n=>control(r,n,w.path[n][0],'isStep')).join('')
 }
 function sorter(r,w){
  if(r.done.length===4)return '<div class=isCrate>'+pilot()+'<strong>All four parcels delivered</strong></div>'
  return '<div class=isCrate><div class=tag>Parcel '+(r.done.length+1)+' of 4</div><h3>'+w.parcels[r.order[r.done.length]][0]+'</h3>'+pilot()+'</div><div class=isDocks>'+w.docks.map((t,n)=>control(r,n,t,'isDock')).join('')+'</div>'
 }
 function repaint(r){
  let w=puzzle(r),j=r.done.length,complete=j===4
  $('#isField').innerHTML='<div class=isCounter><small>'+['Tap left, then its match on the right.','Tap the next step in order.','Send the parcel to one dock.'][r.stage]+'</small><b>'+(r.combo>=2?'×'+r.combo+' combo':j+'/4')+'</b></div>'+[wiring,sequence,sorter][r.stage](r,w)
  $('#isFeedback').innerHTML=(r.message?'<div class="isCoach '+r.status+'">'+htmlSafe(r.message)+'</div>':'')+
   (complete?'<div class=isReward>'+pixel(6,30)+'<b>'+(r.newStar?'Star earned · +10 XP':'Round complete')+'</b>'+btn(r.stage===2?'Finish →':'Next →','Islands.advance('+r.i+')')+'</div>':
    '<div class=isHelp>'+btn('Hint','Islands.hint('+r.i+')','active')+'<small>Hints keep your stars. Go without for a crown.</small></div>')
  if(complete)$('#isFeedback').scrollIntoView({block:'nearest'})
 }
 function move(i,n){
  const r=journal.runs[i];if(!r||r.done.length===4)return
  const w=puzzle(r),j=r.done.length,s=r.stage
  if(!s&&n>=4){
   if(r.done.includes(n-4))return
   r.left=n-4;r.status='';r.message='Now match '+w.pairs[r.left][0]+'.';r.wrong=-1
   save();repaint(r);ring([392]);return
  }
  if(!s&&r.left===null){r.message='Choose a label on the left first.';repaint(r);return}
  if(s!==2&&r.done.includes(n))return
  const item=w.parcels[r.order[j]]
  const target=[r.left,j,item[1]][s]
  const info=s===0?w.pairs[target][2]:s===1?w.path[target][1]:item[2]
  if(n!==target){
   r.combo=0;r.mistakes++;r.wrong=n;r.status='oops'
   r.message='Try again. '+(s===0?w.pairs[n][1]+' belongs to '+w.pairs[n][0]+'. Keep '+w.pairs[target][0]+' selected.':info)
   ring([294,220])
  }else{
   r.done.push(s===2?r.order[j]:n)
   r.combo++;r.wrong=-1;r.left=null;r.status='yes'
   r.message=(s===2?'Delivered to '+w.docks[n]+'. ':s===1?'Correct order. ':'Connected. ')+info
   if(j===3){
    r.newStar=star(i)<s+1
    if(r.newStar){
     journal.stars[i]=s+1;r.points+=10
     let hat=requirements.indexOf(total())
     if(hat>0)(r.rewards??=[]).push(hats[hat])
    }
    $('#isRating').innerHTML=rating(i)
    ring([523,659,784,1047])
    $('.chip').innerHTML=Cards.badgeIcon()+' '+parkXP()+' XP'
   }else ring([392,523+r.combo*55])
  }
  save();repaint(r)
 }
 function hint(i){
  let r=journal.runs[i];if(!r||r.done.length===4)return
  let w=puzzle(r),n=r.left??r.order.find(k=>!r.done.includes(k))
  r.message=[w.pairs[n][2],w.path[r.done.length][1],w.parcels[r.order[r.done.length]][2]][r.stage]
  r.status='';r.hints++;r.wrong=-1;save();repaint(r)
 }
 function advance(i){
  let r=journal.runs[i];if(!r||r.done.length!==4)return
  if(r.stage<2){r.stage++;prepare(r);save();board(r);return}
  let perfect=!r.hints&&!r.mistakes
  if(perfect)journal.crowns[i]=true
  delete journal.runs[i];save();ring([523,659,784,1047,1319])
  const next=nextStop(),topic=islandLevels[i]
  const unlocked=r.rewards||[]
  base('Voyage complete','<div class=isFinish>'+islandArt(i,true)+'<div class=tag>'+names[i]+' · +'+r.points+' XP</div><h2>'+(perfect?'♛ Perfect voyage':i===6?'Beacon restored':'Three stars earned')+'</h2>'+rating(i)+'<p>12 moves solved · '+r.mistakes+(r.mistakes===1?' retry':' retries')+' · '+r.hints+(r.hints===1?' hint':' hints')+'</p>'+(unlocked.length?'<b>New look · '+unlocked.map(htmlSafe).join(' & ')+'</b>':'')+
   '<div class=isEnd>'+btn('Back to map','Islands.map()')+btn('Replay','Islands.start('+i+')','active')+'</div></div>'+
   (i!==next?row(1,'Sail to '+names[next],next===6?'Final challenge':islandLevels[next].tag,'Islands.start('+next+')'):'')+
   (topic?row(5,topic.practice,'Try the related simulation',topic.link):Cards.entry()))
 }
 return {map,banner,start,wear,move,hint,advance,xp,toggle}
})()
