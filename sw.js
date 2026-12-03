// Offline support: keeps a copy of the app on the device so it opens without Wi-Fi.
// When you change index.html, bump VERSION so devices pick up the new copy.
const VERSION = 'restock-v2';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
  'fonts/martel-latin-700-normal.woff2',
  'fonts/martel-latin-800-normal.woff2',
  'fonts/assistant-latin-400-normal.woff2',
  'fonts/assistant-latin-500-normal.woff2',
  'fonts/assistant-latin-600-normal.woff2',
  'fonts/assistant-latin-700-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Pages: try the network first so updates show up, fall back to the saved copy offline.
// Everything else (fonts, icons): use the saved copy first.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return r; })
        .catch(() => caches.match('index.html'))
    );
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
