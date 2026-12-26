// Match the diagrams to the narration clock. Device speech and captions work independently.
const Cinema=(()=>{
 const esc=htmlSafe
 const library={},levels=Object.fromEntries(Trail.levels.map(l=>[l.key,l]))
 const glyph={
  P:'<rect x="-16" y="-25" width="32" height="50" rx="7" fill="#eef6ff"/><rect x="-12" y="-19" width="24" height="35" rx="2" fill="#69dcff"/><path d="M-6 -6v5M6 -6v5M-4 5q4 4 8 0M-2 20h4"/>',
  H:'<path fill="#ffe1a2" d="M-22 -10h44v31h-44z"/><path fill="#9ceaff" d="M-16 -3h14v13h-14zm21 0h11v24H5z"/><path fill="#ff8794" d="M-19 -22h38l7 14q-5 9-13 2-6 7-13 0-7 7-13 0-8 7-13-2z"/><path stroke="white" d="M-9 -19l-3 10M9 -19l3 10"/>',
  D:'<rect x="-21" y="-21" width="42" height="42" rx="5" fill="#afbcff"/><path d="M-21 -7h42m-42 14h42M-13 -14h12m-12 14h12m-12 14h12"/><path stroke="#21ffb7" stroke-width="5" d="M12 -14h.1M12 0h.1M12 14h.1"/>',
  C:'<rect x="-24" y="-20" width="48" height="39" rx="5" fill="#a4afff"/><path fill="#203c5b" d="M-19 -13h38v26h-38z"/><path stroke="#72ffca" d="M-12 -6l6 6-6 6M1 6h10"/>',
  F:'<path fill="#fff3cc" d="M-17 -23H6L17 -12v35h-34z"/><path fill="#ffb269" d="M6 -23v11h11"/><path d="M-9 -5H6M-9 2H9M-9 9H2"/>',
  T:'<circle r="22" fill="#ffdc78"/><circle r="16" fill="#fff9db"/><path d="M0 -12V0L9 4M-4 -26h8"/>',
  R:'<path fill="#72d5ff" d="M-24 -12h48V15h-48z"/><path d="M-15 -12v-12m30 12v-12M-17 1h33m-6 -6 6 6-6 6m-20-12-6 6 6 6"/>',
  S:'<rect x="-27" y="-14" width="54" height="29" rx="4" fill="#94c7ff"/><path fill="#253151" d="M-21 -3h8v10h-8zM-10 -3h8v10h-8zM2 -3h8v10H2zM13 -3h8v10h-8z"/><path stroke="#25ffbe" d="M-20 -9h5m5 0h5m5 0h5"/>',
  K:'<path fill="#4edac4" d="M0 -24l21 8v14q-1 16-21 27-20-11-21-27v-14z"/><path fill="white" d="M-7 -3a7 7 0 1 1 10 6l2 8h-10l2-8z"/>',
  W:'<path stroke="#62e5ff" stroke-width="6" d="M-24 -7q24-23 48 0M-15 2q15-15 30 0M-6 11q6-6 12 0"/><circle cy="19" r="5" fill="#ffdf75"/>',
  G:'<rect x="-24" y="-20" width="48" height="40" rx="5" fill="#c6d6ff"/><path fill="#273962" d="M-19 -15h38v30h-38z"/><path stroke="#6dffcc" d="M-16 5h6l4-13 8 18 6-14 4 5h4"/>',
  L:[10,0,-10].map((y,i)=>'<path fill="'+['#6ac6ff','#c3adff','#67f3db'][i]+'" d="M-23 '+y+'l23-11 23 11-23 11z"/>').join(''),
  B:'<rect x="-14" y="-21" width="28" height="45" rx="4" fill="#78e9ad"/><path d="M-5 -25H5"/><path fill="#ffe183" d="M4 -15L-9 5H0L-3 16 10 -3H1z"/>'
 }
 const prefs=state.cinema??={seen:{},rate:1,voice:'',muted:false}
 for(const row of filmScripts){
  const [key,actors,...parts]=row.split('|'),level=levels[key]
  const scenes=parts.map(p=>{
   const i=p.indexOf(' '),j=p.indexOf(':')
   return {move:p.slice(0,i),title:p.slice(i+1,j),text:p.slice(j+1)}
  })
  library[key]={key,check:filmChecks[key],chapter:level?.chapter.i??5,title:level?.title||(key==='e4'?'Staging and production':'Where did the 403 come from?'),actors:actors.split('~').map(s=>[s[0],s.slice(2)]),scenes}
 }
 for(const w of Walks.entries){
  library[w.key]=w.chapter==='security'?{...w,chapter:Trail.chapters.length}:w
  storyQuestions[w.key]=w.prediction
 }
 // Keep the walk catalogue immutable. A film adds a case after its original scenes.
 for(const item of Object.values(library)){
  library[item.key]={...item,scenes:[...item.scenes,{...workedCases[item.key],move:'1'}]}
 }
 const chapters=[...Trail.chapters,{i:Trail.chapters.length,title:'Security+'}]
 const films=Object.values(library).sort((a,b)=>a.chapter-b.chapter||(levels[a.key]?.id??500)-(levels[b.key]?.id??500))
 const art=(f,i,still=false,story=false)=>f.scenes[i].steps?workedPicture(f,i,still):f.anchor?walkPicture(f,i,still,glyph,story):(story&&illustratedScene(f,i,still))||lessonPicture(f,i,still,glyph,story)
 let prompt=null,attempted=false
 let captions=[],page=-1,position=0
 const inStory=()=>!prefs.diagram&&f&&index<f.scenes.length
 function pages(f,i){
  const words=f.scenes[i].text.split(/\s+/), [, ...cuts]=storyBeats[f.key+'-'+i]
  let start=0
  return cuts.map(([count,end])=>{
   const text=words.slice(start,count).join(' ')
   start=count
   return {text,end}
  })
 }
 function draw(){
  const story=inStory(),c=f.scenes[index]
  const heading=story||c.steps?'<div class="storyHead"><h2>'+esc(c.title.replace(/12\.(\d\d)/g,'12:$1'))+'</h2></div>':''
  $('#filmStage').innerHTML=heading+art(f,index,still(),story)
  $('#filmPaper').checked=!!prefs.diagram
  $('#filmCount').textContent=(c.steps?'Worked example ·':'Scene')+' '+(index+1)+' / '+f.scenes.length
  captions=story&&!held&&!still()&&(usesTrack()||prefs.muted||quiet)?pages(f,index):[]
  $('#filmLines').classList.toggle('shortLines',!!captions.length)
  page=-1
  if(usesTrack()||prefs.muted||quiet||!playing||held)$('.filmArt')?.pauseAnimations?.()
  fraction(position)
 }
 function paper(){
  if(!f||index>=f.scenes.length)return
  prefs.diagram=!prefs.diagram;save()
  if(!track&&playing&&!usesTrack()&&!prefs.muted&&!quiet)return scene(index)
  draw()
 }
 const sound=window.speechSynthesis,canSpeak=!!sound&&!!window.SpeechSynthesisUtterance
 const still=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
 const voiceQuality=v=>Number(/natural|neural|premium|enhanced/i.test(v.name))*8+Number(!!v.localService)*2+Number(v.lang==='en-GB')
 const voices=()=>canSpeak?sound.getVoices().filter(v=>/^en([-_]|$)/i.test(v.lang)).sort((a,b)=>voiceQuality(b)-voiceQuality(a)):[]
 const root=()=>$('#filmRoom')
 let resumeAfterText=false
 let f,index,held=false,playing=false,generation=0,clock,watchdog,utterance,fromList=false,quiet=false,filter='',answers,feedback=''
 const termPattern=new RegExp('\\b('+Object.keys(studioTerms).sort((a,b)=>b.length-a.length).join('|')+')\\b','g')
 function spoken(s){
  return s.replace(termPattern,m=>studioTerms[m]).replaceAll('*.','star dot ')
   .replace(/(\w)\.(?=[a-z])/g,'$1 dot ').replace(/\/(\d+)\b/g,' slash $1')
   .replace(/(\d+) ms\b/g,'$1 milliseconds').replace(/(\d+) (k?)m\b/g,(_,n,k)=>n+(k?' kilometres':' metres'))
   .replaceAll(' init ',' innit ').replaceAll('Init ','Innit ').replaceAll('’',"'").trim()
 }
 // One audio element stays unlocked across scene changes on mobile browsers.
 const studio=typeof window.Audio==='function'?new window.Audio():null
 let deviceStart=0,deviceDuration=0,pausedAt=null,deviceFallback=false
 const usesDevice=()=>canSpeak&&!prefs.muted&&!quiet&&!usesTrack()
 const usesTrack=()=>!!studio&&!deviceFallback&&!prefs.voice&&!prefs.muted&&!quiet
 let track=null, frame, ahead=null, waitNotice=null
 const clipPath=id=>'/voice-'+f.key+'-'+id+'.mp3'
 // Keep one private clip ahead in memory. Never write lesson audio to browser storage.
 function dropAhead(){
  if(!ahead)return
  ahead.controller.abort()
  ahead=null
 }
 async function prepareNext(id){
  if(id==='why'||id==='q'||prefs.step||!usesTrack()||!window.fetch||!window.AbortController||!window.URL?.createObjectURL)return
  const next=id+1===f.scenes.length?'q':id+1
  const path=clipPath(next)
  if(ahead?.path===path)return
  dropAhead()
  const slot=ahead={path,controller:new window.AbortController()}
  try{
   const response=await window.fetch(path,{signal:slot.controller.signal,cache:'no-store',credentials:'same-origin',priority:'low'})
   if(!response.ok||!/^audio\/mpeg\b/i.test(response.headers.get('content-type')||''))throw Error('No audio')
   const blob=await response.blob()
   if(ahead===slot&&blob.size)slot.blob=blob
  }catch{
   // A normal media request can still succeed when this scene is reached.
   if(ahead===slot)ahead=null
  }
 }
 function sourceFor(id){
  const path=clipPath(id)
  const blob=ahead?.path===path&&ahead.blob
  dropAhead()
  if(blob){
   try{return track.url=window.URL.createObjectURL(blob)}catch{}
  }
  return path
 }
 // Browsers emit waiting even for a locally buffered source swap.
 // Keep brief waits invisible and bound the total time until voice fallback.
 function endWait(){
  clearTimeout(watchdog);clearTimeout(waitNotice);waitNotice=null
  const notice=$('#filmBuffer')
  if(notice)notice.textContent=''
 }
 function beginWait(active){
  if(waitNotice!==null)return
  waitNotice=setTimeout(()=>{
   if(playing&&track===active)$('#filmBuffer').textContent='Buffering audio'
  },1000)
  watchdog=setTimeout(active.fallback,6500)
 }
 function fraction(p){
  p=Math.min(1,Math.max(0,p))
  position=p
  if(captions.length){
   const n=captions.findIndex(c=>p<c.end||c.end===1)
   if(n!==page){page=n;$('#storyCaption').textContent=captions[n].text}
  }
  const seek=$('#filmSeek')
  if(seek&&!seek.hidden){
   const next=String(Math.round(p*1000))
   if(seek.dataset?.position!==next){
    if(seek.dataset)seek.dataset.position=next
    seek.value=next
    seek.style?.setProperty?.('--played',(p*100)+'%')
    seek.setAttribute('aria-valuetext',Math.round(p*100)+'% of scene')
   }
  }
  if(index<f.scenes.length&&!usesDevice()){
   const seconds=track&&Number.isFinite(studio.duration)?studio.duration:storyBeats[f.key+'-'+index][0]
   const left=Math.ceil(seconds*(1-p)/prefs.rate)+'s',counter=$('#filmTime')
   if(counter&&counter.textContent!==left)counter.textContent=left
  }
  if(!still())$('.filmArt')?.setCurrentTime?.(p*6)
  const parts=document.querySelectorAll(feedback?'#filmQuiz .filmPhrase':'#filmLines .filmPhrase')
  for(const part of parts)part.classList.toggle('saying',p>=Number(part.dataset.start)&&p<Number(part.dataset.end))
 }
 function clearTrack(){
  if(frame)window.cancelAnimationFrame?.(frame)
  frame=null
  if(!track)return
  endWait()
  if(track.url)window.URL.revokeObjectURL(track.url)
  track=null
  studio.onloadedmetadata=studio.onended=studio.onerror=studio.onplaying=studio.onwaiting=null
  studio.pause()
 }
 function spin(){
  if(!track||!playing)return
  if(studio.duration>0&&Number.isFinite(studio.duration)){
   if(Math.abs((track.last??-1)-studio.currentTime)>=.016){
    fraction(studio.currentTime/studio.duration)
    track.last=studio.currentTime
   }
  }
  frame=window.requestAnimationFrame?.(spin)
 }
 function startAudio(){
  const active=track
  if(!active)return
  const attempt=active.attempt=(active.attempt||0)+1
  beginWait(active)
  try{
   studio.playbackRate=prefs.rate
   studio.play().catch(e=>{
    if(track!==active||!playing||active.attempt!==attempt)return
    if(e.name==='NotAllowedError'){
     toggle()
     $('#filmStatus').textContent='Tap Resume to play the narration.'
    }else active.fallback()
   })
  }catch{active.fallback()}
 }
 function record(id,line,done,from=0){
  const ticket=++generation
  const current=()=>track?.ticket===ticket&&ticket===generation
  function fallback(){
   if(!current()||!playing)return
   clearTrack()
   if(prefs.muted&&f.scenes[index])return captionRun(done,position)
   deviceFallback=true
   $('#filmTime').textContent=''
   for(const part of document.querySelectorAll('.filmPhrase'))part.classList.remove('saying')
   $('#filmStatus').textContent='Using the device voice for this line.'
   captions=[]
   $('#filmLines').classList.toggle('shortLines',false)
   if(index<f.scenes.length){
    fraction(0)
    deviceClock()
   }
   tools()
   listen(spokenLine(line),done)
  }
  track={ticket,fallback}
  $('#filmSeek').disabled=false
  $('#filmTime').textContent=''
  studio.onplaying=()=>{
   if(!current()||!playing)return
   endWait()
   prepareNext(id)
   $('#filmStatus').textContent=''
   if(frame)window.cancelAnimationFrame?.(frame)
   spin()
  }
  studio.onwaiting=()=>{
   if(!current()||!playing)return
   beginWait(track)
  }
  studio.onerror=fallback
  studio.onended=()=>{
   if(!current()||!playing)return
   $('#filmTime').textContent=''
   fraction(1);clearTrack()
   clock=setTimeout(()=>{if(ticket===generation)done()},inStory()?260:350)
  }
  $('.filmArt')?.pauseAnimations?.()
  fraction(from)
  studio.muted=false
  studio.onloadedmetadata=()=>{
   if(!current()||!from||!Number.isFinite(studio.duration))return
   studio.currentTime=studio.duration*from
   from=0
  }
  studio.src=sourceFor(id)
  if(studio.readyState>=1)studio.onloadedmetadata()
  studio.preservesPitch=true
  startAudio()
 }
 function deviceClock(){
  const svg=$('.filmArt')
  if(!svg||still())return
  deviceDuration=storyBeats[f.key+'-'+index][0]*1000/prefs.rate
  deviceStart=Date.now()
  svg.pauseAnimations?.()
  const tick=()=>{
   if(!playing||svg!==$('.filmArt')||!utterance)return
   fraction((Date.now()-deviceStart)/deviceDuration)
   if(position<1)frame=window.requestAnimationFrame?.(tick)
  }
  frame=window.requestAnimationFrame?.(tick)
 }
 // Caption playback and seeking use the same timebase as the recording.
 function captionRun(done,from=0){
  const timing=f.scenes[index]&&storyBeats[f.key+'-'+index]
  if(!timing)return
  const ticket=++generation,wait=timing[0]*1000/prefs.rate,start=Date.now()-from*wait
  const tick=()=>{
   if(ticket!==generation||!playing)return
   fraction((Date.now()-start)/wait)
   if(position<1)frame=window.requestAnimationFrame?.(tick)
  }
  tick()
  clock=setTimeout(()=>{if(ticket===generation)done()},(1-from)*wait+400)
 }
 function seek(value){
  if(!f||prompt||held||index>=f.scenes.length||!Number.isFinite(+value))return
  const p=Math.max(0,Math.min(1,+value/1000))
  if(track){
   if(!Number.isFinite(studio.duration)||!studio.duration)return
   studio.currentTime=studio.duration*p
   fraction(p)
   $('#filmTime').textContent=Math.ceil(studio.duration*(1-p)/prefs.rate)+'s'
  }else if(quiet||prefs.muted||pausedAt!==null){
   const run=playing
   stop();playing=run;fraction(p)
   if(run)captionRun(sceneEnd,p)
   else{pausedAt=p;tools()}
  }
 }
 function takeaway(){
  return '<div class="filmTakeaway"><strong>Takeaway</strong> '+esc(filmTakeaways[f.key])+'</div>'
 }
 function transcript(){
  if(!f||prompt||index>=f.scenes.length)return
  const panel=$('#filmText'),shown=panel.hidden
  panel.hidden=!shown
  $('.filmView').hidden=shown
  $('#filmRead').setAttribute('aria-expanded',String(shown))
  root().scrollTop=0
  if(shown){
   resumeAfterText=playing
   if(playing)toggle()
   panel.innerHTML='<div class="scriptHead"><h2>Scenes & transcript</h2>'+action('Back','transcript()')+'</div>'+
    f.scenes.map((c,i)=>action('<b>'+(i+1)+' · '+(c.steps?'Worked example · ':'')+esc(c.title)+'</b><span>'+esc(c.text)+'</span>','jump('+i+')',i===index?'currentLine':'scriptLine')).join('')+
    takeaway()+action('Go to the question →','jump('+f.scenes.length+')','scriptTest')
   const current=$('#filmText .currentLine')
   current?.setAttribute('aria-current','step')
   current?.focus?.({preventScroll:true})
   current?.scrollIntoView?.({block:'nearest'})
  }else{
   $('#filmRead')?.focus?.({preventScroll:true})
   if(resumeAfterText&&!document.hidden&&!playing)toggle()
   resumeAfterText=false
  }
 }
 function jump(n){
  if(!f||!Number.isInteger(n)||n<0||n>f.scenes.length)return
  resumeAfterText=false
  scene(n)
  if(n<f.scenes.length)$('#filmPlay')?.focus?.({preventScroll:true})
 }
 function narrate(line,done){
  if(usesTrack())return record(feedback?'why':index===f.scenes.length?'q':index,line,done)
  listen(spokenLine(line),done)
 }
 function spokenLine(line){
  return index===f.scenes.length&&!feedback
   ?f.check[0]+' '+line+' First option. '+answers[0]+'. Second option. '+answers[1]+'.'
   :line
 }
 function phrases(line,id=index===f.scenes.length?'q':index){
  if(!usesTrack()||still())return esc(line)
  // Avoid lookbehind so this file can also load in older Safari versions.
  const groups=line.replace(/([.?!])\s+/g,'$1\0').split('\0')
  const breaks=typeof studioCuts==='undefined'?[]:studioCuts[f.key+'-'+id]||[]
  let pos=0
  return groups.map((s,i)=>{
   const start=breaks[i-1]??(pos/line.length)
   pos+=s.length+1
   return '<span class="filmPhrase" data-start="'+start+'" data-end="'+(breaks[i]??(pos/line.length))+'">'+esc(s)+'</span>'
  }).join(' ')
 }
 function stop(){
  generation++;playing=false;clearTrack();clearTimeout(clock);clearTimeout(watchdog)
  if(utterance){utterance=null;sound.cancel()}
  $('.filmArt')?.pauseAnimations?.()
 }
 function close(){
  dropAhead();stop();prompt=null;if(studio){studio.removeAttribute('src');studio.load()}f=null;selection=null;filter='';root().close();root().innerHTML='';if(opener?.isConnected)opener.focus?.({preventScroll:true});opener=null;if(location.hash==='#films')history.replaceState(null,'',location.pathname+(location.search||''))
 }
 function listen(line,done){
  const ticket=++generation
  let ended=false
  function advance(wait=350){
   if(ended||ticket!==generation)return
   ended=true;clearTimeout(watchdog);utterance=null
   clock=setTimeout(()=>{if(ticket===generation)done()},wait)
  }
  const duration=Math.max(5300,line.split(/\s+/).length*403/prefs.rate)
  function silent(){
   if(ticket!==generation||ended)return
   quiet=true
   if($('#filmStatus'))$('#filmStatus').textContent='Captions only. Check your English speech settings, then retry.'
   tools()
   if(f.scenes[index]){
    ended=true;clearTimeout(watchdog);utterance=null
    if(frame)window.cancelAnimationFrame?.(frame)
    draw()
    captionRun(done)
   }else advance(duration)
  }
  if(prefs.muted||quiet)return f.scenes[index]?captionRun(done):advance(duration)
  if(!canSpeak)return silent()
  try{
   const u=utterance=new window.SpeechSynthesisUtterance(spoken(line))
   const all=voices(),v=all.find(v=>v.voiceURI===prefs.voice)||all.find(v=>/natural|neural|premium|enhanced/i.test(v.name))||all.find(v=>v.localService)||all[0]
   if(v)u.voice=v
   u.lang=v?.lang||'en-GB'
   u.rate=prefs.rate*(/\b[A-Z]{2,}|\d/.test(line)?.94:.98)
   if(usesDevice()&&!still()&&index<f.scenes.length){
    const words=u.text||spoken(line)
    // When supported, let actual word boundaries correct the estimated clock.
    u.onboundary=e=>{
     if(ticket!==generation||ended||!playing||e.name!=='word'||!e.charIndex)return
     const p=Math.min(.985,e.charIndex/words.length)
     if(Math.abs(position-p)>.05)deviceStart=Date.now()-p*deviceDuration
    }
   }
   const start=Date.now()
   u.onend=()=>Date.now()-start<350&&line.length>22?silent():advance()
   u.onerror=silent
   watchdog=setTimeout(()=>{
    if(ticket!==generation||ended)return
    silent();sound.cancel()
   },duration*2+4000)
   sound.speak(u)
  }catch{silent()}
 }
 const action=(t,cmd,c='')=>'<button type="button" class="'+c+'" data-click="Cinema.'+cmd+'">'+t+'</button>'
 const filmIcon='<svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true"><rect x="2" y="4" width="28" height="24" rx="6" fill="#007772"/><path d="M13 10l10 6-10 6z" fill="#fff0a9"/><path stroke="#a9fff0" stroke-width="2" stroke-dasharray="3 3" d="M6 8h20M6 24h20"/></svg>'
 function preview(key,choice,initial=false){
  return walkPreview(key,choice,glyph,initial||still())
 }
 const duration=n=>n<60?n+'s':Math.floor(n/60)+'m '+String(n%60).padStart(2,'0')+'s'
 function poster(key,example,choice=0){
  const item=library[key]
  if(!item)return ''
  const seconds=Math.ceil(item.scenes.reduce((n,_,i)=>n+storyBeats[key+'-'+i][0],0))
  const thumb=example||item.anchor?preview(example||key,choice,true):art(item,0,true,true).replace('class="filmArt"','class="walkThumb"').replace('role="img"','aria-hidden="true"')
  const info=(prefs.seen[key]?'✓ Replay':'Watch')+' · '+duration(seconds)
  return action('<span class="posterCopy"><small>'+(item.topic?esc(item.topic):'Animated lesson')+'</small><strong>'+esc(example==='p0'?'Who stopped the order?':/^n[0-9]+$/.test(key)?netFocus[+key.slice(1)][1]:item.title)+'</strong><span class="posterPlay"><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M6 3l11 7-11 7z" fill="currentColor"/></svg><span data-watch="'+key+'">'+info+'</span></span></span>'+thumb,"open('"+key+"')",'lessonPoster')
 }
 function entry(k,hub=false){
  if(!hub&&!library[k])return ''
  const key=hub?'collection()':"open('"+k+"')"
  return action(filmIcon+'<span><b>'+(hub?'Animated lessons':'Watch the animation')+'</b><small>'+(hub?films.length+' short lessons · audio & captions':(prefs.seen[k]?'Replay · ':'')+esc(workedCases[k].title))+'</small></span><strong>›</strong>',key,'filmEntry')
 }
 let selection=null
 function collection(id){
  selection=Study.all.find(c=>c.id===id)||null
  filter='';list()
 }
 const playlist=()=>selection?Study.filmKeys(selection).map(k=>library[k]).filter(Boolean):films
 const bar=(title,back=false)=>'<div class="filmTop">'+(back?action('‹ All','list()'):'')+'<b>'+esc(title)+'</b><button class="filmX" type="button" aria-label="Close animation" data-click="Cinema.close()">✕</button></div>'
 let opener
 function show(body){
  const d=root()
  d.innerHTML=body
  if(!d.open){opener=document.activeElement;d.showModal()}
  d.scrollTop=0
  d.oncancel=e=>{e.preventDefault();close()}
 }
 function list(){
  dropAhead();stop();f=null;prompt=null
  show(bar(selection?esc(selection.title):'Animated lessons')+'<div class="filmShelf"><input aria-label="Find an animation" type="search" placeholder="Search DNS, caching, subnetting…" data-input="Cinema.search(this.value)"><div id="filmResults"></div></div>')
  $('.filmShelf input').value=filter;search(filter)
 }
 const filmRow=v=>action('<i>'+(prefs.seen[v.key]?'✓':'▶')+'</i><span>'+(v.topic?'<small>'+esc(v.topic)+'</small>':'')+esc(v.title)+'</span><small>'+duration(Math.ceil(v.scenes.reduce((s,_,i)=>s+storyBeats[v.key+'-'+i][0],0)))+'</small>',"open('"+v.key+"',true)",'filmRow')
 function search(s){
  filter=s;const term=s.trim().toLowerCase()
  if(selection){
   const list=playlist(),rows=list.filter(v=>[v.title,v.topic||"",storyQuestions[v.key].question,...v.scenes.flatMap(c=>[c.title,c.text])].join(' ').toLowerCase().includes(term))
   $('#filmResults').innerHTML='<p>'+list.filter(v=>prefs.seen[v.key]).length+' of '+list.length+' checks solved</p>'+
    (rows.map(v=>filmRow(v)).join('')||'<p>No matching animations in this set.</p>')+action('Browse all animations','collection()','filmDone')
   return
  }
  let html=term?'':action('<span><small>Edge caching · Worked example</small><b>Why is the menu still £4?</b></span>'+filmIcon,"open('e3',true,true)",'storyPick')+
   '<p>Chapters <span>'+Object.keys(prefs.seen).length+' of '+films.length+' checks solved</span></p>'
  for(const ch of chapters){
   const rows=films.filter(v=>v.chapter===ch.i&&[ch.title,v.title,v.topic||"",storyQuestions[v.key].question,...v.scenes.flatMap(c=>[c.title,c.text])].join(' ').toLowerCase().includes(term))
   if(!rows.length)continue
   html+='<details '+(term?'open':'name=filmChapters')+'><summary>'+esc(ch.title)+' · '+rows.length+'</summary>'+rows.map(filmRow).join('')+'</details>'
  }
  $('#filmResults').innerHTML=html||'<p>No matching animations. Try a shorter word.</p>'
 }
 function symbol(kind){
  const paths={
   next:'M5 4l11 8-11 8ZM19 4v16',
   sound:'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6m3-9q6 6 0 12',
   mute:'M3 9h4l5-4v14l-5-4H3zM16 9l6 6m0-6-6 6',
   settings:'M3 6h3m5 0h10M3 12h10m5 0h3M3 18h3m5 0h10M6 6a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M13 12a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M6 18a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0',
   list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11'
  }
  return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[kind]+'"/></svg>'
 }
 function open(k,shelf=false,story=false){
  prompt=null;attempted=false
  if(story)prefs.diagram=false
  dropAhead();stop();f=library[k];fromList=shelf;quiet=false
  show(bar(f.title,shelf)+
   '<div class="filmView"><div class="filmCanvas"><div id="filmStage"></div><div id="filmLines"></div></div>'+
   '<div id="filmGuess"></div><div id="filmQuiz"></div>'+
   '<div class="filmRail"><small id="filmCount"></small><input type="range" id="filmSeek" aria-label="Seek within this scene" min="0" max="1000" value="0" data-input="Cinema.seek(this.value)"><small id="filmTime"></small></div>'+
   '<div class="filmTransport"><div class="filmMain"><button type="button" id="filmPlay" data-click="Cinema.toggle()"></button><small role="status" id="filmBuffer"></small></div>'+
   '<button type="button" class="filmNext" aria-label="Next scene" title="Next scene" data-click="Cinema.skip(1)">'+symbol('next')+'</button>'+
   '<button id="filmRead" type="button" title="Scenes and transcript" aria-label="Scenes and transcript" aria-expanded="false" aria-controls="filmText" data-click="Cinema.transcript()">'+symbol('list')+'Scenes</button>'+
   '<button id="filmAudio" type="button" data-click="Cinema.mute()"></button>'+
   '<button id="filmMore" type="button" title="Playback settings" aria-label="Playback settings" aria-controls="filmSettings" aria-expanded="false" data-click="Cinema.settings()">'+symbol('settings')+'</button></div>'+
   '<small role="status" id="filmStatus"></small></div><section id="filmText" hidden></section>'+
   '<div id="filmSettings" hidden><h2>Playback settings</h2>'+
   '<label>Narration speed<select id="filmSpeed">'+[.75,.9,1,1.1,1.25,1.5].map(n=>'<option value="'+n+'">'+n+'×</option>').join('')+'</select></label>'+
   '<label>Narrator<select id="filmVoice"></select></label>'+
   '<label><input type="checkbox" id="filmPaper">Study diagram with full text</label>'+
   '<label id="filmMode"><input type="checkbox" id="filmStep">Pause after each scene</label>'+
   '<label id="filmPredict"><input type="checkbox" id="filmAsk">Ask me to predict what happens</label>'+
   action('Done','applySettings()','filmDone')+'</div>')
  resumeAfterText=false
  $('#filmText').hidden=true
  resumeAfterSettings=false
  $('#filmSettings').hidden=true
  fillVoices();scene(0)
 }
 let resumeAfterSettings=false
 function settings(){
  if(!f||prompt)return
  fillVoices()
  resumeAfterSettings=playing
  if(playing)toggle()
  $('#filmSpeed').value=String(prefs.rate)
  $('#filmPaper').checked=!!prefs.diagram
  $('#filmStep').checked=!!prefs.step
  $('#filmAsk').checked=!!prefs.predict
  $('.filmView').hidden=true
  $('#filmSettings').hidden=false
  $('#filmMore').setAttribute('aria-expanded','true')
  root().scrollTop=0
  $('#filmSpeed').focus()
 }
 function applySettings(){
  const narrator=$('#filmVoice').value,changed=narrator!==prefs.voice
  const late=$('#filmAsk').checked&&!prefs.predict&&(attempted||index>=storyQuestions[f.key].scene)
  prefs.predict=$('#filmAsk').checked
  prefs.step=$('#filmStep').checked
  $('#filmSettings').hidden=true
  $('.filmView').hidden=false
  $('#filmMore').setAttribute('aria-expanded','false')
  $('#filmMore').focus({preventScroll:true})
  speed($('#filmSpeed').value)
  if($('#filmPaper').checked!==!!prefs.diagram)paper()
  if(changed){
   pausedAt=null;dropAhead()
   prefs.voice=narrator;quiet=false;save()
   if(track)stop()
   if(!resumeAfterSettings&&!held&&index<f.scenes.length)scene(index,false)
  }
  tools()
  if(held&&!prefs.step)advanceScene()
  else if(resumeAfterSettings&&!playing&&!document.hidden)toggle()
  if(late)$('#filmStatus').textContent='Predictions start on replay. Choose scene 1 to restart.'
  resumeAfterSettings=false
 }
 function predict(){
  prefs.predict=!prefs.predict;save()
  if(f&&!prompt)tools()
 }
 function advanceScene(){
  const n=index+1
  if(!prefs.predict||attempted||n!==storyQuestions[f.key].scene)return scene(n)
  stop();fraction(1);held=false;attempted=true
  const q=storyQuestions[f.key]
  prompt={n,q,choices:shuffle([q.right,q.wrong]),answered:false}
  const box=$('#filmGuess')
  box.innerHTML='<small>What happens next?</small><h3>'+esc(q.question)+'</h3><div id="guessOptions">'+
   prompt.choices.map((v,i)=>action(esc(v),'guess('+i+')')).join('')+'</div>'+action('Skip and watch →','reveal()','skipGuess')
  root().scrollTop=0
  $('#filmGuess button')?.focus({preventScroll:true})
 }
 function guess(choice){
  if(!prompt||prompt.answered||![0,1].includes(choice))return
  prompt.answered=true
  const {q,choices}=prompt,correct=choices[choice]===q.right
  $('#filmGuess').innerHTML='<small>'+(correct?'Correct':'Check the evidence')+'</small><h3>'+esc(q.right)+'</h3><p>'+esc(q.reason)+'</p>'+action('Watch what happens →','reveal()','seeGuess')
  $('#filmGuess button')?.focus({preventScroll:true})
 }
 function reveal(){
  if(prompt){scene(prompt.n);$('#filmPlay')?.focus({preventScroll:true})}
 }
 function fillVoices(){
  if(!$('#filmVoice')||$('#filmSettings')?.hidden===false)return
  const options=voices()
  $('#filmVoice').innerHTML=(studio?'<option value="">Studio voice</option>':'')+'<option value="'+(studio?'device':'')+'" '+(prefs.voice==='device'?'selected':'')+'>Device voice</option>'+options.map(v=>'<option value="'+esc(v.voiceURI)+'" '+(prefs.voice===v.voiceURI?'selected':'')+'>'+esc(v.name)+'</option>').join('')
  $('#filmVoice').disabled=!studio&&!options.length
 }
 function tools(){
  const ready=held&&prefs.predict&&!attempted&&index+1===storyQuestions[f.key].scene
  const test=index===f.scenes.length
  $('#filmMode').hidden=test
  $('#filmSeek').hidden=test||held||usesDevice()
  $('#filmRead').hidden=test
  $('#filmMore').hidden=test
  $('.filmRail').hidden=test
  $('#filmSeek').disabled=!track&&!prefs.muted&&!quiet&&pausedAt===null
  const soundLabel=quiet?'Retry voice':prefs.muted?'Turn voice on':'Mute voice'
  const audio=$('#filmAudio')
  audio.innerHTML=symbol(quiet||prefs.muted?'mute':'sound')
  audio.setAttribute('aria-label',soundLabel)
  audio.setAttribute('title',soundLabel)
  const button=$('#filmPlay'),next=$('.filmNext')
  const canResume=track||pausedAt!==null
  const final=index===f.scenes.length-1
  const label=ready?'Predict':held?(final?'Question':'Continue'):playing?'Pause':canResume?'Resume':test?'Listen':'Replay'
  button.textContent=label
  button.setAttribute('aria-label',ready?'Predict what happens':held?(final?'Try the question':'Continue to next scene'):label)
  button.setAttribute('data-state',playing?'pause':'play')
  // Keep the speaker available for a learner who muted the question.
  const silentCheck=test&&!!(prefs.muted||quiet)
  $('.filmView').classList.toggle('silentCheck',silentCheck)
  $('.filmMain').hidden=silentCheck
  next.hidden=held||test
  const name=final?'Go to question':'Next scene'
  next.setAttribute('aria-label',name);next.setAttribute('title',name)
 }
 function scene(n,run=true){
  if(!f||n<0||n>f.scenes.length)return
  prompt=null;$('#filmGuess').innerHTML=''
  if(n===0)attempted=false
  $('#filmPredict').hidden=n===f.scenes.length
  stop();held=false;index=n;playing=run;feedback='';pausedAt=null;deviceFallback=false
  $('.filmView').hidden=false
  $('#filmText').hidden=true
  $('#filmRead').setAttribute('aria-expanded','false')
  $('#filmSeek').value='0'
  if($('#filmSeek').dataset)delete $('#filmSeek').dataset.position
  $('#filmSeek').style?.setProperty?.('--played','0%')
  const test=n===f.scenes.length,c=f.scenes[n],line=test?f.check[1]:c.text
  captions=[];position=0
  $('#filmStage').innerHTML=''
  $('#filmLines').classList.toggle('shortLines',false)
  root().scrollTop=0
  $('#filmCount').textContent=test?'Quick check':'Scene '+(n+1)+' / '+f.scenes.length
  $('#filmTime').textContent=''
  $('#filmLines').innerHTML='<p>'+phrases(line)+'</p><div id="storyCaption" aria-hidden="true"></div>'
  if(!test){
   draw()
   if(usesDevice()&&run)deviceClock()
  }
  $('#filmStatus').textContent=quiet?'Captions only. Check your English speech settings, then retry.':''
  $('#filmQuiz').innerHTML=test?question():''
  if(test){
   $('#filmStage').innerHTML='<div class="casePrompt"><small>Your turn</small><p id="filmScenario">'+esc(f.check[0])+'</p></div>'
   $('#filmQuiz').setAttribute('aria-label','Your answer')
   $('#filmLines p')?.setAttribute('tabindex','-1')
   $('#filmLines p')?.setAttribute('aria-describedby','filmScenario')
   $('#filmLines p')?.focus?.({preventScroll:true})
  }
  tools()
  if(!run){$('.filmArt')?.pauseAnimations?.();return}
  narrate(line,sceneEnd)
 }
 function sceneEnd(){
   const test=index===f.scenes.length
   if(!test)fraction(1)
   deviceFallback=false
   if(!test&&prefs.step){
    if(captions.length){
     $('#filmLines').classList.toggle('shortLines',false)
     captions=[]
    }
    playing=false;held=true
    $('.filmArt')?.pauseAnimations?.()
    tools()
   }else if(!test)advanceScene()
   else {playing=false;tools()}
 }
 function replay(){
  if(index!==f.scenes.length)return scene(index)
  stop();playing=true;tools()
  $('#filmStatus').textContent=''
  if(feedback&&prefs.muted){playing=false;tools();return}
  narrate(feedback||f.check[1],()=>{playing=false;tools()})
 }
 function toggle(){
  if(prompt)return reveal()
  if(held)return advanceScene()
  if(track){
   playing=!playing
   if(playing)startAudio()
   else{
    endWait();studio.pause()
    if(frame)window.cancelAnimationFrame?.(frame)
    frame=null
   }
   tools();return
  }
  if((quiet||prefs.muted||pausedAt!==null)&&index<f.scenes.length){
   if(playing){pausedAt=position;stop();tools();return}
   if(pausedAt!==null){
    playing=true
    const from=pausedAt
    pausedAt=null
    if(usesTrack())record(index,f.scenes[index].text,sceneEnd,from)
    else if(quiet||prefs.muted)captionRun(sceneEnd,from)
    else return replay()
    tools();return
   }
  }
  if(!playing)return feedback&&prefs.muted?scene(0):replay()
  stop();tools()
 }
 function mute(){
  dropAhead()
  const retry=quiet
  prefs.muted=quiet?false:!prefs.muted;quiet=false;save()
  if(retry)deviceFallback=false
  tools()
  if(held){draw();return}
  if(f.scenes[index]&&!prompt&&!retry){
   // Keep the current clip as the clock even when the speaker goes quiet.
   if(track){studio.muted=prefs.muted;return}
   if(!prefs.muted&&usesTrack()&&(playing||pausedAt!==null)){
    if(playing){
     const from=position
     stop();playing=true
     record(index,f.scenes[index].text,sceneEnd,from)
    }
    tools();return
   }
  }
  if(prefs.muted&&index===f.scenes.length){stop();tools();return}
  if(playing||!prefs.muted)replay()
  else if(track){stop();tools()}
 }
 function voice(v){dropAhead();prefs.voice=v;prefs.muted=false;quiet=false;save();replay()}
 function speed(v){if(![.75,.9,1,1.1,1.25,1.5].includes(+v))return;prefs.rate=+v;save();if(track)studio.playbackRate=prefs.rate;else if(playing)replay()}
 function mode(){
  prefs.step=!prefs.step;save()
  if(!prefs.step&&held)return advanceScene()
  tools()
 }
 function skip(by){if(!f||index+by<0||index+by>f.scenes.length)return;if(by===1)return advanceScene();scene(index+by)}
 function question(){
  const [,,a,b]=f.check
  answers=shuffle([a,b])
  return '<div id="filmChoices" role="group" aria-label="Choose an answer">'+answers.map((v,i)=>action(esc(v),'answer('+i+')')).join('')+'</div>'
 }
 function answer(i){
  if(!$('#filmChoices')||!f||index!==f.scenes.length||feedback||![0,1].includes(i))return
  const [,,a,,why]=f.check,ok=answers[i]===a
  stop();tools()
  if(ok){
   prefs.seen[f.key]=1;save()
   for(const el of document.querySelectorAll('[data-watch="'+f.key+'"]'))el.textContent=el.textContent.replace(/^Watch/,'✓ Replay')
  }
  const title=ok?'✓ Correct':'Check the evidence'
  $('#filmQuiz').innerHTML='<div class="filmResult '+(ok?'filmRight':'')+'" tabindex="-1" role="status"><small>'+title+'</small><b>'+esc(a)+'</b><p>'+phrases(why,'why')+'</p>'+(ok?takeaway():'')+'</div>'
  const order=playlist(),nextFilm=order[order.indexOf(f)+1]
  const next=ok&&fromList&&nextFilm&&!filter
  const proceed=next?action('Next · '+esc(nextFilm.title)+' →',"open('"+nextFilm.key+"',true)",'filmDone'):
   ok?action(fromList?selection?'Back to playlist':'All animations':'Back to lesson',fromList?'list()':'close()','filmDone'):action('Try again','scene('+index+')','filmDone')
  $('#filmQuiz').insertAdjacentHTML('beforeend',proceed)
  if(!ok){
   const target=f.scenes.length-1
   $('#filmQuiz').insertAdjacentHTML('beforeend',action('Replay the clue · '+esc(f.scenes[target].title),'scene('+target+')','revisit'))
  }
  root().scrollTop=0
  $('#filmQuiz .filmResult')?.focus?.({preventScroll:true})
  $('#filmLines p').textContent=f.check[1]
  feedback=why
  tools()
  if(!prefs.muted&&!quiet)replay()
 }
 if(canSpeak)sound.addEventListener?.('voiceschanged',fillVoices)
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden&&playing)toggle()})
 window.addEventListener?.('pagehide',()=>{dropAhead();stop()})
 window.addEventListener?.('hashchange',()=>{if(root()?.open)close()})
 return {entry,poster,preview,seek,transcript,jump,list,collection,search,settings,applySettings,open,close,scene,paper,pages,mode,predict,guess,reveal,skip,toggle,speed,mute,voice,answer,films,art,spoken}
})()

