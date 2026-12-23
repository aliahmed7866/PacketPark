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
   const still=Cinema.art(f,i,true)
   assert.doesNotMatch(still,/animate|undefined|NaN/)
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
