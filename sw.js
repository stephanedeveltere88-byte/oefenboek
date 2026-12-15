// Oefenboek service worker: alleen nodig om de site als app te kunnen installeren.
// Er wordt bewust niets bewaard (geen cache), zodat de app altijd de nieuwste versie laadt.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
