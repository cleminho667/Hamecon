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
    var cards = H.app.modules.map(function (m) {
      var dispo = m.status === "disponible" && H.modules[m.id];
      var inner =
        '<span class="module-icon" aria-hidden="true">' + esc(m.icone) + "</span>" +
        '<span class="module-text">' +
          '<span class="module-title">' + esc(m.numero) + ". " + esc(m.titre) + "</span>" +
          '<span class="module-resume">' + esc(m.resume) + "</span>" +
        "</span>" +
        '<span class="module-meta">' + (dispo ? esc(m.duree) : "Bientôt") + "</span>";
      return dispo
        ? '<a class="module-card" href="#/' + esc(m.id) + '">' + inner + "</a>"
        : '<div class="module-card is-disabled" aria-disabled="true">' + inner + "</div>";
    }).join("");

    app.innerHTML =
      '<section class="hero">' +
        "<h1>" + esc(a.titre) + "</h1>" +
        "<p>" + esc(a.intro) + "</p>" +
      "</section>" +
      '<nav class="module-list" aria-label="Modules">' + cards + "</nav>" +
      '<details class="card transparence">' +
        "<summary>🔒 Confidentialité : ce qu'on sait (et ce qu'on ne sait pas)</summary>" +
        "<ul>" + a.transparence.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
        '<p><a href="#/a-propos">Tout savoir sur la confidentialité →</a></p>' +
      "</details>";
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

  window.addEventListener("hashchange", route);
  route();
})();
