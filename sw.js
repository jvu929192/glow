// adds the two headers the multithreaded converter needs (GitHub Pages can't set them)
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.cache==='only-if-cached'&&e.request.mode!=='same-origin')return;
  e.respondWith(fetch(e.request).then(r=>{
    if(!r.status)return r;
    const h=new Headers(r.headers);
    h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','require-corp');
    return new Response(r.body,{status:r.status,headers:h});
  }));
});
