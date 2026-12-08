const CACHE_NAME = 'weather-pwa-v1';


const ASSETS_TO_CACHE = [
    '/',
    '/about',
    '/style.css',
    '/app.js',
    '/manifest.json',
    '/icons/icon-192.png',
    '/icons/icon-512.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('[SW] Кеширование статики');
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
});

                                                //удаляем старые версии кеша, если мы обновили CACHE_NAME
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
            );
        })
    );
});

                                                             //перехватываем все запросы страницы
self.addEventListener('fetch', (event) => {
    event.respondWith(
                                                 //(сначала ищем в кеше, если нет — идем в сеть)
        caches.match(event.request).then((cachedResponse) => {
            if (cachedResponse) {
                return cachedResponse;
            }
            return fetch(event.request);
        })
    );
});