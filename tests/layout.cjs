// Exercise the real profile templates without needing credentials or a browser.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const read=name=>fs.readFileSync('dist/'+name,'utf8')
const source=read('gate.js'),els={}
const ctx={window:{},document:{getElementById:id=>els[id]},location:{search:''},navigator:{}}
const boot=source.lastIndexOf('\nif(!user){')
assert.ok(boot>0)
vm.runInNewContext(source.slice(0,boot)+'\nwindow.profileUI={passFold,devicesPanel,guestCards,roster,wireRoster}})()',ctx)
const {passFold,devicesPanel,guestCards,roster,wireRoster}=ctx.window.profileUI
const folds=['phoneAlerts','guestForm','manualInvite','devices','editPin','adminCheck']
for(const id of folds){
 const row=id==='devices'?devicesPanel:id==='guestForm'?guestCards([],false):passFold(id,'Title','Body')
 assert.match(row,new RegExp('<details class="passFold" id="'+id+'"><summary><span class="sectionIcon"><svg'))
 assert.match(row,/<\/svg><\/span><span>[^<>]+<\/span><\/summary><div class="foldBody">/)
 assert.ok(!row.includes('undefined'))
 assert.ok(source.includes("passFold('"+id+"'"))
}
assert.match(guestCards([],true),/id="guestForm" open>/)
const users=[{id:'guest123456',name:'Lee <Test>',badge:2},{id:'guest654321',name:'Alex',badge:3}]
assert.ok(roster(users).includes('Lee &lt;Test&gt;'))
assert.ok(!roster([]).includes('id="guestFilter"'))
// Rebinding after an inbox update must preserve both the search and an unsaved rename.
els.guestFilter={value:' lee '};els.noGuest={}
for(const {id} of users){
 for(const prefix of ['person','save','rename','avatar'])els[prefix+id]={parentElement:{querySelectorAll:()=>[]}}
}
els.renameguest123456.value='Editing'
wireRoster(users,new Set([users[0].id]))
assert.equal(els.renameguest123456.value,'Editing')
assert.equal(els.renameguest654321.value,'Alex')
assert.equal(els.personguest123456.hidden,false)
assert.equal(els.personguest654321.hidden,true)
els.guestFilter.value='654321';els.guestFilter.oninput()
assert.equal(els.personguest654321.hidden,false)
assert.equal(els.personguest123456.hidden,true)
els.guestFilter.value='no result';els.guestFilter.oninput()
assert.equal(els.noGuest.hidden,false)
for(const file of ['stamps.css','controls.css','gate.css','sims.css']){
 const css=read(file).replace(/\/\*[\s\S]*?\*\//g,'')
 let level=0
 for(const brace of css.match(/[{}]/g)){
  level+=brace==='{'?1:-1
  assert.ok(level>=0,file)
 }
 assert.equal(level,0,file)
}
assert.match(read('stamps.css'),/#passDialog summary::-webkit-details-marker\{display:none\}/)
assert.match(read('controls.css'),/#passDialog \.passFold>summary::after/)
console.log('Passed profile disclosures, avatar icons, restored edits, roster filters and stylesheet checks')
