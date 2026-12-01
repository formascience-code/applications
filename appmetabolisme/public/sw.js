/* Service worker : rend l'appli utilisable hors ligne une fois installée.
   Tous les fichiers : réseau d'abord (les mises à jour arrivent tout de suite),
   cache en secours hors ligne.
   Incrémenter VERSION à chaque changement des fichiers listés dans SHELL. */
var VERSION = "v19";
var CACHE = "metabo-" + VERSION;
var SHELL = [
  "/",
  "/manifest.webmanifest",
  "/js/voies.js",
  "/js/annales.js",
  "/img/logo-formascience.png",
  "/icons/icon.svg",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/apple-touch-icon.png",
  "/favicon.ico"
];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k != CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method != "GET" || new URL(req.url).origin != location.origin) return;
  /* réseau d'abord pour tout (les mises à jour arrivent immédiatement), cache seulement hors ligne */
  e.respondWith(
    fetch(req).then(function (res) {
      if (res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req.mode == "navigate" ? "/" : req, copy); }); }
      return res;
    }).catch(function () { return caches.match(req.mode == "navigate" ? "/" : req); })
  );
});
