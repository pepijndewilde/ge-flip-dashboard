// Minimale service worker: maakt de pagina installeerbaar. Prijzen komen altijd live van internet.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
