const CACHE_NAME = "mobile-commerce-cache-v1";

const ARQUIVOS_CACHE = [
    "index.html",
    "css/style.css",
    "js/app.js",
    "manifest.json"
];

self.addEventListener("install", function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(ARQUIVOS_CACHE);
        })
    );
});

self.addEventListener("fetch", function(event) {
    event.respondWith(
        caches.match(event.request).then(function(resposta) {
            return resposta || fetch(event.request);
        })
    );
});