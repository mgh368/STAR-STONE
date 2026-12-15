var V="star-stone-v2",A=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./README.txt"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(A)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==V}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 if(e.request.method!=="GET")return;
 e.respondWith(fetch(e.request).then(function(n){var cl=n.clone();caches.open(V).then(function(c){c.put(e.request,cl)});return n}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match("./index.html")})}));
});
