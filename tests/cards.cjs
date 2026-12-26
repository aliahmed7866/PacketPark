// Run from the repository root with node tests/cards.cjs
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
let day=0, lastPage=''
const mock={value:'',setAttribute(){},focus(){},scrollIntoView(){},classList:{add(){}}}
const env={
  assert,console,mock,parkXP:()=>0,state:{miss:[],done:[],labs:[]},learn:{review:[]},
  Date:class extends Date{constructor(...args){super(...(args.length?args:[2026,0,1+day,12]))}},
  advance:n=>{day+=n},last:()=>lastPage,
  history:{pushState(){}},location:{hash:'#cards'},document:{documentElement:{dataset:{}},querySelectorAll:()=>[]},
  htmlSafe:s=>String(s),icon:()=>'',save:()=>{},btn:t=>t,back:()=>'',row:()=>'',track:()=>'',
  colors:Array(7).fill('blue'),pixel:()=>'',page:(_,title,body)=>{lastPage=body},$:()=>mock,
  shuffle:arr=>arr.slice().sort(()=>Math.random()-.5)
}
const scripts=['data','terraform','clarity','cases','desk','training','catalogue','plus-data','walks','walk-lab','cards'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join('\n')
vm.runInNewContext(scripts+`
const B=state.flash
Cards.hub()
assert.ok(last().includes('286 recalled'))
assert.equal(contrastPairs.length,12)
assert.ok(contrastPairs.every(p=>p.length===7 && p.every(Boolean)))
assert.ok(fieldCards.every(c=>c.length===4 && c.every(Boolean)))
for(let i=0;i<25;i++){
  Cards.start('l'+i)
  assert.equal(B.rounds['l'+i].ids.length,3)
}
for(let i=0;i<8;i++){
  Cards.start('t'+i)
  assert.ok(B.rounds['t'+i].ids.every(id=>tfChecks[+id.slice(1)].d===i))
}
Cards.start('mix')
assert.equal(B.rounds.mix.first,5)
assert.equal(B.rounds.mix.ids[0],'f0')
Cards.pin()
Cards.grade(2)
assert.equal(B.rounds.mix.at,0)
Cards.flip()
Cards.grade(0)
assert.equal(B.rounds.mix.ids[3],'f0')
for(let i=0;i<5;i++){Cards.flip();Cards.grade(2)}
assert.ok(last().includes('4 / 5 recalled first try'))
assert.equal(Cards.xp(),25)
assert.equal(B.trailWon,true)
function review(g){
  Cards.start('saved')
  Cards.flip()
  Cards.grade(g)
}
review(2)
assert.equal(B.record.f0.level,1)
assert.equal(Cards.xp(),25)
for (const [wait,next] of [[1,3],[3,7],[7,14],[14,30],[30,30]]){
  advance(wait)
  review(2)
  assert.equal(B.record.f0.due-B.record.f0.last,next)
}
review(1)
assert.equal(B.record.f0.due-B.record.f0.last,1)
state.miss=[2];learn.review=[5]
Cards.start('miss')
assert.deepEqual(B.rounds.miss.ids.sort(),['n2','t5'])
for(let j=0;j<10;j++){
  Cards.play()
  for(let t=0;t<6;t++){
    const prompt=contrastPairs.flatMap(p=>p.slice(3).map((text,i)=>[text,Math.floor(i/2)])).find(([text])=>last().includes(text))
    assert.ok(prompt)
    Cards.choose(prompt[1],mock)
    Cards.choose(prompt[1],mock)
    Cards.next()
  }
  assert.ok(last().includes('6 / 6 routed correctly'))
}
assert.equal(Object.keys(B.pairs).length,48)
assert.equal(Cards.xp(),25+48*2)
console.log('Validated eight decks, lesson and chapter links, retry scoring, review dates, XP and all 48 game prompts')
`,env)
