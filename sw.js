/* Service worker: makes the course work offline.
   Online, every request goes to the network first, so a new lesson shows up as soon as it is deployed.
   Offline, the last copy that was fetched is served from the cache.
   Every file the site needs is listed in SHELL. tests/check.mjs fails if a lesson, font or icon is missing here. */
const CACHE = 'foundations-v1';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'lessons/lesson-1.js',
  'lessons/lesson-2.js',
  'lessons/lesson-3.js',
  'lessons/lesson-4.js',
  'lessons/lesson-5.js',
  'lessons/lesson-6.js',
  'lessons/lesson-7.js',
  'lessons/lesson-8.js',
  'lessons/lesson-9.js',
  'fonts/bricolage-grotesque.woff2',
  'fonts/ibm-plex-sans-400.woff2',
  'fonts/ibm-plex-sans-500.woff2',
  'fonts/ibm-plex-sans-600.woff2',
  'fonts/ibm-plex-mono-400.woff2',
  'fonts/ibm-plex-mono-500.woff2',
  'fonts/ibm-plex-mono-600.woff2',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy));
        }
        return response;
      })
      .catch(() => caches.match(request, { ignoreSearch: true }).then(hit => hit || caches.match('index.html')))
  );
});
