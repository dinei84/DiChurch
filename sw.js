const CACHE_NAME = 'dichurch-pwa-cache-v1';
const ASSETS_TO_CACHE = [
  './mobile-app.html',
  './colors_and_type.css',
  './manifest.json',
  './assets/logo.svg',
  './ui_kits/web_app/data.jsx',
  './ui_kits/mobile/ios-frame.jsx',
  './ui_kits/mobile/mobile-components.jsx',
  './ui_kits/mobile/MobileHome.jsx',
  './ui_kits/mobile/MobileSchedules.jsx',
  './ui_kits/mobile/MobileCommunication.jsx',
  './ui_kits/mobile/MobileMembers.jsx',
  './ui_kits/mobile/InteractivePhone.jsx',
  // CDNs
  'https://unpkg.com/react@18.3.1/umd/react.development.js',
  'https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js',
  'https://unpkg.com/@babel/standalone@7.29.0/babel.min.js'
];

// Instalação do Service Worker e caching de recursos
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// Ativação e limpeza de caches antigos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Estratégia de Fetch: Network first com Fallback para cache,
// ou cache first para os recursos estáticos/CDNs já conhecidos.
self.addEventListener('fetch', (event) => {
  const requestUrl = new URL(event.request.url);

  // Se for um asset que listamos no cache estático (incluindo CDNs), tenta cache first
  const isCachedAsset = ASSETS_TO_CACHE.some(asset => {
    if (asset.startsWith('http')) {
      return event.request.url === asset;
    }
    return requestUrl.pathname.endsWith(asset.replace('./', ''));
  });

  if (isCachedAsset) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }
        return fetch(event.request).then((networkResponse) => {
          return caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, networkResponse.clone());
            return networkResponse;
          });
        });
      })
    );
  } else {
    // Para outros recursos (como Google Fonts ou requisições dinâmicas), tenta rede primeiro
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          // Salva no cache dinamicamente se for sucesso
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          return caches.match(event.request);
        })
    );
  }
});
