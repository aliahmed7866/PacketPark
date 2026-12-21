// A small guided web request. No real network requests are made.
const Express=(()=>{
 const stops=[
  ['DNS',1,'Find the shop','A shopper opens shop.example.com. What should the browser look up first?',
   'The site’s network address','The size of the photo',
   'The browser needs a destination before it can ask for a picture.',
   ['DNS finds an address for the shop. Now we can connect.','The DNS resolver returns an IP address for the delivery edge.','After following any CNAMEs, the resolver returns an A or AAAA record for the edge.'],1],
  ['TLS',2,'Check the identity','The shop asks for a secure connection. Which certificate can the browser trust for shop.example.com?',
   'A valid, trusted one covering shop.example.com','A valid one covering only mail.example.com',
   'A valid date is only one check. Compare the exact names on both sides.',
   ['The browser verifies the shop’s name before sending its request.','TLS checks include a trusted certificate chain and the requested hostname.','The client validates the chain and matches shop.example.com against the DNS names in the subject alternative name extension.'],2],
  ['Edge',3,'Look for a copy','The edge has no saved copy of /hat.webp. What happens in this simple setup?',
   'Ask the source server for the photo','Send a saved copy straight back',
   'There is nothing saved for this request. Which other server holds the original?',
   ['No copy means a trip to the original server.','A cache miss sends this request to the origin. A hit could have ended the trip here.','The edge found no matching object for the cache key. In this direct configuration it makes an upstream request.'],3],
  ['Origin',0,'Send it home','The source returns a public photo. The edge can save it for five minutes. What happens when the same request arrives ten seconds later?',
   'The edge can serve its fresh copy','The shopper has to wait five minutes',
   'The five minutes describe how long the copy stays fresh. No one needs to wait.',
   ['The edge can reuse the picture. That saves another trip.','A fresh cache hit can serve the next visitor without another origin fetch.','A matching cache key and a reusable response with remaining freshness allow an edge hit.'],3]
 ]
 const won=state.express??=[]
 const remaining=()=>stops.findIndex((_,i)=>!won.includes(i))
 let focus=0,mode='start',answers=[],earned=0
 function start(){
  focus=Math.max(0,remaining());mode='start'
  return '<section class="express" aria-label="Packet Express" id="express">'+draw()+'</section>'
 }
 function art(){
  return '<svg class="exScape" viewBox="0 0 640 180" preserveAspectRatio="none" aria-hidden="true"><path fill="#88c7ed" d="M0 95 45 50 74 78 158 24 240 92 300 50 400 107 510 43 570 85 625 30 640 50V180H0Z"/><path fill="#fff" opacity=".8" d="M115 52 158 24 193 53 169 46 158 55 144 43Z M482 59 510 43 547 69 517 58 506 64Z"/><path fill="#42b5ae" d="M0 62Q53 63 120 101Q173 68 280 100Q350 66 451 110Q520 70 586 94L640 65V180H0Z"/><path fill="#2d9dba" d="M0 103H640V180H0Z"/><path fill="#8bf0e9" d="M0 104H640V115H0Z"/><path d="M0 107H640M25 143h33m7 0h14m55 18h55m65-35h34m80 28h15m122-24h28m15 30h25m10 0h46M405 122h53M200 116h12" fill="none" stroke="#e4ffff" opacity=".7" stroke-width="3"/></svg>'
 }
 function draw(){
  const s=stops[focus],complete=won.length===4
  const markers=stops.map(([name,id],i)=>'<button class="exStop" aria-label="'+name+(won.includes(i)?' complete':'')+'" aria-pressed="'+(i===focus)+'" onclick="Express.select('+i+')">'+islandArt(id,won.includes(i))+'<b>'+name+'</b></button>').join('')
  const top='<div class="exTop"><div><div class="tag">Packet Express</div><h2>Deliver a photo</h2></div><span class="exScore">★ '+won.length+' / 4</span></div>'
  let body=''
  if(mode==='start')body='<div class="exLaunch"><div><b>'+(complete?'All four stops complete!':'Take Pip from browser to origin')+'</b><p>'+(complete?'Replay any stop or try a cache hit in the lab.':'Pick an island. Earn 10 XP the first time you solve each stop.')+'</p></div>'+btn(complete?'Play again':won.length?'Continue →':'Play →','Express.select('+focus+')')+'</div>'
  else if(mode==='won'){
   body='<div class="exWin"><b>'+(complete?'★ Route complete!':'✓ '+s[2])+(earned?' · +10 XP':' · Replay')+'</b><p>'+dText(...s[7])+'</p><div class="exButtons">'+btn(complete?'Try the cache lab →':'Next stop →',complete?'edge(3)':'Express.select('+remaining()+')')+btn(complete?'Back to map':'Try the lab',complete?'Express.reset()':'edge('+s[8]+')','exQuiet')+'</div></div>'
  }else body='<div class="exQuestion"><b>'+s[2]+'</b><p>'+s[3]+'</p><div class="exOptions">'+answers.map(i=>btn(s[4+i],'Express.pick('+i+')','exOption'+(mode==='hint'&&i?' retry':''))).join('')+'</div>'+(mode==='hint'?'<div class="exTip">Try again · '+s[6]+'</div>':'')+'</div>'
  return '<div class="exSky">'+top+'<div class="exWater">'+art()+'<span class="exCloud"></span><span class="exCloud second"></span><div class="exRoute"><span class="exTrail"></span>'+markers+'<span class="exPip" style="left:'+(12.5+focus*25)+'%">'+islandArt(7,false,state.islands.hat)+'</span></div></div></div><div class="exPrompt" role="status">'+body+'</div>'
 }
 function paint(){
  const el=$('#express')
  if(!el)return
  const target=el.contains?.(document.activeElement)?document.activeElement:null
  const position=target?[...el.querySelectorAll('.exStop')].indexOf(target):-1
  el.innerHTML=draw()
  if(target){
   const selector=position>=0?'.exStop[aria-pressed=true]':mode==='won'?'.exWin .primary':'.exOption, .exLaunch .primary'
   el.querySelector(selector)?.focus({preventScroll:true})
   el.querySelector('.exPrompt')?.scrollIntoView({block:'nearest'})
  }
 }
 function select(i){
  if(!Number.isInteger(i)||!stops[i])return
  const previous=focus
  focus=i;answers=shuffle([0,1]);mode='play';paint()
  if(previous!==i&&window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches){
   const pip=$('#express .exPip')
   pip?.animate?.([{left:(12.5+previous*25)+'%'},{left:(12.5+i*25)+'%'}],{duration:350,easing:'ease-in-out'})
  }
 }
 function pick(i){
  if(!['play','hint'].includes(mode)||!answers.includes(i))return
  if(i===1){mode='hint';paint();return}
  earned=!won.includes(focus)
  if(earned){won.push(focus);save();refreshXP()}
  mode='won';paint()
 }
 function reset(){focus=0;mode='start';paint()}
 return {start,select,pick,reset}
})()

function parkStrip(){
 const cards=[
  ['Labs',state.labs.length,10,4,'list()'],['Security',cleared(),incidents.length,5,'deskGo()'],
  ['Delivery',dmState.passed,shopPath.length,6,'releaseDM()'],['Edge',state.edge.length,4,3,'edge()']
 ]
 return '<div class="parkStrip">'+cards.map(([label,n,max,i,action])=>btn(islandArt(i,n===max)+'<span><b>'+label+'</b><small>'+n+' / '+max+'</small>'+track(n,max)+'</span>',action,'parkTile')).join('')+'</div>'
}
function pinUpgrade(){
 return window.parkMember?.legacy?btn('Your current PIN still works <b>Switch to 6 digits →</b>','window.editParkPin()','pinUpgrade'):''
}
