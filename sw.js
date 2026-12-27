// Henter altid nyeste version, når der er net, og bruger den gemte kopi uden net
const NAME='bobleland-30',FILES=['./','index.html','games/lib.js','games/badetid.js','games/vrum.js','games/taarn.js','games/raket.js','games/redning.js','games/tog.js','games/titte.js','games/orkester.js','games/mums.js','games/hav.js','games/skoer.js','games/grav.js','games/streger.js','games/godnat.js','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('bobleland-30')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(NAME).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
