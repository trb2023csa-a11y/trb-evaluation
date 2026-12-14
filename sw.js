const C='trb-eval-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
const SKIP=['sheets.googleapis.com','www.googleapis.com','oauth2.googleapis.com','accounts.google.com','script.google.com','script.googleusercontent.com'];
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 if(SKIP.includes(new URL(e.request.url).hostname))return;
 e.respondWith(caches.match(e.request).then(m=>{
  const f=fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>m);
  return m||f}))});
