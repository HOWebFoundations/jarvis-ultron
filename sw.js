const CACHE="ju-v6",EAR="ju-ear-v1",SHELL=["./","index.html","star.webp","eclipse.webp","manifest.webmanifest","auth.html","icon-192.png","icon-512.png","seats/atlas.webp","seats/ledger.webp","seats/pulsar.webp","seats/forge.webp","seats/index.webp","seats/sentry.webp","seats/veil.webp","seats/lexa.webp","seats/kairo.webp","seats/axiom.webp","seats/zenith.webp","seats/solis.webp"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE&&n!==EAR).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
  if(u.pathname.indexOf("/ear/")>-1){e.respondWith(caches.open(EAR).then(c=>c.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));return}
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
