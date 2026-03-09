const CACHE_NAME = 'echo-v1';
const ASSETS = [
    './',
    './index.html',
    './assets/css/style.css',
    './assets/js/script.js',
    './assets/images/logo.png',
    './assets/images/background.jpg',
    './assets/images/Phone.jpg',
    './assets/images/Messages.jpg',
    './assets/images/Mail.jpg',
    './assets/images/Music.jpg',
    './assets/images/Services.jpg',
    './assets/images/Settings.jpg'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('fetch', (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => response || fetch(event.request))
    );
});