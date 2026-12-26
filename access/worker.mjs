// Packet Park Pages advanced-mode Worker. Only / and the gate assets are public.
// The admin authorises an owner device out of band using D1, never first-come.
const SITE='https://packetpark.pages.dev'
const MIN=60000, ADMIN=30*MIN, DAY=1440*MIN
// Unrecognised or older clients keep the short session. Only an explicit selection extends it.
const duration=stay=>stay==='week'?7*DAY:stay==='day'?DAY:ADMIN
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
// 12 symbols from a 32-character alphabet, readable in three groups.
// The short-lived pairing proof uses the code and PIN together, never the PIN alone.
const deviceCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>'23456789ABCDEFGHJKLMNPQRSTUVWXYZ'[x&31]).join('')
const usableCode=s=>typeof s==='string'&&/^[23456789A-HJ-NP-Z]{12}$/.test(s)
const codeHash=code=>sha('link-device:'+code)
function setupCode(){
 // Rejection sampling gives each permitted six-digit code the same chance.
 let n
 do{n=crypto.getRandomValues(new Uint32Array(1))[0]>>>12}while(n>=1000000||!goodPin(String(n).padStart(6,'0')))
 return String(n).padStart(6,'0')
}
const validProfile=b=>typeof b.name==='string'&&/^[\p{L}\p{N} ._-]{1,24}$/u.test(b.name)&&b.name.trim()&&Number.isInteger(b.badge)&&b.badge>=0&&b.badge<6
const reply=(data,status=200,cookies=[])=>{
 const r=Response.json(data,{status})
 for(const c of cookies)r.headers.append('Set-Cookie',c)
 return r
}
const err=(error,status=400)=>reply({error},status)
const publicFiles=new Set(['/gate.js','/gate.css','/park-192.png','/park-512.png','/apple-touch-icon.png','/manifest.webmanifest','/sw.js'])
const fail=()=>err('Can’t verify your pass. Check your connection and retry.',503)
function protect(r,app=false){
 let h=new Headers(r.headers)
 h.set('Cache-Control','private, no-store, max-age=0')
 h.set('Referrer-Policy','no-referrer')
 h.set('X-Content-Type-Options','nosniff')
 h.set('X-Frame-Options','DENY')
 h.set('Cross-Origin-Resource-Policy','same-origin')
 h.set('Permissions-Policy','camera=(), microphone=(), geolocation=()')
 h.set('Content-Security-Policy',"default-src 'self'; script-src 'self'; script-src-attr 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; media-src 'self'"+(app?" blob:":"")+"; connect-src 'self'; frame-ancestors 'none'; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'self'")
 return new Response(r.body,{status:r.status,headers:h})
}
// Empty Web Push messages. No guest details, access codes or links leave Packet Park.
const b64url=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')
const ec={name:'ECDSA',namedCurve:'P-256'}
const allowedPush=url=>typeof url==='string'&&url.length<=1500&&/^https:\/\/(?:fcm\.googleapis\.com\/(?:fcm\/send|wp)\/|updates\.push\.services\.mozilla\.com\/wpush\/v[12]\/|web\.push\.apple\.com\/)[A-Za-z0-9_:\-=]{20,}$/.test(url)
// A configured JWK lives only in the encrypted Pages secret store. The
// public key must still match the device subscription. Never rotate silently.
async function pushKey(secret){
 const jwk=JSON.parse(secret)
 const key=await crypto.subtle.importKey('jwk',jwk,ec,false,['sign'])
 const publicPart=await crypto.subtle.importKey('jwk',{kty:jwk.kty,crv:jwk.crv,x:jwk.x,y:jwk.y},ec,true,['verify'])
 const pub=b64url(await crypto.subtle.exportKey('raw',publicPart))
 return {key,pub}
}
async function alerts(one,run,id,secret){
 const read=()=>one('SELECT public_key AS key, endpoint IS NOT NULL AS enabled FROM owner_alerts WHERE owner_id=?',id)
 const existing=await read()
 if(existing)return existing
 if(!secret)return {enabled:0,configured:false}
 const {pub}=await pushKey(secret)
 await run("INSERT OR IGNORE INTO owner_alerts(owner_id,public_key,signing_key) VALUES(?,?,'secret:v1')",id,pub)
 return read()
}
async function sendAlert(one,run,secret,ttl=240){
 const record=await one("SELECT a.* FROM owner_alerts a JOIN members m ON m.id=a.owner_id WHERE m.role='owner' AND m.state='active' AND a.endpoint IS NOT NULL")
 if(!record||!allowedPush(record.endpoint))return false
 const {endpoint,public_key,signing_key}=record
 // Unmigrated subscriptions keep working until the owner installs their existing JWK.
 const material=secret||(signing_key!=='secret:v1'&&signing_key)
 if(!material)return false
 const {key,pub}=await pushKey(material)
 if(pub!==public_key)return false
 const part=x=>b64url(encoder.encode(JSON.stringify(x)))
 const jwt=part({typ:'JWT',alg:'ES256'})+'.'+part({aud:new URL(endpoint).origin,exp:Math.floor(Date.now()/1000)+1800,sub:SITE+'/'})
 const signature=b64url(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,encoder.encode(jwt)))
 const res=await fetch(endpoint,{method:'POST',body:new Uint8Array(),redirect:'error',signal:AbortSignal.timeout(7000),
  headers:{Authorization:'vapid t='+jwt+'.'+signature+', k='+public_key,TTL:String(ttl),Urgency:'high'}})
 if([404,410].includes(res.status))await run('UPDATE owner_alerts SET endpoint=NULL WHERE owner_id=? AND endpoint=?',record.owner_id,endpoint)
 return res.ok
}
// Only the study document is accepted here. No credentials or account metadata.
// Free text is limited to plain-text notes, narration choices and lab output.
// IDs used in interactive controls must be simple tokens, even inside arrays.
const studyFields=new Set('done miss labs edge paths incidents express exam build depth deskBook flash islands rescue examples clues trail checkpoints stamps cinema plus study revisit clocks simulators savedCopies quick'.split(' '))
function studyRecord(data){
 const record=x=>x&&typeof x==='object'&&!Array.isArray(x)
 if(!record(data)||Object.keys(data).some(k=>!studyFields.has(k)))return false
 for(const k of studyFields)if(!['paths','incidents','savedCopies','quick'].includes(k)&&!Object.hasOwn(data,k))return false
 const scores={done:75,miss:75,labs:10,edge:4,paths:9,incidents:3,express:4,
  'exam.seen':84,'exam.correct':84,'exam.miss':84,'build.done':17,'build.correct':37,'build.review':37,
  'build.release.verified':9,'deskBook.drills':4,'plus.done':27,'plus.needs':27,'plus.labs':5,'plus.review':135,
  'checkpoints.pending':100,'clocks.won':6,'stamps.won':16}
 for(const [path,n] of Object.entries(scores)){
  const v=path.split('.').reduce((o,k)=>o?.[k],data)
  if(v===undefined&&['paths','incidents'].includes(path))continue
  if(!Array.isArray(v)||v.length>n||!v.every(i=>Number.isInteger(i)&&i>=0&&i<n)||new Set(v).size!==v.length)return false
 }
 for(const k of Object.keys(data))if(!(k in scores)&&k!=='depth'&&!record(data[k]))return false
 if(data.depth!=null&&![0,1,2].includes(data.depth))return false
 if(data.trail&&!record(data.trail.days))return false
 if(data.flash&&(!record(data.flash.record)||!record(data.flash.rounds)||!Array.isArray(data.flash.pins)))return false
 if(!record(data.deskBook.cases)||!record(data.islands.stars)||!record(data.rescue.stars))return false
 for(const row of Object.values(data.simulators))if(!record(row)||!Array.isArray(row.won))return false
 for(const section of [data.deskBook.cases,data.flash.record,data.trail.days])if(!Object.values(section).every(record))return false
 for(const section of [data.exam.runs,data.build.runs,data.build.release.cards,data.plus.history,data.rescue.days,data.revisit.recent])if(!Array.isArray(section))return false
 const shortRound=(q,max)=>{
  const ids=a=>Array.isArray(a)&&a.every(i=>Number.isInteger(i)&&i>=0&&i<max)
  return record(q)&&ids(q.ids)&&ids(q.wrong)&&q.ids.length>0&&q.ids.length<=max&&
   Number.isInteger(q.at)&&q.at>=0&&q.at<=q.ids.length&&Number.isInteger(q.score)&&q.score>=0&&q.score+q.wrong.length===q.at&&
   (max===75?Number.isInteger(q.origin)&&q.origin>=-1&&q.origin<25:Number.isInteger(q.chapter)&&q.chapter>=-5&&q.chapter<8&&[0,7].includes(q.activity))
 }
 const check=(x,path,depth)=>{
  if(path==='quick'||path==='build.practice')return shortRound(x,path==='quick'?75:37)
  if(depth>16)return false
  if(x===null||typeof x==='boolean')return true
  if(typeof x==='number')return Number.isFinite(x)&&Math.abs(x)<=Number.MAX_SAFE_INTEGER
  if(typeof x==='string'){
   if(/^deskBook\.cases\.\d+\.note$/.test(path))return x.length<=64000
   if(/^study\.r5Cards\.(3|6)\.trace\.\d+$/.test(path))return x.length<=8192
   if(/^study\.failedSuite\.results\.\d+$/.test(path))return x.length<=100
   if(/^(study\.(releaseEvidence\.(d3|b11|d6|b14|b16)|failedSuite|r5Cards\.6\.proof)|build\.release\.cards\.6\.proof)\.(path|policy)$/.test(path))return ['/logo.svg','private, no-store'].includes(x)
   if(/^build\.release\.cards\.\d+\.trace\.\d+$/.test(path)||path==='cinema.voice')return x.length<=8192
   if(/^(exam\.(active|last|runs\.\d+)\.(name|date)|flash\.rounds\.[\w-]+\.title|plus\.(run|last)\.title|islands\.runs\.\d+\.(message|rewards\.\d+)|build\.runs\.\d+)$/.test(path))return x.length<=2048
   return /^[a-zA-Z0-9_.-]{0,100}$/.test(x)
  }
  if(Array.isArray(x))return x.length<=4096&&x.every((v,i)=>check(v,path+'.'+i,depth+1))
  if(!record(x))return false
  for(const k of Object.keys(x)){
   if(!/^[a-zA-Z0-9_-]{1,80}$/.test(k)||k in Object.prototype||k==='prototype')return false
   if(!check(x[k],path?path+'.'+k:k,depth+1))return false
  }
  return true
 }
 // Conflict copies must pass exactly the same rules as the original slot.
 const {savedCopies,...live}=data
 if(!check(live,'',0))return false
 for(const [slot,items] of Object.entries(savedCopies||{})){
  if(!/^(exam_last|build_lastTest|plus_last|checkpoints_last_[01]|quick|build_practice|exam_active|plus_run|build_trial|checkpoints_run|revisit_run|clues_run|rescue_run|deskBook_cases_\d+_(note|run)|flash_rounds_[\w-]+|stamps_runs_\d+|islands_runs_\d+|build_release_cards_\d+)$/.test(slot))return false
  if(!Array.isArray(items)||items.length>256||!items.every(v=>check(v,slot.replaceAll('_','.'),0)))return false
 }
 return true
}
// Even a valid, current client must never drop earned course credit.
function retainsCredit(old,next){
 const at=(s,path)=>path.split('.').reduce((o,k)=>o?.[k],s)
 const earned='done labs edge paths incidents express exam.seen exam.correct build.done build.correct build.release.verified deskBook.drills plus.done plus.labs clocks.won stamps.won'
 for(const path of earned.split(' ')){
  if(at(old,path)?.some(i=>!at(next,path)?.includes(i)))return false
 }
 for(const [key,row] of Object.entries(old.simulators)){
  if(row.star&&!next.simulators[key]?.star)return false
  if(row.won?.some(i=>!next.simulators[key]?.won?.includes(i)))return false
 }
 for(const [id,c] of Object.entries(old.deskBook.cases))if(c.done&&!next.deskBook.cases[id]?.done)return false
 for(const k of ['islands','rescue']){
  for(const [id,n] of Object.entries(old[k].stars))if((next[k].stars?.[id]||0)<n)return false
 }
 for(const [id,card] of Object.entries(old.flash.record))if(card.known&&!next.flash.record[id]?.known)return false
 for(const [day,log] of Object.entries(old.trail.days))if(log.goal!=null&&next.trail.days[day]?.goal==null)return false
 return true
}
async function handle(req,env,ctx){
 const url=new URL(req.url),p=url.pathname
 if(url.origin!==SITE)return new Response('Use packetpark.pages.dev',{status:404})
 const asset=path=>env.ASSETS.fetch(new Request(SITE+path))
 if(req.method==='GET'&&publicFiles.has(p))return asset(p)
 if(!env.ACCESS)return fail()
 const db=env.ACCESS
 const stmt=(sql,...args)=>args.length?db.prepare(sql).bind(...args):db.prepare(sql)
 const one=(...args)=>stmt(...args).first()
 const run=(...args)=>stmt(...args).run()
 const readGoal=id=>one('SELECT mode,revision FROM learning_goals WHERE member_id=?',id)
 const now=Date.now()
 const key=read(req,DEVICE),session=read(req,SESSION)
 const device=key?await sha('device:'+key):'',sid=session?await sha('session:'+session):''
 const auth=()=>device&&sid?one("SELECT id,role,name,badge,deadline,confirmed_until,substr(verifier,1,3)<>'v2:' AS legacy FROM park_passes WHERE device=? AND session=? AND deadline>? AND state='active'",device,sid,now):null
 if(req.method==='GET'){
  if(p==='/setup')return asset('/')
  const user=await auth()
  if(p==='/'||p==='/index.html'){
   if(!user)return asset('/')
   const source=await asset('/park')
   if(!source.ok)return fail()
   const html=await source.text()
   if(!html.includes('/*PROFILE*/'))return fail()
   user.dailyGoal=await readGoal(user.id)
   // Keep the original gate available if just the progress store is unavailable.
   try{
    const snapshot=await one("SELECT revision,payload FROM learning_progress WHERE member_id=?",user.id)
    user.progress=snapshot?{revision:snapshot.revision,data:JSON.parse(snapshot.payload)}:{revision:0,data:null}
   }catch{user.progress=null}
   const data=JSON.stringify(user).replaceAll('<','\\u003c')
   return protect(new Response(html.replace('/*PROFILE*/',()=>data),{headers:{'Content-Type':'text/html; charset=utf-8','X-Park-View':'member'}}),true)
  }
  if(!user)return err('Sign in to Packet Park to continue.',401)
  if(/^\/voice-[a-z]\d{1,2}-(?:[0-6]|q|why)\.mp3$/.test(p)){
   const range=req.headers.get('Range')
   return env.ASSETS.fetch(new Request(SITE+p,{headers:range?{Range:range}:{}}))
  }
  if(/^\/[\w-]+\.(js|css)$/.test(p))return asset(p)
  return err('Unavailable',404)
 }
 if(req.method!=='POST'||!p.startsWith('/api/')||req.headers.get('Origin')!==SITE||req.headers.get('Content-Type')!=='application/json'||req.headers.get('X-Park')!=='1'||(req.headers.has('Sec-Fetch-Site')&&req.headers.get('Sec-Fetch-Site')!=='same-origin'))return err('Request refused.',403)
 if(!req.headers.has('content-length')||Number(req.headers.get('content-length'))>(p==='/api/progress'?768*1024:2048))return err('Invalid request.',413)
 let b
 try{b=await req.json()}catch{return err('Invalid request.')}
 if(!b||typeof b!=='object')return err('Invalid request.')
 const deviceCookie=v=>cookie(DEVICE,v,31536000)
 const end=cookie(SESSION,'',0)
 const locked=()=>err('Sign in to this profile again.',401)
 const hasPass=()=>device&&one("SELECT 1 FROM park_passes WHERE device=? AND (state='active' OR (state='pending' AND until_ms>?))",device,now)
 const canUse="SELECT id FROM park_passes WHERE id=? AND session=? AND device=? AND state='active' AND deadline>?"
 const validIssuer=`EXISTS(SELECT 1 FROM park_passes p WHERE p.id=device_links.member_id AND p.device=device_links.issuer
  AND p.session=device_links.issuer_session AND p.state='active' AND p.deadline>?)`
 if(p==='/api/lock'){
  if(sid&&device)await db.batch(['members','linked_devices'].map(t=>stmt('UPDATE '+t+' SET session=NULL,deadline=0,confirmed_until=0 WHERE device=? AND session=?',device,sid)))
  return reply({ok:true},200,[end])
 }
 if(p==='/api/status'){
  const u=device?await one(`SELECT id,name,badge,role,state,deadline,until_ms,session,
   verifier='approved' AS setup,substr(verifier,1,3)<>'v2:' AS legacy,g.mode,g.revision,p.revision AS study_revision
   FROM park_passes AS members LEFT JOIN learning_goals g ON g.member_id=members.id LEFT JOIN learning_progress p ON p.member_id=members.id WHERE device=?`,device):null
  if(!u||u.state==='revoked'||(u.state==='pending'&&u.until_ms<=now))return reply({state:'new'})
  const state=u.state==='pending'?(u.setup?'finish':'pending'):sid&&u.session===sid&&u.deadline>now?'open':'locked'
  const activity=state==='open'&&u.role==='owner'?await one("SELECT count(*) AS requests FROM members WHERE role='guest' AND state='pending' AND verifier<>'approved' AND until_ms>?",now):{}
  const preference=state==='open'?{progressRevision:u.study_revision||0,dailyGoal:u.mode==null?null:{mode:u.mode,revision:u.revision}}:{}
  return reply({state,...activity,...preference,name:u.name,badge:u.badge,id:u.id,role:u.role,legacy:u.legacy,until:u.until_ms,deadline:u.deadline,now})
 }
 if(p==='/api/pair'){
  if(await one("SELECT 1 FROM members WHERE role='owner'"))return err('Owner setup is already complete.',409)
  const seed=key||random()
  return reply({code:(await sha('pair:'+seed)).slice(0,24)},200,[deviceCookie(seed)])
 }
 // Check the original link without redeeming it. A device cookie must make
 // a round trip before a manual request can consume the single-use invitation.
 if(p==='/api/invitation'||p==='/api/request'){
  if(!valid(b.token))return err('Copy the complete invitation from the original message.')
  const named=p==='/api/invitation'&&b.named===true
  const proof=await sha((named?'guest-link:':'invite:')+b.token)
  const available="SELECT id,expires FROM invites WHERE digest=? AND expires>? AND cancelled=0 AND NOT EXISTS(SELECT 1 FROM members WHERE members.id=invites.id)"
  const existing=device?await one('SELECT id,state,until_ms,verifier FROM park_passes WHERE device=?',device):null
  if(existing&&(existing.state==='active'||(existing.state==='pending'&&existing.until_ms>now))){
   if(p==='/api/request'&&existing.state==='pending'&&existing.verifier==='requested'&&await one('SELECT id FROM invites WHERE id=? AND digest=?',existing.id,proof))
    return reply({state:'pending',id:existing.id,until:existing.until_ms,now})
   return err('This browser already has a pass or request. Check your pass first.',409)
  }
  const expired=()=>err('This link expired, was replaced or has already been used. Ask for a fresh link.',410)
  const link=await one(named?'SELECT id,expires FROM guest_passes WHERE digest=? AND expires>? AND attempts<5':available,proof,now)
  if(!link)return expired()
  if(p==='/api/invitation'){
   if(!named)await run('INSERT OR IGNORE INTO invite_checks(invite_id,checked) VALUES(?,?)',link.id,now)
   return reply({now,expires:link.expires},200,key&&!existing?[]:[deviceCookie(random())])
  }
  if(!key||existing)return err('This browser did not keep your pass. Open the original link in a regular Safari or Chrome tab with cookies enabled. No request was sent.',409)
  if(!validProfile(b))return err('Use up to 24 letters, numbers, spaces, dots, dashes or underscores.')
  const until=now+5*MIN
  const inserted=await one("INSERT OR IGNORE INTO members(id,device,name,badge,role,state,until_ms,verifier,salt,created) SELECT id,?,?,?,'guest','pending',?,'requested','',? FROM ("+available+") RETURNING id",device,b.name.trim(),b.badge,until,now,proof,Date.now())
  if(!inserted)return expired()
  if(ctx)ctx.waitUntil(sendAlert(one,run,env.PUSH_SIGNING_JWK).catch(()=>false))
  return reply({state:'pending',id:inserted.id,until,now},200,[end])
 }
 if(p==='/api/finish'){
  if(!key||!await one("SELECT id FROM members WHERE device=? AND state='pending' AND verifier='approved' AND until_ms>? AND role='guest'",device,now))return err('No active approval on this device. Check your pass.',409)
  if(!goodPin(b.pin))return err('Choose six digits. Avoid repeating and counting patterns.')
  const salt=random(16),hash=await verifier(key,b.pin,salt),fresh=random(),life=duration(b.stay)
  const activated=await one("UPDATE members SET state='active',until_ms=0,salt=?,verifier=?,session=?,deadline=? WHERE device=? AND role='guest' AND state='pending' AND verifier='approved' AND until_ms>? RETURNING id",salt,hash,await sha('session:'+fresh),now+life,device,Date.now())
  if(!activated)return err('This approval ended. Ask the owner for a new invitation.',409)
  return reply({ok:true},200,[deviceCookie(key),cookie(SESSION,fresh,life/1000)])
 }
 if(p==='/api/claim'){
  if(b.checked===true&&!key)return err('Your browser blocked cookies. Open the original link in a regular Safari or Chrome tab. Your pass is still unused.',409)
  // The random link and the one-time code must both be present. Neither is stored in clear text.
  if(!valid(b.token)||typeof b.code!=='string'||!/^\d{6}$/.test(b.code))return err('Open the private link and enter the six-digit setup PIN.')
  if(!goodPin(b.pin)||b.pin===b.code)return err('Choose a different six-digit PIN. Avoid repeats and counting patterns.')
  if(await hasPass())return err('This browser is already linked.',409)
  const digest=await sha('guest-link:'+b.token),proof=await sha('guest-code:'+b.token+':'+b.code)
  const denied=()=>err('Check the setup PIN or ask the owner for a fresh link. Codes expire after three minutes or five incorrect attempts.',403)
  // Reserve only wrong guesses. The final insert also checks the budget and expiry.
  const wrong=await one('UPDATE guest_passes SET attempts=attempts+1 WHERE digest=? AND code_digest<>? AND expires>? AND attempts<5 RETURNING id',digest,proof,now)
  if(wrong||!await one('SELECT id FROM guest_passes WHERE digest=? AND code_digest=? AND expires>? AND attempts<5',digest,proof,now))return denied()
  const seed=random(),salt=random(16),hash=await verifier(seed,b.pin,salt)
  const fresh=random(),life=duration(b.stay)
  // The insert trigger consumes the pass in the same transaction, even across competing claims.
  const joined=await one(`INSERT OR IGNORE INTO members(id,device,name,badge,role,state,verifier,salt,session,deadline,created)
   SELECT id,?,name,badge,'guest','active',?,?,?,?,? FROM guest_passes
   WHERE digest=? AND code_digest=? AND attempts<5 AND expires>? RETURNING id`,
   await sha('device:'+seed),hash,salt,await sha('session:'+fresh),now+life,now,digest,proof,Date.now())
  if(!joined)return denied()
  return reply({ok:true},200,[deviceCookie(seed),cookie(SESSION,fresh,life/1000)])
 }
 if(p==='/api/owner'||p==='/api/join'){
  if(!validProfile(b)||!goodPin(b.pin))return err('Use a name and exactly six digits. Avoid repeats and counting patterns.')
  const owner=p==='/api/owner'
  if(await hasPass())return err('This browser is already linked.',409)
  if(!owner&&!valid(b.token))return err('Ask the owner for a new invitation.')
  const proof=owner?(await sha('pair:'+key)).slice(0,24):await sha('invite:'+b.token)
  const check=owner?"SELECT ? AS id FROM pairing WHERE code=? AND expires>? AND NOT EXISTS(SELECT 1 FROM members WHERE role='owner')":"SELECT id FROM invites WHERE digest=? AND expires>? AND cancelled=0 AND NOT EXISTS(SELECT 1 FROM members WHERE members.id=invites.id)"
  const args=owner?[random(12),proof]:[proof]
  const denied=()=>err(owner?'This device has not been approved yet. Check the pairing code.':'This link is expired, cancelled or already used.',403)
  if((owner&&!key)||!await one(check,...args,now))return denied()
  const seed=owner?key:random(),salt=random(16),hash=await verifier(seed,b.pin,salt)
  const inserted=await one("INSERT OR IGNORE INTO members(id,device,name,badge,role,state,until_ms,verifier,salt,created) SELECT id,?,?,?,?,?,?,?,?,? FROM ("+check+") RETURNING id",await sha('device:'+seed),b.name.trim(),b.badge,owner?'owner':'guest',owner?'active':'pending',owner?0:now+5*MIN,hash,salt,now,...args,Date.now())
  if(!inserted)return denied()
  if(!owner&&ctx)ctx.waitUntil(sendAlert(one,run,env.PUSH_SIGNING_JWK).catch(()=>false))
  return reply({ok:true},200,[deviceCookie(seed),end])
 }
 if(p==='/api/prepare-device'||p==='/api/connect-device'){
  if(await hasPass())return err('This browser already has a pass or a request.',409)
  if(p==='/api/prepare-device')return reply({ok:true},200,[deviceCookie(random()),end])
  if(!key)return err('Allow cookies and reopen Link this device in a regular browser.',409)
  if(!usableCode(b.code)||typeof b.pin!=='string'||!/^\d{6}$/.test(b.pin)||!validProfile({name:b.label,badge:0}))return err('Enter the 12-character code, your six-digit PIN and a device name.')
  const denied=()=>err('Check the code and PIN. Get a new code if it expired or you tried five times.',403)
  const digest=await codeHash(b.code)
  // Reserve a guess before verification. Never accept a caller-supplied member ID or role.
  const link=await one(`UPDATE device_links SET attempts=attempts+1
   WHERE digest=? AND attempts<5 AND expires>? AND ${validIssuer}
   RETURNING member_id,proof,salt`,digest,now,now)
  if(!link||await verifier('pair:'+b.code,b.pin,link.salt)!==link.proof)return denied()
  const seed=random(),salt=random(16),fresh=random(),life=duration(b.stay)
  const hash=await verifier(seed,b.pin,salt),mark=await sha('device:'+seed),sessionHash=await sha('session:'+fresh)
  // The trigger consumes the code atomically with the insert. Recheck the
  // issuing session in case it was locked while we were deriving the verifier.
  const t=Date.now()
  const row=await one(`INSERT OR IGNORE INTO linked_devices
   (id,member_id,label,device,verifier,salt,session,deadline,confirmed_until,created)
   SELECT ?,member_id,?,?,?,?,?,?,?,? FROM device_links
   WHERE digest=? AND member_id=? AND proof=? AND expires>? AND ${validIssuer}
   RETURNING id`,random(12),b.label.trim(),mark,hash,salt,sessionHash,t+life,t+ADMIN,t,
   digest,link.member_id,link.proof,t,t)
  if(!row)return denied()
  return reply({ok:true},200,[deviceCookie(seed),cookie(SESSION,fresh,life/1000)])
 }
 if(['/api/unlock','/api/pin','/api/link-device','/api/remove-device'].includes(p)){
  const change=p==='/api/pin',link=p==='/api/link-device',remove=p==='/api/remove-device',unlock=p==='/api/unlock'
  const current=unlock?null:await auth()
  if(!unlock&&!current)return locked()
  if(!key||typeof b.pin!=='string'||!/^(?:\d{6}|\d{8,12})$/.test(b.pin))return err('Enter your current PIN.')
  if(change&&(!goodPin(b.next)||b.next===b.pin))return err('Choose a new six-digit PIN without counting or repeating patterns.')
  if(link&&current.legacy)return err('Switch to a six-digit PIN before adding devices.')
  if(remove&&(typeof b.id!=='string'||!/^[a-f0-9]{24}$/.test(b.id)))return err('Choose a device from your profile.')
  const record=await one("SELECT id,extra FROM park_passes WHERE device=? AND state='active'",device)
  const limited=()=>err('Unavailable or temporarily locked. Try again in 15 minutes.',429)
  if(!record)return limited()
  const table=record.extra?'linked_devices':'members'
  // PIN throttling and lockout are scoped to this registered browser.
  const attempt=await one(`UPDATE ${table} SET tries=CASE WHEN retry>0 THEN 1 ELSE tries+1 END,
    retry=CASE WHEN retry=0 AND tries>=4 THEN ? ELSE 0 END
    WHERE device=? AND retry<=? AND EXISTS(SELECT 1 FROM park_passes WHERE device=? AND state='active')
    RETURNING salt,verifier,tries`,now+15*MIN,device,now,device)
  if(!attempt)return limited()
  const hash=await verifier(key,b.pin,attempt.salt)
  if(hash!==attempt.verifier){
   if(attempt.tries>=5)await run('UPDATE '+table+' SET session=NULL,deadline=0,confirmed_until=0 WHERE device=? AND retry>?',device,now)
   return err(attempt.tries>=5?'Locked for 15 minutes.':'Incorrect PIN. '+(5-attempt.tries)+' attempts left.',403)
  }
  if(link||remove){
   const args=()=>[current.id,sid,device,Date.now()]
   if(!await one(`UPDATE ${table} SET tries=0,retry=0 WHERE device=? AND verifier=? AND EXISTS(${canUse}) RETURNING device`,device,hash,...args()))return locked()
   if(remove){
    // The original member row also holds profile identity. Retire just
    // its browser credential, without changing the ID or other sessions.
    const removed=b.id===current.id?
     await one(`UPDATE members SET device='removed:'||id,verifier='',session=NULL,deadline=0,confirmed_until=0,tries=0,retry=0
       WHERE id=? AND device<>? AND device NOT LIKE 'removed:%' AND EXISTS(${canUse}) RETURNING id`,current.id,device,...args()):
     await one(`DELETE FROM linked_devices WHERE id=? AND member_id=? AND device<>? AND EXISTS(${canUse}) RETURNING id`,b.id,current.id,device,...args())
    return removed?reply({ok:true}):err('Choose a different linked browser. Use Lock now for this one.',409)
   }
   const code=deviceCode(),salt=random(16),proof=await verifier('pair:'+code,b.pin,salt)
   const expires=Date.now()+3*MIN
   const issued=await one(`INSERT OR REPLACE INTO device_links(member_id,digest,proof,salt,issuer,issuer_session,expires)
    SELECT id,?,?,?,?,?,? FROM (${canUse}) RETURNING member_id`,await codeHash(code),proof,salt,device,sid,expires,...args())
   if(!issued)return locked()
   return reply({code,expires,now:Date.now()})
  }
  const fresh=random(),sessionHash=await sha('session:'+fresh),life=duration(b.stay)
  let result
  if(change){
   const salt=random(16),newHash=await verifier(key,b.next,salt)
   // A PIN change keeps this browser, even if it was previously secondary.
   // The database trigger invalidates every other verifier and outstanding code.
   result=await one(`UPDATE members SET device=?,verifier=?,salt=?,tries=0,retry=0,session=?,deadline=?,confirmed_until=?
    WHERE id=? AND state='active' AND EXISTS(SELECT 1 FROM park_passes WHERE id=? AND device=? AND session=? AND deadline>? AND verifier=?) RETURNING id`,
    device,newHash,salt,sessionHash,now+life,now+ADMIN,current.id,current.id,device,sid,Date.now(),hash)
  }else{
   result=await one(`UPDATE ${table} SET tries=0,retry=0,session=?,deadline=?,confirmed_until=?
    WHERE device=? AND verifier=? AND EXISTS(SELECT 1 FROM park_passes WHERE device=? AND state='active') RETURNING device`,
    sessionHash,now+life,now+ADMIN,device,hash,device)
  }
  if(!result)return locked()
  return reply({ok:true},200,[deviceCookie(key),cookie(SESSION,fresh,life/1000)])
 }
 const user=await auth()
 if(!user)return locked()
 // A foreign profile ID is only a stale-tab guard. Cookie authentication
 // determines every query, including the recheck inside the atomic write.
 if(p==='/api/progress'){
  if(b.profile!==user.id)return err('Reopen your profile to sync.',403)
  const current=async status=>{
   const row=await one(`SELECT p.revision,p.payload FROM (${canUse}) a
    LEFT JOIN learning_progress p ON p.member_id=a.id`,user.id,sid,device,Date.now())
   if(!row)return locked()
   return reply({revision:row.revision||0,data:row.payload?JSON.parse(row.payload):null},status)
  }
  if(Object.keys(b).length===1)return current(200)
  if(!Number.isSafeInteger(b.revision)||b.revision<0||Object.keys(b).length!==3||!studyRecord(b.data))return err('Unsupported study data.',422)
  if(b.revision){
   const prior=await one('SELECT payload FROM learning_progress WHERE member_id=? AND revision=?',user.id,b.revision)
   if(!prior)return current(409)
   if(!retainsCredit(JSON.parse(prior.payload),b.data))return err('This save is missing previous progress. Sync your profile and retry.',422)
  }
  const payload=JSON.stringify(b.data)
  const t=Date.now()
  const result=b.revision===0?
   await one(`INSERT INTO learning_progress(member_id,revision,payload,updated_ms)
    SELECT id,1,?,? FROM (${canUse}) WHERE 1 ON CONFLICT(member_id) DO NOTHING RETURNING revision`,
    payload,t,user.id,sid,device,t):
   await one(`UPDATE learning_progress SET payload=?,updated_ms=?,revision=revision+1
    WHERE member_id=? AND revision=? AND EXISTS(${canUse}) RETURNING revision`,
    payload,t,user.id,b.revision,user.id,sid,device,t)
  // Never silently replace a newer version. The caller merges and retries.
  return result?reply(result):current(409)
 }
 if(p==='/api/devices'){
  const rows=(await stmt(`SELECT browser_id AS id,label,created,device=? AS current,
   session IS NOT NULL AND deadline>? AS unlocked FROM park_passes WHERE id=? AND state='active' ORDER BY current DESC,created DESC`,device,now,user.id).all()).results
  const pending=await one(`SELECT expires FROM device_links WHERE member_id=? AND expires>? AND attempts<5 AND ${validIssuer}`,user.id,now,now)
  return reply({devices:rows,expires:pending?.expires||0,now})
 }
 if(p==='/api/cancel-device'){
  await run(`DELETE FROM device_links WHERE member_id=? AND EXISTS(${canUse})`,user.id,user.id,sid,device,now)
  return reply({ok:true})
 }
 if(p==='/api/daily-goal'){
  if(![0,1,2].includes(b.mode)||typeof b.initial!=='boolean'||Object.keys(b).some(k=>!['mode','initial'].includes(k)))return err('Choose a daily goal.')
  // A first visit or an old browser can initialise a missing preference,
  // but must never overwrite a choice saved from another window.
  const updated=await one(`INSERT INTO learning_goals(member_id,mode)
   SELECT id,? FROM (${canUse}) WHERE 1
   ON CONFLICT(member_id) DO UPDATE SET mode=excluded.mode,revision=learning_goals.revision+1
   WHERE ?=0 RETURNING mode,revision`,b.mode,user.id,sid,device,Date.now(),Number(b.initial))
  if(updated)return reply(updated)
  if(!b.initial||!(await auth()))return locked()
  const current=await readGoal(user.id)
  return current?reply(current):locked()
 }
 if(p==='/api/profile'){
  if(!validProfile(b))return err('Use up to 24 letters, numbers, spaces, dots, dashes or underscores.')
  await run("UPDATE members SET name=?,badge=? WHERE id=? AND state='active'",b.name.trim(),b.badge,user.id)
  return reply({ok:true})
 }
 if(user.role!=='owner')return err('Only the owner can manage access.',403)
 // Extended study sessions do not extend guest administration.
 if(user.confirmed_until<=now){
  if(p==='/api/manage')return reply({confirm:true})
  return err('Confirm your owner PIN to manage profiles.',403)
 }
 if(p==='/api/alerts'){
  if(b.mode==='off'){
   await run('UPDATE owner_alerts SET endpoint=NULL WHERE owner_id=?',user.id)
   return reply({enabled:0})
  }
  if(b.mode==='test'){
   if(!await one('UPDATE owner_alerts SET last_test=? WHERE owner_id=? AND endpoint IS NOT NULL AND last_test<? RETURNING owner_id',now,user.id,now-30000))return err('Enable alerts first and wait 30 seconds between tests.',429)
   if(!await sendAlert(one,run,env.PUSH_SIGNING_JWK,60).catch(()=>false))return err('Could not deliver a test. Turn alerts off and back on to reconnect.',503)
   return reply({ok:true})
  }
  if(b.mode==='on'){
   if(!allowedPush(b.endpoint))return err('Unsupported notification service. You can still check Guests in the app.')
   if(!await one('UPDATE owner_alerts SET endpoint=? WHERE owner_id=? AND public_key=? RETURNING owner_id',b.endpoint,user.id,b.key))return err('Reopen Guests and try again.',409)
   return reply({enabled:1})
  }
  if(b.mode!=='status')return err('Invalid action.')
  return reply(await alerts(one,run,user.id,env.PUSH_SIGNING_JWK))
 }
 if(p==='/api/member'){
  if(!validProfile(b)||typeof b.id!=='string'||!/^[a-f0-9]{24}$/.test(b.id))return err('Use a valid pass and a display name of 1 to 24 letters, digits, spaces, dots, dashes or underscores.')
  // Keep the member ID, device, role, session and verifier intact.
  const changed=await one("UPDATE members SET name=?,badge=? WHERE role='guest' AND state='active' AND id=? RETURNING id",b.name.trim(),b.badge,b.id)
  return changed?reply({ok:true}):err('This guest is no longer active.',409)
 }
 if(p==='/api/manage'){
  let members=(await stmt("SELECT id,name,badge,CASE WHEN state='pending' AND verifier='approved' THEN 'finish' ELSE state END AS state,until_ms FROM members WHERE role='guest' AND (state='active' OR (state='pending' AND until_ms>?)) ORDER BY created DESC",now).all()).results
  let live=await one('SELECT id,expires,(SELECT checked FROM invite_checks WHERE invite_id=invites.id) AS checked FROM invites WHERE cancelled=0 AND expires>? AND NOT EXISTS(SELECT 1 FROM members WHERE id=invites.id) ORDER BY expires DESC LIMIT 1',now)
  const passes=(await stmt('SELECT id,name,badge,expires FROM guest_passes WHERE expires>? AND attempts<5 ORDER BY expires DESC',now).all()).results
  const {missed}=await one("SELECT count(*) AS missed FROM members WHERE role='guest' AND state='pending' AND until_ms<=? AND until_ms>?",now,now-DAY)
  return reply({members,live,passes,missed,now})
 }
 if(p==='/api/guest'){
  if(!validProfile(b))return err('Choose a name of up to 24 letters, numbers, spaces, dots, dashes or underscores.')
  const id=random(12),token=random(),code=setupCode(),expires=now+3*MIN
  await db.batch([
   stmt('DELETE FROM guest_passes WHERE expires<=? OR attempts>=5',now),
   stmt('INSERT INTO guest_passes(id,digest,code_digest,name,badge,expires) VALUES(?,?,?,?,?,?)',id,await sha('guest-link:'+token),await sha('guest-code:'+token+':'+code),b.name.trim(),b.badge,expires)
  ])
  return reply({id,token,code,expires,now})
 }
 if(!['/api/invite','/api/cancel','/api/approve','/api/revoke'].includes(p))return err('Unavailable',404)
 if(p==='/api/invite'){
  const token=random(),id=random(12),expires=now+3*MIN
  await db.batch([stmt('DELETE FROM invite_checks'),stmt('DELETE FROM invites'),stmt("DELETE FROM members WHERE role='guest' AND (state='revoked' OR (state='pending' AND until_ms<=?))",now),
   stmt('INSERT INTO invites(id,digest,expires) VALUES(?,?,?)',id,await sha('invite:'+token),expires)])
  return reply({token,id,expires,now})
 }
 if(typeof b.id!=='string'||!(/^[a-f0-9]{24}$/).test(b.id))return err('Invalid selection.')
 if(p==='/api/cancel'){
  if(await one('DELETE FROM guest_passes WHERE id=? RETURNING id',b.id))return reply({ok:true})
  let cancelled=await one('UPDATE invites SET cancelled=1 WHERE id=? AND NOT EXISTS(SELECT 1 FROM members WHERE id=invites.id) RETURNING id',b.id)
  return cancelled?reply({ok:true}):err('Someone used this link. Review pending requests.',409)
 }
 if(p==='/api/approve'&&(typeof b.number!=='string'||b.number.trim().toLowerCase()!==b.id.slice(-8)))return err('Check the eight characters on the guest’s waiting screen.')
 const changed=p==='/api/approve'
  ?await one("UPDATE members SET state=CASE WHEN verifier='requested' THEN 'pending' ELSE 'active' END, until_ms=CASE WHEN verifier='requested' THEN ? ELSE 0 END, verifier=CASE WHEN verifier='requested' THEN 'approved' ELSE verifier END WHERE id=? AND state='pending' AND verifier<>'approved' AND role='guest' AND until_ms>? RETURNING id",now+5*MIN,b.id,now)
  :await one("UPDATE members SET state='revoked',session=NULL,deadline=0,verifier='' WHERE id=? AND role='guest' RETURNING id",b.id)
 return changed?reply({ok:true}):err('This request is no longer available.',409)
}
export default {async fetch(req,env,ctx){
 try{
  const r=await handle(req,env,ctx)
  return r.headers.get('X-Park-View')==='member'?r:protect(r)
 }catch{return protect(fail())}
}}
