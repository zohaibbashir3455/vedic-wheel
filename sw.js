/* Vedic Wheel, the copy that works without internet. VERSION changes with every build. A new version is fetched in full,
   next to the one in use, and takes over when the app is started again or when "Update" is tapped. */
const VERSION='4a54eb73e5',OURS='vedic-wheel-',CACHE=OURS+VERSION,FILES=["./", "app.css", "app.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "fonts/baloo-2-latin-500-normal.woff2", "fonts/baloo-2-latin-600-normal.woff2", "fonts/baloo-2-latin-700-normal.woff2", "fonts/baloo-2-latin-800-normal.woff2", "fonts/mukta-latin-400-normal.woff2", "fonts/mukta-latin-500-normal.woff2", "fonts/mukta-latin-600-normal.woff2", "fonts/mukta-latin-700-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);
 await Promise.all(FILES.map(async f=>{const r=await fetch(new Request(f,{cache:'reload'}));if(!r.ok)throw new Error(f+': '+r.status);await c.put(f,r)}))})()));
/* only this app's own older copies are removed: other sites on the same address keep theirs */
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(OURS)&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data==='now')self.skipWaiting()});
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);
  if(q.mode==='navigate'){const p=await c.match('./');if(p)return p}
  const hit=await c.match(q,{ignoreSearch:true});if(hit)return hit;
  const r=await fetch(q);if(r.ok&&/\.(woff2|png)$/.test(u.pathname))c.put(q,r.clone());return r})())});
