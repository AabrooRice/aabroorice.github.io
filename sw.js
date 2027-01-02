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
/* notifications: what the sheet sends is shown as it is; a tap opens the app at the right place */
self.addEventListener('push',e=>{
  let d={}; try{ d=e.data?e.data.json():{}; }catch(x){}
  const go=typeof d.u==='string'?d.u:'home', jobs=[self.registration.showNotification(String(d.t||'Aabroo'),{body:String(d.b||''),tag:d.g?String(d.g):undefined,icon:'/apple-touch-icon.png',badge:'/favicon.png',data:{go}})];
  if(d.n&&self.navigator.setAppBadge) jobs.push(self.navigator.setAppBadge(Number(d.n)||1).catch(()=>{}));
  e.waitUntil(Promise.all(jobs));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close(); const go=(e.notification.data||{}).go||'home';
  e.waitUntil((async()=>{ const w=await self.clients.matchAll({type:'window',includeUncontrolled:true}), c=w.find(x=>HOME(new URL(x.url)));
    if(c){ try{ await c.focus(); }catch(x){} c.postMessage({aabGo:go}); return; }
    await self.clients.openWindow('/#go='+encodeURIComponent(go)); })());
});
