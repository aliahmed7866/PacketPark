const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const manifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest'))
assert.equal(manifest.display,'standalone')
assert.equal(manifest.start_url,'/')
for (const icon of manifest.icons) {
  const png=fs.readFileSync('dist'+icon.src)
  assert.equal(icon.sizes,png.readUInt32BE(16)+'x'+png.readUInt32BE(20))
}
const handlers={},origin='https://packetpark.pages.dev'
const cache=new Set(['packetpark-legacy','different-site'])
let navigated=false
const l={URL,Response,self:{location:{origin},addEventListener:(k,f)=>handlers[k]=f,skipWaiting(){},clients:{claim(){},matchAll:async()=>[{url:origin+'/#cards',navigate:()=>{navigated=true;return new Promise(()=>{})}},{url:origin+'/#join=example',navigate:()=>assert.fail()}]}},
 caches:{keys:async()=>[...cache],delete:key=>cache.delete(key)},fetch:async()=>{throw Error('offline')}}
vm.runInNewContext(fs.readFileSync('dist/sw.js','utf8'),l)
async function run(){
 for(const phase of ['install','activate']){
  const timeout=setTimeout(()=>{throw Error('Service worker stalled')},1500)
  await new Promise(resolve=>handlers[phase]({waitUntil:resolve}));clearTimeout(timeout)
 }
 assert.equal(navigated,true)
 assert.deepEqual([...cache],['different-site'])
 for(const name of fs.readdirSync('dist').concat('','api/status')){
  let result
  handlers.fetch({request:{url:origin+'/'+name,method:'GET'},respondWith:p=>result=p})
  assert.equal((await result).status,503)
 }
 handlers.fetch({request:{url:'https://example.org/',method:'GET'},respondWith:()=>assert.fail()})
 let notice,open,closed=false,focused=false,sent
 l.self.registration={showNotification:(title,settings)=>{notice={title,settings}}}
 await new Promise(resolve=>handlers.push({waitUntil:resolve}))
 assert.equal(notice.settings.tag,'park-guest-review')
 assert.match(notice.settings.body,/five minutes/)
 l.self.clients.matchAll=async()=>[]
 l.self.clients.openWindow=url=>{open=url}
 const click=()=>new Promise(resolve=>handlers.notificationclick({waitUntil:resolve,notification:{close:()=>{closed=true}}}))
 await click()
 assert.equal(closed,true)
 assert.equal(open,'/?requests=1')
 l.self.clients.matchAll=async()=>[{url:origin+'/#cards',focus:()=>{focused=true},postMessage:what=>{sent=what}}]
 await click()
 assert.equal(focused,true)
 assert.equal(sent,'review-requests')
 console.log('Notification and click routing passed for open and closed app')
 console.log('Install metadata, legacy cache purge and network-only offline denial passed')
}
run().catch(err=>{console.error(err);process.exitCode=1})
