const C='baitia-v4',F=['./','index.html','logo.png','manifest.json','https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js','https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)));
self.onfetch=e=>e.respondWith(caches.open(C).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('baitia-')&&n!=C).map(n=>caches.delete(n)))));
