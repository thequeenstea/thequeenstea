// Siempre trae la versión nueva si hay internet (si no cambió, no la vuelve a bajar entera); si no hay internet, usa la guardada.
const C = "qt-studio";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.endsWith("version.json")) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(u.origin + u.pathname, cp)); return r; }).catch(() => caches.match(u.origin + u.pathname)));
});
