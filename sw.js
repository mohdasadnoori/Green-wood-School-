const CACHE_NAME = 'gws-phase1-v1';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/director.html',
  '/principal.html',
  '/teacher.html',
  '/student.html',
  '/manifest.webmanifest',
  '/assets/school-logo.png',
  '/assets/icon-192.png',
  '/assets/icon-512.png',
  '/src/css/style.css',
  '/src/css/components.css',
  '/src/css/responsive.css',
  '/src/js/config.js',
  '/src/js/supabase.js',
  '/src/js/permissions.js',
  '/src/js/auth.js',
  '/src/js/router.js',
  '/src/js/common.js',
  '/src/js/director.js',
  '/src/js/principal.js',
  '/src/js/teacher.js',
  '/src/js/student.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(event.request);
        if (cached) return cached;
        if (event.request.mode === 'navigate') {
          return new Response(
            `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Offline — Green Wood School</title><style>body{font-family:system-ui,sans-serif;background:#F7FAF8;color:#1D2B23;display:grid;place-items:center;min-height:100vh;margin:0;padding:20px}.box{max-width:420px;background:#fff;border:1px solid #E4ECE6;border-radius:16px;padding:24px;text-align:center}h1{color:#105C36;font-size:1.25rem;margin:0 0 8px}p{color:#718078;margin:0 0 16px}button{background:#16834A;color:#fff;border:0;padding:10px 16px;border-radius:10px;font-weight:600}</style></head><body><div class="box"><h1>You are offline</h1><p>Green Wood School records require an active internet connection. Attendance, fee recording, and result publishing cannot be saved offline.</p><button onclick="location.reload()">Retry</button></div></body></html>`,
            { headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        }
        return new Response('', { status: 503, statusText: 'Offline' });
      })
  );
});
