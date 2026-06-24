/* گوڵزاری نزاکان — Service Worker (ئۆفڵاینی پتەو، iOS-friendly) */
const VERSION = 'gulzar-v1.0.3';
const CACHE = VERSION;
const SHELL = './index.html';
const CORE = [
  "./",
  "./index.html",
  "./assets/fonts/amiri-arabic-400-normal.woff2",
  "./assets/fonts/amiri-arabic-700-normal.woff2",
  "./assets/fonts/amiri-latin-400-normal.woff2",
  "./assets/fonts/amiri-latin-700-normal.woff2",
  "./assets/fonts/amiri-quran-arabic-400-normal.woff2",
  "./assets/fonts/amiri-quran-latin-400-normal.woff2",
  "./assets/fonts/cinzel-latin-400-normal.woff2",
  "./assets/fonts/cinzel-latin-600-normal.woff2",
  "./assets/fonts/cinzel-latin-700-normal.woff2",
  "./assets/fonts/fonts.css",
  "./assets/fonts/noto-naskh-arabic-arabic-400-normal.woff2",
  "./assets/fonts/noto-naskh-arabic-arabic-600-normal.woff2",
  "./assets/fonts/noto-naskh-arabic-arabic-700-normal.woff2",
  "./assets/fonts/noto-naskh-arabic-latin-400-normal.woff2",
  "./assets/fonts/noto-naskh-arabic-latin-600-normal.woff2",
  "./assets/fonts/noto-naskh-arabic-latin-700-normal.woff2",
  "./assets/fonts/scheherazade-new-arabic-400-normal.woff2",
  "./assets/fonts/scheherazade-new-arabic-700-normal.woff2",
  "./assets/fonts/scheherazade-new-latin-400-normal.woff2",
  "./assets/fonts/scheherazade-new-latin-700-normal.woff2",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/favicon-32.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./css/app.css",
  "./js/app.js",
  "./js/data.js",
  "./js/icons.js",
  "./manifest.json"
];

/* ---- INSTALL: resilient precache (one failure never aborts the rest) ---- */
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(CORE.map(async (url) => {
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (res && (res.ok || res.type === 'opaque')) await cache.put(url, res.clone());
      } catch (_) { /* skip this asset, keep going */ }
    }));
    // guarantee the app shell is cached under a stable key
    try {
      const idx = await fetch(new Request(SHELL, { cache: 'reload' }));
      if (idx && idx.ok) await cache.put(SHELL, idx.clone());
    } catch (_) {}
    await self.skipWaiting();
  })());
});

/* ---- ACTIVATE: drop old caches, take control immediately ---- */
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* ---- FETCH ---- */
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // everything is local

  const isHTML = req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html');

  if (isHTML) {
    // CACHE-FIRST shell: works offline even on first standalone launch (iOS).
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = (await cache.match(SHELL)) || (await cache.match(req)) || (await cache.match('./'));
      // background refresh so updates land next time
      const network = fetch(req).then((res) => {
        if (res && res.ok) cache.put(SHELL, res.clone()).catch(() => {});
        return res;
      }).catch(() => null);
      return cached || (await network) || new Response(
        '<h1 dir="rtl" style="font-family:sans-serif;text-align:center;margin-top:40vh">ئینتەرنێت نییە و قاڵب کاش نەکراوە</h1>',
        { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    })());
    return;
  }

  // CACHE-FIRST for static assets (fonts, css, js, icons, data, manifest)
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    if (cached) return cached;
    try {
      const res = await fetch(req);
      if (res && res.ok) cache.put(req, res.clone()).catch(() => {});
      return res;
    } catch (_) {
      return cached || Response.error();
    }
  })());
});
