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
 assert.equal(ids.size,94)
 assert.equal(filmScripts.length,ids.size)
 assert.ok(Trail.levels.every(l=>ids.has(l.key)))
 assert.ok(Cinema.entry(null,true).includes('94 short lessons'))
 assert.ok(Cinema.spoken('DNS IPv6 AAAA').includes('D N S I P version 6 quad A'))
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
  Cinema.speed(1.25);assert.equal(calls.at(-1).rate,1.25)
  Cinema.mute();assert.equal(state.cinema.muted,true)
  Cinema.voice('Test');assert.equal(calls.at(-1).voice.voiceURI,'Test')
  document.hidden=true;filmTestEvents.visibilitychange();assert.equal(filmTestQueue.size,0);document.hidden=false
  Cinema.toggle();calls.at(-1).onerror()
 }
 assert.ok($('#filmStatus').textContent.includes('Captions'))
 Cinema.close();assert.equal(filmTestQueue.size,0)
 for(const f of films){
  assert.ok(examples[f.key].length>=5)
  assert.ok(Coach.block(f.key).includes('Watch the animation'))
  assert.equal(f.actors.length,3);assert.ok(f.scenes.length>=3)
  Cinema.open(f.key,true)
  for(const [i,cue] of f.scenes.entries()){
   assert.match(cue.move,/^[012]{1,2}[!+]?$/)
   assert.ok(cue.title.length&&cue.text.length>10,f.key)
   const parts=Cinema.pages(f,i)
   assert.equal(parts.map(p=>p.text).join(' '),cue.text)
   assert.equal(parts.at(-1).end,1)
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
  const right=$('#filmQuiz').innerHTML.indexOf(htmlSafe(examples[f.key][2])+'</button>')<$('#filmQuiz').innerHTML.indexOf(htmlSafe(examples[f.key][3])+'</button>')?0:1
  Cinema.answer(1-right)
  assert.ok(!state.cinema.seen[f.key])
  Cinema.scene(f.scenes.length)
  const correct=$('#filmQuiz').innerHTML.indexOf(htmlSafe(examples[f.key][2])+'</button>')<$('#filmQuiz').innerHTML.indexOf(htmlSafe(examples[f.key][3])+'</button>')?0:1
  Cinema.answer(correct);assert.ok(state.cinema.seen[f.key],f.key)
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
  constructor(){player=this;this.duration=7;this.currentTime=0}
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
  setTimeout(f){next.set(++serial,f);return serial},clearTimeout(n){next.delete(n)},setInterval(){},clearInterval(){},
  window:{Audio},get media(){return player},get filmClipCount(){return clipCount},events,
  go(){assert.equal(next.size,1);const [key,fn]=next.entries().next().value;next.delete(key);fn()},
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
 assert.equal(filmClipCount,483)
 assert.ok(Object.keys(studioCuts).length>300)
 for(const [id,cuts] of Object.entries(studioCuts)){
  const [key,idx]=id.split('-')
  const text=idx==='q'?examples[key][1]:idx==='why'?examples[key][4]:films.find(f=>f.key===key).scenes[idx].text
  assert.equal(cuts.length+1,text.split(/(?<=[.!?])\\s+/).length,id)
  assert.ok(cuts.every((x,i)=>x>(cuts[i-1]||0)&&x<1))
 }

 assert.equal(Object.keys(storyBeats).length,295)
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
 assert.equal($('#filmPaper').textContent,'Watch story')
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
 const oldEnd=media.onended,oldError=media.onerror
 media.currentTime=2
 toggle();assert.ok(media.paused);idle()
 speed(1.25);assert.equal(media.playbackRate,1.25)
 toggle();assert.equal(media.currentTime,2);assert.equal(media.paused,false)
 scene(3);oldEnd();oldError()
 assert.equal(media.file,'/voice-n6-3.mp3')
 document.hidden=true;events.visibilitychange();assert.ok(media.paused);idle()
 document.hidden=false;toggle()
 media.onerror();assert.match($('#filmStatus').textContent,/Captions/);go()
 close();idle()
 open('e3')
 Cinema.mode()
 assert.equal(state.cinema.step,true)
 media.onended();go();idle()
 assert.equal($('#filmPlay').textContent,'Next scene →')
 toggle();assert.equal(media.file,'/voice-e3-1.mp3')
 scene(4);media.onended();go();idle()
 assert.equal($('#filmPlay').textContent,'Try the question →')
 toggle();assert.equal(media.file,'/voice-e3-q.mp3')
 close();open('e1')
 media.onended();go();idle()
 Cinema.mode()
 assert.equal(media.file,'/voice-e1-1.mp3')
 assert.equal(state.cinema.step,false)
 const late=media.onended
 close();late();idle()
 assert.equal(media.file,'')
 console.log('Verified 483 neural clip routes, pause, position, speed, error fallback and cancellation')
 }`,ctx,{timeout:10000})
}
