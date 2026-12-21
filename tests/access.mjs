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
 return new Response(readFileSync('dist/'+(p==='/'?'index.html':p==='/park'?'park.html':p.slice(1))))
}}}
const origin='https://packetpark.pages.dev'
function client(){
 const jar={}
 async function send(path,body,code=200,headers={}){
  const data=body?JSON.stringify(body):undefined
  let request=new Request(origin+path,{method:body?'POST':'GET',body:data,
   headers:{Origin:origin,'Content-Type':'application/json','Content-Length':String(data?.length||0),'X-Park':'1',cookie:Object.entries(jar).map(([k,v])=>k+'='+v).join('; '),...headers}})
  const r=await worker.fetch(request,env)
  assert.equal(r.headers.get('Cache-Control').includes('no-store'),true)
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
for(const p of ['/app.js','/park','/park.html','/data.js','/index.html/'])await a.send(p,null,401)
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
await owner.post('approve',{id:wait.id},409)
const fresh=await owner.post('invite')
let both=await Promise.all([a,b].map(c=>c.post('join',{...profile,token:fresh.token},null)))
assert.deepEqual(both.map(x=>x.status).sort(),[200,403])
const member=both[0].status===200?a:b
assert.equal((await member.post('status')).state,'pending')
await member.post('unlock',{pin:profile.pin},429)
await member.send('/data.js',null,401)
await owner.post('approve',{id:fresh.id})
await member.post('unlock',{pin:profile.pin})
const stolen=client()
stolen.jar['__Host-pp-session']=member.jar['__Host-pp-session']
await stolen.send('/app.js',null,401)
await member.post('invite',{},403)
await member.post('manage',{},403)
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
