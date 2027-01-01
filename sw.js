// Network first so updates show straight away; falls back to the saved copy when offline.
// Only the app's own files are cached, never sync requests to GitHub.
const CACHE = 'study-desk-v5';
const CORE = ['./', './index.html', './app.js', './theme.js', './fonts.css', './fonts/manrope-latin.woff2', './fonts/manrope-latin-ext.woff2', './fonts/sora-latin.woff2', './fonts/sora-latin-ext.woff2', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const ours = url.origin === self.location.origin;
  if (e.request.method !== 'GET' || !ours) return;
  e.respondWith(
    // no-cache: always ask GitHub whether there's a newer copy instead of reusing a saved one for 10 minutes
    fetch(new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' })).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
