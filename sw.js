const prefix='kru70:'+self.registration.scope+':',version=prefix+'1';
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(version);
 await c.addAll(['./index.html','./manifest.webmanifest','./180.png','./192.png','./512.png']);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
 const c=await caches.open(version),key=req.mode==='navigate'?'./index.html':req;
 if(req.mode==='navigate')try{
 const response=await fetch(req,{cache:'no-cache'});
 if(response.ok&&!response.redirected&&response.headers.get('content-type')?.includes('text/html')){
 await c.put(key,response.clone());return response;
 }
 }catch{}
 return (await c.match(key))||fetch(req);
 })());
});
