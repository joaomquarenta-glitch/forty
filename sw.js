// minimal service worker: lets Chrome install FORTY as a full app. It caches nothing, so updates arrive straight away.
// It also shows the "o teu amigo jogou o teu desafio" notifications.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'FORTY',body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'FORTY',{body:d.body||'',icon:'/icon-192.png',badge:'/icon-192.png',tag:d.tag||'forty',renotify:true,vibrate:[60,40,60],data:{url:d.url||'/'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'/',self.location.origin).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.location.origin)&&'navigate' in c){return c.navigate(url).then(w=>(w||c).focus())}}return self.clients.openWindow(url)}))});
