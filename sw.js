/* I Map Service Worker (vormals LieferRoute): App-Shell + Kartenkacheln offline verfügbar halten.
   Nur statische Dateien/Karten werden gecacht – keine Adress- oder Routing-Anfragen. */
const CACHE = "imap-v9";
const MODEL_CACHE = "imap-models"; // OCR-Modell (~13 MB) überlebt Version-Wechsel
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"];
const TILE_HOSTS = ["tile.openstreetmap.org", "arcgisonline.com"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      for (const url of CORE) {
        try { await cache.add(url); } catch (e) { /* einzeln fehlschlagend tolerieren */ }
      }
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE && k !== MODEL_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  let url;
  try { url = new URL(req.url); } catch (e) { return; }

  if (url.pathname.indexOf("/ocr-models/") > -1) {
    // OCR-Modell: einmal laden, dann dauerhaft aus dem Cache (unveränderlich)
    event.respondWith(
      caches.open(MODEL_CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res && res.status === 200) cache.put(req, res.clone());
        return res;
      })
    );
    return;
  }

  const isTile = TILE_HOSTS.some((h) => url.hostname.endsWith(h));
  if (isTile) {
    // Cache-first für Kartenkacheln (offline), Hintergrund-Aktualisierung
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        const network = fetch(req).then((res) => {
          if (res && (res.status === 200 || res.type === "opaque")) cache.put(req, res.clone());
          return res;
        }).catch(() => hit);
        return hit || network;
      })
    );
    return;
  }

  if (url.origin === self.location.origin) {
    // App-Dateien: erst Netz, dann Cache (Updates kommen sofort an)
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy));
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }))
    );
  }
});
