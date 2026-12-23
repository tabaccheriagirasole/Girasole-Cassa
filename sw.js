const C='girasole-v5',F=['./','index.html','manifest.json','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png'];
const LIBS=['www.gstatic.com','cdnjs.cloudflare.com'];   // librerie con versione fissata nell'indirizzo: si possono tenere in cache
const put=(r,x)=>{if(x.ok){const c=x.clone();caches.open(C).then(k=>k.put(r,c))}return x};
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>c.add(u).catch(()=>{})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(u.origin===location.origin){
    if(u.search)return;                                   // richieste con parametri (controllo aggiornamenti): mai in cache
    e.respondWith(fetch(r).then(x=>put(r,x)).catch(()=>caches.match(r)));   // file dell'app: prima la rete, poi la cache
  }else if(LIBS.includes(u.hostname)){
    e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>put(r,x))));   // librerie: prima la cache
  }
});
