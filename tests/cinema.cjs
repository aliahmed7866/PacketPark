// Exercise the complete scene library and control loop with deterministic speech events.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const src=Array.from(fs.readFileSync('dist/park.html','utf8').matchAll(/<script src=([\w-]+\.js)>/g),m=>fs.readFileSync('dist/'+m[1],'utf8')).join('\n')
function test(withSpeech){
 const els={},calls=[],filmTestEvents={},filmTestQueue=new Map()
 let serial=0,now=0
 const node=()=>({innerHTML:'',textContent:'',value:'',open:false,showModal(){this.open=true},close(){this.open=false},setAttribute(){},focus(){},scrollIntoView(){},insertAdjacentHTML(pos,s){this.innerHTML+=s},classList:{add(){},toggle(){}},getContext:()=>({fillRect(){},clearRect(){}}),toDataURL:()=>''})
 const speak={getVoices:()=>[{lang:'en-GB',voiceURI:'Test',name:'English',localService:true}],speak(u){calls.push(u)},cancel(){},addEventListener(){}}
 const ctx=vm.createContext({console,assert,calls,withSpeech,filmTestEvents,filmTestQueue,
  filmTestAdvance(){const [key,task]=filmTestQueue.entries().next().value;filmTestQueue.delete(key);now+=1000;task()},
  filmTestClock(){now+=2000},Date:class extends Date{static now(){return now}},
  setTimeout(fn){filmTestQueue.set(++serial,fn);return serial},clearTimeout(id){filmTestQueue.delete(id)},localStorage:{},scrollTo(){},clearInterval(){},setInterval(){},
  window:{speechSynthesis:withSpeech?speak:null,SpeechSynthesisUtterance:class{constructor(text){this.text=text}}},location:{hash:''},history:{replaceState(){},pushState(){}},
  document:{hidden:false,addEventListener:(k,fn)=>filmTestEvents[k]=fn,documentElement:{dataset:{}},createElement:node,querySelectorAll:()=>[],querySelector:k=>els[k]??=node()}})
 vm.runInContext(src+`
 { const films=Cinema.films,ids=new Set(films.map(f=>f.key)),xpBefore=parkXP()
 assert.equal(ids.size,112)
 assert.equal(Object.keys(workedCases).length,112)
 assert.equal(Object.keys(filmTakeaways).length,112)
 assert.equal(new Set(Object.values(filmTakeaways)).size,112)
 assert.equal(new Set(films.map(f=>f.check[1])).size,112)
 for(const f of films){
  const last=f.scenes.length-1,ex=f.scenes[last]
  assert.ok(filmTakeaways[f.key]?.length>40&&filmTakeaways[f.key].length<=150,f.key)
  assert.equal(ex.steps.length,3)
  assert.equal(studioCuts[f.key+'-'+last].length,2)
  assert.equal(ex.steps.map(s=>s[2]).join(' '),ex.text)
  assert.equal(f.scenes.filter(s=>s.steps).length,1)
  assert.ok(f.check[4].length>65&&f.check[3]!==f.check[2])
  if(f.anchor)assert.equal(Walks.get(f.key).scenes.length,3)
 }
 assert.equal(filmScripts.length+Walks.entries.length,ids.size)
 assert.ok(Trail.levels.every(l=>ids.has(l.key)))
 assert.ok(Cinema.entry(null,true).includes('112 short lessons'))
 assert.ok(Cinema.spoken('DNS IPv6 AAAA').includes('D N S I P version six quad A'))
 for(const [term,speech] of Object.entries(studioTerms))assert.equal(Cinema.spoken(term),speech)
 assert.ok(Cinema.pages(films.find(f=>f.key==='w8'),1).some(p=>p.text.includes('sends back a Packet Too Big message')))
 Cinema.list()
 Cinema.search('subnetting')
 assert.ok($('#filmResults').innerHTML.includes('IPv4 and subnetting'))
 Cinema.open('e0')
 if(withSpeech){
  const first=calls.at(-1)
  assert.ok(first.text.includes('shop'))
  assert.equal(first.lang,'en-GB')
  Cinema.toggle();first.onend()
  assert.equal(filmTestQueue.size,0)
  Cinema.toggle();filmTestClock();calls.at(-1).onend();filmTestAdvance()
  assert.ok($('#filmLines').innerHTML.includes('certificate'))
  Cinema.speed(1.25);assert.equal(calls.at(-1).rate,1.25*.98)
  Cinema.mute();assert.equal(state.cinema.muted,true)
  Cinema.voice('Test');assert.equal(calls.at(-1).voice.voiceURI,'Test')
  document.hidden=true;filmTestEvents.visibilitychange();assert.equal(filmTestQueue.size,0);document.hidden=false
  Cinema.toggle();calls.at(-1).onerror()
 }
 assert.ok($('#filmStatus').textContent.includes('Captions'))
 Cinema.close();assert.equal(filmTestQueue.size,0)
 for(const f of films){
  assert.ok(f.check.length>=5)
  assert.ok(Cinema.poster(f.key).includes('Watch'))
  if(!f.anchor)assert.ok(Coach.block(f.key).includes('Watch the animation'))
  assert.equal(f.actors.length,3);assert.ok(f.scenes.length>=3)
  Cinema.open(f.key,true)
  for(const [i,cue] of f.scenes.entries()){
   assert.match(cue.move,/^[012]{1,2}[!+]?$/)
   assert.ok(cue.title.length&&cue.text.length>10,f.key)
   const parts=Cinema.pages(f,i)
   assert.equal(parts.map(p=>p.text).join(' '),cue.text)
   assert.equal(parts.at(-1).end,1)
   const seconds=storyBeats[f.key+'-'+i][0]
   assert.ok(parts.every((p,j)=>seconds*(p.end-(parts[j-1]?.end||0))>=1),f.key+' caption too short')
   assert.ok(parts.every((p,j)=>p.text&&p.end>(parts[j-1]?.end||0)))
   const picture=Cinema.art(f,i,true,true)
   assert.doesNotMatch(picture,/animate|undefined|NaN|<set /)
   assert.ok(picture.includes(htmlSafe(cue.text)))
   assert.doesNotMatch(Cinema.art(f,i,false,true),/NaN|undefined/)
   const still=Cinema.art(f,i,true)
   assert.doesNotMatch(still,/animate|undefined|NaN|<set /)
   assert.ok(still.includes('data-frame="'+f.key+'-'+i+'"'))
   assert.ok(still.includes(htmlSafe(cue.text)))
   assert.ok(!$('#filmStage').innerHTML.includes('indefinite'))
   assert.match($('#filmStage').innerHTML,/animateTransform/)
   assert.ok($('#filmLines').innerHTML.includes(htmlSafe(cue.text)))
   if(withSpeech){filmTestClock();calls.at(-1).onend()}
   filmTestAdvance()
  }
  assert.match($('#filmQuiz').innerHTML,/filmChoices/)
  if(withSpeech)assert.ok(calls.at(-1).text.startsWith(Cinema.spoken(f.check[0]+' '+f.check[1])),f.key)
  const right=$('#filmQuiz').innerHTML.indexOf(htmlSafe(f.check[2])+'</button>')<$('#filmQuiz').innerHTML.indexOf(htmlSafe(f.check[3])+'</button>')?0:1
  Cinema.answer(1-right)
  assert.ok(!state.cinema.seen[f.key])
  assert.match($('#filmQuiz').innerHTML,/Replay the clue/)
  Cinema.scene(f.scenes.length)
  const correct=$('#filmQuiz').innerHTML.indexOf(htmlSafe(f.check[2])+'</button>')<$('#filmQuiz').innerHTML.indexOf(htmlSafe(f.check[3])+'</button>')?0:1
  Cinema.answer(correct);assert.ok(state.cinema.seen[f.key],f.key)
  assert.ok($('#filmQuiz').innerHTML.includes(htmlSafe(filmTakeaways[f.key])),f.key)
  Cinema.close();assert.equal(filmTestQueue.size,0)
 }
 assert.equal(parkXP(),xpBefore)
 console.log('Passed',films.length,'films and',films.reduce((n,f)=>n+f.scenes.length,0),'scenes with',withSpeech?'simulated speech':'caption fallback')
 }`,ctx,{timeout:10000})
}
test(true)
test(false)

