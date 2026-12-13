/* شبكة أولاً مع نسخة احتياطية — يعمل الموقع حتى بدون إنترنت */
var C="fp-v2";
self.addEventListener("install",function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","assets/style.css","assets/app.js","assets/data.js","img/logo.png"]).catch(function(){});}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){var r=e.request; if(r.method!=="GET"||new URL(r.url).origin!==location.origin) return;
 e.respondWith(fetch(r.mode==="navigate"?new Request(r,{cache:"no-cache"}):r).then(function(res){ if(res.ok){var cp=res.clone(); caches.open(C).then(function(c){c.put(r,cp);});} return res; }).catch(function(){ return caches.match(r,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html");}); }));});
