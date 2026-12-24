// Integration tests for the real request handler with in-memory SQLite and synthetic devices.
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import worker from '../access/worker.mjs'
const sql=new DatabaseSync(':memory:')
sql.exec(readFileSync('access/schema.sql','utf8'))
function prepare(s,...args){
 const p=sql.prepare(s)
 return {bind:(...v)=>prepare(s,...v),run:()=>p.run(...args),first:()=>p.get(...args)||null,all:()=>({results:p.all(...args)})}
}
const env={ACCESS:{prepare,batch:stmts=>stmts.map(s=>s.run())},ASSETS:{fetch:req=>{
 const p=new URL(req.url).pathname
 if(p==='/voice-e3-why.mp3')return new Response('audio sample')
 return new Response(readFileSync('dist/'+(p==='/'?'index.html':p==='/park'?'park.html':p.slice(1))))
}}}
const origin='https://packetpark.pages.dev'
function client(){
 const jar={}
 async function send(path,body,code=200,headers={}){
  const data=body?JSON.stringify(body):undefined
  let request=new Request(origin+path,{method:body?'POST':'GET',body:data,
   headers:{Origin:origin,'Content-Type':'application/json','Content-Length':String(data?.length||0),'X-Park':'1',cookie:Object.entries(jar).map(([k,v])=>k+'='+v).join('; '),...headers}})
  const tasks=[]
  const r=await worker.fetch(request,env,{waitUntil:x=>tasks.push(x)})
  await Promise.all(tasks)
  assert.equal(r.headers.get('Cache-Control').includes('no-store'),true)
  const policy=r.headers.get('Content-Security-Policy')
  assert.ok(policy.includes("media-src 'self' blob:;") === (r.headers.get('X-Park-View')==='member'))
  assert.ok(policy.includes("connect-src 'self';"))
  const text=await r.text()
  if(code)assert.equal(r.status,code,path+' '+r.status+' '+text.slice(0,120))
  for(const raw of r.headers.getSetCookie()){
   assert.match(raw,/Secure; HttpOnly; SameSite=Strict/)
   let [k,v]=raw.split(';')[0].split('=');jar[k]=v
  }
  return body?{...JSON.parse(text),status:r.status}:text
 }
 return {jar,send,post:(p,b={},code=200,h)=>send('/api/'+p,b,code,h)}
}
const old=Date.now
let delta=0
Date.now=()=>old()+delta
const owner=client(),a=client(),b=client(),stranger=client()
const profile={name:'Local learner',badge:2,pin:'049265'}
assert.match(await a.send('/'),/Checking your pass/)
assert.match(await a.send('/'),/apple-touch-icon.png/)
assert.match(await a.send('/apple-touch-icon.png'),/PNG/)
await a.send('/install.js',null,401)
await a.send('/install.css',null,401)
for(const p of ['/app.js','/voice-n0-0.mp3','/voice-e3-why.mp3','/park','/park.html','/data.js','/index.html/'])await a.send(p,null,401)
await a.post('invite',{},401)
await a.post('pair',{},403,{Origin:'https://example.org'})
await a.post('join',profile,400)
await a.post('owner',profile,403)
const {code}=await owner.post('pair')
prepare('INSERT INTO pairing VALUES (?,?)',code,Date.now()+600000).run()
await a.post('owner',profile,403)
for(const pin of ['12345','1234567','49187623','123456','222222','666666','989898','654321','123123','12a456',123456])await owner.post('owner',{...profile,pin},400)
await owner.post('owner',profile)
assert.equal((await owner.post('status')).legacy,0)
await owner.post('unlock',{pin:profile.pin})
// Simulate a pre-upgrade profile on the very same browser, then rotate its PIN.
const {pbkdf2Sync}=await import('node:crypto')
const previous='57294016'
const oldSalt=prepare("SELECT salt FROM members WHERE role='owner'").first().salt
const legacyHash=pbkdf2Sync(owner.jar['__Host-pp-device']+':'+previous,oldSalt,100000,32,'sha256').toString('hex')
prepare("UPDATE members SET verifier=? WHERE role='owner'",legacyHash).run()
await owner.post('lock')
assert.equal((await owner.post('status')).legacy,1)
await owner.post('unlock',{pin:previous})
await owner.post('pin',{pin:previous,next:'86415329'},400)
await owner.post('pin',{pin:previous,next:profile.pin})
assert.equal((await owner.post('status')).legacy,0)
await owner.post('lock')
await owner.post('unlock',{pin:previous},403)
await owner.post('unlock',{pin:profile.pin})
await a.post('pair',{},409)
assert.match(await owner.send('/'),/window.parkMember=/)
assert.match(await owner.send('/install.js'),/Open as Web App/)
assert.match(await owner.send('/install.css'),/safe-area-inset-top/)
// iOS carries a snapshot of cookies over at installation. Session expiry
// and locking must still apply to both contexts.
const homeScreen=client()
Object.assign(homeScreen.jar,owner.jar)
assert.equal((await homeScreen.post('status')).state,'open')
assert.match(await homeScreen.send('/'),/window.parkMember=/)
await homeScreen.post('lock')
assert.equal((await owner.post('status')).state,'locked')
await homeScreen.send('/install.js',null,401)
await owner.post('unlock',{pin:profile.pin})
assert.equal((await homeScreen.post('status')).state,'locked')
assert.equal(await owner.send('/voice-e3-why.mp3'),'audio sample')
await owner.send('/voice-random.mp3',null,404)
assert.match(await owner.send('/app.js'),/progressKey/)
const inv=await owner.post('invite')
delta+=181000
await a.post('join',{...profile,token:inv.token},403)
const cancel=await owner.post('invite')
await owner.post('cancel',{id:cancel.id})
await a.post('join',{...profile,token:cancel.token},403)
const wait=await owner.post('invite')
await a.post('join',{...profile,token:wait.token})
delta+=301000
assert.equal((await owner.post('status')).requests,0)
assert.equal((await owner.post('manage')).missed,1)
await owner.post('approve',{id:wait.id,number:wait.id.slice(-8)},409)
const enabled=await owner.post('alerts',{mode:'status'})
assert.equal(enabled.enabled,0)
assert.equal(enabled.key.length,87)
assert.deepEqual(Object.keys(enabled).sort(),['enabled','key','status'])
const endpoint='https://fcm.googleapis.com/fcm/send/'+'x'.repeat(80)
for(const url of ['https://invalid.example.com/send/abc',endpoint+'?q=foo',endpoint.replace('.com/','.com.invalid/'),endpoint.replace('https:','http:')])await owner.post('alerts',{mode:'on',endpoint:url,key:enabled.key},400)
await owner.post('alerts',{mode:'on',endpoint,key:enabled.key})
const savedFetch=globalThis.fetch
let messages=[]
globalThis.fetch=async (url,init)=>{messages.push({url,init});return new Response('',{status:201})}
const fresh=await owner.post('invite')
let both=await Promise.all([a,b].map(c=>c.post('join',{...profile,token:fresh.token},null)))
assert.deepEqual(both.map(x=>x.status).sort(),[200,403])
const member=both[0].status===200?a:b
assert.equal((await member.post('status')).state,'pending')
await member.post('unlock',{pin:profile.pin},429)
await member.send('/data.js',null,401)
assert.equal(messages.length,1)
const sent=messages[0]
assert.equal(sent.url,endpoint)
assert.equal(sent.init.body.length,0)
assert.equal(sent.init.headers.TTL,'240')
assert.equal(sent.init.redirect,'error')
const auth=sent.init.headers.Authorization
const [header,payload,signature]=auth.split('vapid t=')[1].split(', k=')[0].split('.')
assert.equal(JSON.parse(Buffer.from(payload,'base64url')).aud,'https://fcm.googleapis.com')
assert.ok(auth.endsWith('k='+enabled.key))
const publicKey=await crypto.subtle.importKey('raw',Buffer.from(enabled.key,'base64url'),{name:'ECDSA',namedCurve:'P-256'},false,['verify'])
assert.ok(await crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},publicKey,Buffer.from(signature,'base64url'),Buffer.from(header+'.'+payload)))
assert.equal((await owner.post('status')).requests,1)
assert.equal((await owner.post('manage')).members.filter(m=>m.state==='pending').length,1)
assert.equal((await member.post('status')).requests,undefined)
await owner.post('approve',{id:fresh.id,number:'INVALID!'},400)
await owner.post('approve',{id:fresh.id},400)
assert.equal((await member.post('status')).state,'pending')
await owner.post('approve',{id:fresh.id,number:(await member.post('status')).id.slice(-8).toUpperCase()})
assert.equal((await owner.post('status')).requests,0)
await owner.post('alerts',{mode:'test'})
assert.equal(messages.length,2)
await owner.post('alerts',{mode:'test'},429)
globalThis.fetch=async()=>new Response('',{status:410})
const retry=client(),later=await owner.post('invite')
await retry.post('join',{...profile,token:later.token})
assert.equal((await owner.post('alerts',{mode:'status'})).enabled,0)
assert.equal((await owner.post('status')).requests,1)
await owner.post('revoke',{id:later.id})
assert.equal((await owner.post('status')).requests,0)
assert.equal((await retry.post('status')).state,'new')
await owner.post('alerts',{mode:'off'})
globalThis.fetch=savedFetch
console.log('Passed owner notification count, private web push, failed push fallback, approval number, denied and expired requests')
await member.post('unlock',{pin:profile.pin})
const stolen=client()
stolen.jar['__Host-pp-session']=member.jar['__Host-pp-session']
await stolen.send('/app.js',null,401)
await member.post('invite',{},403)
await member.post('manage',{},403)
assert.equal((await member.post('status')).requests,undefined)
await member.post('alerts',{mode:'status'},403)
await member.post('approve',{id:fresh.id},403)
await member.post('profile',{name:'<b>',badge:1},400)
await member.post('profile',{name:'Learner 2',badge:4})
await member.post('pin',{pin:profile.pin,next:'964379'})
await member.post('lock')
await member.send('/app.js',null,401)
for(let i=0;i<5;i++)await member.post('unlock',{pin:profile.pin},403)
await member.post('unlock',{pin:'964379'},429)
delta+=901000
await member.post('unlock',{pin:'964379'})
assert.match(await member.send('/'),/Learner 2/)
await owner.post('revoke',{id:fresh.id})
await member.send('/app.js',null,401)
await stranger.post('join',{...profile,token:fresh.token},403)
delta+=1801000
await owner.send('/app.js',null,401)
await owner.post('manage',{},401)
assert.equal((await owner.post('status')).state,'locked')
assert.doesNotMatch(JSON.stringify(prepare('SELECT * FROM members').all()),/049265|964379/)
console.log('Access checks passed · six-digit validation, leading zero and old profile upgrade, owner pairing, single-use race, expiry, roles, session binding, cancellation, approval, PIN changes, lockout, revocation and expiry')

