// Packet Park Pages advanced-mode Worker. Only / and the gate assets are public.
// The admin authorises an owner device out of band using D1, never first-come.
const SITE='https://packetpark.pages.dev'
const MIN=60000, LIFE=30*MIN
const DEVICE='__Host-pp-device', SESSION='__Host-pp-session'
const encoder=new TextEncoder()
const hex=a=>Array.from(new Uint8Array(a),b=>b.toString(16).padStart(2,'0')).join('')
const random=(n=32)=>hex(crypto.getRandomValues(new Uint8Array(n)))
const sha=async s=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(s)))
const valid=s=>typeof s==='string'&&/^[a-f0-9]{64}$/.test(s)
const cookie=(k,v,seconds)=>k+'='+v+'; Max-Age='+seconds+'; Path=/; Secure; HttpOnly; SameSite=Strict'
function read(req,k){
 const raw=(req.headers.get('Cookie')||'').split(';').map(p=>p.trim()).find(x=>x.startsWith(k+'='))?.slice(k.length+1)
 return valid(raw)?raw:''
}
async function verifier(secret,pin,salt){
 const key=await crypto.subtle.importKey('raw',encoder.encode(secret+':'+pin),'PBKDF2',false,['deriveBits'])
 // Old credentials are untagged. Only their original PIN can authorise replacement.
 return (pin.length===6?'v2:':'')+hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:encoder.encode(salt),iterations:100000,hash:'SHA-256'},key,256))
}
const goodPin=p=>typeof p==='string'&&/^\d{6}$/.test(p)&&!/(\d)\1{5}/.test(p)&&!['01234567890123456789','98765432109876543210'].some(v=>v.includes(p))&& !/^(.{1,4})\1+$/.test(p)
const validProfile=b=>typeof b.name==='string'&&/^[\p{L}\p{N} ._-]{1,24}$/u.test(b.name)&&b.name.trim()&&Number.isInteger(b.badge)&&b.badge>=0&&b.badge<6
const reply=(data,status=200,cookies=[])=>{
 const r=Response.json(data,{status})
 for(const c of cookies)r.headers.append('Set-Cookie',c)
 return r
}
const err=(error,status=400)=>reply({error},status)
const publicFiles=new Set(['/gate.js','/gate.css','/park-192.png','/park-512.png','/manifest.webmanifest','/sw.js'])
const fail=()=>err('Access checks are unavailable. Please try again online.',503)
function protect(r,app=false){
 let h=new Headers(r.headers)
 h.set('Cache-Control','private, no-store, max-age=0')
 h.set('Referrer-Policy','no-referrer')
 h.set('X-Content-Type-Options','nosniff')
 h.set('X-Frame-Options','DENY')
 h.set('Cross-Origin-Resource-Policy','same-origin')
 h.set('Permissions-Policy','camera=(), microphone=(), geolocation=()')
 h.set('Content-Security-Policy',"default-src 'self'; script-src 'self'"+(app?" 'unsafe-inline'":"")+"; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'self'")
 return new Response(r.body,{status:r.status,headers:h})
}
async function handle(req,env){
 const url=new URL(req.url),p=url.pathname
 if(url.origin!==SITE)return new Response('Use packetpark.pages.dev',{status:404})
 const asset=path=>env.ASSETS.fetch(new Request(SITE+path))
 if(req.method==='GET'&&publicFiles.has(p))return asset(p)
 if(!env.ACCESS)return fail()
 const db=env.ACCESS
 const stmt=(sql,...args)=>args.length?db.prepare(sql).bind(...args):db.prepare(sql)
 const one=(...args)=>stmt(...args).first()
 const run=(...args)=>stmt(...args).run()
 const now=Date.now()
 const key=read(req,DEVICE),session=read(req,SESSION)
 const device=key?await sha('device:'+key):'',sid=session?await sha('session:'+session):''
 const auth=()=>device&&sid?one("SELECT id,role,name,badge,deadline,substr(verifier,1,3)<>'v2:' AS legacy FROM members WHERE device=? AND session=? AND deadline>? AND state='active'",device,sid,now):null
 if(req.method==='GET'){
  if(p==='/setup')return asset('/')
  const user=await auth()
  if(p==='/'||p==='/index.html'){
   if(!user)return asset('/')
   const source=await asset('/park')
   if(!source.ok)return fail()
   const html=await source.text()
   if(!html.includes('/*PROFILE*/'))return fail()
   const data=JSON.stringify(user).replaceAll('<','\\u003c')
   return protect(new Response(html.replace('/*PROFILE*/','window.parkMember='+data+';'),{headers:{'Content-Type':'text/html; charset=utf-8','X-Park-View':'member'}}),true)
  }
  if(!user)return err('Unlock Packet Park to continue.',401)
  if(/^\/[\w-]+\.(js|css)$/.test(p))return asset(p)
  return err('Unavailable',404)
 }
 if(req.method!=='POST'||!p.startsWith('/api/')||req.headers.get('Origin')!==SITE||req.headers.get('Content-Type')!=='application/json'||req.headers.get('X-Park')!=='1'||(req.headers.has('Sec-Fetch-Site')&&req.headers.get('Sec-Fetch-Site')!=='same-origin'))return err('Request refused.',403)
 if(!req.headers.has('content-length')||Number(req.headers.get('content-length'))>2048)return err('Invalid request.',413)
 let b
 try{b=await req.json()}catch{return err('Invalid request.')}
 if(!b||typeof b!=='object')return err('Invalid request.')
 const deviceCookie=v=>cookie(DEVICE,v,31536000)
 const end=cookie(SESSION,'',0)
 const locked=()=>err('Unlock this profile again.',401)
 if(p==='/api/lock'){
  if(sid&&device)await run('UPDATE members SET session=NULL,deadline=0 WHERE device=? AND session=?',device,sid)
  return reply({ok:true},200,[end])
 }
 if(p==='/api/status'){
  const u=device?await one('SELECT id,name,badge,role,state,deadline,until_ms,session,substr(verifier,1,3)<>\'v2:\' AS legacy FROM members WHERE device=?',device):null
  if(!u||u.state==='revoked'||(u.state==='pending'&&u.until_ms<=now))return reply({state:'new'})
  return reply({state:u.state==='pending'?'pending':sid&&u.session===sid&&u.deadline>now?'open':'locked',name:u.name,badge:u.badge,id:u.id,role:u.role,legacy:u.legacy,until:u.until_ms,deadline:u.deadline,now})
 }
 if(p==='/api/pair'){
  if(await one("SELECT 1 FROM members WHERE role='owner'"))return err('Owner setup is already complete.',409)
  const seed=key||random()
  return reply({code:(await sha('pair:'+seed)).slice(0,24)},200,[deviceCookie(seed)])
 }
 if(p==='/api/owner'||p==='/api/join'){
  if(!validProfile(b)||!goodPin(b.pin))return err('Use a name and exactly six digits. Avoid repeats and counting patterns.')
  const owner=p==='/api/owner'
  if(device&&await one("SELECT 1 FROM members WHERE device=? AND (state='active' OR (state='pending' AND until_ms>?))",device,now))return err('This browser is already linked.',409)
  if(!owner&&!valid(b.token))return err('A fresh invitation is required.')
  const proof=owner?(await sha('pair:'+key)).slice(0,24):await sha('invite:'+b.token)
  const check=owner?"SELECT ? AS id FROM pairing WHERE code=? AND expires>? AND NOT EXISTS(SELECT 1 FROM members WHERE role='owner')":"SELECT id FROM invites WHERE digest=? AND expires>? AND cancelled=0 AND NOT EXISTS(SELECT 1 FROM members WHERE members.id=invites.id)"
  const args=owner?[random(12),proof]:[proof]
  const denied=()=>err(owner?'This device has not been approved yet. Check the pairing code.':'This link is expired, cancelled or already used.',403)
  if((owner&&!key)||!await one(check,...args,now))return denied()
  const seed=owner?key:random(),salt=random(16),hash=await verifier(seed,b.pin,salt)
  const inserted=await one("INSERT OR IGNORE INTO members(id,device,name,badge,role,state,until_ms,verifier,salt,created) SELECT id,?,?,?,?,?,?,?,?,? FROM ("+check+") RETURNING id",await sha('device:'+seed),b.name.trim(),b.badge,owner?'owner':'guest',owner?'active':'pending',owner?0:now+5*MIN,hash,salt,now,...args,Date.now())
  if(!inserted)return denied()
  return reply({ok:true},200,[deviceCookie(seed),end])
 }
 if(p==='/api/unlock'||p==='/api/pin'){
  if(!key||typeof b.pin!=='string'||!/^(?:\d{6}|\d{8,12})$/.test(b.pin))return locked()
  const change=p==='/api/pin'
  if(change&&!(await auth()))return locked()
  if(change&&(!goodPin(b.next)||b.next===b.pin))return err('Choose a new six-digit PIN without counting or repeating patterns.')
  // Reserve an attempt before checking the PIN, also for simultaneous requests.
  const attempt=await one("UPDATE members SET tries=CASE WHEN retry>0 THEN 1 ELSE tries+1 END,retry=CASE WHEN retry=0 AND tries>=4 THEN ? ELSE 0 END WHERE device=? AND state='active' AND retry<=? RETURNING salt,verifier,tries",now+15*MIN,device,now)
  if(!attempt)return err('Unavailable or temporarily locked. Try again in 15 minutes.',429)
  const hash=await verifier(key,b.pin,attempt.salt)
  if(hash!==attempt.verifier){
   if(attempt.tries>=5)await run('UPDATE members SET session=NULL,deadline=0 WHERE device=? AND retry>?',device,now)
   return err(attempt.tries>=5?'Locked for 15 minutes.':'Incorrect PIN. '+(5-attempt.tries)+' attempts left.',403)
  }
  const fresh=random(),salt=change?random(16):attempt.salt,newHash=change?await verifier(key,b.next,salt):hash
  let result=await one("UPDATE members SET verifier=?,salt=?,tries=0,retry=0,session=?,deadline=? WHERE device=? AND state='active' AND verifier=? AND (?=0 OR session=?) RETURNING id",newHash,salt,await sha('session:'+fresh),now+LIFE,device,hash,Number(change),sid)
  if(!result)return locked()
  return reply({ok:true},200,[deviceCookie(key),cookie(SESSION,fresh,LIFE/1000)])
 }
 const user=await auth()
 if(!user)return locked()
 if(p==='/api/profile'){
  if(!validProfile(b))return err('Use up to 24 letters, numbers, spaces, dots, dashes or underscores.')
  await run("UPDATE members SET name=?,badge=? WHERE id=? AND state='active'",b.name.trim(),b.badge,user.id)
  return reply({ok:true})
 }
 if(user.role!=='owner')return err('Only the owner can manage access.',403)
 if(p==='/api/manage'){
  let members=(await stmt("SELECT id,name,badge,state,until_ms FROM members WHERE role='guest' AND (state='active' OR (state='pending' AND until_ms>?)) ORDER BY created DESC",now).all()).results
  let live=await one('SELECT id,expires FROM invites WHERE cancelled=0 AND expires>? AND NOT EXISTS(SELECT 1 FROM members WHERE id=invites.id) ORDER BY expires DESC LIMIT 1',now)
  return reply({members,live,now})
 }
 if(!['/api/invite','/api/cancel','/api/approve','/api/revoke'].includes(p))return err('Unavailable',404)
 if(p==='/api/invite'){
  const token=random(),id=random(12),expires=now+3*MIN
  await db.batch([stmt('DELETE FROM invites'),stmt("DELETE FROM members WHERE role='guest' AND (state='revoked' OR (state='pending' AND until_ms<=?))",now),
   stmt('INSERT INTO invites(id,digest,expires) VALUES(?,?,?)',id,await sha('invite:'+token),expires)])
  return reply({token,id,expires,now})
 }
 if(typeof b.id!=='string'||!(/^[a-f0-9]{24}$/).test(b.id))return err('Invalid selection.')
 if(p==='/api/cancel'){
  let cancelled=await one('UPDATE invites SET cancelled=1 WHERE id=? AND NOT EXISTS(SELECT 1 FROM members WHERE id=invites.id) RETURNING id',b.id)
  return cancelled?reply({ok:true}):err('Someone used this link. Review pending requests.',409)
 }
 const changed=p==='/api/approve'
  ?await one("UPDATE members SET state='active',until_ms=0 WHERE id=? AND state='pending' AND role='guest' AND until_ms>? RETURNING id",b.id,now)
  :await one("UPDATE members SET state='revoked',session=NULL,deadline=0,verifier='' WHERE id=? AND role='guest' RETURNING id",b.id)
 return changed?reply({ok:true}):err('This request is no longer available.',409)
}
export default {async fetch(req,env){
 try{
  const r=await handle(req,env)
  return r.headers.get('X-Park-View')==='member'?r:protect(r)
 }catch{return protect(fail())}
}}
