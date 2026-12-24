// Immer zuerst aus dem Netz laden, damit Updates sofort ankommen
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('app').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)));
});
