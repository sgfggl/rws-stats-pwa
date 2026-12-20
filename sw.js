const CACHE_NAME = 'rws-stats-pwa-v3.2';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './src/styles.css',
  './src/app.js',
  './src/data/concepts.js',
  './src/data/modulesMeta.js',
  './src/data/chapters_m1_m2.js',
  './src/data/chapters_m3_m4.js',
  './src/data/chapters_m5_m6.js',
  './src/data/chapters_m7_m8.js',
  './src/data/chapters_m9.js',
  './src/data/allChapters.js',
  './src/data/chapterVisuals_1.js',
  './src/data/chapterVisuals_2.js',
  './src/data/chapterVisuals.js',
  './src/data/chartAnatomy.js',
  './src/components/sandboxes.js',
  './src/components/suiteBuilder.js',
  './src/components/searchEngine.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
