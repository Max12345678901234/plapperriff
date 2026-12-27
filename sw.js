// Bei jeder Änderung am Spiel die Versionsnummer erhöhen
const V='plapperriff-c2',FILES=['./','index.html','words.js','erklaeren.js','zeichnen.js','manifest.webmanifest','icon-180.png','icon-512.png','figtree-latin-400-normal.woff2','figtree-latin-600-normal.woff2','figtree-latin-800-normal.woff2','grandstander-latin-800-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('plapperriff-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