// Exercise real player callbacks with a media double. No synthesis calls should be
// needed even for a question or explanation when the packaged clips are available.
{
 const next=new Map(),elements={},events={}
 let serial=0,player,clipCount=0
 class Audio{
  constructor(){player=this;this.duration=7;this.currentTime=0;this.readyState=1}
  set src(path){this.file=path;this.currentTime=0;clipCount++}
  play(){this.paused=false;this.onplaying?.();return Promise.resolve()}
  pause(){this.paused=true}
  removeAttribute(){this.file=''}
  load(){}
 }
 const el=()=>({style:{},innerHTML:'',textContent:'',value:'',open:false,showModal(){this.open=true},close(){this.open=false},setAttribute(){},focus(){},scrollIntoView(){},insertAdjacentHTML(pos,s){this.innerHTML+=s},classList:{add(){},toggle(){}},getContext:()=>({fillRect(){},clearRect(){}}),toDataURL:()=>''})
 const ctx=vm.createContext({
  assert,console,localStorage:{},scrollTo(){},location:{hash:''},history:{pushState(){},replaceState(){}},
  document:{addEventListener:(k,v)=>events[k]=v,documentElement:{dataset:{}},createElement:el,querySelectorAll:()=>[],querySelector:k=>elements[k]??=el()},
  setTimeout(f,delay){next.set(++serial,{f,delay});return serial},clearTimeout(n){next.delete(n)},setInterval(){},clearInterval(){},
  window:{Audio},get media(){return player},get filmClipCount(){return clipCount},events,
  go(){assert.equal(next.size,1);const [key,{f}]=next.entries().next().value;next.delete(key);f()},
  fireDelay(ms){const [key,{f}]=Array.from(next).find(([,t])=>t.delay===ms);next.delete(key);f()},
  idle(){assert.equal(next.size,0)}
 })
 vm.runInContext(src+`
 {
 const {open,close,toggle,speed,scene,answer,films}=Cinema
 for(const f of films){
  open(f.key)
  for(let j=0;j<f.scenes.length;j++){
   assert.equal(media.file,'/voice-'+f.key+'-'+j+'.mp3')
   media.onended();go()
  }
  assert.equal(media.file,'/voice-'+f.key+'-q.mp3')
  answer(1)
  assert.equal(media.file,'/voice-'+f.key+'-why.mp3')
  media.onended();go();close();idle()
 }
 assert.equal(filmClipCount,685)
 assert.ok(Object.keys(studioCuts).length>300)
 for(const [id,cuts] of Object.entries(studioCuts)){
  const [key,idx]=id.split('-')
  const item=films.find(f=>f.key===key)
  const text=idx==='q'?item.check[1]:idx==='why'?item.check[4]:item.scenes[idx].text
  assert.equal(cuts.length+1,text.split(/(?<=[.!?])\\s+/).length,id)
  assert.ok(cuts.every((x,i)=>x>(cuts[i-1]||0)&&x<1))
 }

 assert.equal(Object.keys(storyBeats).length,461)
 open('w0')
 toggle();Cinema.seek(500)
 assert.equal(media.currentTime,3.5)
 Cinema.transcript();assert.equal($('#filmText').hidden,false)
 assert.match($('#filmText').innerHTML,/Worked example/)
 Cinema.transcript();assert.equal(media.paused,true)
 assert.equal(media.currentTime,3.5)
 assert.equal($('#filmTime').textContent,'4s')
 Cinema.mute();assert.ok(media.muted&&media.paused)
 Cinema.mute();assert.ok(!media.muted&&media.paused)
 assert.equal(media.currentTime,3.5)
 toggle();Cinema.mute()
 assert.equal(media.currentTime,3.5)
 assert.equal(media.paused,false)
 scene(1);toggle();Cinema.seek(600)
 assert.equal($('#filmSeek').value,'600')
 Cinema.mute();assert.ok(media.paused)
 toggle()
 assert.equal(media.file,'/voice-w0-1.mp3')
 assert.equal(media.currentTime,4.2)
 close();idle()
 open('e3',true)
 const firstPage=$('#storyCaption').textContent
 assert.ok(firstPage.includes('noon'))
 assert.match($('#filmStage').innerHTML,/storyHead/)
 assert.match($('#filmStage').innerHTML,/£4/)
 media.currentTime=4
 toggle()
 const count=filmClipCount
 Cinema.paper()
 assert.doesNotMatch($('#filmStage').innerHTML,/storyHead/)
 assert.equal($('#filmPaper').checked,true)
 Cinema.paper()
 assert.equal(media.currentTime,4)
 assert.equal(filmClipCount,count)
 toggle()
 assert.notEqual($('#storyCaption').textContent,firstPage)
 assert.equal(media.paused,false)
 scene(3)
 assert.match($('#filmStage').innerHTML,/£5/)
 assert.match($('#filmStage').innerHTML,/120s/)
 Cinema.mute()
 assert.equal(state.cinema.muted,true)
 assert.ok($('#storyCaption').textContent.includes('visitor'))
 Cinema.mute()
 close();idle()
 open('n6')
 assert.match($('#filmRoom').innerHTML,/id="filmSettings" hidden/)
 media.currentTime=1
 Cinema.settings()
 assert.ok(media.paused);assert.equal($('.filmView').hidden,true)
 $('#filmSpeed').value='1.5'
 $('#filmAsk').checked=true
 Cinema.applySettings()
 assert.equal(media.paused,false);assert.equal(media.currentTime,1)
 assert.equal(media.playbackRate,1.5);assert.equal(state.cinema.predict,true)
 assert.equal($('#filmSettings').hidden,true);assert.equal($('.filmView').hidden,false)
 const lateWait=media.onwaiting
 media.onwaiting();media.onwaiting()
 assert.equal($('#filmBuffer').textContent,'')
 assert.equal($('#filmStatus').textContent,'')
 media.onplaying();idle()
 media.onwaiting();fireDelay(1000)
 assert.equal($('#filmBuffer').textContent,'Buffering audio')
 assert.equal($('#filmStatus').textContent,'')
 media.onwaiting();media.onplaying();idle()
 assert.equal($('#filmBuffer').textContent,'')
 media.onwaiting()
 const oldEnd=media.onended,oldError=media.onerror
 media.currentTime=2
 toggle();assert.ok(media.paused);idle()
 Cinema.settings();$('#filmAsk').checked=false;$('#filmSpeed').value='1.25';Cinema.applySettings()
 assert.ok(media.paused);assert.equal(state.cinema.predict,false);assert.equal(media.playbackRate,1.25)
 toggle();assert.equal(media.currentTime,2);assert.equal(media.paused,false)
 scene(3);oldEnd();oldError();lateWait();idle()
 assert.equal(media.file,'/voice-n6-3.mp3')
 document.hidden=true;events.visibilitychange();assert.ok(media.paused);idle()
 document.hidden=false;toggle()
 media.onwaiting();fireDelay(1000);media.onwaiting();fireDelay(6500)
 assert.equal($('#filmBuffer').textContent,'')
 assert.match($('#filmStatus').textContent,/Captions/);go()
 close();idle();open('n6');media.onerror();assert.match($('#filmStatus').textContent,/Captions/);go()
 close();idle()
 open('e3')
 Cinema.mode()
 assert.equal(state.cinema.step,true)
 media.onended();go();idle()
 assert.equal($('#filmPlay').textContent,'Continue')
 assert.equal($('.filmNext').hidden,true)
 toggle();assert.equal(media.file,'/voice-e3-1.mp3');assert.equal($('.filmNext').hidden,false)
 scene(4);media.onended();go();idle()
 assert.equal($('#filmPlay').textContent,'Continue');toggle();assert.equal(media.file,'/voice-e3-5.mp3')
 media.onended();go();idle()
 assert.equal($('#filmPlay').textContent,'Question')
 toggle();assert.equal(media.file,'/voice-e3-q.mp3')
 close();open('e1')
 media.onended();go();idle()
 Cinema.mode()
 assert.equal(media.file,'/voice-e1-1.mp3')
 assert.equal(state.cinema.step,false)
 const late=media.onended
 close();late();idle()
 assert.equal(media.file,'')
 const baseline=parkXP(),seen=JSON.stringify(state.cinema.seen)
 assert.equal(Object.keys(storyQuestions).length,films.length)
 Cinema.list();Cinema.predict()
 assert.equal(state.cinema.predict,true)
 let drawings=0,illustrated=0
 for(const f of films){
  const q=storyQuestions[f.key]
  assert.ok(q.scene>0&&q.scene<f.scenes.length,f.key)
  assert.ok(q.question&&q.right&&q.wrong&&q.reason.length>30&&q.right!==q.wrong,f.key)
  assert.notEqual(q.question,f.check[1]);if(!f.anchor)assert.notEqual(examples[f.key][1],f.check[1])
  let count=0
  for(const [idx,cue] of f.scenes.entries()){
   if(illustratedScene(f,idx,true))count++
   for(const story of [true,false]){
    const svg=Cinema.art(f,idx,false,story)
    assert.doesNotMatch(svg,/undefined|NaN|Infinity|begin="-/,f.key)
    assert.ok(svg.includes(htmlSafe(cue.text)))
   }
  }
  if(count)illustrated++
  drawings+=count
  for(const correct of [true,false]){
   open(f.key);scene(q.scene-1)
   const late=media.onended
   media.onended();go();idle()
   const box=$('#filmGuess').innerHTML
   assert.ok(box.includes(htmlSafe(q.question)),f.key)
   const first=box.indexOf(htmlSafe(q.right)+'</button>')<box.indexOf(htmlSafe(q.wrong)+'</button>')?0:1
   Cinema.guess(correct?first:1-first)
   const result=$('#filmGuess').innerHTML
   assert.ok(result.includes(correct?'Correct':'Check the evidence'),f.key)
   assert.ok(result.includes(htmlSafe(q.reason)))
   Cinema.guess(1-first)
   assert.equal(result,$('#filmGuess').innerHTML)
   Cinema.reveal();late()
   assert.equal(media.file,'/voice-'+f.key+'-'+q.scene+'.mp3')
   close();idle()
  }
 }
 assert.equal(parkXP(),baseline)
 assert.equal(JSON.stringify(state.cinema.seen),seen)
 open('e3');Cinema.mode();scene(2);media.onended();go()
 assert.equal($('#filmPlay').textContent,'Predict')
 toggle();idle()
 Cinema.reveal()
 assert.equal(media.file,'/voice-e3-3.mp3')
 close();idle()
 const art=(id,i,story=true)=>Cinema.art(films.find(f=>f.key===id),i,true,story)
 for(const story of [true,false]){
  assert.doesNotMatch(art('e5',0,story),/Denied|Origin refused/)
  assert.match(art('e5',2,story),/Denied/)
  assert.match(art('s0',2,story),/No visit/)
  assert.match(art('t2',3,story),/0 to destroy/)
  assert.match(art('b13',2,story),/404/)
 }
 assert.match(art('e5',2),/M269 81H219/)
 assert.match(art('e5',2),/M145 81H83/)
 assert.doesNotMatch(art('s0',2),/M269 81H219/)
 assert.match(art('n6',3),/30 usable/)
 assert.match(art('d7',1),/300 s/)
 assert.doesNotMatch(art('d7',2),/300 s/)
 assert.ok(art('n8',2).includes('Only /0 matches'))
 assert.match(art('e3',3),/120s/)
 assert.match(art('e3',4),/Stale/)
 console.log('Verified 224 prediction branches, skip, replay, delayed events, score isolation and',drawings,'dedicated scenes in',illustrated,'lessons')
 console.log('Verified 685 neural clip routes, pause, position, speed, error fallback and cancellation')
 }`,ctx,{timeout:10000})

 // Exercise the authenticated one-clip buffer independently of the direct media path.
 const pending=[],live=new Set()
 Object.assign(ctx.window,{
  AbortController,
  fetch(path,options){
   assert.equal(options.credentials,'same-origin')
   assert.equal(options.cache,'no-store')
   return new Promise(resolve=>pending.push({path,options,resolve}))
  },
  URL:{
   createObjectURL(blob){const url='blob:'+blob.path;live.add(url);return url},
   revokeObjectURL(url){assert.ok(live.delete(url))}
  }
 })
 async function bufferedPlayback(){
  const C=vm.runInContext('Cinema',ctx)
  const run=async(req,type='audio/mpeg')=>{
   req.resolve({ok:true,headers:{get:()=>type},blob:async()=>({size:4096,path:req.path})})
   await new Promise(resolve=>setImmediate(resolve))
  }
  const open=()=>C.open('e3',true,true)
  open();C.mode();C.predict()
  assert.equal(player.file,'/voice-e3-0.mp3')
  player.onwaiting();player.onplaying()
  assert.equal(pending.length,1)
  for(const id of [1,2,3,4,5,'q']){
   const req=pending.shift()
   assert.equal(req.path,'/voice-e3-'+id+'.mp3')
   await run(req)
   player.onended();ctx.go()
   assert.equal(player.file,'blob:'+req.path)
   assert.equal(live.size,1)
  }
  assert.equal(pending.length,0) // Never fetch an explanation before a learner answers.
  C.answer(0);assert.equal(player.file,'/voice-e3-why.mp3')
  assert.equal(pending.length,0)
  C.close();ctx.idle();assert.equal(live.size,0)
  open()
  const abandoned=pending.shift()
  C.scene(3)
  assert.ok(abandoned.options.signal.aborted)
  assert.equal(player.file,'/voice-e3-3.mp3')
  await run(abandoned)
  await run(pending.shift(),'text/html')
  C.scene(4)
  assert.equal(player.file,'/voice-e3-4.mp3')
  const closed=pending.shift()
  C.close()
  assert.ok(closed.options.signal.aborted)
  await run(closed)
  open()
  C.mute()
  assert.ok(pending.shift().options.signal.aborted)
  C.close();ctx.idle()
  assert.equal(live.size,0)
  console.log('Verified next-clip playback, short waits, prolonged stalls, skips, stale downloads and cleanup')
 }
 bufferedPlayback().catch(e=>{console.error(e);process.exitCode=1})
}
