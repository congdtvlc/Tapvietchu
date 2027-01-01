/* Service worker – Tập Viết. Đổi VERSION mỗi lần phát hành bản mới. */
const VERSION = 'tapviet-v22';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './data/thu-vien.js',
  './fonts/hp4.ttf', './fonts/hp4b.ttf', './fonts/hp5.ttf', './fonts/hp5b.ttf',
  './fonts/Borel-Regular.ttf', './fonts/uni0.ttf', './fonts/uni5.ttf',
  './fonts/ui-latin-400.woff2', './fonts/ui-latin-600.woff2', './fonts/ui-latin-700.woff2', './fonts/ui-vietnamese-400.woff2', './fonts/ui-vietnamese-600.woff2', './fonts/ui-vietnamese-700.woff2',
  './icons/app-192.png',
  './icons/app-512.png',
  './icons/app-maskable-512.png',
  './icons/app-apple.png',
  './icons/app-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, {cache: 'reload'})))));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  // Trang chính: lấy bản mới từ mạng, mất mạng thì dùng bản đã lưu
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        const c = await caches.open(VERSION); c.put('./index.html', res.clone());
        return res;
      } catch {
        return (await caches.match('./index.html')) || (await caches.match('./'));
      }
    })());
    return;
  }
  // Thông tin cài app và biểu tượng: luôn hỏi mạng trước, để đổi icon là nhận ngay
  if (/\.webmanifest$|\/icons\//.test(new URL(req.url).pathname)) {
    e.respondWith((async () => {
      try {
        const res = await fetch(req.url, {cache: 'no-cache'});
        if (res.ok) { const c = await caches.open(VERSION); c.put(req, res.clone()); }
        return res;
      } catch { return (await caches.match(req, {ignoreSearch: true})) || Response.error(); }
    })());
    return;
  }
  // Tài nguyên khác: dùng bản đã lưu, đồng thời cập nhật ngầm
  e.respondWith((async () => {
    const cached = await caches.match(req);
    const net = fetch(req).then(async res => {
      if (res.ok) { const c = await caches.open(VERSION); c.put(req, res.clone()); }
      return res;
    }).catch(() => cached);
    return cached || net;
  })());
});
