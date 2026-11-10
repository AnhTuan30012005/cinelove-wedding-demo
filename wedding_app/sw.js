/**
 * SERVICE WORKER - CINELOVE AUTONOMOUS PWA
 * Hỗ trợ khách mời mở thiệp ngay cả khi ở trong sảnh tiệc tầng hầm không có sóng 4G/WiFi
 */

const CACHE_NAME = "cinelove-wedding-v1";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./portal.html",
  "./templates.html",
  "./dashboard.html",
  "./editor.html",
  "./led.html",
  "./love_story.html",
  "./compress.html",
  "./config.js",
  "./manifest.json",
  "./css/style.css",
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
  "./js/rsvp.js"
];

// Cài đặt Service Worker & Caching toàn bộ assets
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[PWA] Đang lưu trữ offline toàn bộ tài nguyên thiệp cưới...");
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// Kích hoạt & Dọn dẹp cache cũ
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log("[PWA] Dọn dẹp cache cũ:", key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Chiến lược Cache-First với Network Fallback
self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(e.request).then((networkResponse) => {
        // Cache lại các request mới nếu là GET request hợp lệ
        if (e.request.method === "GET" && networkResponse.status === 200) {
          const responseClone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, responseClone);
          });
        }
        return networkResponse;
      }).catch(() => {
        // Fallback về trang chủ nếu mất mạng hoàn toàn
        if (e.request.destination === "document") {
          return caches.match("./index.html");
        }
      });
    })
  );
});

