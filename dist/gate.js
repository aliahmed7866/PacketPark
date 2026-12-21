(()=>{
'use strict'
const $=id=>document.getElementById(id),user=window.parkMember
let timer,refresh,token='',badge=0,busy=false,invite=null
const api=async(path,body={})=>{
 const res=await fetch('/api/'+path,{method:'POST',headers:{'Content-Type':'application/json','X-Park':'1'},body:JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(12000)})
 const data=await res.json()
 if(res.status===401&&user)lose()
 if(!res.ok)throw Error(data.error||'Please try again.')
 return data
}
function error(e){
 const el=$('gateError')
 if(el)el.textContent=e instanceof TypeError||e.name==='TimeoutError'?'Connection lost. Check your internet and try again.':e.message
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
  $('pinTip').textContent=match?'✓ PINs match':b.length===6?'Check both PINs. They differ.':'Avoid counting or repeating digits.'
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
 if($('repeat').value!==$('newPin').value)throw Error('Your PINs do not match.')
 return $('newPin').value
}
const cleanHash=()=>history.replaceState(null,'',location.pathname)
const draw=html=>{$('entry').innerHTML=html+warn}
function signup(owner){
 draw('<h1>'+(owner?'Owner profile':'Join Packet Park')+'</h1><p>'+(owner?'After your device is approved, create your private pass.':'Set up on your own phone in Chrome. Your link only works once, for three minutes.')+'</p><form id="enrol">'+badgeForm+pinSet+submit(owner?'Create owner profile':'Request access')+'</form><p>This profile is linked to this browser. Clearing cookies removes your pass.</p>')
 badges()
 $('enrol').onsubmit=act(async()=>{
  await api(owner?'owner':'join',{name:$('nickname').value.trim(),badge,pin:readPin(),token})
  token=''
  history.replaceState(null,'','/')
  location.reload()
 })
}
async function gate(){
 if(location.hash.startsWith('#join=')){token=location.hash.slice(6);cleanHash()}
 const s=await api('status')
 if(s.state==='open'){history.replaceState(null,'','/'+location.hash);location.reload();return}
 if(s.state==='pending'){
  draw('<div class="iconface">'+faces[s.badge]+'</div><h1>Waiting for approval</h1><p>Tell the owner this request number privately so they can match your device.</p><code>'+s.id.slice(-8).toUpperCase()+'</code><p>Approval window · <b id="countdown"></b></p>'+button('check','Check approval')+'<small>Keep this page open. It checks automatically.</small>')
  countdown(s.until-s.now,()=>location.reload())
  action('check',()=>location.reload())
  refresh=setInterval(async()=>{if(document.hidden)return;try{if((await api('status')).state!=='pending')location.reload()}catch(e){error(e)}},6000)
  return
 }
 if(s.state==='locked'){
  draw('<div class="iconface">'+faces[s.badge]+'</div><h1 id="welcome"></h1><p>'+(token?'This browser already has a pass. Open the invitation on an unlinked device.':s.legacy?'Use your current PIN. Switch to six digits from your profile after unlocking.':'Enter your six-digit PIN to return to the park.')+'</p><form id="signin">'+pin('unlock',s.legacy?'Current PIN':'6-digit PIN','current-password',s.legacy)+submit('Unlock Packet Park →')+'</form><p>Sessions lock after 30 minutes.</p><details><summary>Forgot your PIN?</summary><p>Guests can ask the owner to revoke this pass and issue a fresh invitation. Owners need to pair again through the Cloudflare account.</p></details>')
  wirePins()
  $('welcome').textContent='Welcome, '+s.name
  $('signin').onsubmit=act(async()=>{
   const value=$('unlock').value;$('unlock').value='';wirePins()
   await api('unlock',{pin:value})
   history.replaceState(null,'','/'+location.hash);location.reload()
  })
  return
 }
 if(location.pathname==='/setup'){
  const pair=await api('pair')
  draw('<h1>Pair your owner device</h1><p>Send this public pairing code in your private Packet Park setup chat. Keep the same browser open.</p><code id="code">'+pair.code.toUpperCase()+'</code>'+button('copy','Copy pairing code')+'<p>You’ll choose a private PIN on this phone after approval. Never share your PIN.</p>'+button('ready','Continue after approval','major'))
  action('copy',async()=>{await navigator.clipboard.writeText(pair.code.toUpperCase());$('copy').textContent='Copied'})
  action('ready',()=>signup(true))
  return
 }
 if(/^[a-f0-9]{64}$/.test(token))return signup(false)
 draw('<h1>Invitation only</h1><p>New here? Ask the owner for a private invitation and open it in Chrome on your own device.</p><div class="note"><b>One person · Three minutes</b><br>After you choose a PIN, the owner approves your device.</div><details><summary>Already have a profile?</summary><p>Use the same browser and device where you joined. If you cleared your cookies or changed phones, contact the owner.</p></details>'+button('again','Check my pass'))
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
 history.replaceState(null,'','/')
 location.reload()
}
function profile(security=false){
 const dialog=$('passDialog')
 if(!dialog.open)dialog.showModal()
 clearInterval(timer);clearInterval(refresh)
 const securityForm='<details id="editPin" '+(security===true?'open':'')+'><summary>'+(user.legacy?'Switch to 6 digits':'Change PIN')+'</summary><form id="security">'+pin('oldPin','Current PIN','current-password',user.legacy)+pinSet+submit('Update my PIN')+'</form></details>'
 dialog.innerHTML='<div class="pad"><div class="pair passhead"><span>'+faces[user.badge]+'</span><div><small>'+(user.role==='owner'?'OWNER':'MEMBER')+' · PARK PASS</small><h2 id="myName"></h2></div>'+button('close','✕','closepass')+'</div>'+button('signout','Lock now','major')+warn+(user.legacy?securityForm:'')+(user.role==='owner'?'<section id="club"></section>':'')+'<details><summary>Edit name and avatar</summary><form id="edit">'+badgeForm+submit('Save changes')+'</form></details>'+(user.legacy?'':securityForm)+'<small>Your progress stays on this device. Lock before stepping away. Use a private browser profile.</small></div>'
 $('myName').textContent=user.name
 dialog.scrollTop=0
 $('close').onclick=()=>dialog.close()
 $('close').setAttribute('aria-label','Close profile')
 action('signout',async()=>{await api('lock');invite=null;lose()})
 badges()
 $('edit').onsubmit=act(async()=>{await api('profile',{name:$('nickname').value.trim(),badge});location.reload()})
 $('security').onsubmit=act(async()=>{const next=readPin(),old=$('oldPin').value;$('security').reset();wirePins();await api('pin',{pin:old,next})
  try{sessionStorage.setItem('pp-pin-updated','1')}catch{}
  location.reload()})
 if(user.role==='owner'){
  manage().catch(error)
  refresh=setInterval(()=>{if(!busy&&!document.hidden)manage(true).catch(error)},8000)
 }
}
let stamp=''
async function manage(quiet=false){
 const data=await api('manage')
 if(!$('club')||!$('passDialog').open)return
 const next=JSON.stringify([data.members,data.live])
 if(quiet&&next===stamp)return
 stamp=next;clearInterval(timer)
 const live=data.live,guests=data.members.filter(g=>g.state==='active'),pending=data.members.filter(g=>g.state==='pending')
 if(invite?.id!==live?.id)invite=null
 let html='<hr><h3>Private invitations</h3>'
 if(live){
  html+='<div class="note">One use · <b id="countdown"></b> remaining</div>'
  if(invite)html+='<div class="pair">'+button('share','Share link','major')+button('copy','Copy link')+'</div>'
  else html+='<p>Link already issued. Cancel it to create another.</p>'
  html+=button('cancel','Cancel link','danger')
 }else html+='<p>Share one link privately. It expires in three minutes. Check the guest’s request number before approving.</p>'+button('issue','Create invitation','major')
 if(pending.length)html+='<h3>Waiting for you</h3>'
 for(const g of pending)html+='<div class="note"><b>'+faces[g.badge]+' '+g.name.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</b> · '+Math.ceil((g.until_ms-data.now)/60000)+' min left<label>Enter their 8-character request number<input id="check'+g.id+'" maxlength="8" autocapitalize="characters" autocomplete="off"></label><div class="pair">'+button('yes'+g.id,'Approve','major')+button('no'+g.id,'Deny','danger')+'</div></div>'
 html+='<h3>Members · '+guests.length+'</h3>'
 for(const g of guests)html+='<div class="guest"><b>'+faces[g.badge]+' '+g.name.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</b>'+button('no'+g.id,'Revoke','danger')+'</div>'
 $('club').innerHTML=html
 if(live){
  countdown(live.expires-data.now,()=>{invite=null;manage().catch(error)})
  action('cancel',async()=>{await api('cancel',{id:live.id});invite=null;await manage()})
  if(invite){
   const url=location.origin+'/#join='+invite.token
   action('copy',async()=>{await navigator.clipboard.writeText(url);$('copy').textContent='Copied'})
   if(navigator.share)action('share',()=>navigator.share({title:'Join Packet Park',url}).catch(e=>{if(e.name!=='AbortError')throw e}))
   else $('share').hidden=true
  }
 }else action('issue',async()=>{invite=await api('invite');await manage()})
 for(const g of data.members){
  if(g.state==='pending')action('yes'+g.id,async()=>{
   if($('check'+g.id).value.trim().toLowerCase()!==g.id.slice(-8))throw Error('Check their request number before approving.')
   await api('approve',{id:g.id});await manage()
  })
  action('no'+g.id,async()=>{if(confirm('Remove access for '+g.name+' on this device?')){await api('revoke',{id:g.id});await manage()}})
 }
}
if(!user){
 if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{})
 gate().catch(e=>{draw('<h1>Unable to check your pass</h1>'+button('retry','Retry'));action('retry',gate);error(e)})
}else{
 if(location.hash.startsWith('#join='))cleanHash()
 $('passport').innerHTML='<span>'+faces[user.badge]+'</span><b></b>'
 $('passport').querySelector('b').textContent=user.name
 $('passport').onclick=()=>profile()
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
 $('passDialog').onclose=()=>{clearInterval(timer);clearInterval(refresh);$('passDialog').innerHTML=''}
 let deadline=0
 async function check(){
  try{
   const s=await api('status')
   if(s.state!=='open'||s.id!==user.id)return lose()
   clearTimeout(deadline);deadline=setTimeout(lose,Math.max(0,s.deadline-s.now))
   if(!document.hidden)document.documentElement.style.visibility=''
  }catch{lose()}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)document.documentElement.style.visibility='hidden';else check()})
 window.addEventListener('pageshow',e=>{if(e.persisted)check()})
 window.addEventListener('pagehide',()=>{document.documentElement.style.visibility='hidden'})
 setInterval(()=>{if(!document.hidden)check()},30000)
 check()
}
})()
