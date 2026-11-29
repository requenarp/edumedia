const CACHE_NAME = 'edumedia-v3';

// Instalación inmediata
self.addEventListener('install', (e) => {
    self.skipWaiting();
});

// Activación: limpia todas las cachés anteriores de inmediato
self.addEventListener('activate', (e) => {
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(keys.map((key) => caches.delete(key)));
        }).then(() => self.clients.claim())
    );
});

// Estrategia: siempre busca en la red directamente.
// Si no hay red, intenta buscar en la caché.
self.addEventListener('fetch', (e) => {
    if (e.request.method !== 'GET' || !e.request.url.startsWith('http')) {
        return;
    }
    e.respondWith(
        fetch(e.request).catch(() => caches.match(e.request))
    );
});
