// Cache simple pour que l'appli s'ouvre même sans réseau.
// Change le numéro de version à chaque mise à jour.
const CACHE = 'selma-v35';
const FILES = ['./', './index.html', './data.js', './manifest.json', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './derm/dhinf.js', './derm/dtumc.js', './annales/annales.js', './annales/2025.js', './annales/tags.js', './annales/blancs.js', './vendor/html2canvas.min.js', './vendor/jspdf.umd.min.js', './derm/dbrul.js', './derm/dbull.js', './derm/dcica.js', './derm/dexan.js', './derm/dhtum.js', './derm/dimm.js', './derm/dinfl.js', './derm/dlesi.js', './derm/dpeau.js', './derm/dther.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (pour recevoir les mises à jour), cache si hors ligne.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then(res => {
        if (res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
