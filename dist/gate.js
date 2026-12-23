(()=>{
'use strict'
const $=id=>document.getElementById(id),user=window.parkMember
let timer,refresh,token='',named=false,badge=0,busy=false,invite=null
const issued=new Map()
function preferred(){
 try{return ['short','day','week'].includes(localStorage['pp-stay'])?localStorage['pp-stay']:'day'}catch{return 'day'}
}
function remember(stay){try{localStorage['pp-stay']=stay}catch{}}
const sessionChoice=()=>'<label>Stay signed in on this device<select id="stay">'+[['short','30 minutes'],['day','1 day'],['week','7 days']].map(([v,label])=>'<option value="'+v+'" '+(preferred()===v?'selected':'')+'>'+label+'</option>').join('')+'</select></label><small class="stayTip">Use longer sessions only on your own locked device. Tap your avatar to lock early.</small>'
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
function claim(){
 draw('<h1>Activate your profile</h1><p>The owner has set up your name and avatar. Use the setup PIN they sent separately within three minutes.</p><form id="activate">'+pin('setupPin','One-time setup PIN','one-time-code')+'<hr><p>Choose a different PIN for future visits. Keep it private.</p>'+pinSet+sessionChoice()+submit('Activate and start learning →')+'</form><small>Use your own browser. Your pass and progress stay here.</small>')
 wirePins()
 $('activate').onsubmit=act(async()=>{
  const code=$('setupPin').value,pin=readPin(),stay=$('stay').value
  if(code===pin)throw Error('Choose a private PIN different from the setup PIN.')
  await api('claim',{token,code,pin,stay})
  remember(stay);token='';$('activate').reset()
  history.replaceState(null,'','/');location.reload()
 })
}
async function gate(){
 if(location.hash.startsWith('#join=')){token=location.hash.slice(6);named=token.startsWith('pass.');if(named)token=token.slice(5);cleanHash()}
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
  draw('<div class="iconface">'+faces[s.badge]+'</div><h1 id="welcome"></h1><p>'+(token?'This browser already has a pass. Open the invitation on an unlinked device.':s.legacy?'Use your current PIN. Switch to six digits from your profile after unlocking.':'Enter your six-digit PIN to return to the park.')+'</p><form id="signin">'+pin('unlock',s.legacy?'Current PIN':'6-digit PIN','current-password',s.legacy)+sessionChoice()+submit('Unlock Packet Park →')+'</form><details><summary>Forgot your PIN?</summary><p>Guests can ask the owner to revoke this pass and issue a fresh invitation. Owners need to pair again through the Cloudflare account.</p></details>')
  wirePins()
  $('welcome').textContent='Welcome, '+s.name
  $('signin').onsubmit=act(async()=>{
   const value=$('unlock').value;$('unlock').value='';wirePins()
   const stay=$('stay').value
   await api('unlock',{pin:value,stay});remember(stay)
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
 if(/^[a-f0-9]{64}$/.test(token))return named?claim():signup(false)
 draw('<h1>Invitation only</h1><p>New here? Ask the owner for a private invitation and open it in Chrome on your own device.</p><div class="note"><b>One person · Three minutes</b><br>Open your profile link with its setup PIN, or use an invitation that needs owner approval.</div><details><summary>Already have a profile?</summary><p>Use the same browser and device where you joined. If you cleared your cookies or changed phones, contact the owner.</p></details>'+button('again','Check my pass'))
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
function showExpiry(deadline){
 user.deadline=deadline
 if($('sessionEnd'))$('sessionEnd').textContent='PIN due '+new Date(deadline).toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
}
const skins=['Harbour','Berry','Forest','Dusk']
const picker=(id,v=0)=>'<div class="petSelect" role=group aria-label="Choose avatar">'+faces.map((f,i)=>'<button type="button" data-badge="'+i+'" aria-label="'+names[i]+'" aria-pressed="'+(i===v)+'">'+f+'</button>').join('')+'<input type=hidden id="'+id+'" value="'+v+'"></div>'
function wirePets(id){
 const el=$(id),options=el.parentElement.querySelectorAll('button')
 function set(i){el.value=i;options.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))}
 options.forEach((b,i)=>b.onclick=()=>set(i))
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
function profile(security=false){
 const dialog=$('passDialog'),book=window.parkBook
 if(!dialog.open)dialog.showModal()
 clearInterval(timer);clearInterval(refresh)
 const owner=user.role==='owner'
 const panels=[['me','My pass'],...(owner?[['club','Guests']]:[]),['settings','Settings']]
 const nav='<div class="passNav" role=group aria-label="Profile sections">'+panels.map(([id,t])=>button('tab'+id,t)).join('')+'</div>'
 const theme='<div class=skinRow role=group aria-label="Pass colours">'+skins.map((s,i)=>'<button type=button id="skin'+i+'" aria-label="'+s+'" class="sky'+i+'"></button>').join('')+'</div>'
 const banner='<div id="passScene"><div class=skyStars aria-hidden=true>✦ · ✧</div><span id="myFace">'+faces[user.badge]+'</span><div class=passLabel><small>'+(owner?'PARK OWNER':'PARK MEMBER')+' · '+user.id.slice(-6).toUpperCase()+'</small><h2 id="myName"></h2></div>'+button('close','✕','closepass')+'</div>'
 const overview='<section id="me">'+(book?book.pass()+theme:'')+'<div id="awards">'+(book?book.awards():'')+'</div>'+button('custom','Edit my name & avatar')+'</section>'
 const pinForm='<details id="editPin"><summary>'+(user.legacy?'Switch to 6 digits':'Change PIN')+'</summary><form id="security">'+pin('oldPin','Current PIN','current-password',user.legacy)+pinSet+submit('Update my PIN')+'</form></details>'
 const settings='<section id="settings" hidden><form id="edit">'+badgeForm+submit('Save changes')+'</form>'+pinForm+'<p>Progress is saved separately in this browser. Clearing site data removes it. To change how long you stay signed in, lock and choose a duration when you return.</p></section>'
 dialog.innerHTML='<div class="pad">'+banner+nav+warn+overview+(owner?'<section id="club" hidden></section>':'')+settings+'<div class="stayRow"><small id="sessionEnd"></small>'+button('signout','Lock now')+'</div></div>'
 $('myName').textContent=user.name
 showExpiry(user.deadline)
 $('close').onclick=()=>dialog.close()
 $('close').setAttribute('aria-label','Close profile')
 action('signout',async()=>{await api('lock');invite=null;lose()})
 badges()
 function display(which){
  if(which!=='settings'){$('security').reset();$('editPin').open=false;wirePins()}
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
 $('club').innerHTML='<hr><details id="adminCheck" open><summary>Manage guest profiles</summary><p>Confirm your owner PIN to change access. You can keep studying without doing this.</p><form id="adminAuth">'+pin('ownerPin','Owner PIN','current-password',user.legacy)+submit('Manage profiles')+'</form></details>'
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
 return '<div class="memberLine"><h3>Active members · '+guests.length+'</h3></div>'+
 (guests.length?'<input id="guestFilter" aria-label="Find a guest" type="search" placeholder="Search name or pass ID" autocomplete="off"><small id="noGuest" hidden>No matching profiles</small>':'<p>Activated profiles will appear here.</p>')+
 guests.map(g=>'<details class="guestTile" id="person'+g.id+'"><summary>'+faces[g.badge]+'<span>'+esc(g.name)+'<small>Pass · '+g.id.slice(-6).toUpperCase()+'</small></span></summary>'+
 '<div class="memberEdit"><label>Display name<input id="rename'+g.id+'" maxlength="24" autocomplete="off"></label>'+picker('avatar'+g.id,g.badge)+
 '<small>Updating a profile keeps its PIN, device and learning progress.</small>'+button('save'+g.id,'Save guest profile')+button('no'+g.id,'Revoke access','danger')+'</div></details>').join('')
}
function wireRoster(guests,filter){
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
 input.value=filter;input.oninput()
 for(const g of guests){
  $('rename'+g.id).value=g.name
  wirePets('avatar'+g.id)
  action('save'+g.id,async()=>{
   const name=$('rename'+g.id).value.trim(),badge=Number($('avatar'+g.id).value)
   await api('member',{id:g.id,name,badge})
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
 let html='<p>Each guest gets a private PIN and their own progress.</p>'
 for(const g of passes){
  const pass=issued.get(g.id)
  html+='<section class="newPass"><div class="pair">'+faces[g.badge]+'<b>'+esc(g.name)+'</b><code id="left'+g.id+'"></code></div>'
  if(pass){
   html+='<p>1. Send the private link.</p>'+linkActions(g.id)+'<p>2. Give the setup PIN separately, by phone or in another app.</p><div class="pair"><code class="setupCode">'+pass.code+'</code>'+button('secret'+g.id,'Copy PIN')+'</div><small>One use. Anyone with both can join without another approval.</small>'
  }else html+='<p>Waiting for activation. If you lost the link or PIN, cancel and create a fresh pass.</p>'
  html+=button('stop'+g.id,'Cancel pass','danger')+'</section>'
 }
 html+='<details id="guestForm" '+(empty?'open':'')+'><summary>Create a guest profile</summary><form id="createGuest"><label>Guest name<input id="guestName" required maxlength="24" placeholder="Their nickname" autocomplete="off"></label><small>Choose their avatar</small>'+picker('guestBadge')+'<small>Have them ready. The link and setup PIN expire in 3 minutes and are only shown until you close this panel.</small>'+submit('Create profile & get PIN')+'</form></details>'
 return html
}
function wireGuests(passes){
 wirePets('guestBadge')
 $('createGuest').onsubmit=act(async()=>{
  const name=$('guestName').value.trim(),badge=Number($('guestBadge').value)
  const pass=await api('guest',{name,badge})
  if(!$('passDialog').open)return
  issued.set(pass.id,pass)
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
let stamp='',sequence=0
async function manage(quiet=false){
 const ticket=++sequence
 const data=await api('manage')
 if(ticket!==sequence||!$('club')||$('club').hidden||!$('passDialog').open)return
 const passes=data.passes||[]
 const next=JSON.stringify([data.confirm,data.members,data.live,passes])
 if(quiet&&next===stamp)return
 if(quiet&&!data.confirm&&$('club').querySelector('.guestTile[open]')&&data.members.some(g=>$('person'+g.id)?.open)&&!passes.length&&!issued.size&&!data.live&&!invite&&!data.members.some(g=>g.state==='pending'))return
 stamp=next;clearInterval(timer)
 if(data.confirm)return ownerCheck()
 const live=data.live,guests=data.members.filter(g=>g.state==='active'),pending=data.members.filter(g=>g.state==='pending')
 for(const id of issued.keys())if(!passes.some(p=>p.id===id))issued.delete(id)
 if(invite?.id!==live?.id)invite=null
 const draft=$('guestName')?.value,selected=$('guestBadge')?.value,editing=$('guestForm')?.open
 const filter=$('guestFilter')?.value||''
 let html=guestCards(passes,!passes.length&&!guests.length&&!pending.length&&!live)+'<details '+(live?'open':'')+'><summary>Invite with manual approval</summary>'
 if(live){
  html+='<div class="note">One use · <b id="countdown"></b> remaining</div>'
  if(invite)html+=linkActions('')
  else html+='<p>Link already issued. Cancel it to create another.</p>'
  html+=button('cancel','Cancel link','danger')
 }else html+='<p>Send a three-minute link. Check the guest’s request number privately before approving.</p>'+button('issue','Create invitation')
 html+='</details>'
 if(pending.length)html+='<h3>Waiting for you</h3>'
 for(const g of pending)html+='<div class="note"><b>'+faces[g.badge]+' '+esc(g.name)+'</b> · '+Math.ceil((g.until_ms-data.now)/60000)+' min left<label>Enter their 8-character request number<input id="check'+g.id+'" maxlength="8" autocapitalize="characters" autocomplete="off"></label><div class="pair">'+button('yes'+g.id,'Approve','major')+button('no'+g.id,'Deny','danger')+'</div></div>'
 html+=roster(guests)
 $('club').innerHTML=html
 wireGuests(passes)
 wireRoster(guests,filter)
 if(quiet&&editing&&draft){$('guestForm').open=true;$('guestName').value=draft;$('guestBadge').parentElement.querySelectorAll('button')[+selected].click()}
 if(live){
  action('cancel',async()=>{await api('cancel',{id:live.id});invite=null;await manage()})
  if(invite)shareLink('',location.origin+'/#join='+invite.token)
 }else action('issue',async()=>{invite=await api('invite');await manage()})
 if(passes.length||live){
  const offset=data.now-Date.now()
  const tick=()=>{
   const clock=(id,expires)=>{
    const s=Math.max(0,Math.ceil((expires-Date.now()-offset)/1000))
    const el=$(id)
    if(el)el.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')
    if(!s){clearInterval(timer);manage().catch(error)}
   }
   if(live)clock('countdown',live.expires)
   for(const g of passes)clock('left'+g.id,g.expires)
  }
  timer=setInterval(tick,1000);tick()
 }
 for(const g of data.members){
  if(g.state==='pending')action('yes'+g.id,async()=>{
   if($('check'+g.id).value.trim().toLowerCase()!==g.id.slice(-8))throw Error('Check their request number before approving.')
   await api('approve',{id:g.id});await manage()
  })
  action('no'+g.id,async()=>{if(confirm('Remove access for '+g.name+' (pass '+g.id.slice(-6).toUpperCase()+')? This ends their session. A new pass starts with new progress.')){await api('revoke',{id:g.id});await manage()}})
 }
}
if(!user){
 if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js',{updateViaCache:'none'}).catch(()=>{})
 gate().catch(e=>{draw('<h1>Unable to check your pass</h1>'+button('retry','Retry'));action('retry',gate);error(e)})
}else{
 if(location.hash.startsWith('#join='))cleanHash()
 identity(user)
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
 $('passDialog').onclose=()=>{clearInterval(timer);clearInterval(refresh);sequence++;issued.clear();invite=null;$('passDialog').innerHTML=''}
 let deadline=0
 async function check(){
  try{
   const s=await api('status')
   if(s.state!=='open'||s.id!==user.id)return lose()
   if(user.name!==s.name||user.badge!==s.badge)identity(s)
   showExpiry(s.deadline)
   clearTimeout(deadline);deadline=setTimeout(check,Math.max(50,s.deadline-s.now))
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
