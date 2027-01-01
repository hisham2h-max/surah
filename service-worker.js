const CACHE='wirdi-prayer-offline-v1.4.1';
const SHELL=['./','./index.html','./manifest.webmanifest','./quran-data.json','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(SHELL.map(p=>new URL(p,self.registration.scope).toString()));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(name=>name.startsWith('wirdi-prayer-offline-')&&name!==CACHE).map(name=>caches.delete(name)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){
  event.respondWith((async()=>{
   try{const r=await fetch(req);if(r.ok){const cache=await caches.open(CACHE);await cache.put(new URL('./',self.registration.scope).toString(),r.clone());}return r;}
   catch{const cache=await caches.open(CACHE);return (await cache.match(new URL('./',self.registration.scope).toString()))||(await cache.match(new URL('./index.html',self.registration.scope).toString()))||Response.error()}
  })());return;
 }
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const cached=await cache.match(req);
  if(cached)return cached;
  try{return await fetch(req)}catch{return Response.error()}
 })());
});
