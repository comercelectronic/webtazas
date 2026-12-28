// Permet jugar sense connexió. Amb connexió, sempre es fa servir la versió nova.
const CAU = 'todos-a-bordo-1';
const FITXERS = ['./', 'estil.css', 'joc.js', 'escena.js', 'logica.js', 'diccionari.js', 'so.js', 'vendor/three.module.min.js', 'vendor/grandstander.woff2', 'icona-192.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CAU).then((c) => c.addAll(FITXERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith('todos-a-bordo-') && n !== CAU).map((n) => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CAU).then((k) => k.put(e.request, c))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