// Personal-device unlocks remain time limited. Administration always needs a recent PIN.
const DAY=86400000
await owner.post('unlock',{pin:profile.pin,stay:'week'})
const when=await owner.post('status')
assert.equal(when.deadline-when.now<=7*DAY&&when.deadline-when.now>7*DAY-3000,true)
const make=async (name='Learner 4')=>owner.post('guest',{name,badge:3})
const claim=(pass,props={})=>({token:pass.token,code:pass.code,pin:pass.code==='049265'?'926510':'049265',stay:'day',...props})
await stranger.post('guest',{name:'x',badge:2},401)
await owner.post('guest',{name:'<x>',badge:0},400)
const x=await make(),y=await make('Second learner')
assert.match(x.code,/^[0-9]{6}$/)
assert.equal((await owner.post('manage')).passes.length,2)
for(const r of prepare('SELECT * FROM guest_passes').all().results){
 assert.ok(!Object.values(r).includes(x.token)&&!Object.values(r).includes(x.code))
}
assert.equal(JSON.stringify(await owner.post('manage')).includes(x.token),false)
await owner.post('claim',claim(x),409)
await stranger.post('claim',claim(x,{pin:x.code}),400)
await stranger.post('claim',claim(x,{code:'abc'}),400)
await stranger.post('join',{...profile,token:x.token},403)
await stranger.post('claim',claim(x,{code:'000000'}),403)
await owner.post('cancel',{id:y.id})
await stranger.post('claim',claim(y),403)
const other=client()
const taken=await Promise.all([stranger,other].map(c=>c.post('claim',claim(x,{role:'owner',name:'Tampered',badge:4}),null)))
assert.deepEqual(taken.map(r=>r.status).sort(),[200,403])
const guest=taken[0].status===200?stranger:other
const info=await guest.post('status')
assert.equal(info.name,'Learner 4')
assert.equal(info.role,'guest')
assert.equal(info.badge,3)
assert.equal(info.state,'open')
assert.equal(info.id,x.id)
assert.equal(info.deadline-info.now<=DAY&&info.deadline-info.now>DAY-3000,true)
assert.equal((await owner.post('manage')).passes.length,0)
assert.equal(prepare('SELECT COUNT(*) AS n FROM guest_passes').first().n,0)
await guest.post('guest',{name:'x',badge:2},403)
const anonymous=client()
const limited=await make()
await Promise.all(Array.from({length:6},()=>anonymous.post('claim',claim(limited,{code:'000000'}),403)))
assert.equal(prepare('SELECT attempts FROM guest_passes WHERE id=?',limited.id).first().attempts,5)
await anonymous.post('claim',claim(limited),403)
const late=await make()
delta+=181000
await anonymous.post('claim',claim(late),403)
const aux=await make()
await anonymous.post('claim',claim(aux))
const edit={id:aux.id,name:'Demo updated',badge:5,role:'owner',pin:'000000'}
await guest.post('member',edit,403)
await owner.post('member',{...edit,id:when.id},409)
await owner.post('member',{...edit,badge:6},400)
await owner.post('member',{...edit,name:'<invalid>'},400)
const binding=()=>prepare('SELECT device,id,role,verifier,session,deadline FROM members WHERE id=?',aux.id).first()
const prior=binding()
await owner.post('member',edit)
assert.deepEqual(binding(),prior)
const after=await anonymous.post('status')
assert.equal(after.name,edit.name)
assert.equal(after.badge,5)
assert.equal(after.state,'open')
assert.equal(after.role,'guest')
assert.equal(after.id,aux.id)
await owner.post('revoke',{id:aux.id})
await owner.post('member',edit,409)
await owner.post('invite')
await anonymous.post('claim',claim(aux),403)
await anonymous.send('/app.js',null,401)
delta+=31*60000
assert.match(await guest.send('/'),/Learner 4/)
assert.equal((await owner.post('status')).state,'open')
assert.deepEqual(await owner.post('manage'),{confirm:true,status:200})
for(const op of ['invite','guest','member','revoke','cancel','approve','alerts'])await owner.post(op,{name:'x',badge:2,id:x.id},403)
assert.match(await owner.send('/'),/window.parkMember=/)
delta+=DAY
await guest.send('/clues.js',null,401)
assert.equal((await owner.post('status')).state,'open')
await guest.post('unlock',{pin:x.code},403)
await guest.post('unlock',{pin:claim(x).pin,stay:'week'})
await guest.post('lock')
await guest.send('/app.js',null,401)
await guest.post('unlock',{pin:claim(x).pin,stay:'week'})
await owner.post('unlock',{pin:profile.pin,stay:'week'})
assert.equal((await owner.post('manage')).members.length,1)
await owner.post('revoke',{id:x.id})
await guest.send('/app.js',null,401)
delta+=7*DAY+10
await owner.send('/app.js',null,401)
await owner.post('unlock',{pin:profile.pin,stay:'forever'})
delta+=31*60000
await owner.send('/app.js',null,401)
console.log('Passed named passes, attempt limits, single use, cancellation, protected administration, 1-day and 7-day sessions')

