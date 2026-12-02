/**
 * Ütopya Sigorta PWA Service Worker
 *
 * Build sırasında Vite eklentisi tarafından CACHE_VERSION ve BUILD_ASSETS
 * otomatik olarak güncel hash'li dosyalarla doldurulur.
 *
 * Kurallar:
 * 1. /api/* ve /admin istekleri ASLA önbelleğe alınmaz (NetworkOnly).
 * 2. Yalnızca aynı origin (self.location.origin) GET istekleri yönetilir.
 * 3. Sayfa gezintileri (navigate): Network-First, çevrimdışıysa index.html veya offline.html.
 * 4. Hash'li /assets/* dosyaları: Cache-First (immutable); diğer statikler Stale-While-Revalidate.
 * 5. SKIP_WAITING mesajı ile kullanıcı onayında anında yeni sürüme geçiş desteklenir.
 */

const CACHE_NAME = 'utopya-pwa-dev'; /* __PWA_CACHE_NAME__ */

const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/offline.html',
  '/manifest.webmanifest',
  '/favicon-64x64.png',
  '/favicon.svg',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/maskable-icon-512x512.png',
  '/apple-touch-icon.png',
];

const BUILD_ASSETS = []; /* __PWA_BUILD_ASSETS__ */

self.addEventListener('install', (event) => {
  const allToCache = Array.from(new Set([...PRECACHE_ASSETS, ...BUILD_ASSETS]));
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(
        allToCache.map((url) =>
          cache.add(new Request(url, { cache: 'reload' })).catch((err) => {
            console.warn('[SW] Önbellek atlandı:', url, err);
          })
        )
      )
    )
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames.map((name) => {
            if (name !== CACHE_NAME) {
              return caches.delete(name);
            }
            return Promise.resolve();
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Harici domain isteklerine müdahale etme
  if (url.origin !== self.location.origin) return;

  // API ve Yönetici Paneli her zaman ağdan taze gelir
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin')) {
    event.respondWith(fetch(request));
    return;
  }

  // Sayfa gezintileri (SPA): Network-First -> cache('/index.html') -> cache('/offline.html')
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedIndex = await caches.match('/index.html');
          if (cachedIndex) return cachedIndex;
          const cachedOffline = await caches.match('/offline.html');
          if (cachedOffline) return cachedOffline;
          return new Response('Çevrimdışı', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
        })
    );
    return;
  }

  // Vite hash'li immutable varlıklar (/assets/*) ve yerel fontlar: Cache-First
  if (url.pathname.startsWith('/assets/') || url.pathname.startsWith('/fonts/')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // Diğer yerel statik varlıklar (ikonlar, görseller, manifest): Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
