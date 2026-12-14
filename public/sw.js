/* Iqra' : fonctionnement hors-ligne de la version installable (hors claude.ai) */
const V = 'iqra-v4-2';
const CORE = ['./', 'index.html', 'content.json', 'cities.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'fonts/rakkas-latin.woff2', 'fonts/amiri-latin-400.woff2', 'fonts/amiri-arabic-400.woff2', 'fonts/amiri-quran.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (new URL(r.url).origin !== self.location.origin) return; // récitations et carte : jamais mises en cache
  e.respondWith(caches.open(V).then(async c => {
    const hit = await c.match(r);
    const net = fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone());
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
