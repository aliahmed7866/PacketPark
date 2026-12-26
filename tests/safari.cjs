// Run the entrance and installer with simulated browser capabilities.
// Use synthetic invite tokens only. No phone, network or credentials needed.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs')
const read=file=>fs.readFileSync('dist/'+file,'utf8')
const gate=read('gate.js'),install=read('install.js')
for(const file of ['index.html','park.html']){
 const html=read(file)
 for(const str of ['apple-mobile-web-app-capable" content="yes','apple-mobile-web-app-title" content="Packet Park','apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png','viewport-fit=cover','href="/manifest.webmanifest"'])assert.ok(html.includes(str),file+' '+str)
}
const png=fs.readFileSync('dist/apple-touch-icon.png')
assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[180,180])
assert.doesNotMatch(read('cinema.js'),/\(\?<=[^)]/)
const apple='Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Version/18.2 Mobile/15E148 Safari/604.1'
const mac='Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18.1 Safari/605.1.15'
const android='Mozilla/5.0 (Linux; Android 14) Chrome/130 Mobile Safari/537.36'
const origin='https://packetpark.pages.dev',fake='0'.repeat(64)
function surface(){
 return {value:'',hidden:true,open:false,innerHTML:'',textContent:'',events:{},
  addEventListener(k,fn){this.events[k]=fn},dispatch(k,...args){return this.events[k](...args)},
  showModal(){this.open=true},close(){this.open=false;this.events.close?.()},focus(){this.focused=true},scrollIntoView(){}}
}
async function launch(ua=apple,opts={}){
 const calls=[],win=surface(),screen=surface(),els={},navigator={userAgent:ua,standalone:opts.home,platform:opts.platform||'iPhone',maxTouchPoints:opts.touch||0}
 screen.matches=!!opts.display
 win.matchMedia=()=>screen
 const el=id=>els[id]??=surface()
 const location={origin,pathname:'/',search:'',hash:opts.hash||'',reload(){this.reloaded=true}}
 const document={getElementById(id){
  if(id==='original'&&!el('entry').innerHTML.includes('id="original"'))return null
  if(id==='pinTip'&&!el('entry').innerHTML.includes('id="pinTip"'))return null
  return el(id)
 },querySelectorAll(){return []}}
 const ctx=vm.createContext({window:win,navigator,location,history:{replaceState(){location.hash=''}},document,matchMedia:win.matchMedia,
  localStorage:{},setInterval(){},clearInterval(){},setTimeout(){},fetch:async(path,opt)=>{
   const data=JSON.parse(opt.body)
   calls.push({path,data})
   if(path==='/api/status')return {ok:true,status:200,json:async()=>({state:'new'})}
   if(path==='/api/prepare-device')return {ok:true,status:200,json:async()=>({ok:true})}
   if(path==='/api/connect-device')return data.pin==='049265'?{ok:true,status:200,json:async()=>({ok:true})}:{ok:false,status:403,json:async()=>({error:'Check your code and PIN'})}
   assert.equal(path,'/api/invitation')
   if(opts.expired)return {ok:false,status:410,json:async()=>({error:'Expired'})}
   return {ok:true,status:200,json:async()=>({now:Date.now(),expires:Date.now()+180000})}
  }})
 vm.runInContext(gate,ctx)
 await new Promise(resolve=>setImmediate(resolve))
 vm.runInContext(install,ctx)
 return {el,win,screen,calls,location,click:()=>el('installer').dispatch('click')}
}
async function run(){
 const phone=await launch()
 assert.match(phone.el('entry').innerHTML,/Safari/)
 assert.ok(!phone.el('appleStart').hidden)
 assert.ok(!phone.el('installer').hidden)
 phone.win.dispatch('beforeinstallprompt',{preventDefault(){assert.fail('iOS must keep the manual installation flow')}})
 await phone.click()
 assert.equal(phone.el('installDevice').value,'ios')
 assert.match(phone.el('installSteps').innerHTML,/Share.*Add to Home Screen.*Open as Web App/)
 assert.doesNotMatch(phone.el('installSteps').innerHTML,/Android|Chrome/)
 phone.el('installDevice').value='mac'
 phone.el('installDevice').dispatch('change')
 assert.match(phone.el('installSteps').innerHTML,/Add to Dock/)
 phone.el('installClose').dispatch('click')
 assert.equal(phone.el('installGuide').open,false)
 assert.equal(phone.el('installer').focused,true)
 phone.screen.matches=true
 phone.screen.dispatch('change')
 assert.ok(phone.el('installer').hidden)
 for(const [ua,options,want] of [
  [mac,{touch:5,platform:'MacIntel'},'ios'],
  [mac,{touch:0,platform:'MacIntel'},'mac'],
  [apple.replace('Version','CriOS'),{},'ios'],
  [android,{},'android'],
  ['Chrome/132.0 Safari/537.36',{},'desktop']
 ]){
  const site=await launch(ua,options)
  await site.click()
  assert.equal(site.el('installDevice').value,want)
 }
 for(const outcome of ['accepted','dismissed','error']){
  const tab=await launch(android)
  let used=0
  tab.win.dispatch('beforeinstallprompt',{preventDefault(){used++},async prompt(){used++;if(outcome==='error')throw Error()},userChoice:Promise.resolve({outcome})})
  await tab.click()
  assert.equal(used,2)
  assert.equal(tab.el('installer').hidden,outcome==='accepted')
  assert.equal(tab.el('installGuide').open,outcome==='error')
  tab.win.dispatch('appinstalled')
  assert.ok(tab.el('installer').hidden&&!tab.el('installGuide').open)
 }
 // Pair from the normal browser or a separate Home Screen installation.
 for(const [ua,options] of [[apple,{}],[apple,{home:true}],[android,{}]]){
  const app=await launch(ua,options)
  assert.match(app.el('entry').innerHTML,/Link this device/)
  await app.el('linkHere').onclick()
  assert.equal(app.calls.at(-1).path,'/api/prepare-device')
  assert.match(app.el('entry').innerHTML,/Settings → Devices.*One-time device code.*6-digit PIN/)
  app.el('deviceCode').value='bad'
  await app.el('connectForm').onsubmit()
  assert.equal(app.calls.length,2)
  app.el('deviceCode').value='ABcd-EFGH 2345'
  app.el('devicePin').value='904580'
  app.el('deviceLabel').value='Phone'
  assert.match(app.el('entry').innerHTML,/value="short" selected/)
  app.el('stay').value='week'
  await app.el('connectForm').onsubmit()
  assert.equal(app.el('devicePin').value,'')
  assert.equal(app.calls.at(-1).path,'/api/connect-device')
  assert.match(app.el('gateError').textContent,/Check your code/)
  app.el('devicePin').value='049265'
  await app.el('connectForm').onsubmit()
  assert.deepEqual(app.calls.at(-1).data,{code:'ABCDEFGH2345',pin:'049265',label:'Phone',stay:'week'})
  assert.ok(app.location.reloaded)
  assert.equal(app.el('deviceCode').value,'')
  assert.equal(app.location.hash,'')
 }
 const incoming=await launch(apple,{hash:'#join='+fake})
 assert.match(incoming.el('entry').innerHTML,/Request access.*Safari/)
 assert.equal(incoming.location.hash,'')
 for(const named of [false,true]){
  const app=await launch(apple,{home:true})
  assert.ok(app.el('installer').hidden&&app.el('appleStart').hidden)
  assert.match(app.el('entry').innerHTML,/Private invitation link/)
  const submit=async link=>{
   app.el('inviteLink').value=link
   await app.el('pasteInvite').onsubmit()
   assert.equal(app.el('inviteLink').value,'')
   assert.equal(app.location.hash,'')
  }
  for(const invalid of [origin+'/#join=short',origin+'.example/#join='+fake,origin+'/#join='+fake+'?key',origin+'/#join=passX'+fake]){
   await submit(invalid)
   assert.equal(app.calls.length,1)
   assert.match(app.el('gateError').textContent,/complete Packet Park link/)
  }
  await submit(origin+'/#join='+(named?'pass.':'')+fake)
  assert.equal(app.calls.length,2)
  assert.equal(app.calls[1].data.named,named)
  assert.equal(app.calls[1].data.token,fake)
  assert.match(app.el('entry').innerHTML,named?/One-time setup PIN/:/Request access/)
  assert.doesNotMatch(app.el('entry').innerHTML,/Copy full invitation/)
 }
 const expired=await launch(apple,{display:true,expired:true})
 expired.el('inviteLink').value=origin+'/#join='+fake
 await expired.el('pasteInvite').onsubmit()
 assert.match(expired.el('entry').innerHTML,/Invitation ended/)
 console.log('Passed iPhone and iPad install help, Home Screen launches, Safari Dock, native Chrome prompts, manual and setup links, invalid links and expiry')
}
run().catch(e=>{console.error(e);process.exitCode=1})
