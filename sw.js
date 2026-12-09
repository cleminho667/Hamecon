/*
 * Service worker : rend l'application utilisable hors connexion.
 * Stratégie « cache puis mise à jour » : la page s'affiche depuis le cache,
 * et la dernière version est téléchargée en arrière-plan pour la visite suivante.
 * Seuls les fichiers du site sont concernés : aucune autre requête n'est
 * interceptée (le compteur anonyme éventuel, sur un autre domaine, n'est jamais mis en cache).
 *
 * Après une modification des contenus, rien à faire : la nouvelle version
 * est récupérée automatiquement. Changer VERSION seulement pour forcer un
 * nettoyage complet du cache.
 */
var VERSION = "hamecon-v1";
var FICHIERS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/style.css",
  "./data/app.js",
  "./data/repere-le-piege.js",
  "./data/que-fais-tu.js",
  "./data/signaler.js",
  "./data/simulation.js",
  "./data/a-propos.js",
  "./js/util.js",
  "./js/app.js",
  "./js/modules/repere-le-piege.js",
  "./js/modules/que-fais-tu.js",
  "./js/modules/signaler.js",
  "./js/modules/simulation.js",
  "./js/modules/a-propos.js",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) { return cache.addAll(FICHIERS); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(VERSION).then(function (cache) {
      return cache.match(req, { ignoreSearch: true }).then(function (enCache) {
        var reseau = fetch(req).then(function (rep) {
          if (rep && rep.ok) cache.put(req, rep.clone());
          return rep;
        }).catch(function () { return enCache; });
        return enCache || reseau;
      });
    })
  );
});
