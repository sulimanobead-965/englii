// englii service worker: works offline, always prefers the newest version online.
const CACHE = 'englii-v17';
const SHELL = ['/', '/index.html', '/style.css', '/content.js', '/art.js', '/app.js', '/banner.jpg', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/favicon-32.png', '/cat-success.png', '/cat-finance.png', '/cat-cultures.png', '/cat-coffee.png','/cat-news.png','/cat-ai.png','/home-banner.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== self.location.origin && !isFont) return;
  if (url.pathname.startsWith('/api/')) return;
  // Network first, fall back to the saved copy when offline.
  e.respondWith(
    fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('/') : undefined)))
  );
});
