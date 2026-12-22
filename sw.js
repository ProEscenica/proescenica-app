// Cambia el número de versión cada vez que actualices la app
const CACHE='proescenica-v68';
const ARCHIVOS=['./','index.html','manifest.json','logo.png?v=2','hero-2027.webp','icon-192.png','icon-512.png','apple-touch-icon.png','hero-2.webp','hero-3.webp','hero-4.webp','hero-5.webp','hero-6.webp','hero-7.webp','hero-9.webp','hero-10.webp','logo-surmodel.png','qr.js','movimiento.js?v=4','logo-negro.png','marca-chile.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARCHIVOS).catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
