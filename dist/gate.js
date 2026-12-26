(()=>{
'use strict'
const $=id=>document.getElementById(id),user=window.parkMember
let timer,refresh,token='',named=false,badge=0,busy=false,invite=null
const issued=new Map()
// iPadOS can report a desktop Mac browser. Only use these hints for wording.
// Access always depends on the existing server session and invitation checks.
const agent=navigator.userAgent||''
const ios=/iPhone|iPod|iPad/i.test(agent)||(/Mac/.test(navigator.platform||agent)&&navigator.maxTouchPoints>1)
const safari=/Safari\//.test(agent)&&!/Chrome|CriOS|Edg|FxiOS|OPiOS|Android/.test(agent)
const installed=()=>!!navigator.standalone||!!window.matchMedia?.('(display-mode: standalone)').matches
window.parkPlatform={ios,safari}
const browser=ios||safari?'Safari':/Android|Chrome/.test(agent)?'Chrome':'your browser'
const startHelp=$('appleStart')
if(startHelp&&ios&&!installed()&&location.pathname!=='/setup')startHelp.hidden=false
function preferred(){
 try{return ['short','day','week'].includes(localStorage['pp-stay'])?localStorage['pp-stay']:'short'}catch{return 'short'}
}
function remember(stay){try{localStorage['pp-stay']=stay}catch{}}
const sessionChoice=()=>'<label>Stay signed in on this device<select id="stay">'+[['short','30 minutes'],['day','1 day'],['week','7 days']].map(([v,label])=>'<option value="'+v+'" '+(preferred()===v?'selected':'')+'>'+label+'</option>').join('')+'</select></label><small class="stayTip">Use longer sessions only on your own locked device. Tap your avatar to lock early.</small>'
const api=async(path,body={})=>{
 const res=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json','X-Park':'1'},body:JSON.stringify(body),cache:'no-store',signal:typeof AbortSignal!=='undefined'&&AbortSignal.timeout?AbortSignal.timeout(12000):undefined})
 const data=await res.json().catch(()=>{throw Error('Unable to reach Packet Park. Reopen the original link in a regular browser tab.')})
 if(res.status===401&&user)lose()
 if(!res.ok)throw Object.assign(Error(data.error||'Try again.'),{status:res.status})
 return data
}
function error(e){
 const el=$('gateError')
 if(el)el.textContent=e instanceof TypeError||e.name==='TimeoutError'?'Connection lost. Check your connection and retry.':e.message
 el?.scrollIntoView({block:'nearest'})
}
const act=fn=>async e=>{
 e?.preventDefault()
 if(busy)return
 busy=true
 let target=e?.currentTarget,btn=target?.tagName==='FORM'?target.querySelector('[type=submit]'):target
 if(btn)btn.disabled=true
 if($('gateError'))$('gateError').textContent=''
 try{await fn()}catch(ex){error(ex)}finally{if(btn)btn.disabled=false;busy=false}
}
function action(id,fn){$(id).onclick=act(fn)}
const button=(id,t,cl='')=>'<button type="button" class="'+cl+'" id="'+id+'">'+t+'</button>'
const names=['Fox','Whale','Turtle','Penguin','Owl','Bee']
const faces=[
 ['#ffce88','#ff8552','M3 4h5v2h3v3h6V6h3V4h5v14h-3v3h-4v3h-8v-3H6v-3H3z','M4 15h5v3h10v-3h5v3h-3v3h-4v2h-6v-2H7v-3H4z','M11 17h6v3h-6zM6 7h2v3H6zm14 0h2v3h-2z'],
 ['#acf0ff','#4591da','M2 14h2v-3h3V9h13v2h2v4h2v-4h3v9h-4v2H5v-2H2z','M3 17h17v2h3v2H5v-1H3z','M10 16h6v2h-6zM11 4h2v3h-2zM7 4h3v2H7zm7-1h3v2h-3z'],
 ['#b4f1ce','#59c597','M2 11h3V8h4V6h10v2h4v3h3v9h-3v2H5v-2H2z','M4 16h20v4h-3v1H7v-1H4z','M11 17h6v2h-6zM13 8h2v2h-2z'],
 ['#c7d8ff','#2b4675','M3 12h2V8h3V5h12v3h3v4h2v11H3z','M6 12h2v-2h4v2h4v-2h4v2h2v10H6z','M11 16h6v2h-2v2h-2v-2h-2z'],
 ['#e6d1ff','#a28cde','M3 5h3v2h4v2h8V7h4V5h3v15h-3v3H6v-3H3z','M5 11h8v7H5zm10 0h8v7h-8z','M12 16h4v3h-4z'],
 ['#ffeb9b','#ffbe3c','M3 11h3V8h16v3h3v9h-3v3H6v-3H3z','M6 5h5v3H6zm11 0h5v3h-5z','M11 16h6v2h-6zM6 19h16v2H6zM10 6h2v3h-2zm6 0h2v3h-2z']
].map(([sky,tone,outline,white,mark],i)=>'<svg class="pal" viewBox="0 0 28 28" aria-hidden="true" shape-rendering="crispEdges"><rect width="28" height="28" rx="7" fill="'+sky+'"/><path d="'+outline+'" stroke="#162c49" stroke-width="2" fill="'+tone+'"/><path d="'+white+'" fill="white"/><path d="'+mark+'" fill="'+([3,4].includes(i)?'#ff982e':'#162c49')+'"/><path class="paleyes" d="M8 13h3v3H8zm9 0h3v3h-3z" fill="#122447"/></svg>')
const pin=(id,label,mode='new-password',legacy=false)=>'<label class="pinLabel">'+label+'<input autocomplete="'+mode+'" inputmode="numeric" type="password" required '+(legacy?'minlength="8" maxlength="12" pattern="[0-9]{8,12}"':'minlength="6" maxlength="6" pattern="[0-9]{6}"')+' id="'+id+'">'+(legacy?'':'<span aria-hidden="true" class="pips">'+'<i></i>'.repeat(6)+'</span>')+'</label>'
const pinSet=pin('newPin','Choose a 6-digit PIN')+pin('repeat','Repeat your PIN')+'<small id="pinTip" role="status">Avoid counting or repeating digits.</small>'
function wirePins(){
 const inputs=document.querySelectorAll('.pinLabel input')
 function sync(){
  for(const input of inputs){
   if(input.nextElementSibling)Array.from(input.nextElementSibling.children).forEach((x,i)=>x.classList.toggle('filled',i<input.value.length))
  }
  if(!$('pinTip'))return
  const a=$('newPin').value,b=$('repeat').value
  const match=a.length===6&&a===b
  $('pinTip').textContent=match?'✓ PINs match':b.length===6?'The PINs differ. Check both entries.':'Avoid counting or repeating digits.'
  $('pinTip').className=match?'matched':b.length===6?'mismatch':''
 }
 for(const input of inputs){
  input.oninput=()=>{input.value=input.value.replace(/[^0-9]/g,'');sync()}
  input.onchange=sync
 }
 sync()
}
const submit=t=>'<button class="major" type="submit">'+t+'</button>'
const warn='<div id="gateError" class="error" role="alert"></div>'
const badgeForm='<div class="previewPal"><span id="palPreview"></span><div><small>Choose your companion</small><strong id="palName"></strong></div></div><label>Display name<input maxlength="24" autocomplete="nickname" id="nickname" required placeholder="Your nickname"></label><div class="badges" role="group" aria-label="Choose an avatar">'+faces.map((v,i)=>'<button type="button" aria-label="'+names[i]+'" id="face'+i+'">'+v+'</button>').join('')+'</div>'
function choose(i){
 badge=i
 $('palPreview').innerHTML=faces[i]
 $('palName').textContent=names[i]
 faces.forEach((_,j)=>$('face'+j).setAttribute('aria-pressed',String(j===i)))
}
function badges(){
 wirePins()
 faces.forEach((_,i)=>$('face'+i).onclick=()=>choose(i))
 choose(user?.badge||0)
 if(user)$('nickname').value=user.name
}
function readPin(){
 if($('repeat').value!==$('newPin').value)throw Error('The PINs don’t match.')
 return $('newPin').value
}
const cleanHash=()=>history.replaceState(null,'',location.pathname)
const draw=html=>{$('entry').innerHTML=html+warn}
function inviteHeader(title,desc){
 return '<h1>'+title+'</h1><div class="inviteTime">Link expires in <b id="countdown"></b></div><p>'+desc+'</p>'
}
function inviteFooter(){
 if(installed())return '<small>Use the Home Screen icon on your next visit.</small>'
 return '<details'+(ios&&!safari?' open':'')+'><summary>Opened in a messaging app?</summary><p>Before joining, copy this invitation into a regular tab in '+browser+'. Finish there before installing. Avoid private tabs so your pass stays on this device.</p>'+button('original','Copy full invitation')+'</details>'
}
function expired(){
 clearInterval(timer)
 token=''
 draw('<h1>Invitation ended</h1><p>This link expired, was replaced or has already been used. Ask for a new one. If you already requested access, check your pass in the same browser.</p>'+button('again','Check my pass'))
 action('again',()=>location.reload())
}
async function invitation(){
 draw('<h1>Checking invitation…</h1>')
 let meta
 try{meta=await api('invitation',{token,named})}
 catch(e){
  if(e.status===410)return expired()
  draw('<h1>Could not open invitation</h1>'+button('retry','Try again'))
  action('retry',gate);error(e);return
 }
 if(named)claim()
 else{
  draw(inviteHeader('Join Packet Park','Request access first. You’ll choose your PIN after the owner approves.')+
   '<form id="requestForm"><label>Display name (optional)<input id="guestNick" maxlength="24" autocomplete="nickname" placeholder="Guest"></label>'+submit('Request access')+'</form><small>Stay here until you see your request number.</small>'+inviteFooter())
  $('requestForm').onsubmit=act(async()=>{
   const name=$('guestNick').value.trim()||'Guest'
   const send=$('requestForm').querySelector('button')
   send.textContent='Sending request…'
   let result
   try{result=await api('request',{name,badge:1,token})}
   catch(e){
    const state=await api('status').catch(()=>null)
    if(state&&['pending','finish','open','locked'].includes(state.state))return gate(state)
    if(e.status===410)return expired()
    throw e
   }finally{send.textContent='Request access'}
   token=''
   await gate({...result,badge:1})
  })
 }
 if($('original'))action('original',async()=>{
  await navigator.clipboard.writeText(location.origin+'/#join='+(named?'pass.':'')+token)
  $('original').textContent='Copied · paste into '+browser
 })
 countdown(meta.expires-meta.now,()=>{if(!busy)expired();else setTimeout(()=>{if(token&&$('countdown')&&$('countdown').textContent==='0:00')expired()},13000)})
}
function finish(s){
 draw('<div class="iconface">'+faces[s.badge]+'</div><h1>Access approved</h1><p>Choose a six-digit PIN. Keep it private.</p><div class="inviteTime">Finish within <b id="countdown"></b></div><form id="finish">'+pinSet+sessionChoice()+submit('Save PIN and start learning')+'</form>')
 wirePins()
 countdown(s.until-s.now,()=>{if(!busy)location.reload();else setTimeout(()=>{if($('finish'))location.reload()},13000)})
 $('finish').onsubmit=act(async()=>{
  const stay=$('stay').value
  await api('finish',{pin:readPin(),stay})
  remember(stay);$('finish').reset();location.reload()
 })
}
function signup(){
 draw('<h1>Owner profile</h1><p>After your device is approved, create your private pass.</p><form id="enrol">'+badgeForm+pinSet+submit('Create owner profile')+'</form><p>This profile is linked to this browser. Clearing cookies removes your pass.</p>')
 badges()
 $('enrol').onsubmit=act(async()=>{
  await api('owner',{name:$('nickname').value.trim(),badge,pin:readPin(),token})
  token=''
  history.replaceState(null,'','/')
  location.reload()
 })
}
// Pairing is separate from invitations. It never adds a member or asks for a name to look up.
const linkIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.8"><rect x="2" y="4" width="15" height="12" rx="2"/><path d="M6 20h5m-2-4v4"/><rect x="14" y="9" width="8" height="13" rx="2" fill="#e3f6f2"/><path d="M17.5 19h1"/></svg>'
const existingPass=()=>button('linkHere',linkIcon+'<span>Link this device</span>','linkHere')
const normalCode=s=>s.replace(/[\s-]/g,'').toUpperCase()
const groups=s=>s.match(/.{1,4}/g)?.join(' ')||''
const browserLabel=()=>installed()?'Home Screen app':ios?(/iPhone/.test(agent)?'iPhone':'iPad'):/Android/.test(agent)?'Android':/Win/.test(agent)?'Windows':/Mac/.test(agent)?'Mac':'My browser'
async function linkHere(){
 await api('prepare-device')
 draw('<h1>Link this device</h1><p>On your signed-in device, open your <b>avatar → Settings → Devices</b> and tap <b>Add a device</b>.</p>'+
  '<form id="connectForm"><label>One-time device code<input id="deviceCode" required maxlength="20" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX XXXX XXXX"></label>'+
  pin('devicePin','Your existing 6-digit PIN','current-password')+
  '<label>Device name<input id="deviceLabel" maxlength="24" required autocomplete="off"></label>'+sessionChoice()+
  '<p class="deviceHint">Link the same profile to sync lessons, scores, notes and your daily goal.</p>'+
  submit('Link and sign in')+'</form>'+button('linkBack','Back'))
 const field=$('deviceCode')
 $('deviceLabel').value=browserLabel()
 field.oninput=()=>{field.value=field.value.toUpperCase()}
 wirePins()
 action('linkBack',()=>gate())
 $('connectForm').onsubmit=act(async()=>{
  const code=normalCode(field.value),label=$('deviceLabel').value.trim(),stay=$('stay').value
  if(!/^[23456789A-HJ-NP-Z]{12}$/.test(code))throw Error('Enter all 12 characters shown on your other device.')
  if(!label)throw Error('Give this device a short name.')
  const value=$('devicePin').value
  $('devicePin').value='';wirePins()
  await api('connect-device',{code,pin:value,label,stay})
  remember(stay);field.value=''
  history.replaceState(null,'','/')
  location.reload()
 })
}
// Use the same header, icon box and content inset for every profile disclosure.
const sectionIcons={
 phoneAlerts:'M18 9a6 6 0 0 0-12 0c0 6-2.5 6-2.5 8h17C20.5 15 18 15 18 9ZM10 20a2.5 2.5 0 0 0 4 0',
 guestForm:'M15 20v-1a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v1M12.5 7.5a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM19 7v6m-3-3h6',
 manualInvite:'M11 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5M3 6l9 7 9-7m-7 11 3 3 5-6',
 editPin:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3m-4 4v3',
 adminCheck:'M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6zM8 12l3 3 5-6'
}
function passFold(id,title,body,open=false){
 const icon=id==='devices'?linkIcon:'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+sectionIcons[id]+'"/></svg>'
 return '<details class="passFold" id="'+id+'"'+(open?' open':'')+'><summary><span class="sectionIcon">'+icon+'</span><span>'+title+'</span></summary><div class="foldBody">'+body+'</div></details>'
}
const devicesPanel=passFold('devices','Devices','<div id="deviceBody"></div>')
let deviceTick,deviceCheck,deviceView=0
function stopDevices(){
 deviceView++
 clearInterval(deviceTick);clearInterval(deviceCheck)
 const node=$('deviceBody')
 if(node)node.replaceChildren()
}
function wireDevices(){
 const panel=$('devices')
 panel.ontoggle=()=>{
  stopDevices()
  if(panel.open)showDevices().catch(error)
 }
}
async function showDevices(message=''){
 stopDevices()
 const node=$('deviceBody'),view=deviceView
 if(!node||!$('devices').open)return
 node.innerHTML='<p role="status">Checking devices…</p>'
 let data
 try{data=await api('devices')}
 catch(e){
  if(view===deviceView){node.innerHTML=button('deviceRetry','Try again');action('deviceRetry',()=>showDevices())}
  throw e
 }
 if(view!==deviceView||!node.isConnected)return
 const hint='<small>Lock now signs out only this browser. Remove a lost device to block it until you link it again.</small>'
 const add=user.legacy?'<p>Switch to a six-digit PIN below before adding devices.</p>':button('addDevice','Add a device','major')
 const pending=data.expires>data.now?'<p>A code is waiting. Getting a new one replaces it.</p>'+button('cancelGrant','Cancel active code'):''
 node.innerHTML='<div id="deviceStatus" role="status"></div><div id="deviceAction">'+add+pending+'</div><h3>Linked devices · '+data.devices.length+'</h3>'+
  data.devices.map((d,i)=>'<div class="deviceRow"><span><b>'+esc(d.label)+'</b><small>'+(d.current?'This device':d.unlocked?'Signed in':'Locked')+' · '+new Date(d.created).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})+'</small></span>'+
  (d.current?'':button('removeDevice'+i,'Remove','danger'))+'</div>').join('')+hint
 $('deviceStatus').textContent=message
 if(!user.legacy)action('addDevice',()=>confirmDevice(null))
 if($('cancelGrant'))action('cancelGrant',cancelGrant)
 data.devices.forEach((d,i)=>{
  if(d.current)return
  $('removeDevice'+i).setAttribute('aria-label','Remove '+d.label)
  action('removeDevice'+i,()=>confirmDevice(d))
 })
}
async function cancelGrant(){
 await api('cancel-device')
 await showDevices('Code cancelled.')
}
function confirmDevice(remove){
 clearInterval(deviceTick);clearInterval(deviceCheck)
 const area=$('deviceAction')
 const description=remove?'Remove <b>'+esc(remove.label)+'</b>? This signs it out and removes its pass. Its local data stays on that device.':
  'Get a single-use code for <b>your own device</b>. Keep the code and your PIN private. The code lasts three minutes.'
 area.innerHTML='<form id="deviceAuth"><p>'+description+'</p>'+pin('confirmDevicePin','Confirm your PIN','current-password',user.legacy)+
  '<div class="deviceActions">'+button('backDevices','Cancel')+submit(remove?'Remove':'Get code')+'</div></form>'
 wirePins()
 action('backDevices',()=>showDevices())
 $('deviceAuth').onsubmit=act(async()=>{
  const field=$('confirmDevicePin'),value=field.value
  field.value='';wirePins()
  if(remove){
   await api('remove-device',{id:remove.id,pin:value})
   if(area.isConnected)await showDevices('Device removed.')
   return
  }
  const grant=await api('link-device',{pin:value})
  if(area.isConnected)showCode(area,grant)
 })
 area.scrollIntoView({block:'nearest'})
 $('confirmDevicePin').focus()
}
function showCode(area,grant){
 const end=Date.now()+grant.expires-grant.now,view=deviceView
 area.innerHTML='<div class="linkTicket"><b>On your other device</b><p>Open packetpark.pages.dev or the installed app. Tap <b>Link this device</b> and enter this code with your usual PIN.</p>'+
  '<code id="linkCode">'+groups(grant.code)+'</code><p>Expires in <b id="deviceTime"></b> · One use</p>'+
  '<div class="deviceActions">'+button('cancelGrant','Cancel code')+button('copyGrant','Copy code')+'</div></div>'
 action('cancelGrant',cancelGrant)
 action('copyGrant',async()=>{
  try{await navigator.clipboard.writeText(grant.code);if($('copyGrant'))$('copyGrant').textContent='Copied'}
  catch{throw Error('Select the code above to copy it.')}
 })
 const tick=()=>{
  if(view!==deviceView)return
  const secs=Math.max(0,Math.ceil((end-Date.now())/1000))
  if(!secs){showDevices('Code expired. Get a new one if needed.').catch(error);return}
  $('deviceTime').textContent=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')
 }
 let polling=false
 const check=async()=>{
  if(busy||polling||document.hidden||view!==deviceView)return
  polling=true
  try{
   const result=await api('devices')
   if(view!==deviceView||busy)return
   if(result.expires!==grant.expires)await showDevices('Code closed. Check your linked devices below.')
  }catch{/* The local countdown continues if the network is unavailable. */}
  finally{polling=false}
 }
 deviceTick=setInterval(tick,1000);tick()
 deviceCheck=setInterval(check,5000)
 area.scrollIntoView({block:'nearest'})
}
// Only shown to unlinked Home Screen users. Never navigate to a pasted URL
// or store it in the address bar. Check and redeem through the usual flow.
function inviteFromApp(){
 draw('<h1>Join on this device</h1><p>Already have a profile?</p>'+existingPass()+'<p>To join, paste the owner’s full invitation link.</p><form id="pasteInvite"><label>Private invitation link<input id="inviteLink" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="160" required></label>'+submit('Check invitation')+'</form>'+button('again','Check my pass'))
 action('linkHere',linkHere)
 $('pasteInvite').onsubmit=act(async()=>{
  const input=$('inviteLink'),link=input.value.trim()
  input.value=''
  const prefix=location.origin+'/#join='
  const match=link.startsWith(prefix)&&/^(pass\.)?([a-f0-9]{64})$/.exec(link.slice(prefix.length))
  if(!match)throw Error('Paste the complete Packet Park link from the owner, including the part after #join=.')
  named=!!match[1]
  token=match[2]
  await invitation()
 })
 action('again',()=>location.reload())
}
function claim(){
 draw(inviteHeader('Activate your profile','Enter the setup PIN the owner sent separately. You can sign in straight away.')+'<form id="activate">'+pin('setupPin','One-time setup PIN','one-time-code')+'<hr><p>Choose a different PIN for future visits. Keep it private.</p>'+pinSet+sessionChoice()+submit('Activate and start learning →')+'</form><small>Your progress syncs with this profile.</small>'+inviteFooter())
 wirePins()
 $('activate').onsubmit=act(async()=>{
  const code=$('setupPin').value,pin=readPin(),stay=$('stay').value
  if(code===pin)throw Error('Choose a private PIN different from the setup PIN.')
  await api('claim',{token,code,pin,stay,checked:true})
  remember(stay);token='';$('activate').reset()
  history.replaceState(null,'','/');location.reload()
 })
}
async function gate(known){
 clearInterval(refresh);clearInterval(timer)
 if(location.hash.startsWith('#join=')){token=location.hash.slice(6);named=token.startsWith('pass.');if(named)token=token.slice(5);cleanHash()}
 const s=known?.state?known:await api('status')
 if(s.state==='finish')return finish(s)
 if(s.state==='open'){history.replaceState(null,'','/'+(reviewLink?'?requests=1':'')+location.hash);location.reload();return}
 if(s.state==='pending'){
  token=''
  draw('<div class="iconface">'+faces[s.badge]+'</div><h1>Request sent ✓</h1><p>Waiting for approval. Send this request number privately to the owner.</p><code>'+s.id.slice(-8).toUpperCase()+'</code>'+button('copyNumber','Copy request number')+'<p>Ask them to open their avatar → Guests. Never send your PIN.</p><p>Approval window · <b id="countdown"></b></p>'+button('check','Check approval')+'<small>Keep this page open. It checks automatically.</small>')
  action('copyNumber',async()=>{await navigator.clipboard.writeText(s.id.slice(-8).toUpperCase());$('copyNumber').textContent='Number copied'})
  const ended=()=>{clearInterval(refresh);clearInterval(timer);draw('<h1>Request closed</h1><p>The five-minute approval window ended or the request was declined. Ask the owner for a fresh invitation.</p>'+button('again','Check my pass'));action('again',()=>location.reload())}
  const checkRequest=async()=>{const result=await api('status');if(!$('check'))return;if(result.state==='new')ended();else if(result.state!=='pending')await gate(result)}
  countdown(s.until-s.now,()=>checkRequest().catch(error))
  action('check',async()=>{await checkRequest();if($('check'))$('check').textContent='Still waiting · Check again'})
  refresh=setInterval(async()=>{if(document.hidden)return;try{await checkRequest()}catch(e){error(e)}},6000)
  return
 }
 if(s.state==='locked'){
  draw('<div class="iconface">'+faces[s.badge]+'</div><h1 id="welcome"></h1><p>'+(token?'This browser already has a pass. Open the invitation on an unlinked device.':s.legacy?'Sign in with your current PIN. Then set a six-digit PIN in your profile.':'Enter your six-digit PIN.')+'</p><form id="signin">'+pin('unlock',s.legacy?'Current PIN':'6-digit PIN','current-password',s.legacy)+sessionChoice()+submit('Sign in →')+'</form><details><summary>Forgot your PIN?</summary><p>Guests can ask the owner to revoke this pass and issue a fresh invitation. If you remember your PIN and have another linked browser, you can manage devices from its Settings. Owners without access need help through Cloudflare.</p></details>')
  wirePins()
  $('welcome').textContent='Sign in as '+s.name
  $('signin').onsubmit=act(async()=>{
   const value=$('unlock').value;$('unlock').value='';wirePins()
   const stay=$('stay').value
   await api('unlock',{pin:value,stay});remember(stay)
   history.replaceState(null,'','/'+(reviewLink?'?requests=1':'')+location.hash);location.reload()
  })
  return
 }
 if(location.pathname==='/setup'){
  const pair=await api('pair')
  draw('<h1>Pair your owner device</h1><p>Send this public pairing code in your private Packet Park setup chat. Keep the same browser open.</p><code id="code">'+pair.code.toUpperCase()+'</code>'+button('copy','Copy pairing code')+'<p>You’ll choose a private PIN on this phone after approval. Never share your PIN.</p>'+button('ready','Continue after approval','major'))
  action('copy',async()=>{await navigator.clipboard.writeText(pair.code.toUpperCase());$('copy').textContent='Copied'})
  action('ready',()=>signup())
  return
 }
 if(/^[a-f0-9]{64}$/.test(token))return invitation()
 if(token){draw('<h1>Incomplete invitation</h1><p>Copy the entire link from the owner’s message, including everything after #join=, into '+browser+'.</p>');return}
 if(installed())return inviteFromApp()
 draw('<h1>Invitation only</h1><p>Ask the owner for a private link. Open it in '+browser+' on your own device.</p><div class="note"><b>One use · 3 minutes</b><br>If you received a setup PIN, enter it when prompted. Otherwise, request access and wait for the owner to approve.</div><h3>Already have a profile?</h3>'+existingPass()+button('again','Check my pass'))
 action('linkHere',linkHere)
 action('again',()=>location.reload())
}
function countdown(ms,done){
 clearInterval(timer)
 const until=Date.now()+ms
 const tick=()=>{
  const t=Math.max(0,Math.ceil((until-Date.now())/1000))
  if($('countdown'))$('countdown').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')
  if(!t){clearInterval(timer);done()}
 }
 timer=setInterval(tick,1000);tick()
}
function lose(){
 document.documentElement.style.visibility='hidden'
 history.replaceState(null,'',reviewLink?'/?requests=1':'/')
 location.reload()
}
function showExpiry(deadline){
 user.deadline=deadline
 if($('sessionEnd'))$('sessionEnd').textContent='PIN due '+new Date(deadline).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
}
const skins=['Harbour','Berry','Forest','Dusk']
const picker=(id,v=0)=>'<div class="petSelect" role=group aria-label="Choose avatar">'+faces.map((f,i)=>'<button type="button" data-badge="'+i+'" aria-label="'+names[i]+'" aria-pressed="'+(i===v)+'">'+f+'</button>').join('')+'<input type=hidden id="'+id+'" value="'+v+'"></div>'
function selectPet(id,i){
 const el=$(id)
 el.value=i
 el.parentElement.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
}
function wirePets(id){
 $(id).parentElement.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>selectPet(id,i))
}
function identity(s){
 user.name=s.name;user.badge=s.badge
 $('passport').innerHTML='<span>'+faces[user.badge]+'</span><b></b>'
 $('passport').querySelector('b').textContent=user.name
 if($('myName')){
  $('myName').textContent=user.name
  $('myFace').innerHTML=faces[user.badge]
 }
}
let waiting=0, revision=0
let reviewLink=location.search==='?requests=1'
function updateCount(n){
 if(user?.role!=='owner')return
 waiting=n
 const label=n===1?'1 access request':n+' access requests'
 for(const el of [$('passport'),$('tabclub')]){
  if(!el)continue
  if(n)el.dataset.requests=String(n)
  else delete el.dataset.requests
  el.setAttribute('aria-label',(el.id==='passport'?'My profile and access':'Guests')+(n?', '+label:''))
 }
 const notice=$('reviewNow')
 if(notice){
  notice.hidden=!n
  const copy=label+' · Review →'
  if(n&&notice.textContent!==copy)notice.textContent=copy
 }
}
function review(){
 if(user.role!=='owner')return
 if($('goalDialog')?.open)$('goalDialog').close()
 if(!$('passDialog').open)profile()
 $('tabclub').click()
}
function listenForRequests(){
 const notice=document.createElement('button')
 notice.type='button';notice.id='reviewNow';notice.hidden=true
 notice.setAttribute('aria-live','polite');notice.onclick=review
 document.querySelector('main').prepend(notice)
 updateCount(waiting)
 if(reviewLink){
  history.replaceState(null,'',location.pathname+location.hash)
  review()
 }
}
function wireAlerts(){
 const box=$('phoneAlerts'),panel=$('pushControls')
 if(!box)return
 const load=async()=>{
  panel.textContent='Checking phone alerts…'
  try{
   const info=await api('alerts',{mode:'status'})
   if(!panel.isConnected)return
   if(info.configured===false){panel.textContent='Phone alerts need a signing key. You can still review requests in Guests.';return}
   const needsApp=ios&&!installed()
   const supported=!needsApp&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window
   const blocked=supported&&Notification.permission==='denied'
   const active=info.enabled&&supported&&Notification.permission==='granted'
   const help=needsApp?'On iPhone or iPad, tap Install app in the park and add it to your Home Screen. Open the icon, then return to Guests → Phone alerts. Requires iOS or iPadOS 16.4 or later.':
    blocked?ios?'Allow Packet Park in Settings → Notifications, then reopen Guests.':'Allow notifications in your browser settings, then reopen Guests.':
    !supported?ios?'Phone alerts require a Home Screen web app on iOS or iPadOS 16.4 or later. You can always check Guests.':'Phone alerts are unavailable here. You can still check requests in Guests.':''
   panel.innerHTML='<p>'+(help?help:active?'Enabled. Send a test to check delivery on this phone.':'Receive a private alert when someone requests access, even with the app closed. Guest names and codes stay out of notifications.')+'</p>'+
    (active?button('tryAlert','Send test alert'):supported&&!blocked?button('allowAlert','Enable phone alerts','major'):'')+
    (info.enabled?button('stopAlert','Turn off alerts'):'')+'<small id="pushResult" role="status"></small>'
   const handle=(id,fn)=>{
    if(!$(id))return
    action(id,async()=>{
     const result=$('pushResult')
     try{await fn(result)}catch(e){result.textContent=e.message||'Could not update notifications. Try again.'}
    })
   }
   handle('allowAlert',async()=>{
    if(await Notification.requestPermission()!=='granted')return load()
    const reg=await navigator.serviceWorker.ready
    const key=Uint8Array.from(atob(info.key.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))
    let sub=await reg.pushManager.getSubscription()
    if(sub){
     const old=new Uint8Array(sub.options.applicationServerKey)
     if(old.length!==key.length||old.some((v,i)=>key[i]!==v)){await sub.unsubscribe();sub=null}
    }
    sub??=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:key})
    await api('alerts',{mode:'on',key:info.key,endpoint:sub.endpoint})
    await load()
   })
   handle('stopAlert',async()=>{
    await api('alerts',{mode:'off'})
    if(supported)try{await (await (await navigator.serviceWorker.ready).pushManager.getSubscription())?.unsubscribe()}catch{}
    await load()
   })
   handle('tryAlert',async result=>{
    result.textContent='Sending…'
    await api('alerts',{mode:'test'})
    result.textContent='Test accepted. Look for a Packet Park notification on this phone.'
   })
  }catch(e){panel.textContent=e.message}
 }
 box.ontoggle=()=>{if(box.open)load()}
}
function profile(security=false){
 const dialog=$('passDialog'),book=window.parkBook
 if(!dialog.open)dialog.showModal()
 clearInterval(timer);clearInterval(refresh)
 const owner=user.role==='owner'
 const panels=[['me','My pass'],...(owner?[['club','Guests']]:[]),['settings','Settings']]
 const nav='<div class="passNav" role=group aria-label="Profile sections">'+panels.map(([id,t])=>button('tab'+id,t)).join('')+'</div>'
 const theme='<div class=skinRow role=group aria-label="Pass colours">'+skins.map((s,i)=>'<button type=button id="skin'+i+'" aria-label="'+s+'" class="sky'+i+'"></button>').join('')+'</div>'
 const banner='<div id="passScene"><div class=skyStars aria-hidden=true>✦ · ✧</div><span id="myFace">'+faces[user.badge]+'</span><div class=passLabel><small>'+(owner?'PARK OWNER':'PARK MEMBER')+' · '+user.id.slice(-6).toUpperCase()+'</small><h2 id="myName"></h2></div>'+button('close','✕','closepass')+'</div>'
 const goalLink='<button type="button" class="goalLink" aria-haspopup="dialog" aria-controls="goalDialog"><span><strong>Daily goal</strong><small></small></span><b>Change</b></button>'
 const overview='<section id="me">'+goalLink+(book?book.pass()+theme:'')+'<div id="awards">'+(book?book.awards():'')+'</div>'+button('custom','Edit my name & avatar')+'</section>'
 const pinForm=passFold('editPin',user.legacy?'Switch to 6 digits':'Change PIN','<p>Changing your PIN removes every other device. Link them again with the new PIN.</p><form id="security">'+pin('oldPin','Current PIN','current-password',user.legacy)+pinSet+submit('Update my PIN')+'</form>')
 const settings='<section id="settings" hidden>'+goalLink+(window.parkSync?.panel()||'')+devicesPanel+'<form id="edit">'+badgeForm+submit('Save changes')+'</form>'+pinForm+'<p>Lock now keeps this browser linked. Progress, drafts and recovery copies stay on this device. Synced copies stay on your profile. Close other Packet Park tabs before clearing local work.</p>'+ (window.parkSync?.enabled?button('lockClear','Sync, clear local work and lock'):'')+'</section>'
 dialog.innerHTML='<div class="pad"><div class="profileTop">'+banner+nav+'</div>'+warn+overview+(owner?'<section id="club" hidden></section>':'')+settings+'<div class="stayRow"><small id="sessionEnd"></small>'+button('signout','Lock now')+'</div></div>'
 $('myName').textContent=user.name
 window.parkGoals?.bindProfile(dialog)
 window.parkSync?.paint()
 updateCount(waiting)
 showExpiry(user.deadline)
 $('close').onclick=()=>dialog.close()
 $('close').setAttribute('aria-label','Close profile')
 $('close').innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>'
 if($('lockClear'))action('lockClear',async()=>{
  if(!confirm('Remove this profile’s study data from this browser after syncing and locking? Older backups and recovery copies may contain unsynced work that cannot be restored. Your linked device and online record will remain.'))return
  const cleared=await window.parkSync.lockAndClear(()=>api('lock'))
  if(!cleared)alert('Locked. Local data may remain because storage changed or was unavailable. Check this browser before sharing it.')
  invite=null;lose()
 })
 action('signout',async()=>{await window.parkSync?.flush();await api('lock');invite=null;lose()})
 badges()
 wireDevices()
 function display(which){
  if(which!=='settings'){stopDevices();$('devices').open=false;$('security').reset();$('editPin').open=false;wirePins()}
  if(owner&&which!=='club'){
   clearInterval(timer);sequence++;stamp='';$('club').replaceChildren()
  }
  for(const [id] of panels){
   $(id).hidden=id!==which
   $('tab'+id).setAttribute('aria-pressed',String(id===which))
  }
  $('gateError').textContent=''
  dialog.scrollTop=0
  if(which==='club'){
   if(!$('club').innerHTML)$('club').innerHTML='<p>Checking guest access…</p>'
   manage(true).catch(error)
  }
 }
 stamp=''
 for(const [id] of panels)$('tab'+id).onclick=()=>display(id)
 $('custom').onclick=()=>display('settings')
 if(book){
  function tint(i){
   $('passScene').className='sky'+i
   skins.forEach((s,j)=>$('skin'+j).setAttribute('aria-pressed',String(i===j)))
  }
  tint(book.theme())
  skins.forEach((s,i)=>$('skin'+i).onclick=()=>{book.theme(i);tint(i)})
  $('openStamps').onclick=()=>{dialog.close();book.open()}
 }
 $('edit').onsubmit=act(async()=>{
  const updated={name:$('nickname').value.trim(),badge}
  await api('profile',updated);identity(updated)
  if(dialog.open)display('me')
 })
 $('security').onsubmit=act(async()=>{const next=readPin(),old=$('oldPin').value;$('security').reset();wirePins();await api('pin',{pin:old,next,stay:preferred()})
  try{sessionStorage.setItem('pp-pin-updated','1')}catch{}
  location.reload()})
 if(owner)refresh=setInterval(()=>{if(!busy&&!document.hidden&&$('club')&&!$('club').hidden)manage(true).catch(error)},8000)
 display(security||user.legacy?'settings':'me')
 if(security||user.legacy){$('editPin').open=true;$('editPin').scrollIntoView({block:'nearest'})}
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function ownerCheck(){
 issued.clear();invite=null
 $('club').innerHTML=passFold('adminCheck','Manage guest profiles','<p>'+(waiting?'You have a pending request. ':'')+'Confirm your owner PIN to review requests and manage access.</p><form id="adminAuth">'+pin('ownerPin','Owner PIN','current-password',user.legacy)+submit('Manage profiles')+'</form>',true)
 wirePins()
 $('adminAuth').onsubmit=act(async()=>{
  const value=$('ownerPin').value
  $('adminAuth').reset();wirePins()
  await api('unlock',{pin:value,stay:preferred()})
  const status=await api('status')
  if(status.state!=='open'||status.id!==user.id)return lose()
  showExpiry(status.deadline)
  await manage()
 })
}
function shareLink(id,url){
 action('copy'+id,async()=>{await navigator.clipboard.writeText(url);$('copy'+id).textContent='Copied'})
 if(navigator.share)action('share'+id,()=>navigator.share({title:'Join Packet Park',url}).catch(e=>{if(e.name!=='AbortError')throw e}))
 else $('share'+id).hidden=true
}
const linkActions=id=>'<div class="pair">'+button('share'+id,'Share link','major')+button('copy'+id,'Copy link')+'</div>'
function roster(guests){
 return '<div class="memberLine"><h3>Active members <span class="passCount">'+guests.length+'</span></h3></div>'+
 (guests.length?'<input id="guestFilter" aria-label="Find a guest" type="search" placeholder="Search name or pass ID" autocomplete="off"><small id="noGuest" hidden>No matching profiles</small>':'<p>Activated profiles will appear here.</p>')+
 guests.map(g=>'<details class="guestTile" id="person'+g.id+'"><summary>'+faces[g.badge]+'<span>'+esc(g.name)+'<small>Pass · '+g.id.slice(-6).toUpperCase()+'</small></span></summary>'+
 '<div class="memberEdit"><label>Display name<input id="rename'+g.id+'" maxlength="24" autocomplete="off"></label>'+picker('avatar'+g.id,g.badge)+
 '<small>Changing the name or avatar keeps the PIN, linked devices and progress.</small>'+button('save'+g.id,'Save guest profile')+button('no'+g.id,'Revoke access','danger')+'</div></details>').join('')
}
function wireRoster(guests,editing){
 if(!guests.length)return
 const input=$('guestFilter')
 input.oninput=()=>{
  let found=0
  const text=input.value.toLowerCase().trim()
  for(const g of guests){
   const show=(g.name+' '+g.id.slice(-6)).toLowerCase().includes(text)
   $('person'+g.id).hidden=!show
   if(show)found++
  }
  $('noGuest').hidden=!!found
 }
 input.oninput()
 for(const g of guests){
  if(!editing.has(g.id))$('rename'+g.id).value=g.name
  wirePets('avatar'+g.id)
  action('save'+g.id,async()=>{
   const name=$('rename'+g.id).value.trim(),badge=Number($('avatar'+g.id).value)
   await api('member',{id:g.id,name,badge})
   if($('person'+g.id))$('person'+g.id).open=false
   if($('guestFilter'))$('guestFilter').value=''
   await manage()
   if($('person'+g.id)){
    $('person'+g.id).scrollIntoView({block:'nearest'})
    $('person'+g.id).querySelector('small').textContent+=' · Saved ✓'
   }
  })
 }
}
function guestCards(passes,empty){
 let html='<div class="memberLine"><h3>Invite someone</h3></div>'
 for(const g of passes){
  const pass=issued.get(g.id)
  html+='<section class="newPass"><div class="pair">'+faces[g.badge]+'<b>'+esc(g.name)+'</b><code id="left'+g.id+'"></code></div>'
  if(pass){
   html+='<p>1. Send the private link.</p>'+linkActions(g.id)+'<p>2. Give the setup PIN separately, by phone or in another app.</p><div class="pair"><code class="setupCode">'+pass.code+'</code>'+button('secret'+g.id,'Copy PIN')+'</div><small>One use. Anyone with both can join without another approval.</small>'
  }else html+='<p>Waiting for activation. If you lost the link or PIN, cancel and create a fresh pass.</p>'
  html+=button('stop'+g.id,'Cancel pass','danger')+'</section>'
 }
 html+=passFold('guestForm','Create a guest profile','<p>Send the link and setup PIN separately. Your guest can join straight away.</p><form id="createGuest"><label>Guest name<input id="guestName" required maxlength="24" placeholder="Their nickname" autocomplete="off"></label><small>Choose their avatar</small>'+picker('guestBadge')+'<small>The link and setup PIN expire in 3 minutes. Copy both before closing this panel.</small>'+submit('Create profile and PIN')+'</form>',empty)
 return html
}
function wireGuests(passes){
 wirePets('guestBadge')
 $('createGuest').onsubmit=act(async()=>{
  const name=$('guestName').value.trim(),badge=Number($('guestBadge').value)
  const pass=await api('guest',{name,badge})
  if(!$('passDialog').open)return
  issued.set(pass.id,pass)
  if($('guestForm'))$('guestForm').dataset.submitted='1'
  await manage()
  $('left'+pass.id)?.closest('section')?.scrollIntoView({block:'nearest'})
 })
 for(const g of passes){
  const pass=issued.get(g.id)
  if(pass){
   shareLink(g.id,location.origin+'/#join=pass.'+pass.token)
   action('secret'+g.id,async()=>{await navigator.clipboard.writeText(pass.code);$('secret'+g.id).textContent='PIN copied'})
  }
  action('stop'+g.id,async()=>{await api('cancel',{id:g.id});issued.delete(g.id);await manage()})
 }
}
// Keep live inputs and open rows in place while the request list updates.
function updateClub(html,live){
 const club=$('club'),scroll=$('passDialog')
 const oldFocus=document.activeElement
 const keepFocus=club.contains(oldFocus)&&oldFocus.id
 const caret=keepFocus&&oldFocus.tagName==='INPUT'?[oldFocus.selectionStart,oldFocus.selectionEnd]:null
 const anchor=club.contains(oldFocus)?oldFocus.closest('[id]'):null
 const y=anchor?.getBoundingClientRect().top,top=scroll.scrollTop
 const template=document.createElement('template')
 template.innerHTML=html
 const next=template.content
 const oldManual=$('manualInvite')
 const oldGuest=$('guestForm')
 if(oldManual&&oldManual.dataset.link===(live?.id||''))next.querySelector('#manualInvite').open=oldManual.open
 next.querySelector('#manualInvite').dataset.link=live?.id||''
 const editing=new Set(Array.from(club.querySelectorAll('.guestTile[open]'),row=>row.id.slice(6)))
 // Keep the search box, new profile draft and alert panel mounted. This also
 // preserves the on-screen keyboard and pending notification prompts.
 const stable=['phoneAlerts','guestFilter','guestForm']
 const rows=Array.from(next.children).map(incoming=>{
  const prior=incoming.id&&$(incoming.id)
  return prior&&club.contains(prior)&&(stable.includes(incoming.id)||prior.matches('.guestTile[open]'))?prior:incoming
 })
 for(const el of Array.from(club.children))if(!rows.includes(el))el.remove()
 let at=club.firstElementChild
 for(const row of rows){
  if(row===at)at=at.nextElementSibling
  else club.insertBefore(row,at)
 }
 if(oldGuest?.dataset.submitted){
  oldGuest.open=false
  delete oldGuest.dataset.submitted
  $('guestName').value=''
  selectPet('guestBadge',0)
 }
 return {editing,restore(){
  const dest=keepFocus&&$(keepFocus)
  if(dest&&dest!==document.activeElement&&dest.getClientRects().length){
   dest.focus({preventScroll:true})
   if(caret&&caret[0]!=null)dest.setSelectionRange(...caret)
  }
  if(dest&&y!=null&&dest.getClientRects().length)scroll.scrollTop+=dest.getBoundingClientRect().top-y
  else scroll.scrollTop=top
 }}
}
let stamp='',sequence=0
async function manage(quiet=false){
 const ticket=++sequence
 const data=await api('manage')
 if(ticket!==sequence||!$('club')||$('club').hidden||!$('passDialog').open)return
 if(!data.confirm){
  revision++;updateCount(data.members.filter(g=>g.state==='pending').length)
 }
 const passes=data.passes||[]
 const next=JSON.stringify([data.confirm,data.members,data.live,passes,data.missed])
 if(quiet&&next===stamp)return
 stamp=next;clearInterval(timer)
 if(data.confirm)return ownerCheck()
 const live=data.live,guests=data.members.filter(g=>g.state==='active'),pending=data.members.filter(g=>g.state==='pending')
 for(const id of issued.keys())if(!passes.some(p=>p.id===id))issued.delete(id)
 if(invite?.id!==live?.id)invite=null
 const finishing=data.members.filter(g=>g.state==='finish')
 const pendingInputs=new Map(pending.map(g=>[g.id,$('check'+g.id)?.value||'']))
 let html='<section class="inbox"><div class="queueHead"><h3>Access requests <span class="passCount">'+pending.length+'</span></h3>'+button('reloadInbox','Refresh')+'</div>'
 if(!pending.length)html+='<small role="status">No requests waiting. This list refreshes automatically.</small>'
 if(live)html+='<p class="linkStep">'+(live.checked?'Link opened · waiting for a request':'Link ready · waiting for the guest to open it')+'</p>'
 for(const g of finishing)html+='<div class="note"><strong>'+esc(g.name)+'</strong>Approved · waiting for them to set their PIN within <b id="due'+g.id+'"></b>'+button('no'+g.id,'Revoke approval','danger')+'</div>'
 if(data.missed)html+='<p>'+data.missed+' expired in the last day. Send a new invitation to try again.</p>'
 for(const g of pending)html+='<div class="note"><strong>'+faces[g.badge]+esc(g.name)+'</strong><small>Approve within <b id="due'+g.id+'"></b></small><label>Request number from the guest’s screen (8 characters)<input id="check'+g.id+'" maxlength="8" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="Request number"></label><small>They should never send you their PIN.</small><div class="pair">'+button('yes'+g.id,'Approve','major')+button('no'+g.id,'Deny','danger')+'</div></div>'
 html+='</section>'+passFold('phoneAlerts','Phone alerts','<div id="pushControls"></div>')
 html+=guestCards(passes,!passes.length&&!guests.length&&!pending.length&&!live)
 let manual=''
 if(live){
  manual+='<div class="note">One use · <b id="countdown"></b> remaining<br>Requests appear at the top of Guests. Ask for the request number privately.</div>'
  if(invite)manual+=linkActions('')
  else manual+='<p>Link already issued. Cancel it to create another.</p>'
  manual+=button('cancel','Cancel link','danger')
 }else manual+='<p>Your guest has three minutes to request access. Match the eight characters on their screen, then approve in Access requests within five minutes.</p>'+button('issue','Create invitation')
 html+=passFold('manualInvite','Invite with manual approval',manual,!!live)
 html+=roster(guests)
 const ui=updateClub(html,live)
 wireAlerts()
 action('reloadInbox',async()=>{
  await manage(true)
  const btn=$('reloadInbox')
  if(!btn)return
  btn.textContent='Updated'
  setTimeout(()=>{if(btn.isConnected)btn.textContent='Refresh'},1600)
 })
 for(const [id,value] of pendingInputs)$('check'+id).value=value
 wireGuests(passes)
 wireRoster(guests,ui.editing)
 ui.restore()
 if(live){
  action('cancel',async()=>{await api('cancel',{id:live.id});invite=null;await manage()})
  if(invite)shareLink('',location.origin+'/#join='+invite.token)
 }else action('issue',async()=>{invite=await api('invite');await manage()})
 if(passes.length||live||pending.length||finishing.length){
  const offset=data.now-Date.now()
  const tick=()=>{
   const clock=(id,expires)=>{
    const s=Math.max(0,Math.ceil((expires-Date.now()-offset)/1000))
    const el=$(id)
    if(el)el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
    if(!s){clearInterval(timer);manage().catch(error)}
   }
   for(const g of [...pending,...finishing])clock('due'+g.id,g.until_ms)
   if(live)clock('countdown',live.expires)
   for(const g of passes)clock('left'+g.id,g.expires)
  }
  timer=setInterval(tick,1000);tick()
 }
 for(const g of data.members){
  if(g.state==='pending')action('yes'+g.id,async()=>{
   if($('check'+g.id).value.trim().toLowerCase()!==g.id.slice(-8))throw Error('Check their request number before approving.')
   await api('approve',{id:g.id,number:$('check'+g.id).value.trim()});await manage()
   if($('reloadInbox')&&!$('due'+g.id))$('reloadInbox').closest('section').insertAdjacentHTML('afterbegin','<p role="status">✓ '+esc(g.name)+' approved. They can now sign in with their PIN.</p>')
  })
  action('no'+g.id,async()=>{if(confirm(g.state==='pending'?'Decline the request from '+g.name+'?':'Remove access for '+g.name+' (pass '+g.id.slice(-6).toUpperCase()+')? This signs them out on all devices. A new pass starts with new progress.')){await api('revoke',{id:g.id});await manage()}})
 }
}
if(!user){
 window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#join=')&&!busy)gate().catch(error)})
 navigator.serviceWorker?.addEventListener('message',e=>{if(e.data==='review-requests')reviewLink=true})
 if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{})
 gate().catch(e=>{draw('<h1>Unable to check your pass</h1>'+button('retry','Retry'));action('retry',gate);error(e)})
}else{
 if(location.hash.startsWith('#join='))cleanHash()
 identity(user)
 $('passport').onclick=()=>{profile();if(waiting)$('tabclub').click()}
 if(user.role==='owner'){
  document.addEventListener('DOMContentLoaded',listenForRequests,{once:true})
  navigator.serviceWorker?.addEventListener('message',e=>{if(e.data==='review-requests'){reviewLink=true;review()}})
 }
 try{
  if(sessionStorage.getItem('pp-pin-updated')==='1'){
   sessionStorage.removeItem('pp-pin-updated')
   const toast=document.createElement('div')
   toast.className='pinToast';toast.setAttribute('role','status')
   toast.textContent='✓ Your 6-digit PIN is ready'
   document.body.append(toast);setTimeout(()=>toast.remove(),4500)
  }
 }catch{}
 window.editParkPin=()=>profile(true)
 window.saveParkGoal=(mode,initial)=>api('daily-goal',{mode,initial})
 $('passDialog').onclose=()=>{stopDevices();clearInterval(timer);clearInterval(refresh);sequence++;reviewLink=false;issued.clear();invite=null;$('passDialog').innerHTML=''}
 let deadline=0
 async function check(){
  try{
   const before=revision
   const s=await api('status')
   if(s.state!=='open'||s.id!==user.id)return lose()
   if(user.name!==s.name||user.badge!==s.badge)identity(s)
   window.parkGoals?.receive(s.dailyGoal)
   window.parkSync?.observe(s.progressRevision)
   showExpiry(s.deadline)
   if(user.role==='owner'&&before===revision){
    const changed=waiting!==s.requests
    updateCount(s.requests||0)
    if(changed&&!busy&&$('club')&&!$('club').hidden)manage(true).catch(error)
   }
   clearTimeout(deadline);deadline=setTimeout(check,Math.max(50,s.deadline-s.now))
   if(!document.hidden)document.documentElement.style.visibility=''
  }catch{lose()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)document.documentElement.style.visibility='hidden';else check()})
 window.addEventListener('pageshow',e=>{if(e.persisted)check()})
 window.addEventListener('pagehide',()=>{document.documentElement.style.visibility='hidden'})
 setInterval(()=>{if(!document.hidden&&!busy)check()},60000)
 check()
}
})()
