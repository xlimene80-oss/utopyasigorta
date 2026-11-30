/**
 * Ütopya Sigorta PWA Service Worker
 * Versiyon: v1.0.1
 * 
 * ÖNEMLİ KURALLAR:
 * 1. /api/* istekleri ve yönetici paneli ASLA önbelleğe alınmaz (her zaman taze veri).
 * 2. Yeni deploy yapıldığında eski önbellek otomatik temizlenir.
 * 3. Uygulama kabuğu (HTML/JS/CSS/Font/İkonlar) önbelleğe alınarak hızlı açılış sağlanır.
 */

const CACHE_NAME = 'utopya-cache-v1.0.1';

// Başlangıçta önbelleğe alınacak temel statik dosyalar
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon-64x64.png',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
  '/apple-touch-icon.png',
];

// Service Worker Kurulumu
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS).catch((err) => {
        console.warn('[SW] Bazı statik varlıklar önceden önbelleğe alınamadı:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Eski önbelleklerin temizlenmesi (Deploy sonrası)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            console.log('[SW] Eski önbellek temizlendi:', name);
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Ağ İsteklerinin Yönetimi
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // 1. GET dışındaki metodlar (POST, PATCH, DELETE) asla önbelleğe alınmaz
  if (event.request.method !== 'GET') {
    return;
  }

  // 2. /api/* uç noktaları ve yönetici paneli (/admin) ASLA ÖNBELLEĞE ALINMAZ
  if (url.pathname.startsWith('/api/') || url.pathname.includes('/admin')) {
    event.respondWith(fetch(event.request));
    return;
  }

  // 3. Sayfa içi gezinmeler (Navigation - HTML istekleri): Network-First, offline ise önbellek
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return networkResponse;
        })
        .catch(async () => {
          const cachedResponse = await caches.match(event.request);
          if (cachedResponse) return cachedResponse;
          return caches.match('/index.html');
        })
    );
    return;
  }

  // 4. Statik varlıklar (JS, CSS, Font, Görsel): Stale-While-Revalidate
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseClone));
          }
          return networkResponse;
        })
        .catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
