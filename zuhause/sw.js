/* Offline-Speicher: Online-Version bevorzugen, sonst zuletzt geladene Dateien */
const C='zuhause-v20',F=['./','index.html','icon-180.png','firebase-config.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zuhause-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||u.hostname==='www.gstatic.com'||u.hostname.startsWith('fonts.g')))return;
  /* Eigene Dateien immer frisch prüfen, sonst liefert GitHub bis zu 10 Minuten alte Stände */
  const own=u.origin===location.origin;
  e.respondWith((own?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
