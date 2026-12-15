const CACHE='swings-demo-v025-fixed-viewport';
const ASSETS=['./','./index.html','./manifest.json','./icon.svg?v=7','./expo-icon-180.png?v=7','./expo-icon-192.png?v=7','./expo-icon-512.png?v=7'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.clients.claim();const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('swings-demo-')&&k!==CACHE).map(k=>caches.delete(k)))})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),scope=new URL(self.registration.scope);
 if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match('./index.html')||await cache.match('./')||await fetch(r)})());return}
 if(!ASSETS.some(p=>new URL(p,scope).href===u.href))return;
 e.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(r)||await fetch(r)})());
});
