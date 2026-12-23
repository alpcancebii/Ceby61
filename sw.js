/* LAST SOUL service worker: offline play after first load */
const CACHE='lastsoul-v4.3.8';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>{if(r.ok)return c.put(f,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* the game page: network first so updates arrive at once, but never wait more than 3 s — then the saved copy opens */
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==location.origin)return;if(url.pathname.includes('/kapkac/'))return; /* KAPKAÇ ayrı oyun: bu önbelleğe karışmasın */
  const isPage=req.mode==='navigate'||url.pathname.endsWith('/')||url.pathname.endsWith('/index.html');
  if(isPage){e.respondWith(new Promise(resolve=>{let done=false;const fin=r=>{if(!done&&r){done=true;resolve(r)}};
      const cached=()=>caches.match('./index.html',{ignoreSearch:true}).then(r=>r||caches.match('./'));
      const net=fetch(new Request(url.href,{cache:'no-store',credentials:'same-origin'})).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',cp))}return res});
      const tm=setTimeout(()=>cached().then(fin),3000);
      net.then(r=>{clearTimeout(tm);fin(r)}).catch(()=>{clearTimeout(tm);cached().then(r=>{if(r)fin(r);else{done=true;resolve(Response.error())}})})}));return}
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>{const net=fetch(req).then(res=>{if(res.ok&&res.status===200){const cp=res.clone();caches.open(CACHE).then(c=>c.put(req,cp))}return res}).catch(()=>r);return r||net}))});
/* phone notifications (friends calling you to play) */
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'LAST SOUL',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'ls',renotify:true,data:{url:d.url||'./'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=new URL((e.notification.data&&e.notification.data.url)||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if(w.url.startsWith(self.registration.scope)&&'focus' in w)return w.focus()}return clients.openWindow(url)}))});
