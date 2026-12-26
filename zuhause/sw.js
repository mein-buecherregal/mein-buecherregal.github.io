/* Offline-Speicher: Online-Version bevorzugen, sonst zuletzt geladene Dateien */
const C='zuhause-v25',F=['./','index.html','icon-180.png','firebase-config.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zuhause-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||!(u.origin===location.origin||u.hostname==='www.gstatic.com'||u.hostname.startsWith('fonts.g')))return;
  /* Eigene Dateien immer frisch prüfen, sonst liefert GitHub bis zu 10 Minuten alte Stände */
  const own=u.origin===location.origin;
  e.respondWith((own?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(C).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

/* Mitteilungen anzeigen und beim Antippen die App öffnen */
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch{}e.waitUntil((async()=>{
  /* Eine Wiederholung ersetzt die vorige, meldet sich aber neu */
  if(m.g)for(const n of await self.registration.getNotifications().catch(()=>[]))if(n.data&&n.data.g===m.g)n.close();
  await self.registration.showNotification(m.t||'Zuhause',{body:m.b||'',icon:'icon-180.png',tag:'zuhause-'+(m.g||m.b||'')+'-'+(m.i||0),data:{g:m.g||null},lang:'de'})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(c=>new URL(c.url).pathname.startsWith('/zuhause/'));return c?c.focus():self.clients.openWindow('./')}))});
