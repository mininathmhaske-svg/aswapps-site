// Keeps the app on the phone so that it opens without internet. Change the number when index.html changes.
const V = 'yadi-25', F = ['./', 'index.html', 'privacy.html', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'fonts/mukta-400.woff2', 'fonts/mukta-600.woff2', 'fonts/mukta-dev-400.woff2', 'fonts/mukta-dev-600.woff2', 'fonts/baloo-600.woff2', 'fonts/baloo-700.woff2', 'fonts/baloo-dev-600.woff2', 'fonts/baloo-dev-700.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('yadi-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return; const own = new URL(e.request.url).origin === location.origin, font = /fonts\.(googleapis|gstatic)\.com$/.test(new URL(e.request.url).hostname); if (!own && !font) return;
  e.respondWith((own ? fetch(e.request.url, { cache: 'no-cache' }) : fetch(e.request)).then(r => { if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (own ? caches.match('index.html') : Response.error()))));
});
