/* Page « À propos / confidentialité ». Contenu : data/a-propos.js */
(function () {
  var H = window.HAMECON;
  var esc = H.util.esc;

  function page(container) {
    var d = H.aPropos;
    var sections = d.sections.map(function (s) {
      return (
        '<section class="card">' +
          '<h2 class="small-title"><span aria-hidden="true">' + esc(s.icone) + " </span>" + esc(s.titre) + "</h2>" +
          (s.paragraphes || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
          (s.liste ? "<ul>" + s.liste.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" : "") +
        "</section>"
      );
    }).join("");
    container.innerHTML =
      '<section class="hero"><h1><span aria-hidden="true">🔒 </span>' + esc(d.titre) + "</h1><p>" + esc(d.intro) + "</p></section>" +
      sections +
      '<div class="stack"><a class="btn btn-ghost" href="#/">Retour à l\'accueil</a></div>';
  }

  H.modules = H.modules || {};
  H.modules["a-propos"] = page;
})();
