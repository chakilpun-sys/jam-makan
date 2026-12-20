// Cache berversi: worker lama tetap aktif sampai seluruh aset versi baru siap.
const C = 'jam-makan-v11';
const FILES = ['fredoka.woff2', 'angka-400.woff2', 'angka-700.woff2', './', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png', './audio/book-flip.wav', './audio/book-place.wav', './audio/bell-ding.wav', './audio/glass-clink.wav', './audio/punch-soft.wav', './audio/door-close-1.wav', './audio/door-creak.wav', './audio/cloth-1.wav', './audio/cloth-2.wav'];
const fresh = u => fetch(u, { cache: 'no-cache' });

self.addEventListener('install', e => e.waitUntil(
  caches.open(C)
    .then(cache => Promise.all(FILES.map(async f => {
      const r = await fresh(f);
      if (!r.ok) throw new Error('Gagal menyimpan aset: ' + f);
      await cache.put(f, r);
    })))
    .then(() => self.skipWaiting())
    .catch(err => caches.delete(C).then(() => { throw err; }))
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('jam-makan') && k !== C).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const net = caches.open(C).then(cache => fresh(e.request).then(r => {
    if (r.ok) cache.put(e.request, r.clone());
    return r;
  }));
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || net));
  e.waitUntil(net.catch(() => {}));
});