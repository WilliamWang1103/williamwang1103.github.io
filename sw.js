/* ==========================================================================
   Service Worker —— 让网站可安装到桌面/手机主屏，并支持离线兜底
   - 策略：同源 GET 请求「网络优先，失败回退缓存」，保证在线时内容总是最新；
   - 跨域请求（Supabase、字体、CDN）不拦截，不影响后端登录/留言。
   ========================================================================== */
var CACHE = 'music-site-v5';
var PRECACHE = [
  './home.html',
  './home.css',
  './paper.css',
  './home.js',
  './content.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(PRECACHE);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // 跨域（Supabase/CDN）不拦截

  e.respondWith(
    fetch(e.request).then(function (res) {
      if (res && res.status === 200 && (url.protocol === 'http:' || url.protocol === 'https:')) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(e.request).then(function (m) {
        return m || caches.match('./home.html');
      });
    })
  );
});
