// Offline: cache berversi agar aplikasi terpasang mengambil versi terbaru.
const C = 'jam-makan-v2.2-cache3';
const PREFIX = 'jam-makan';
const FILES = ['fredoka.woff2', 'angka-400.woff2', 'angka-700.woff2', './', 'index.html', 'manifest.json', 'icon-180.png', 'icon-512.png'];
const fresh = u => fetch(u, { cache: 'no-cache' });

self.addEventListener('install', e => e.waitUntil(
  caches.open(C)
    .then(c => Promise.all(FILES.map(f => fresh(f).then(r => {
      if (!r.ok) throw new Error(f);
      return c.put(f, r);
    }))))
    .then(() => self.skipWaiting())
));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys
      .filter(k => k.startsWith(PREFIX) && k !== C)
      .map(k => caches.delete(k))))
    .then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const net = caches.open(C).then(c => fresh(e.request.url).then(r => {
    if (r.ok) c.put(e.request, r.clone());
    return r;
  }));
  e.respondWith(caches.open(C).then(c =>
    c.match(e.request, { ignoreSearch: true }).then(hit => hit || net)
  ));
  e.waitUntil(net.catch(() => {}));
});
