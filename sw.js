/**
 * Service Worker — Hội trại Xuân 2027 (THPT Phan Bội Châu - Phan Thiết)
 *
 * Chiến lược cache theo yêu cầu BTC:
 * - Hình ảnh & Thumbnail:  CACHE local (pbc-img-v1, Cache-First)
 * - MỌI THỨ KHÁC (HTML, CSS, JS, PDF, API): KHÔNG cache — luôn tải mới từ cloud
 */

const IMG_CACHE = 'pbc-img-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== IMG_CACHE)
          .map((key) => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

function isImageRequest(request, url) {
  if (request.destination === 'image') return true;
  if (/\.(?:png|jpe?g|webp|gif|svg|ico|avif)(?:\?.*)?$/i.test(url.pathname)) return true;
  if (url.hostname === 'dplay.ttkt.gt.tc' && url.pathname.startsWith('/backend/uploads/')) return true;
  return false;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (!url.protocol.startsWith('http')) return;

  // CHỈ cache duy nhất hình ảnh & thumbnail
  if (isImageRequest(request, url)) {
    event.respondWith(
      caches.open(IMG_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        try {
          const response = await fetch(request);
          if (response && (response.ok || response.type === 'opaque')) {
            cache.put(request, response.clone());
          }
          return response;
        } catch (err) {
          return cached || Response.error();
        }
      })
    );
    return;
  }

  // Tất cả tài nguyên khác (HTML, CSS, JS, PDF, API): luôn load mới từ cloud
  event.respondWith(fetch(request, { cache: 'no-store' }));
});
