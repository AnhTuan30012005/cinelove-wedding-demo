/**
 * SERVICE WORKER - CINELOVE AUTONOMOUS PWA
 * Hỗ trợ khách mời mở thiệp ngay cả khi ở trong sảnh tiệc tầng hầm không có sóng 4G/WiFi
 */

const CACHE_NAME = "cinelove-wedding-v2";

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
  "./tv_backdrop.html",
  "./crush.html",
  "./birthday.html",
  "./apology.html",
  "./dreams.html",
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
  "./js/rsvp.js",
  "./js/confetti.js"
];

// Cài đặt Service Worker và lưu bộ nhớ đệm Cache
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log("[PWA] Đang lưu trữ toàn bộ tài nguyên ngoại tuyến...");
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// Xóa bỏ các phiên bản Cache cũ khi nâng cấp
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((k) => {
          if (k !== CACHE_NAME) {
            console.log("[PWA] Đang dọn dẹp bộ nhớ đệm phiên bản cũ:", k);
            return caches.delete(k);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Chiến lược Cache-First: Ưu tiên nạp từ Cache để tải siêu tốc, nếu không có mới gọi mạng
self.addEventListener("fetch", (e) => {
  // Chỉ can thiệp các request GET http/https
  if (e.request.method !== "GET" || !e.request.url.startsWith("http")) return;

  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(e.request).then((networkResponse) => {
        // Tự động lưu bản sao mới vào cache nếu hợp lệ
        if (networkResponse && networkResponse.status === 200) {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(e.request, clone);
          });
        }
        return networkResponse;
      }).catch(() => {
        // Fallback khi offline hoàn toàn và không có trong cache
        if (e.request.destination === "document") {
          return caches.match("./index.html");
        }
      });
    })
  );
});
