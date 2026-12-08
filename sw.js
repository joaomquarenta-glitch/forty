// FORTY service worker.
// The page itself always comes from the network, so updates arrive straight away (the "Atualizar" button relies on that).
// Album covers, artist pictures, category images and fonts are kept on the phone, so they appear instantly the next time.
const IMG='forty-img-v1',FONT='forty-font-v1',MAX_IMG=400;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{const keep=[IMG,FONT];for(const k of await caches.keys())if(!keep.includes(k))await caches.delete(k);await self.clients.claim()})()));
const isImg=u=>/^(cdn-images|e-cdns-images)\.dzcdn\.net$/.test(u.hostname)||u.hostname==='res.cloudinary.com'||(u.hostname.endsWith('deezer.com')&&/\/images\//.test(u.pathname));
const isFont=u=>u.hostname==='fonts.gstatic.com'||u.hostname==='fonts.googleapis.com';
async function trim(c){const ks=await c.keys();for(let i=0;i<ks.length-MAX_IMG;i++)await c.delete(ks[i])}
async function cacheFirst(req,name){const c=await caches.open(name);const hit=await c.match(req);if(hit)return hit;
  const res=await fetch(new Request(req.url,{mode:'cors',credentials:'omit'}));if(res&&res.ok){c.put(req,res.clone()).then(()=>name===IMG&&trim(c)).catch(()=>{})}return res}
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;let u;try{u=new URL(r.url)}catch(x){return}
  if(isImg(u))e.respondWith(cacheFirst(r,IMG).catch(()=>fetch(r)));
  else if(isFont(u))e.respondWith(cacheFirst(r,FONT).catch(()=>fetch(r)))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'FORTY',body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'FORTY',{body:d.body||'',icon:'/icon-192.png',badge:'/icon-192.png',tag:d.tag||'forty',renotify:true,vibrate:[60,40,60],data:{url:d.url||'/'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'/',self.location.origin).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if(c.url.startsWith(self.location.origin)&&'navigate' in c){return c.navigate(url).then(w=>(w||c).focus())}}return self.clients.openWindow(url)}))});
