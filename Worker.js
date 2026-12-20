self.addEventListener('install', e => {
  e.waitUntil(caches.open('imi-v1').then(c => c.addAll(['/IMI-group-websites/'])));
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});