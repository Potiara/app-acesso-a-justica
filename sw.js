const CACHE_NAME = 'acesso-a-justica-v74';
const ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './vendor/leaflet/leaflet.css',
  './vendor/leaflet/leaflet.js',
  './vendor/leaflet/images/marker-icon.png',
  './vendor/leaflet/images/marker-icon-2x.png',
  './vendor/leaflet/images/marker-shadow.png',
  './js/app.js',
  './js/pdf-secure.js',
  './js/fsm-triagem.js',
  './js/data-direitos.js',
  './js/data-defensorias.js',
  './js/data-dpe-interior.js',
  './js/data-mp.js',
  './js/data-ambiental.js',
  './js/data-orgaos-ambientais-brasil.js',
  './data/orgaos-ambientais-brasil.json',
  './js/data-observatorios-dh.js',
  './js/map-service.js',
  './js/social-icons.js',
  './js/ods-icons.js',
  './manifest.webmanifest',
  './assets/favicon-64.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // CONFORMIDADE COM AS POLÍTICAS DOS SERVIDORES VOLUNTÁRIOS DO OPENSTREETMAP (OSMF):
  // 1. NUNCA interceptar, pré-carregar ou fazer scraping/caching artificial no Service Worker
  //    dos tiles (*.tile.openstreetmap.org) ou da API Nominatim (nominatim.openstreetmap.org),
  //    respeitando integralmente os cabeçalhos HTTP Cache-Control / Expires nativos do navegador e dos servidores da OSMF.
  // 2. Também deixa o navegador gerenciar diretamente chamadas às APIs públicas (IBGE e ViaCEP).
  if (
    url.hostname.endsWith('openstreetmap.org') ||
    url.hostname.endsWith('ibge.gov.br') ||
    url.hostname.endsWith('viacep.com.br')
  ) {
    return;
  }

  // Para os arquivos estáticos próprios da aplicação (same-origin), usa Network-First com fallback offline
  if (url.origin === self.location.origin) {
    event.respondWith(
      fetch(event.request)
        .then((networkResp) => {
          const clone = networkResp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return networkResp;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => {
            return (
              cached ||
              (event.request.mode === 'navigate' ? caches.match('./index.html') : undefined)
            );
          })
        )
    );
  }
});
