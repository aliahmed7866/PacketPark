const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const manifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest'))
assert.equal(manifest.display,'standalone')
assert.equal(manifest.start_url,'/')
for (const icon of manifest.icons) {
  const png=fs.readFileSync('dist'+icon.src)
  assert.equal(icon.sizes,png.readUInt32BE(16)+'x'+png.readUInt32BE(20))
}
const handlers={}, origin='https://packetpark.pages.dev'
const cache=new Map()
const context={
  URL,Response,Request:class {constructor(path){this.path=path}},
  self:{location:{origin},addEventListener:(k,f)=>handlers[k]=f,skipWaiting(){},clients:{claim(){}}},
  caches:{keys:async()=>[],open:async()=>({
    addAll:async requests=>requests.forEach(({path})=>cache.set(path,fs.readFileSync('dist'+(path==='/'?'/index.html':path)))),
    match:async path=>cache.get(path)
  })},
  fetch:async()=>{throw Error('offline')}
}
vm.runInNewContext(fs.readFileSync('dist/sw.js','utf8'),context)
async function run(){
  for(const stage of ['install','activate'])await new Promise(resolve=>handlers[stage]({waitUntil:resolve}))
  for(const name of fs.readdirSync('dist').filter(n=>n!=='sw.js').concat('')){
    let result
    handlers.fetch({request:{url:origin+'/'+name,method:'GET'},respondWith:p=>result=p})
    assert.deepEqual(await result,fs.readFileSync('dist/'+(name||'index.html')))
  }
  handlers.fetch({request:{url:'https://example.org/',method:'GET'},respondWith:()=>assert.fail()})
  console.log(cache.size+' offline files checked, external requests untouched')
}
run().catch(err=>{console.error(err);process.exitCode=1})
