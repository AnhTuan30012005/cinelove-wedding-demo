/**
 * SERVICE WORKER - CINELOVE AUTONOMOUS PWA (Network-First + Offline Cache Fallback)
 */

const CACHE_NAME = "cinelove-wedding-v5";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./portal.html",
  "./templates.html",
  "./dashboard.html",
  "./editor.html",
  "./led.html",
  "./compress.html",
  "./tv_backdrop.html",
  "./love_story.html",
  "./config.js",
  "./manifest.json",
  "./css/style.css",
  "./css/cinelove_core.css",
  "./css/animations.css",
  "./assets/fonts/font.css",
  "./assets/fonts/SNPro-Regular-vi.woff2",
  "./assets/fonts/SNPro-SemiBold-vi.woff2",
  "./assets/fonts/SNPro-Bold-vi.woff2",
  "./assets/fonts/SNPro-Medium-vi.woff2",
  "./assets/images/wax-seal.webp",
  "./assets/images/audio-disc.png",
  "./assets/images/icon-ring.png",
  "./assets/images/icon-cheers.png",
  "./assets/images/crop-shape.png",
  "./assets/images/hero.webp",
  "./assets/images/groom-bride.jpg",
  "./assets/music/wedding-song.mp3",
  "./js/app.js",
  "./js/audio.js",
  "./js/envelope.js",
  "./js/countdown.js",
  "./js/rsvp.js",
  "./js/confetti.js",
  "./js/client_demo_bridge.js"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE).catch(() => {});
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) {
            return caches.delete(k);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Chiến lược Network-First: Luôn ưu tiên bản mới nhất khi có mạng, tự động fallback Cache khi offline
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || !e.request.url.startsWith("http")) return;

  e.respondWith(
    fetch(e.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, clone);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        return caches.match(e.request).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (e.request.destination === "document") {
            return caches.match("./index.html");
          }
        });
      })
  );
});
