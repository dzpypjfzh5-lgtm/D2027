/* D2027 Service Worker: caches the entire PWA for full offline play.
   Uses a dedicated d2027- cache prefix so it never collides with other apps on github.io. */
const CACHE = 'd2027-v3';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'social.png',
  'css/style.css',
  'fonts/pirata-one.woff2',
  'fonts/zilla-slab-700.woff2',
  'fonts/libre-franklin.woff2',
  'js/icons.js',
  'js/core.js',
  'js/games/wordle.js',
  'js/games/bonds.js',
  'js/games/crossword.js',
  'js/games/strands.js',
  'js/games/boxofdoom.js',
  'js/games/umactually.js',
  'js/games/quotes.js',
  'data/seasons.js',
  'data/index.js',
  'data/wordle.js',
  'data/connections.js',
  'data/mini.js',
  'data/dome.js',
  'data/strands.js',
  'data/boxofdoom.js',
  'data/umactually.js',
  'data/quotes.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('d2027-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  const req = e.request.mode === 'navigate' ? new Request(new URL('./', self.registration.scope)) : e.request;
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && res.type === 'basic') {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy));
      }
      return res;
    }).catch(() => caches.match(new URL('./', self.registration.scope))))
  );
});
