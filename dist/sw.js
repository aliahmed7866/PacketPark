// Retire public caches on upgrade. Private lessons always need a live session.
self.addEventListener('install', e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith('packetpark-')).map(k=>caches.delete(k)))
 await self.clients.claim()
 if(keys.some(k=>k.startsWith('packetpark-'))){
  const windows=await self.clients.matchAll({type:'window'})
  for(const client of windows)if(new URL(client.url).pathname==='/'&&new URL(client.url).hash&&!new URL(client.url).hash.startsWith('#join=')){
   // Navigation can depend on activation. Never wait on it in this handler.
   void client.navigate(client.url).catch(()=>{})
  }
 }
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(url.origin===self.location.origin&&event.request.method==='GET'){
  event.respondWith(fetch(event.request,{cache:'no-store'}).catch(()=>new Response('Packet Park needs an internet connection. Reconnect and refresh to unlock.',{status:503,headers:{'Cache-Control':'no-store','Content-Type':'text/plain; charset=utf-8'}})))
 }
})
