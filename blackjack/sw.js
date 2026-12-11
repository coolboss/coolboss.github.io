const CACHE='emerald-blackjack-v2';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','sheets/memory-card.jpg','sheets/memory-card-thumb.jpg','sheets/strategy-cheat-sheet.jpg','sheets/strategy-cheat-sheet-thumb.jpg','sheets/double-down.jpg','sheets/double-down-thumb.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match('index.html'))))});
