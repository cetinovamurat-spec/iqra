/* Iqra' : le site hors connexion (hors claude.ai, où il ne tourne pas).
   V : une version, c'est un jeu complet de fichiers, pris d'un bloc à l'installation et servi tel quel jusqu'à la version suivante ;
       un ancien fichier ne se mélange donc jamais à un nouveau. Changer V à chaque mise en ligne.
   Q : les sourates téléchargées, gardées d'une version à l'autre. */
const V = 'iqra-v6-0', Q = 'iqra-coran-1';
const CORE = ['./', 'index.html', 'styles.css', 'app.js', 'adhan.min.js', 'content.json', 'cities.json', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'fonts/bricolage-grotesque-latin.woff2', 'fonts/bricolage-grotesque-latin-ext.woff2', 'fonts/bricolage-cond-latin.woff2', 'fonts/bricolage-cond-latin-ext.woff2',
  'fonts/noto-naskh-arabic.woff2', 'fonts/rakkas-arabic.woff2'];
const coran = u => new URL(u).pathname.includes('/quran/');

self.addEventListener('install', e => {
  // cache:'reload' : on passe par le réseau, jamais par une copie gardée par le navigateur
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const q = await caches.open(Q);
    for (const k of await caches.keys()) {
      if (k === V || k === Q) continue;
      const c = await caches.open(k);
      for (const r of await c.keys()) if (coran(r.url) && !(await q.match(r))) await q.put(r, await c.match(r));
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return; // récitations et carte : jamais gardées
  const accueil = r.mode === 'navigate' && /\/(index\.html)?$/.test(u.pathname);
  e.respondWith((async () => {
    const hit = await caches.match(accueil ? new URL('./', self.registration.scope).href : r, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(r);
    if (res.ok && res.status === 200) { const c = await caches.open(coran(r.url) ? Q : V); await c.put(r, res.clone()); }
    return res;
  })());
});
