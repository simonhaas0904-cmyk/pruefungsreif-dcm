/* Service Worker – macht die App offline nutzbar und installierbar.
   Wird von scripts/build.mjs nach dist/site/sw.js kopiert; Cache-Version und Dateiliste setzt der Build.
   Strategie: Seite (index.html) zuerst aus dem Netz, damit Updates sofort ankommen, sonst aus dem Cache;
   alles andere (Icons, Manifest) zuerst aus dem Cache. */
const CACHE = 'pruefungsreif-__VERSION__';
const ASSETS = __ASSETS__;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('pruefungsreif-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    /* no-cache: beim Browser-Cache nachfragen (304 ist billig), sonst liefert er bis zu 10 Min. eine alte Seite */
    e.respondWith(fetch(req.url, {cache:'no-cache', credentials:'same-origin'})
      .then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put('./', copy)); return res; })
      .catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
