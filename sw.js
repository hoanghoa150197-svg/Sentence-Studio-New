const CACHE='sentence-studio-v1.4.4';
const ROOT=new URL(self.registration.scope);
const FILES=['./','./index.html','./assets/style.css?v=1.4.4','./assets/icon.svg','./assets/icon-192.png','./assets/icon-512.png','./manifest.webmanifest',...['auth','auth-context','app','core','storage','seed','speech','xlsx','cloud','sync','update','reading','ipa-dictionary','cumulative','cumulative-hints'].map(n=>'./modules/'+n+'.js?v=1.4.4')];
const owned=name=>/^sentence-studio-v\d+\.\d+(?:\.\d+)?$/.test(name);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(FILES.map(f=>new Request(new URL(f,ROOT),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>owned(k)&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
if(['version.json','recover-cache.html','sw.js'].some(n=>u.pathname===new URL(n,ROOT).pathname)){e.respondWith(fetch(e.request,{cache:'no-store'}));return}
// Only app shell / known assets may use offline fallback; never cache authenticated API responses.
const allowed=FILES.some(f=>new URL(f,ROOT).href===u.href);const nav=e.request.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL('index.html',ROOT).pathname);if(!allowed&&!nav)return;
e.respondWith((async()=>{try{return await fetch(e.request,{cache:'no-cache'})}catch{const c=await caches.open(CACHE);return await c.match(e.request)||(nav?await c.match(new URL('index.html',ROOT)):null)||Response.error()}})());});
