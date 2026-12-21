/* CareBangla demo: display notifications requested by an open page.
   No background timer, push registration, caching, or patient data. */
self.addEventListener('install', event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event=>event.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', event=>{
  event.notification.close();
  event.waitUntil((async()=>{
    const url = new URL('./#meds', self.registration.scope).href;
    const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const existing=windows.find(c=>c.url.startsWith(self.registration.scope));
    if(existing){existing.postMessage({type:'CAREBANGLA_OPEN_MEDICATIONS'});return existing.focus();}
    return self.clients.openWindow(url);
  })());
});
