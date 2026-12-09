/* Routeur minimal par ancre (#/...) : fonctionne en hébergement statique et en local. */
(function () {
  var H = window.HAMECON;
  var esc = H.util.esc;
  var app = document.getElementById("app");

  // Registre des moteurs de modules : id -> function(container, params)
  H.modules = H.modules || {};

  function parseHash() {
    var raw = location.hash.replace(/^#\/?/, "");
    var parts = raw.split("?");
    var params = {};
    (parts[1] || "").split("&").forEach(function (kv) {
      if (!kv) return;
      var p = kv.split("=");
      params[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || "");
    });
    return { route: parts[0] || "", params: params };
  }

  function renderHome() {
    var a = H.app.accueil;
    var P = H.progress;
    var cards = H.app.modules.map(function (m) {
      var dispo = m.status === "disponible" && H.modules[m.id];
      var fait = dispo && P.isDone(m.id);
      var inner =
        '<span class="module-icon" aria-hidden="true">' + esc(m.icone) + "</span>" +
        '<span class="module-text">' +
          '<span class="module-title">' + esc(m.numero) + ". " + esc(m.titre) + "</span>" +
          '<span class="module-resume">' + esc(m.resume) + "</span>" +
        "</span>" +
        '<span class="module-meta">' +
          (fait ? '<span class="done-badge">✓ Fait</span>' : (dispo ? esc(m.duree) : "Bientôt")) +
        "</span>";
      return dispo
        ? '<a class="module-card' + (fait ? " is-done" : "") + '" href="#/' + esc(m.id) + '">' + inner + "</a>"
        : '<div class="module-card is-disabled" aria-disabled="true">' + inner + "</div>";
    }).join("");

    // Carte du parcours guidé
    var total = P.parcours().length;
    var faits = P.count();
    var suivant = P.next();
    var pct = total ? Math.round((faits / total) * 100) : 0;
    var bouton = !suivant
      ? '<p class="parcours-fini">🎉 Parcours terminé, bravo !</p>'
      : '<a class="btn btn-primary" href="#/' + esc(suivant) + '">' +
          (faits ? "Continuer : " : "Commencer le parcours : ") + esc(H.app.module(suivant).titre) + " →</a>";
    var parcours =
      '<section class="card parcours" aria-labelledby="parcours-titre">' +
        '<h2 id="parcours-titre" class="small-title">🧭 Parcours complet · 20 min max</h2>' +
        "<p>" + esc(a.parcours) + "</p>" +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + faits +
          '" aria-label="Modules du parcours terminés"><span style="width:' + pct + '%"></span></div>' +
        '<p class="muted small">' + faits + " module" + (faits > 1 ? "s" : "") + " terminé" + (faits > 1 ? "s" : "") + " sur " + total + "</p>" +
        bouton +
        (faits ? '<button class="link-btn" data-action="reset">Effacer ma progression</button>' : "") +
      "</section>";

    app.innerHTML =
      '<section class="hero">' +
        "<h1>" + esc(a.titre) + "</h1>" +
        "<p>" + esc(a.intro) + "</p>" +
      "</section>" +
      parcours +
      '<nav class="module-list" aria-label="Modules">' + cards + "</nav>" +
      '<details class="card transparence">' +
        "<summary>🔒 Confidentialité : ce qu'on sait (et ce qu'on ne sait pas)</summary>" +
        "<ul>" + a.transparence.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        '<p><a href="#/a-propos">Tout savoir sur la confidentialité →</a></p>' +
      "</details>";

    var raz = app.querySelector('[data-action="reset"]');
    if (raz) raz.addEventListener("click", function () { P.reset(); renderHome(); app.focus(); });
  }

  function route() {
    var r = parseHash();
    if (H.closePopup) H.closePopup();
    window.scrollTo(0, 0);
    if (r.route && H.modules[r.route]) {
      H.modules[r.route](app, r.params);
    } else {
      renderHome();
    }
    app.focus({ preventScroll: true });
  }

  // Hors connexion : enregistre le service worker (uniquement en http(s), pas en ouvrant le fichier en local).
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () { /* pas grave : l'app marche en ligne */ });
    });
  }

  window.addEventListener("hashchange", route);
  route();
})();
