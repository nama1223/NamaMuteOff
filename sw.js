// バージョンを上げると古いキャッシュが破棄される
const VERSION = 'v1';
const CACHE_NAME = `namamuteoff-cache-${VERSION}`;

const urlsToCache = [
  './index.html',
  './manifest.json',
  './NamaMuteOffLogo192.png',
  './NamaMuteOffLogo512.png',
  './Namatofu256.png',
];

self.addEventListener('install', (event) => {
  // アイコン等のバイナリが未配置でもSW自体は有効化できるよう、
  // 1件ずつキャッシュし、失敗したものは実行時キャッシュに任せる。
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(urlsToCache.map((url) => cache.add(url).catch(() => {})))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// ネットワークファースト＋HTTPキャッシュバイパス。
// オンライン時は常に最新を取得するため `cache: 'no-cache'`（条件付きGETで検証）を使用。
self.addEventListener('fetch', (event) => {
  if (!event.request.url.startsWith('http')) return;
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
