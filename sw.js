/* Service worker for Chris's Pool Service.
   IMPORTANT: every time you change the site, bump the version number below
   (v1 -> v2 -> v3). That tells phones to fetch the new files. */
const CACHE = 'chriss-pool-service-v7';

const ASSETS = [
  './',
  'index.html',
  'css/styles.css',
  'js/app.js',
  'manifest.webmanifest',
  'img/logo-v2.png',
  'img/water.jpg',
  'img/icon-192.png',
  'img/icon-512.png',
  'img/apple-touch-icon.png',
];

self.addEventListener('install', function (event) {
  event.waitUntil(caches.open(CACHE).then(function (cache) { return cache.addAll(ASSETS); }));
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  // Leave form posts and other sites (Formspree, Google Fonts) alone
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  // Pages: try the network first so updates show up, fall back to the saved copy offline
  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).catch(function () { return caches.match('index.html'); }));
    return;
  }
  // Everything else: saved copy first, then the network
  event.respondWith(fetch(req).then(function (res) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); return res; }).catch(function () { return caches.match(req); }));
});
