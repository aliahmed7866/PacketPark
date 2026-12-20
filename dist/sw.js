const cacheName = 'packetpark-79f2f1fa6f44'
const files = [
  "/",
  "/app.js",
  "/art.js",
  "/cards.css",
  "/cards.js",
  "/cases.js",
  "/clarity.css",
  "/clarity.js",
  "/data.js",
  "/delivery.js",
  "/desk.css",
  "/desk.js",
  "/edge.css",
  "/edge.js",
  "/exam.js",
  "/install.js",
  "/island-art.js",
  "/islands-data.js",
  "/islands.css",
  "/islands.js",
  "/manifest.webmanifest",
  "/park-192.png",
  "/park-512.png",
  "/refine.css",
  "/rescue-data.js",
  "/rescue.js",
  "/shop.js",
  "/studio.js",
  "/terraform.js",
  "/training.js"
]
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    await cache.addAll(files.map(path => new Request(path, {cache:'reload'})))
    await self.skipWaiting()
  })())
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(key => key.startsWith('packetpark-') && key !== cacheName).map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  const key = url.pathname === '/index.html' ? '/' : url.pathname
  if (!files.includes(key)) return
  event.respondWith((async () => {
    try {
      const response = await fetch(request)
      if (response.status < 500) return response
      return (await caches.open(cacheName)).match(key).then(hit => hit || response)
    } catch {
      const cached = await (await caches.open(cacheName)).match(key)
      return cached || Response.error()
    }
  })())
})
