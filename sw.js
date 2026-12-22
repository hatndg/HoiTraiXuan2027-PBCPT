/**
 * Service Worker — Hội trại Xuân 2027 (THPT Phan Bội Châu - Phan Thiết)
 *
 * Chiến lược cache theo yêu cầu BTC:
 * - API (backend/api.php): KHÔNG cache — luôn lấy mới nhất từ server
 * - HTML & JS:             KHÔNG cache — luôn tải lại mới mỗi lần mở trang
 * - CSS:                   Cache local (pbc-css-v1)
 * - Hình ảnh & Thumbnail:  Cache local (pbc-img-v1, Cache-First)
 */

const CSS_CACHE = 'pbc-css-v2';
const IMG_CACHE = 'pbc-img-v1';
const ACTIVE_CACHES = [CSS_CACHE, IMG_CACHE];

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => !ACTIVE_CACHES.includes(key))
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

function isCssRequest(request, url) {
  return request.destination === 'style' || /\.css(?:\?.*)?$/i.test(url.pathname);
}

function isApiRequest(url) {
  return (
    url.pathname.includes('/backend/api.php') ||
    url.searchParams.has('action') ||
    (url.hostname === 'dplay.ttkt.gt.tc' && !url.pathname.startsWith('/backend/uploads/'))
  );
}

function isHtmlOrJsRequest(request, url) {
  if (request.mode === 'navigate') return true;
  if (request.destination === 'document' || request.destination === 'script') return true;
  return /\.(?:html?|js|mjs)(?:\?.*)?$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (!url.protocol.startsWith('http')) return;

  // 1. API: luôn lấy mới, KHÔNG cache
  if (isApiRequest(url)) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  // 2. HTML & JS: luôn tải lại mới mỗi lần vào, KHÔNG cache
  if (isHtmlOrJsRequest(request, url)) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  // 3. Hình ảnh & thumbnail: Cache-First local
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

  // 4. CSS: Cache local
  if (isCssRequest(request, url)) {
    event.respondWith(
      caches.open(CSS_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response && response.ok) {
          cache.put(request, response.clone());
        }
        return response;
      })
    );
  }
});
