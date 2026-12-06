/* Service Worker – macht die App offline nutzbar und installierbar.
   Wird von scripts/build.mjs nach dist/site/sw.js kopiert; Cache-Version und Dateiliste setzt der Build.
   Die Zeile mit CACHE muss so bleiben: main.js (checkStaleBuild) liest daraus den Hash der neuesten Fassung.
   Strategie: App-Seite zuerst aus dem Netz, damit Updates sofort ankommen; antwortet das Netz nicht binnen
   NET_TIMEOUT oder mit Fehler (offline, Funkloch, Server-Störung), kommt sie aus dem Cache.
   Alles andere (Icons, Manifest) zuerst aus dem Cache. */
const CACHE = 'pruefungsreif-__VERSION__';
const ASSETS = __ASSETS__;
const VERSION = CACHE.slice('pruefungsreif-'.length);
const NET_TIMEOUT = 3500;

/* Antworten nach Weiterleitung darf Safari für Seitenaufrufe nicht aus dem Service Worker annehmen → neu verpacken */
const plain = res => res.redirected ? res.blob().then(b => new Response(b, { status: res.status, statusText: res.statusText, headers: res.headers })) : res;

self.addEventListener('install', e => {
  /* cache:'no-cache': nicht die bis zu 10 Min. alte Fassung aus dem Browser-Cache übernehmen.
     Die Seite muss genau zu dieser Version gehören (BUILD_ID), sonst Abbruch – der Browser versucht es später erneut. */
  e.waitUntil(caches.has(CACHE).then(existed => caches.open(CACHE).then(c => Promise.all(ASSETS.map(url =>
    fetch(new Request(url, { cache: 'no-cache' })).then(async res => {
      if (!res.ok) throw new Error(url + ': ' + res.status);
      if (url === './' && !(await res.clone().text()).includes(VERSION)) throw new Error('Seite gehört nicht zu ' + VERSION);
      return c.put(url, await plain(res));
    }))))
    /* gescheitert: halb gefüllten neuen Cache wieder entfernen (ein schon vorhandener bleibt) */
    .catch(err => (existed ? Promise.resolve() : caches.delete(CACHE)).then(() => { throw err; })))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('pruefungsreif-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* Nur die App-Seite selbst (Ordner oder index.html); andere Seiten (z. B. der Lizenztext) gehen am Cache vorbei,
   sonst landete ihr Inhalt als Offline-Fassung der App im Cache. */
function isAppPage(url) {
  const root = new URL('./', self.registration.scope).pathname;
  return url.pathname === root || url.pathname === root + 'index.html';
}

function appPage(e) {
  const cached = caches.match('./', { cacheName: CACHE }).then(r => r || caches.match('./'));
  const net = fetch(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
    if (res.ok && res.type === 'basic') {
      const copy = res.clone();
      e.waitUntil(plain(copy).then(r => caches.open(CACHE).then(c => c.put('./', r))).catch(() => {}));
    }
    return res;
  });
  e.waitUntil(net.catch(() => {}));   // Antwort nach dem Zeitlimit trotzdem noch in den Cache legen
  return new Promise(resolve => {
    let done = false;
    const finish = r => { if (!done && r) { done = true; resolve(r); } };
    const fromCache = () => cached.then(c => { finish(c); return c; });
    const timer = setTimeout(fromCache, NET_TIMEOUT);
    net.then(res => {
      clearTimeout(timer);
      /* Server-Fehler (z. B. 404/5xx) nur zeigen, wenn es keine gespeicherte Fassung gibt */
      if (res.ok) finish(res); else fromCache().then(c => finish(c || res));
    }, () => { clearTimeout(timer); fromCache().then(c => finish(c || Response.error())); });
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') { if (isAppPage(url)) e.respondWith(appPage(e)); return; }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
