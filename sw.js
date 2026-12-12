// Offline support.
// Strategy: NETWORK FIRST -> always get the newest files when online,
// fall back to the cache only when offline.
const CACHE = "tod-v10";
const FILES = [
  "./", "index.html", "login.html", "style.css", "app.js", "prompts.js", "manifest.json", "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png", "icons/favicon-64.png", "prompts_de.js", "firebase-config.js", "cloud.js", "privacy.html", "i18n.js", "music.js", "themes.css",
  "fonts/bagel-fat-one.woff2", "fonts/nunito-600.woff2", "fonts/nunito-800.woff2", "fonts/nunito-900.woff2",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  // only cache the app's own files; never touch Firebase / Google connections
  if (new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
