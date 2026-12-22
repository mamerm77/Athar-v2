// ATHAR v4 Service Worker — Hybrid caching:
// - Precaches app shell on install for reliable offline first load
// - Cache-first for heavy immutable Mushaf/Tafsir chunks (instant page turns)
// - Network-first for HTML/CSS/app JS (updates appear immediately)
// - Bounds runtime cache size (FIFO eviction)
// - Never wipes athar-qul-*, athar-audio-*, athar-mushaf-*, or athar-*-download caches
const CACHE_NAME = 'athar-v4-shell-v19';
const RUNTIME_CACHE = 'athar-v4-runtime-v19';
const MAX_RUNTIME_ENTRIES = 200;
const PRESERVED_PREFIXES = ['athar-qul-', 'athar-audio-', 'athar-mushaf-'];

const SHELL_ASSETS = [
  './',
  './index.html',
  './boot.js',
  './sw-register.js',
  './manifest.webmanifest',
  './v2.css',
  './fonts-local.css',
  './art/art.js',
  './art/dusk01.webp',
  './art/dusk02.webp',
  './art/dusk03.webp',
  './art/dusk04.webp',
  './art/dusk05.webp',
  './art/dusk06.webp',
  './art/dusk07.webp',
  './art/dusk08.webp',
  './art/m01.webp',
  './art/m02.webp',
  './art/m03.webp',
  './art/m04.webp',
  './art/m05.webp',
  './art/m06.webp',
  './art/m07.webp',
  './art/m08.webp',
  './art/m09.webp',
  './art/m10.webp',
  './art/m11.webp',
  './art/m12.webp',
  './art/m13.webp',
  './art/m14.webp',
  './art/m15.webp',
  './art/m16.webp',
  './art/m17.webp',
  './art/m18.webp',
  './art/m19.webp',
  './art/m20.webp',
  './art/m21.webp',
  './art/m22.webp',
  './art/m23.webp',
  './art/m24.webp',
  './art/m25.webp',
  './art/m26.webp',
  './art/m27.webp',
  './art/m28.webp',
  './art/m29.webp',
  './art/m30.webp',
  './art/m31.webp',
  './art/m32.webp',
  './art/m33.webp',
  './art/m34.webp',
  './art/m35.webp',
  './art/mosque-starry.webp',
  './art/mosque-city-night.webp',
  './art/mosque-silhouette.webp',
  './art/ramadan-moon.webp',
  './lang-v2.js',
  './themes.js',
  './themes-noor.js',
  './themes-x.js',
  './share-scheduler.js',
  './app.js',
  './adhan.esm.min.js',
  './skies-layer.js',
  './icons/icon-192.png',
  './icons/icon-180.png',
];

function isPreservedCache(key) {
  return (
    key === CACHE_NAME ||
    key === RUNTIME_CACHE ||
    PRESERVED_PREFIXES.some((p) => key.startsWith(p)) ||
    (key.startsWith('athar-') && key.includes('-download'))
  );
}

function isImmutableAsset(pathname) {
  return (
    pathname.includes('/mushaf/') ||
    pathname.includes('/mushaf-warsh/') ||
    pathname.includes('/packs/hafs-printed/') ||
    pathname.includes('/icons/') ||
    pathname.includes('/fonts/') ||
    (pathname.includes('/art/') && pathname.endsWith('.webp')) ||
    /\/tafsir-.*\.js$/.test(pathname) ||
    /\/quran-data\.js$/.test(pathname) ||
    /\/hisn-data\.js$/.test(pathname)
  );
}

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  const toDelete = keys.slice(0, keys.length - maxEntries);
  await Promise.all(toDelete.map((req) => cache.delete(req)));
}

async function putRuntime(request, response) {
  const cache = await caches.open(RUNTIME_CACHE);
  await cache.put(request, response);
  await trimCache(RUNTIME_CACHE, MAX_RUNTIME_ENTRIES);
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.allSettled(SHELL_ASSETS.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => !isPreservedCache(k))
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (isImmutableAsset(url.pathname)) {
    // Cache-first for heavy Mushaf SVG chunks, fonts, icons & Tafsir
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              putRuntime(event.request, copy);
            }
            return response;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    );
    return;
  }

  // Network-first for app code/HTML
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          putRuntime(event.request, copy);
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') return caches.match('./index.html');
          return new Response('', { status: 503, statusText: 'Offline' });
        })
      )
  );
});
