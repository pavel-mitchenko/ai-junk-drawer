const key='extra-dry-f9a035f61e',files=["./", "192.png", "512.png", "OFL.txt", "app.js", "b0.webp", "b1.webp", "b2.webp", "b3.webp", "b4.webp", "b5.webp", "bold.ttf", "d0.webp", "d1.webp", "d2.webp", "d3.webp", "d4.webp", "d5.webp", "d6.webp", "index.html", "manifest.json", "regular.ttf", "style.css"]
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files.map(f=>f==='app.js'?f+'?v='+key:f))).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('extra-dry-')&&k!==key).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope)||e.request.method!=='GET')return
 e.respondWith(caches.open(key).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))
}
