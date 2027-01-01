/* D2027 Service Worker: caches the entire PWA for full offline play.
   Uses a dedicated d2027- cache prefix so it never collides with other apps on github.io.
   Assets are served cache-first, so bump CACHE whenever any file below changes or players keep the old version. */
const CACHE = 'd2027-v5';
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
  'fonts/oxanium-700.woff2',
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

// cache: 'reload' skips the browser's HTTP cache, so a new version never stores stale files.
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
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
  const nav = e.request.mode === 'navigate';
  e.respondWith(caches.open(CACHE).then(async c => {
    const shell = () => c.match(new URL('./', self.registration.scope));
    const hit = await (nav ? shell() : c.match(e.request));
    if (hit) return hit;
    try {
      const res = await fetch(e.request);
      if (!nav && res.ok && res.type === 'basic') e.waitUntil(c.put(e.request, res.clone()));
      return res;
    } catch (_) {
      // Only a page load may fall back to the HTML shell; a script must fail so the game can offer a retry.
      return (nav && await shell()) || Response.error();
    }
  }));
});
