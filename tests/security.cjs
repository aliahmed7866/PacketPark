// Run with node tests/security.cjs from the repository root.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const el = { innerHTML: '', scrollIntoView(){}, children: Array(6).fill({focus(){}}) }
const context = {
  state: {}, lex: [], lessons: Array.from({length:25}, (_,id)=>({id,title:'topic'})),
  dText: a=>a, htmlSafe: s=>s, back:()=>'', termLinks:()=>'', shuffle:a=>a.reverse(),
  btn:s=>s, row:()=>'', save:()=>{}, page:()=>{}, $:()=>el, assert, console
}
const src = ['cases','desk'].map(n=>fs.readFileSync('dist/'+n+'.js','utf8')).join('\n')
vm.runInNewContext(src + `
assert.equal(incidents.length,12)
assert.equal(deskLessons.length,12)
incidents.forEach((c,i)=>{
  assert.equal(c.length,14)
  assert.equal(deskLessons[i].length,6)
  assert.equal(c[1].length,3)
  for (let p of c.slice(2,13)) assert.equal(p.length,2)
  openCase(i)
  let x=caseBook[i]
  for (let j=0;j<2;j++){
    if(j) openCase(i,true)
    for(let [s,correct] of [[2,3],[7],[10]].entries()){
      advanceCase(i)
      assert.equal(x.run.step,s)
      if(!j){
        hintCase(i)
        assert.ok(deskFeedback(i).includes('advice'))
        x.run.choices=s?[correct[0]+1]:[2,5]
        gradeCase(i)
        assert.equal(x.run.feedback,'retry')
      }
      x.run.choices=correct
      gradeCase(i)
      assert.equal(x.run.feedback,'pass')
      assert.ok(deskFeedback(i).includes('Good call'))
      advanceCase(i)
    }
    assert.equal(x.due-deskNow(),j?7:1)
    assert.equal(x.last.filter(Boolean).length,j?0:3)
  }
})
assert.equal(cleared(),12)
caseBook[5].due=deskNow()
assert.equal(recommend(),5)
openCase(4,true)
assert.equal(recommend(),4)
const pay=drillEvents.filter(e=>e[2]==='/pay')
const denied=pay.filter(e=>e[3]==403&&e[4]==='edge')
const answers=[
  denied.length, new Set(denied.map(e=>e[1])).size,
  pay.filter(e=>e[1]==='B2'&&e[3]==200&&e[0]>'09:05').length,
  100*pay.filter(e=>e[3]==502).length/pay.length
]
assert.deepEqual(answers,queries.map(q=>q[3]))
console.log('24 complete runs, 36 correction paths, 36 hints, review priorities and 4 log answers passed')
`,context)
