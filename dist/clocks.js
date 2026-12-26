// A single request at a chosen instant. Each attempt starts from the same cutover.
const Clocks=(()=>{
 const book=state.clocks??={at:0,won:[],sandbox:{minute:1,dns:false,purge:false}}
 const tasks=[
  [1,false,false,'A minute after launch','A shopper still has the old address saved. Which site and photo will they see?'],
  [3,false,false,'A new address','Three minutes later, the shopper reaches the new edge. Which picture will they see?'],
  [5,false,false,'Exactly five minutes','The shop’s server has a new photo. What will the edge do when the old photo reaches its time limit?'],
  [1,false,true,'Someone cleared the image','Go back to 12:01. The edge copy is gone, but the shopper still uses the same address book. What will they get?'],
  [1,true,false,'A different address book','At 12:01 a new shopper looks up the address for the first time. The edge still holds its original photo. What comes back?'],
  [1,true,true,'Both changes together','The shopper gets the new address and the edge copy has been deleted. Which photo will load at 12:01?']
 ]
 const result=[
  ['Old site','Old photo','The saved address still sends the shopper to the old site. Clearing a copy on the new edge cannot change that route.','The resolver reuses the previous address. The browser connects to the legacy site, so this request never reaches the new edge.','A positive DNS cache hit returns the legacy A record. No connection to the new edge occurs, regardless of its HTTP cache state.'],
  ['New edge','Old photo','The shopper reached the new location. It still has a photo it is allowed to reuse, even though the shop changed the original.','DNS now points to the edge. Its copy has time left, so a cache hit returns the old image without a trip to the origin.','The resolver returns the edge address. The matching stored response is still fresh, so the edge serves v1 without contacting the origin.'],
  ['Via the edge','New photo','The shopper reaches the new location. It needs the shop’s server to supply the new photo, which it then passes on.','The edge contacts the origin because it cannot reuse the copy as it is. The origin sends the changed image and the edge delivers it to the shopper.','The edge fetches v2 from the origin and returns it to the browser. The response is cacheable and replaces any old representation at that key.']
 ]
 function compute(minute,dns,purge){
  const address=dns?0:Math.max(0,120-minute*60)
  const image=purge?0:Math.max(0,300-minute*60)
  const id=address?0:image?1:2
  return {address,image,id,trace:address?'Old address → old site':image?'New address → edge HIT':purge?'New address → edge MISS → origin 200':'New address → edge checks → origin 200'}
 }
 const complete=()=>book.won.length===tasks.length
 function entry(){
  return btn('<span class=revIcon>'+pixel(3,36)+'</span><span><b>Two clocks, one shop</b><small>DNS & edge caching · '+(complete()?'Explore the simulator':book.won.length+'/6 predictions solved')+'</small></span>'+icon(4),'Clocks.open()','revLink clockLink')
 }
 const point=()=>book.sandboxMode?[book.sandbox.minute,book.sandbox.dns,book.sandbox.purge]:tasks[book.at]
 const time=m=>'12:'+String(m).padStart(2,'0')
 function clock(t,n,max,off,empty){
  const text=off?empty:n?n+'s left':'Expired'
  return '<div class=clockTile><strong>'+t+'</strong><b>'+text+'</b><div><i style="width:'+100*n/max+'%"></i></div><small>'+max+'s at noon</small></div>'
 }
 function diagram(o,id){
  const shown=id!=null,old=id===0,fetch=id===2
  const route=old?'M42 92 H92 Q106 92 106 78 V49 Q106 36 122 36 H213':fetch?'M42 92 H92 Q106 92 106 106 V126 Q106 141 122 141 H305':'M42 92 H92 Q106 92 106 106 V126 Q106 141 122 141 H194'
  const label=shown?o.trace:'The shopper can reach either the old site or the new edge. Only the edge can request a photo from the origin.'
  const line=(d)=>'<path d="'+d+'" fill="none" stroke="#a3bccc" stroke-dasharray="4 5" stroke-width="3"/>'
  const node=(x,y,kind,title,lit)=>{
   const art=[
    '<rect x="-12" y="-19" width="24" height="38" rx="5" fill="#fff"/><rect x="-9" y="-15" width="18" height="26" rx="2" fill="#96e6df"/><path d="M-2 15h4" stroke="#244772" stroke-width="2"/>',
    '<path d="M-16-6h32v20h-32z" fill="#ffe1b2"/><path d="M-20-4l5-12h30l5 12z" fill="#ff9767"/><path d="M-10 2h7v12h-7zm12 0h10v7H2z" fill="#805454"/>',
    '<path fill="#8ee3d5" d="M0-18l17 10v17L0 19l-17-10V-8z"/><path fill="#14655e" d="M2-13L-10 3h8l-2 11 14-17H2z"/>',
    '<rect width="32" height="13" x="-16" y="-15" rx="3" fill="#fff"/><rect width="32" height="13" x="-16" y="2" rx="3" fill="#a2dafa"/><path d="M-11-8h5m-5 17h5" stroke="#156591" stroke-width="3"/>'
   ]
   return '<g transform="translate('+x+' '+y+')" opacity="'+(!shown||lit?1:.48)+'"><circle r="26" fill="'+(lit&&shown?'#046c66':'#28496a')+'"/>'+art[kind]+'<text y="44" text-anchor="middle">'+title+'</text></g>'
  }
  return '<svg class=clockMap role=img aria-label="'+htmlSafe(label)+'" viewBox="0 0 350 195">'+
   line('M42 92 H92 Q106 92 106 78 V49 Q106 36 122 36 H213')+line('M42 92 H92 Q106 92 106 106 V126 Q106 141 122 141 H305')+
   (shown?'<path d="'+route+'" fill="none" stroke="#00877a" stroke-width="5"/>':'')+
   node(42,92,0,'Shopper',true)+node(213,36,1,'Old site',old)+node(194,141,2,'Edge',!old)+node(305,141,3,'Origin',fetch)+
   (shown?'<circle class=clockPulse r="6" fill="#f8bc47" stroke="#533b21" stroke-width="2"><animateMotion path="'+route+'" dur="1.2s" repeatCount="1" fill="freeze"/></circle>':'')+'</svg>'
 }
 function explain(o,purge){
  const [,photo,...why]=result[o.id]
  return '<div class=clockExplain><b>'+photo+' · '+dText(['Old site','Saved at the edge',purge?'Fetched from the shop':'Checked with the shop'][o.id],o.trace,o.trace)+'</b><p>'+dText(...why)+'</p>'+
   (o.id===2?'<p>'+(purge?'The stored photo was deleted, so the edge needs a full copy.':'The time limit ran out. If the photo had stayed the same, the shop could simply say “unchanged” (304) and the edge could reuse its copy.')+'</p>':'')+'</div>'
 }
 function tools(m,d,p){
  const toggle=(k,on,title)=>'<button aria-pressed="'+on+'" data-click="Clocks.toggle(\''+k+'\')"><b>'+(on?'✓':'＋')+'</b>'+title+'</button>'
  return '<div class=clockTools><label for=clockSlide>Request time <b id=clockNow>'+time(m)+'</b></label><input id=clockSlide type=range min=0 max=6 step=1 value="'+m+'" data-input="Clocks.move(+this.value)" aria-valuetext="'+time(m)+'"><div><small>12:00</small><small>12:06</small></div>'+
   toggle('dns',d,'Use a fresh DNS lookup')+toggle('purge',p,'Delete the edge copy')+'</div>'
 }
 function display(){
  const [m,d,p]=point(),o=compute(m,d,p),free=book.sandboxMode,shown=free||book.pick!=null
  return '<div class=clockPair>'+clock('DNS address',o.address,120,d,'Fresh lookup')+clock('Edge photo',o.image,300,p,'Deleted')+'</div>'+
   diagram(o,shown?o.id:null)+(free?explain(o,p):'')
 }
 function open(){
  Trail.leave()
  if(location.hash!=='#clocks')history.pushState(null,'','#clocks')
  const [m,d,p,title,question]=point(),o=compute(m,d,p),free=!!book.sandboxMode,marked=book.pick!=null,win=book.pick===o.id
  const tabs='<div class=studyTabs role=group aria-label="Lab mode">'+['Predict','Experiment'].map((s,i)=>'<button aria-pressed="'+(!!i===free)+'" data-click="Clocks.mode('+i+')">'+s+'</button>').join('')+'</div>'
  const story='<div class=clockBrief><b>12:00 · Launch day</b><p>'+dText('A shop moves and updates a photo. The old site and the nearby server (the edge) still have the old picture.','The shop changes its DNS record to a new edge and publishes photo v2 at the origin. The old site and the new edge both start with photo v1.','The authoritative A record changes to the edge IP. The origin replaces v1 with v2 at the same URL. The legacy site still serves v1 and the edge has a fresh v1.')+'</p><small>The address lasts 2 more minutes. The saved photo lasts 5.</small></div>'
  const progress='<div class=clockSteps>'+tasks.map((s,i)=>'<button aria-label="Challenge '+(i+1)+(book.won.includes(i)?', solved':'')+'" aria-pressed="'+(book.at===i)+'" data-click="Clocks.step('+i+')">'+(book.won.includes(i)?'✓':i+1)+'</button>').join('')+'</div>'
  const intro=book.won.length||book.at?'<details class=clockStory><summary>Recap the shop move</summary>'+story+'</details>':story
  const prompt=free?tools(m,d,p):progress+'<small>Prediction '+(book.at+1)+' of 6 · '+time(m)+'</small><h2>'+title+'</h2><p>'+question+'</p>'
  if(!free&&!book.order)book.order=shuffle([0,1,2])
  const choices=free?'':marked?'<div id=clockAnswer tabindex="-1" role=status class="revFeedback '+(win?'pass':'retry')+'"><strong>'+(win?'✓ Correct':'You chose '+result[book.pick][0].toLowerCase()+' · '+result[book.pick][1].toLowerCase())+'</strong>'+explain(o,p)+
   (win?complete()?btn('Experiment with both clocks →','Clocks.mode(1)'):btn('Next prediction →','Clocks.next()'):btn('Try again','Clocks.retry()'))+'</div>':
   '<div class=clockChoices>'+book.order.map(i=>btn('<b>'+result[i][0]+'</b><span>'+result[i][1]+'</span>','Clocks.predict('+i+')','clockChoice')).join('')+'</div>'
  const details=Layout.fold('How the model works','<p>This fictional shop makes one new connection per test. Its resolver keeps a single address until expiry. We ignore browser caching, DNS prefetch and other servers between the edge and origin. TLS succeeds and the image can be shared. The edge must check stale content before reuse.</p><p>Every test starts again at noon. The clocks show what remains just before the request. Expiry alone does not send a request. The fresh lookup uses a resolver with no saved record. Deleting the photo affects only this edge.</p><a href="https://techdocs.akamai.com/delivery-mgr-rules/docs/learn-about-caching" target="_blank" rel="noopener">Delivery Manager caching ↗</a><a href="https://www.rfc-editor.org/rfc/rfc9111.html#section-4.2" target="_blank" rel="noopener">HTTP freshness ↗</a><a href="https://www.rfc-editor.org/info/rfc7719/" target="_blank" rel="noopener">DNS terminology ↗</a>')
  const onward=complete()?'<div class=clockSolved>'+pixel(6,40)+'<b>6 / 6 solved</b>'+btn('Try a cache rollout →',"Study.open('release')",'pathText')+'</div>':''
  const body='<section class=clocksPage>'+back('All simulators','Sims.hub()')+tabs+intro+'<div class=revPanel>'+prompt+'<div id=clockDisplay aria-live="'+(free?'polite':'off')+'">'+display()+'</div>'+choices+'</div>'+onward+
   (free?btn('Reset experiment','Clocks.reset()','revWatch'):'')+details+Layout.fold('Practise the parts',btn('DNS and domains',"Study.start('edge','e1')",'spLink')+btn('Edge caching',"Study.start('edge','e3')",'spLink'))+'</section>'
  save();page(1,'Two clocks, one shop',body)
 }
 function change(fn){
  const y=window.scrollY,target=document.activeElement?.getAttribute?.('data-click');fn();open()
  if(y)scrollTo(0,y)
  if(target)Array.from(document.querySelectorAll('.clockTools button')).find(b=>b.getAttribute('data-click')===target)?.focus({preventScroll:true})
 }
 function step(i){
  if(!tasks[i])return
  book.at=i;book.pick=null;book.order=null;book.sandboxMode=false;open()
  $('.clockSteps')?.scrollIntoView?.({block:'start'})
 }
 function next(){
  const i=tasks.findIndex((_,i)=>i>book.at&&!book.won.includes(i))
  step(i<0?tasks.findIndex((_,i)=>!book.won.includes(i)):i)
 }
 function predict(i){
  if(!result[i]||book.sandboxMode||book.pick!=null)return
  change(()=>{
   book.pick=i
   if(i===compute(...point()).id&&!book.won.includes(book.at))book.won.push(book.at)
  })
  $('#clockAnswer')?.focus?.({preventScroll:true})
  $('#clockAnswer')?.scrollIntoView?.({block:'nearest'})
 }
 function mode(i){
  book.sandboxMode=!!i;open()
  if(book.at||book.won.length)$('.clocksPage .studyTabs')?.scrollIntoView?.({block:'start'})
 }
 function move(n){
  if(!book.sandboxMode||!Number.isInteger(n)||n<0||n>6)return
  book.sandbox.minute=n;save()
  $('#clockNow').textContent=time(n);$('#clockSlide').setAttribute('aria-valuetext',time(n))
  $('#clockDisplay').innerHTML=display()
 }
 function toggle(k){
  if(k==='dns'||k==='purge')change(()=>{book.sandbox[k]=!book.sandbox[k]})
 }
 return {open,entry,mode,move,predict,next,toggle,step,compute,retry:()=>step(book.at),reset:()=>change(()=>{book.sandbox={minute:1,dns:false,purge:false}})}
})()
