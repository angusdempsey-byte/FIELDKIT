/* FIELDKIT v2.1.5 — verified offline shell + network-first online navigation.
   User records remain in IndexedDB/localStorage; Cache Storage holds app files only. */
const CACHE='fieldkit-shell-v2.1.5';
const PREFIX='fieldkit-shell-';
const ROOT=new URL('./',self.registration.scope).href;
const ENTRY=new URL('./index.html',self.registration.scope).href;
const ASSETS=['./index.html','./','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-180.png','./apple-touch-icon.png','./icon-192.png','./icon-512.png','./version.json','./favicon.ico','./icons/favicon-32.png','./icons/favicon-16.png'].map(x=>new URL(x,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 // Never activate a partially downloaded release.
 await cache.addAll(ASSETS);
 if(!(await cache.match(ENTRY))||!(await cache.match(ROOT)))throw Error('Offline entry missing');
 // A completed install may take over on its own, including from an older cached page.
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 if(!(await cache.match(ENTRY)))throw Error('Offline cache incomplete');
 // Do not delete older complete shells or any user storage.
 await self.clients.claim();
})()));
async function offlineEntry(){
 const cache=await caches.open(CACHE);
 let hit=await cache.match(ENTRY);if(hit)return hit;
 const names=(await caches.keys()).filter(n=>n.startsWith(PREFIX)&&n!==CACHE).reverse();
 for(const name of names){hit=await (await caches.open(name)).match(ENTRY);if(hit)return hit}
 return null;
}
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const url=new URL(req.url);
 if(req.mode==='navigate'&&url.pathname.startsWith(new URL(self.registration.scope).pathname)){
  event.respondWith((async()=>{
   // Online: prefer fresh deployed HTML; offline: use verified local app shell.
   try{
    const response=await fetch(req,{cache:'no-store'});
    if(response.ok){
     // Cache only canonical shell URLs. Never overwrite the versioned fallback with arbitrary pages.
     if(url.pathname===new URL(ROOT).pathname||url.pathname===new URL(ENTRY).pathname){
      const cache=await caches.open(CACHE);
      await cache.put(ENTRY,response.clone());
     }
     return response;
    }
   }catch(_err){}
   return await offlineEntry()||new Response('FIELDKIT offline shell unavailable. Connect once to install.',{status:503,headers:{'Content-Type':'text/plain'}});
  })());return;
 }
 if(url.pathname===new URL('./version.json',self.registration.scope).pathname){event.respondWith(fetch(req,{cache:'no-store'}));return;}
 if(ASSETS.includes(url.href)){
  event.respondWith((async()=>{
   const hit=await (await caches.open(CACHE)).match(req);
   if(hit)return hit;
   return fetch(req);
  })());
 }
});
self.addEventListener('message',event=>{
 if(event.data?.type==='FIELDKIT_ACTIVATE_UPDATE'){
  event.waitUntil(self.skipWaiting());return;
 }
 if(event.data?.type!=='FIELDKIT_OFFLINE_CHECK')return;
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  const ready=(await Promise.all(ASSETS.map(url=>cache.match(url)))).every(Boolean);
  event.ports?.[0]?.postMessage({ready,version:CACHE});
 })());
});
