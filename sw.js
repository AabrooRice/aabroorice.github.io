/* Keeps the home-screen app's page on the device, so it opens at once and also without internet.
   It never fetches a new version by itself: the page changes only when "Update" is tapped (loader.js puts the new page into this store).
   Old versions under /v/, version.json and everything else go to the internet as usual.
   To switch this off for everyone, publish a sw.js that deletes 'aabroo-page' and calls registration.unregister(). */
const STORE='aabroo-page', HOME=u=>u.origin===location.origin&&(u.pathname==='/'||u.pathname==='/index.html');
self.addEventListener('install',e=>{ self.skipWaiting(); });
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.mode!=='navigate'||!HOME(new URL(e.request.url))) return;
  e.respondWith((async()=>{
    const c=await caches.open(STORE).catch(()=>null), hit=c&&await c.match('/');
    if(hit) return hit;
    const r=await fetch(e.request); if(c&&r.ok&&!r.redirected) e.waitUntil(c.put('/',r.clone())); return r;
  })());
});
