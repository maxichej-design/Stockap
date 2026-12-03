// Service worker del Planificador Motherson — cache-first simple para poder abrir sin conexión
// una vez instalado. No hace nada con datos (esos viven en localStorage, no acá).
const CACHE = "planificador-motherson-v1";
// No se precachea la página principal por nombre (el nombre del archivo publicado puede variar) —
// el manejador "fetch" de abajo la cachea igual, dinámicamente, en la primera visita.
const CORE = ["./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (ev) => {
  ev.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(CORE)).catch(()=>{})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (ev) => {
  if (ev.request.method !== "GET") return;
  ev.respondWith(
    caches.match(ev.request).then((cached) => {
      const network = fetch(ev.request)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(ev.request, copy)).catch(()=>{});
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
