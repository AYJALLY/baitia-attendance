const C='baitia-v12',F=['./','index.html','logo.png','manifest.json','https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js','https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()));
self.onfetch=e=>{if(e.request.method!='GET')return;e.respondWith(caches.open(C).then(async c=>{const old=await c.match(e.request,{ignoreSearch:true});
const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
if(!old)return net;return Promise.race([net.then(r=>r.ok?r:old),new Promise(ok=>setTimeout(()=>ok(old),3000))]).catch(()=>old)}))};
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('baitia-')&&n!=C).map(n=>caches.delete(n)))));
