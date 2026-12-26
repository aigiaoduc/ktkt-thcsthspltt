/* Service worker — ưu tiên bản mới: HTML/JS/CSS luôn hỏi mạng trước,
   ảnh/font dùng bản đã lưu để mở nhanh và xem được khi mất mạng.
   Khi sửa nội dung, tăng số VERSION bên dưới để máy người dùng nhận bản mới. */
var VERSION = "khkt-kon-tum-2027-v1.2.0";
/* Chỉ nạp sẵn phần thiết yếu của trang chủ để đông người mở cùng lúc vẫn nhẹ.
   Ảnh sơ đồ, văn bản, quán xá… tải lười (lazy) khi cuộn/bấm tới rồi mới lưu cache. */
var CORE = [
  "./", "./index.html", "./css/style.css", "./js/data.js", "./js/app.js",
  "./manifest.webmanifest",
  "./assets/fonts/be-vietnam-pro-400.woff2", "./assets/fonts/be-vietnam-pro-600.woff2",
  "./assets/fonts/be-vietnam-pro-700.woff2", "./assets/fonts/be-vietnam-pro-800.woff2",
  "./assets/fonts/be-vietnam-pro-900.woff2",
  "./assets/img/cong-truong.jpg",
  "./assets/img/logo-truong-ly-tu-trong.png",
  "./assets/icons/favicon-64.png", "./assets/icons/apple-touch-icon.png",
  "./assets/icons/icon-192.png"
];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});
self.addEventListener("message", function (e) {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  var isPage = req.mode === "navigate" || /\.(html|js|css|webmanifest)$/.test(new URL(req.url).pathname);
  if (isPage) {
    /* Mạng trước — không bao giờ kẹt bản cũ khi có mạng */
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) { return hit || caches.match("./index.html"); });
      })
    );
  } else {
    /* Ảnh/font: bản đã lưu trước, thiếu thì tải và lưu thêm */
    e.respondWith(
      caches.match(req).then(function (hit) {
        var net = fetch(req).then(function (res) {
          if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); }
          return res;
        }).catch(function () { return hit; });
        return hit || net;
      })
    );
  }
});
