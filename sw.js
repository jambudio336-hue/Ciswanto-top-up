const CACHE_NAME = "ciswanto-topup-v2";
const CORE_ASSETS = ["./","./index.html","./manifest.webmanifest","./assets/logo-ciswanto.png","./assets/sampul-ciswanto.png","./assets/ceo-ciswanto.png","./assets/foto-profil-ciswanto.jpg","./assets/video-ciswanto.mp4"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_ASSETS).catch(() => {})));
  self.skipWaiting();
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if (response.ok) { const copy=response.clone(); caches.open(CACHE_NAME).then(cache=>cache.put(request,copy)); }
    return response;
  }).catch(() => caches.match("./index.html"))));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({type:"window",includeUncontrolled:true}).then(clients => {
    for (const client of clients) if ("focus" in client) return client.focus();
    if (self.clients.openWindow) return self.clients.openWindow("./");
  }));
});