// A manual invitation needs a working browser cookie before the server consumes it.
await owner.post('unlock',{pin:profile.pin,stay:'week'})
const makeManual=async()=>{
 const invite=await owner.post('invite')
 return {token:invite.token,name:'Test guest',badge:1}
}
const oneTap=await makeManual()
const visitor=client(),blocked=client(),second=client()
await blocked.post('request',oneTap,409)
assert.equal((await owner.post('manage')).live.checked,null)
const meta=await visitor.post('invitation',oneTap)
assert.ok(meta.expires>meta.now&&meta.expires-meta.now<=180000)
assert.ok((await owner.post('manage')).live.checked)
await second.post('invitation',oneTap)
assert.equal((await owner.post('status')).requests,0)
await visitor.post('request',{...oneTap,name:'<x>'},400)
await visitor.post('finish',{pin:profile.pin},409)
const got=await visitor.post('request',oneTap)
assert.equal(got.state,'pending')
assert.equal((await visitor.post('request',oneTap)).id,got.id)
assert.equal((await visitor.post('status')).id,got.id)
await second.post('request',oneTap,410)
await second.post('invitation',oneTap,410)
assert.equal((await owner.post('status')).requests,1)
assert.equal((await owner.post('manage')).members.find(g=>g.id===got.id).state,'pending')
await visitor.post('finish',{pin:profile.pin},409)
const approval={id:got.id,number:got.id.slice(-8)}
await owner.post('approve',approval)
await owner.post('approve',approval,409)
assert.equal((await visitor.post('status')).state,'finish')
assert.equal((await owner.post('manage')).members.find(g=>g.id===got.id).state,'finish')
assert.equal((await owner.post('status')).requests,0)
await visitor.send('/app.js',null,401)
await second.post('finish',{pin:profile.pin},409)
await visitor.post('finish',{pin:'123456'},400)
await visitor.post('finish',{pin:profile.pin,stay:'day'})
assert.equal((await visitor.post('status')).state,'open')
await visitor.post('finish',{pin:'890324'},409)
await visitor.post('manage',{},403)
await visitor.post('lock')
await visitor.post('unlock',{pin:profile.pin})
assert.match(await visitor.send('/'),/Test guest/)
await owner.post('revoke',{id:got.id})
const lateLink=await makeManual()
await second.post('invitation',lateLink)
delta+=181000
await second.post('request',lateLink,410)
await second.post('invitation',lateLink,410)
for(const revoke of [true,false]){
 const l=await makeManual()
 await second.post('invitation',l)
 const {id}=await second.post('request',l)
 await owner.post('approve',{id,number:id.slice(-8)})
 if(revoke)await owner.post('revoke',{id})
 else delta+=301000
 await second.post('finish',{pin:profile.pin},409)
 assert.equal((await second.post('status')).state,'new')
}
const direct=await make()
const immediate=client()
await immediate.post('invitation',{token:direct.token},410)
await immediate.post('invitation',{token:direct.token,named:true})
await blocked.post('claim',{...claim(direct),checked:true},409)
await immediate.post('claim',{...claim(direct),checked:true})
assert.equal((await immediate.post('status')).state,'open')
assert.equal((await owner.post('status')).requests,0)
console.log('Manual and setup links passed. Confirmed cookies, first open, retry, expiry, owner approval, PIN completion and revocation.')

