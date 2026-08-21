// 每次修改 index.html 後，請把這裡的 v1 改成 v2, v3... 以此類推
const CACHE_NAME = 'c2-vocabulary-shell-v1';

const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/c2-masterclass-192.png',
  './icons/c2-masterclass-512.png'
];

// 安裝時強制更新
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// 清除舊版本的快取
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(key => key.startsWith('c2-vocabulary-') && key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
