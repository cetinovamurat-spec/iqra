/* Iqra' : fonctionnement hors-ligne de la version installable (hors claude.ai) */
const V = 'iqra-v5-10';
const CORE = ['./', 'index.html', 'styles.css', 'content.json', 'cities.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'fonts/bricolage-grotesque-latin.woff2', 'fonts/bricolage-cond-latin.woff2', 'fonts/noto-naskh-arabic.woff2', 'fonts/rakkas-arabic.woff2'];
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
