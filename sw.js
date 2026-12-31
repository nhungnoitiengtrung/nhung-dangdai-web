const CACHE_NAME = "nhung-dolphin-v8.21";
const CORE = ["./", "./index.html", "./protect-l1.js", "./manifest.json", "./assets/snoopy-pastel-bg.jpg"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  if (e.request.headers && e.request.headers.has("range")) return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  // Never intercept audio/video files (preserves Range 206 playback & Safari/Chrome streaming)
  if (/\.(mp3|mp4|wav|m4a|ogg|webm)$/i.test(url.pathname)) return;
  if (url.pathname.endsWith(".json") || url.pathname.endsWith(".html") || url.pathname.endsWith(".js") || url.pathname.endsWith(".css")) {
    e.respondWith(
      fetch(e.request)
        .then((res) => {
          if (res && res.status === 200) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
          }
          return res;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request).then((res) => {
      if (res && res.status === 200 && url.origin === self.location.origin) {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(e.request, clone));
      }
      return res;
    }))
  );
});
