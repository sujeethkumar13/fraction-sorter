const CACHE_NAME = 'fraction-sorter-v1';
const assetsToCache = [
  '/',
  '/index.html',
  '/pages/fraction_practice_game.html',
  '/css/main.css',
  '/public/dhws-data-injector.js',
  '/public/favicon.ico',
  '/public/icon-192.png',
  '/public/icon-512.png',
  // Add all your font files here
  '/fonts/Nunito-SemiBold.woff2',
  '/fonts/Nunito-Bold.woff2',
  '/fonts/Inter-Regular.woff2',
  '/fonts/Inter-Medium.woff2',
  '/fonts/SourceSansPro-Regular.woff2',
  '/fonts/JetBrainsMono-Medium.woff2'
];

// Install event: cache all the essential files
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Opened cache');
        return cache.addAll(assetsToCache);
      })
  );
});

// Fetch event: serve from cache, fall back to network
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response from cache
        if (response) {
          return response;
        }
        // Not in cache - fetch from network
        return fetch(event.request);
      })
  );
});