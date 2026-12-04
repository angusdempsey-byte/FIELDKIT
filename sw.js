/* FIELDKIT v2.1 — cache-first offline shell. No application data stored in Cache Storage. */
const CACHE='fieldkit-shell-v2.1';
const PREFIX='fieldkit-shell-';
const ROOT=new URL('./',self.registration.scope).href;
const ENTRY=new URL('./index.html',self.registration.scope).href;
const ASSETS=['./index.html','./','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-180.png'].map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 // Fail installation if any required app file cannot be cached. Existing SW stays active.
 await cache.addAll(ASSETS);
 if(!(await cache.match(ENTRY)))throw Error('Offline entry missing');
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);if(!(await cache.match(ENTRY)))throw Error('Offline cache incomplete');
 // Keep earlier complete shells as recovery; do not delete on activation.
 await self.clients.claim();
})()));
async function entry(){
 let hit=await caches.match(ENTRY,{cacheName:CACHE});if(hit)return hit;
 const names=(await caches.keys()).filter(n=>n.startsWith(PREFIX)&&n!==CACHE).reverse();
 for(const name of names){hit=await caches.match(ENTRY,{cacheName:name});if(hit)return hit}
 return null;
}
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const url=new URL(req.url);
 if(req.mode==='navigate'&&url.pathname.startsWith(new URL(self.registration.scope).pathname)){
  event.respondWith((async()=>await entry()||await fetch(req).catch(()=>new Response('FIELDKIT offline files unavailable. Connect to the internet once to install the offline shell.',{status:503,headers:{'Content-Type':'text/plain'}})))());return;
 }
 if(ASSETS.includes(url.href)){
  event.respondWith((async()=>await caches.match(req)||await fetch(req))());
 }
});
self.addEventListener('message',event=>{
 if(event.data?.type!=='FIELDKIT_OFFLINE_CHECK')return;
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  const ready=(await Promise.all(ASSETS.map(url=>cache.match(url)))).every(Boolean);
  event.ports?.[0]?.postMessage({ready,version:CACHE});
 })());
});
