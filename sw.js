const V='gatefall-202612091331';
const CORE=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;600;700&family=Pixelify+Sans:wght@500;700&display=swap'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{mode:u.startsWith('http')?'cors':'same-origin'})).catch(()=>{})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // the game page: try the network first (so updates arrive), fall back to the saved copy offline
 if(r.mode==='navigate'||(u.origin===location.origin&&u.pathname.endsWith('index.html'))){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(k=>k.put('index.html',c));return res;}).catch(()=>caches.match('index.html').then(x=>x||caches.match('./'))));return;}
 // everything else (3D engine, fonts, icons): saved copy first, network if missing
 e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(V).then(k=>k.put(r,c));}return res;})));});
