// minimal service worker: lets Chrome install FORTY as a full app. It caches nothing, so updates arrive straight away.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
