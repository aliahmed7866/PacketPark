(()=>{
'use strict'
const $=id=>document.getElementById(id),user=window.parkMember,faces=['🦊','🐳','🐢','🐧','🦉','🐝'],names=['Fox','Whale','Turtle','Penguin','Owl','Bee']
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
const pin=(id,label,mode='new-password')=>'<label>'+label+'<input autocomplete="'+mode+'" inputmode="numeric" type="password" required minlength="8" maxlength="12" pattern="[0-9]{8,12}" id="'+id+'"></label>'
const pinSet=pin('newPin','Choose an 8–12 digit PIN')+pin('repeat','Repeat PIN')+'<p>Use a unique PIN. Avoid counting or repeating digits.</p>'
const submit=t=>'<button class="major" type="submit">'+t+'</button>'
const warn='<div id="gateError" class="error" role="alert"></div>'
const badgeForm='<label>Display name<input maxlength="24" autocomplete="nickname" id="nickname" required placeholder="Your nickname"></label><div class="badges" role="group" aria-label="Choose an avatar">'+faces.map((v,i)=>'<button type="button" aria-label="'+names[i]+'" id="face'+i+'">'+v+'</button>').join('')+'</div>'
function choose(i){
 badge=i
 faces.forEach((_,j)=>$('face'+j).setAttribute('aria-pressed',String(j===i)))
}
function badges(){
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
  draw('<div class="iconface">'+faces[s.badge]+'</div><h1 id="welcome"></h1><p>'+(token?'This browser already has a pass. Open the invitation on an unlinked device.':'Enter your PIN to return to the park.')+'</p><form id="signin">'+pin('unlock','Your PIN','current-password')+submit('Unlock Packet Park →')+'</form><p>Sessions lock after 30 minutes.</p><details><summary>Forgot your PIN?</summary><p>Guests can ask the owner to revoke this pass and issue a fresh invitation. Owners need to pair again through the Cloudflare account.</p></details>')
  $('welcome').textContent='Welcome, '+s.name
  $('signin').onsubmit=act(async()=>{
   const value=$('unlock').value;$('unlock').value=''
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
function profile(){
 const dialog=$('passDialog')
 if(!dialog.open)dialog.showModal()
 clearInterval(timer);clearInterval(refresh)
 dialog.innerHTML='<div class="pad"><div class="pair"><h2>My park pass</h2>'+button('close','✕','closepass')+'</div><p>'+(user.role==='owner'?'Owner':'Member')+' · This browser only</p>'+button('signout','Lock now','major')+warn+(user.role==='owner'?'<section id="club"></section>':'')+'<details><summary>Edit name and avatar</summary><form id="edit">'+badgeForm+submit('Save changes')+'</form></details><details><summary>Change PIN</summary><form id="security">'+pin('oldPin','Current PIN','current-password')+pinSet+submit('Update my PIN')+'</form></details><small>Your progress stays on this device. Lock before stepping away. Use a private browser profile.</small></div>'
 $('close').onclick=()=>dialog.close()
 $('close').setAttribute('aria-label','Close profile')
 action('signout',async()=>{await api('lock');invite=null;lose()})
 badges()
 $('edit').onsubmit=act(async()=>{await api('profile',{name:$('nickname').value.trim(),badge});location.reload()})
 $('security').onsubmit=act(async()=>{const next=readPin(),old=$('oldPin').value;$('security').reset();await api('pin',{pin:old,next});location.reload()})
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
 $('passport').onclick=profile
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
