var V="star-stone-v3",A=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./README.txt"];
self.addEventListener("install",function(e){
 e.waitUntil(caches.open(V).then(function(c){
   return Promise.all(A.map(function(u){
     return fetch(u,{cache:"no-store"}).then(function(r){if(r.ok)return c.put(u,r.clone())}).catch(function(){});
   }));
 }).then(function(){return self.skipWaiting()}));
});
self.addEventListener("activate",function(e){
 e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}));
});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(function(r){
   if(r.ok){var cl=r.clone();caches.open(V).then(function(c){c.put(e.request,cl)});return r}
   return caches.match(e.request,{ignoreSearch:true}).then(function(x){return x||r});
 }).catch(function(){
   return caches.match(e.request,{ignoreSearch:true}).then(function(x){return x||caches.match("./index.html")});
 }));
});
