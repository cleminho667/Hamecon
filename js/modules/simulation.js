/*
 * Moteur du module 3 : page d'atterrissage de la simulation de phishing.
 *   #/simulation?c=<id>  -> page vue après un clic dans le faux mail (clic compté anonymement)
 *   #/simulation         -> explication de l'exercice + aperçus (rien n'est compté)
 *   #/bravo              -> félicitations pour les personnes qui ont signalé le mail
 * Contenu : data/simulation.js. Aucun champ de saisie dans ce module.
 */
(function () {
  var H = window.HAMECON;
  var U = H.util;
  var esc = U.esc;

  function campagne(data, id) {
    for (var i = 0; i < data.campagnes.length; i++) {
      if (data.campagnes[i].id === id) return data.campagnes[i];
    }
    return null;
  }

  // Comptage anonyme : une requête GET sans cookie ni référent, une fois par session et par campagne.
  function compter(data, id) {
    var url = data.compteur && data.compteur.url;
    if (!url || !window.fetch) return;
    var cle = "hamecon-compte-" + id;
    try { if (sessionStorage.getItem(cle)) return; sessionStorage.setItem(cle, "1"); } catch (e) { /* navigation privée */ }
    var sep = url.indexOf("?") === -1 ? "?" : "&";
    fetch(url + sep + "campagne=" + encodeURIComponent(id), {
      method: "GET", mode: "no-cors", credentials: "omit", cache: "no-store",
      referrerPolicy: "no-referrer", keepalive: true
    }).catch(function () { /* le comptage ne doit jamais gêner la page */ });
  }

  function popupHtml(c) {
    var jeu = U.indice(c.jeu);
    var indices = c.indices.slice(0, 3).map(function (i) {
      var info = U.indice(i.type);
      return '<li><span class="tag">' + esc(info.icone) + " " + esc(info.label) + "</span> " + esc(i.texte) + "</li>";
    }).join("");
    return (
      '<div class="modal-backdrop" data-close>' +
        '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">' +
          '<button class="modal-close" data-close aria-label="Fermer">×</button>' +
          '<p class="eyebrow">Exercice de sensibilisation</p>' +
          '<h2 id="modal-title">🎣 Ce mail était un exercice</h2>' +
          '<p class="modal-phrase">' + esc(c.phrase) + "</p>" +
          '<h3 class="small-title">Les indices</h3>' +
          '<ul class="indices">' + indices + "</ul>" +
          '<p class="reflexe"><strong>Le bon réflexe :</strong> ' + esc(c.action) + "</p>" +
          '<div class="stack">' +
            '<a class="btn btn-primary" href="#/repere-le-piege?indice=' + esc(c.jeu) + '">' +
              "S'entraîner sur cet indice (" + esc(jeu.icone) + " " + esc(jeu.label) + ")</a>" +
            '<button class="btn btn-ghost" data-close>Fermer</button>' +
          "</div>" +
        "</div>" +
      "</div>"
    );
  }

  function ouvrirPopup(c) {
    fermerPopup();
    var wrap = document.createElement("div");
    wrap.id = "popup";
    wrap.innerHTML = popupHtml(c);
    document.body.appendChild(wrap);
    document.body.classList.add("has-modal");
    var modal = wrap.querySelector(".modal");
    var precedent = document.activeElement;

    function onKey(e) {
      if (e.key === "Escape") { fermer(); return; }
      if (e.key === "Tab") { // garde le focus dans le pop-up
        var f = modal.querySelectorAll("a, button");
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    function fermer() {
      document.removeEventListener("keydown", onKey);
      fermerPopup();
      if (precedent && precedent.focus) precedent.focus();
    }
    wrap.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-close")) fermer();
    });
    wrap.querySelector("a.btn").addEventListener("click", function () {
      document.removeEventListener("keydown", onKey);
      fermerPopup();
    });
    document.addEventListener("keydown", onKey);
    modal.focus();
  }

  function fermerPopup() {
    var old = document.getElementById("popup");
    if (old) old.parentNode.removeChild(old);
    document.body.classList.remove("has-modal");
  }

  function transparenceHtml(data) {
    return (
      '<section class="card">' +
        '<h2 class="small-title">🔒 Ce qui est compté (et ce qui ne l\'est pas)</h2>' +
        "<ul>" + data.transparence.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      "</section>"
    );
  }

  function simulation(container, params) {
    var data = H.simulation;
    var id = params && params.c;
    H.progress.done("simulation");

    if (id) {
      var c = campagne(data, id) || data.inconnue;
      compter(data, campagne(data, id) ? id : "inconnue");
      container.innerHTML =
        '<section class="card">' +
          '<p class="eyebrow">Module ' + H.app.numero("simulation") + ' · Après la simulation</p>' +
          "<h1>" + esc(data.titre) + "</h1>" +
          "<p>" + esc(data.intro) + "</p>" +
          (c.sujet ? '<p class="muted small">Mail de l\'exercice : « ' + esc(c.sujet) + " »</p>" : "") +
          '<div class="stack">' +
            '<button class="btn btn-primary" data-action="revoir">Revoir les indices</button>' +
            '<a class="btn btn-ghost" href="#/">Découvrir les mini-jeux</a>' +
          "</div>" +
        "</section>" +
        transparenceHtml(data);
      container.querySelector('[data-action="revoir"]').addEventListener("click", function () { ouvrirPopup(c); });
      ouvrirPopup(c);
      return;
    }

    // Sans campagne : explication + aperçus (rien n'est compté)
    var apercus = data.campagnes.map(function (c) {
      return '<button class="btn btn-ghost apercu" data-id="' + esc(c.id) + '">👁️ ' + esc(c.sujet) + "</button>";
    }).join("");
    container.innerHTML =
      '<section class="card">' +
        '<p class="eyebrow">Module ' + H.app.numero("simulation") + ' · 2 min</p>' +
        '<h1><span aria-hidden="true">📨 </span>Après la simulation</h1>' +
        "<p>Pendant l'exercice annoncé par la direction, de faux mails de phishing sont envoyés. " +
        "Si tu cliques, cette page s'ouvre avec un court pop-up qui t'explique les indices. Aucun reproche, et rien à remplir.</p>" +
        "<p>Le meilleur réflexe reste de <strong>signaler</strong> le mail sans cliquer.</p>" +
      "</section>" +
      '<section class="card">' +
        '<h2 class="small-title">Voir un exemple de pop-up</h2>' +
        '<p class="muted small">Ces aperçus ne sont pas comptés.</p>' +
        '<div class="stack">' + apercus + "</div>" +
      "</section>" +
      transparenceHtml(data) +
      '<div class="stack">' + H.progress.nextButton("simulation") + '<a class="btn btn-ghost" href="#/">Retour à l\'accueil</a></div>';
    Array.prototype.forEach.call(container.querySelectorAll(".apercu"), function (b) {
      b.addEventListener("click", function () { ouvrirPopup(campagne(data, b.getAttribute("data-id"))); });
    });
  }

  function bravo(container) {
    var b = H.simulation.bravo;
    container.innerHTML =
      '<section class="card bilan">' +
        '<p class="score" aria-hidden="true">🎉</p>' +
        "<h1>" + esc(b.titre) + "</h1>" +
        b.texte.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        '<p class="muted">' + esc(b.suite) + "</p>" +
        '<div class="stack"><a class="btn btn-primary" href="#/">Voir les mini-jeux</a></div>' +
      "</section>";
  }

  H.modules = H.modules || {};
  H.modules.simulation = simulation;
  H.modules.bravo = bravo;
  H.closePopup = fermerPopup;
})();
