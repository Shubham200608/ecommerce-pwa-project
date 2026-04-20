const CACHE_NAME = "ecommerce-cache-v1";

const urlsToCache = [
  "/ecommerce-pwa-project/",
  "/ecommerce-pwa-project/index.html",
  "/ecommerce-pwa-project/style.css",
  "/ecommerce-pwa-project/app.js",
  "/ecommerce-pwa-project/manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log("Caching files...");
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});