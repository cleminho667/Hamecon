/*
 * Moteur du module 1 « Repère le piège ».
 * Le contenu est dans data/repere-le-piege.js : pas besoin de toucher ce fichier
 * pour ajouter ou modifier des messages.
 *
 * Paramètre optionnel : #/repere-le-piege?indice=lien
 *   -> ne propose que les messages qui travaillent ce type d'indice
 *      (utilisé par le pop-up de la simulation de phishing).
 *
 * À chaque partie, les messages sont tirés au hasard (voir "tirage" dans les données).
 */
(function () {
  var H = window.HAMECON;
  var U = H.util;
  var esc = U.esc;

  function vars(data) {
    return { entreprise: data.entreprise.nom, domaine: data.entreprise.domaine, marque: data.entreprise.marque };
  }

  function selectMessages(data, params) {
    var all = data.messages;
    var focus = params && params.indice;
    var t = data.tirage || {};
    var total = (t.pieges || 0) + (t.fiables || 0) || all.length;
    if (focus) {
      var subset = all.filter(function (m) {
        return m.indices.some(function (i) { return i.type === focus; });
      });
      if (subset.length) return { list: U.shuffle(subset).slice(0, total), focus: focus };
    }
    if (!data.tirage) return { list: U.shuffle(all), focus: null };
    // Tirage au hasard : X pièges + Y messages fiables, puis mélange.
    var pieges = U.shuffle(all.filter(function (m) { return m.verdict === "piege"; })).slice(0, t.pieges);
    var fiables = U.shuffle(all.filter(function (m) { return m.verdict !== "piege"; })).slice(0, t.fiables);
    return { list: U.shuffle(pieges.concat(fiables)), focus: null };
  }

  function renderMessage(m, v) {
    var t = function (s) { return esc(U.fill(s, v)); };
    var body = m.corps.map(function (p) { return "<p>" + t(p) + "</p>"; }).join("");
    var lien = m.lien
      ? '<div class="fake-link" role="note">' +
          '<span class="fake-link-btn">' + t(m.lien.texte) + "</span>" +
          '<span class="fake-link-url">🔗 ' + t(m.lien.url) + "</span>" +
        "</div>"
      : "";
    var pj = m.pieceJointe
      ? '<div class="attachment">📎 ' + t(m.pieceJointe) + "</div>"
      : "";

    if (m.canal === "sms") {
      return (
        '<article class="msg msg-sms" aria-label="SMS reçu">' +
          '<header class="sms-head"><strong>' + t(m.de.nom) + "</strong>" +
            '<span class="muted">' + t(m.de.adresse) + "</span></header>" +
          '<p class="sms-date muted">' + t(m.date) + "</p>" +
          '<div class="sms-bubble">' + body + lien + "</div>" +
        "</article>"
      );
    }
    return (
      '<article class="msg msg-mail" aria-label="E-mail reçu">' +
        '<header class="mail-head">' +
          '<p class="mail-subject">' + t(m.objet) + "</p>" +
          '<p class="mail-from"><strong>' + t(m.de.nom) + "</strong> " +
            '<span class="mail-addr">&lt;' + t(m.de.adresse) + "&gt;</span></p>" +
          '<p class="muted small">' + t(m.date) + "</p>" +
        "</header>" +
        '<div class="mail-body">' + body + lien + pj + "</div>" +
      "</article>"
    );
  }

  function renderFeedback(m, choice, v) {
    var t = function (s) { return esc(U.fill(s, v)); };
    var ok = choice === m.verdict;
    var verdictTxt = m.verdict === "piege" ? "C'était un piège." : "Ce message était fiable.";
    var head = ok ? "✅ Bien vu ! " + verdictTxt : "💡 Pas cette fois. " + verdictTxt;
    var indices = m.indices.slice(0, 3).map(function (i) {
      var info = U.indice(i.type);
      return '<li><span class="tag">' + esc(info.icone) + " " + esc(info.label) + "</span> " + t(i.texte) + "</li>";
    }).join("");
    return (
      '<section class="feedback ' + (ok ? "is-ok" : "is-ko") + '" tabindex="-1">' +
        '<p class="feedback-head">' + esc(head) + "</p>" +
        "<p>" + t(m.resume) + "</p>" +
        '<h2 class="small-title">Les indices</h2>' +
        '<ul class="indices">' + indices + "</ul>" +
        '<p class="reflexe"><strong>Le bon réflexe :</strong> ' + t(m.reflexe) + "</p>" +
      "</section>"
    );
  }

  function start(container, params) {
    var data = H.repereLePiege;
    var v = vars(data);
    var sel = selectMessages(data, params);
    var list = sel.list;
    var state = { index: 0, score: 0, vus: {} };

    function intro() {
      var focusInfo = sel.focus ? U.indice(sel.focus) : null;
      container.innerHTML =
        '<section class="card">' +
          '<p class="eyebrow">Module 1 · ' + list.length + (list.length > 1 ? " messages" : " message") + " · 5 min</p>" +
          '<h1><span aria-hidden="true">🔍 </span>' + esc(data.titre) + "</h1>" +
          (focusInfo
            ? '<p class="focus">Entraînement ciblé : <span class="tag">' + esc(focusInfo.icone) + " " + esc(focusInfo.label) + "</span></p>"
            : "") +
          "<p>" + esc(data.consigne) + "</p>" +
          '<button class="btn btn-primary" data-action="go">C\'est parti</button>' +
        "</section>";
      container.querySelector('[data-action="go"]').addEventListener("click", question);
    }

    function progress() {
      var pct = Math.round((state.index / list.length) * 100);
      return (
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + list.length +
          '" aria-valuenow="' + state.index + '" aria-label="Progression">' +
          '<span style="width:' + pct + '%"></span></div>' +
        '<p class="muted small">Message ' + (state.index + 1) + " / " + list.length + "</p>"
      );
    }

    function question() {
      var m = list[state.index];
      container.innerHTML =
        '<h1 class="sr-only">' + esc(data.titre) + " : message " + (state.index + 1) + "</h1>" +
        progress() +
        renderMessage(m, v) +
        '<div class="answer-bar" role="group" aria-label="Ta réponse">' +
          '<button class="btn btn-safe" data-choice="fiable">👍 Fiable <kbd class="kbd">F</kbd></button>' +
          '<button class="btn btn-danger" data-choice="piege">🎣 Piège <kbd class="kbd">P</kbd></button>' +
        "</div>" +
        '<div class="feedback-slot" aria-live="polite"></div>';
      window.scrollTo(0, 0);

      Array.prototype.forEach.call(container.querySelectorAll("[data-choice]"), function (b) {
        b.addEventListener("click", function () { answer(m, b.getAttribute("data-choice")); });
      });
    }

    function answer(m, choice) {
      if (choice === m.verdict) state.score++;
      m.indices.forEach(function (i) { state.vus[i.type] = true; });

      var bar = container.querySelector(".answer-bar");
      var last = state.index === list.length - 1;
      bar.outerHTML =
        renderFeedback(m, choice, v) +
        '<div class="answer-bar"><button class="btn btn-primary" data-action="next">' +
          (last ? "Voir le bilan" : "Message suivant →") + ' <kbd class="kbd">Entrée</kbd></button></div>';

      var fb = container.querySelector(".feedback");
      fb.scrollIntoView({ behavior: "smooth", block: "start" });
      fb.focus({ preventScroll: true });
      container.querySelector('[data-action="next"]').addEventListener("click", function () {
        state.index++;
        if (state.index < list.length) question(); else bilan();
      });
    }

    function bilan() {
      H.progress.done("repere-le-piege");
      var total = list.length;
      var msg =
        state.score === total ? "Sans faute, bravo ! Tu as l'œil." :
        state.score >= total * 0.6 ? "Beau travail ! Tu repères déjà la plupart des pièges." :
        "C'est en s'entraînant qu'on progresse : tu connais maintenant les indices à surveiller.";
      var familles = Object.keys(state.vus).map(function (k) {
        var i = U.indice(k);
        return '<li><span class="tag">' + esc(i.icone) + " " + esc(i.label) + "</span></li>";
      }).join("");

      container.innerHTML =
        '<section class="card bilan">' +
          '<p class="eyebrow">Module 1 terminé</p>' +
          '<p class="score">' + state.score + " / " + total + "</p>" +
          "<p>" + esc(msg) + "</p>" +
          '<h2 class="small-title">Indices que tu as travaillés</h2>' +
          '<ul class="tags">' + familles + "</ul>" +
          '<div class="callout"><strong>À retenir :</strong> au moindre doute, ne clique pas et <strong>signale</strong> le message. ' +
          "Signaler n'est jamais une erreur, même si le message était fiable.</div>" +
          '<p class="muted small">Ton score reste sur ton téléphone : il n\'est envoyé nulle part.</p>' +
          '<div class="stack">' +
            H.progress.nextButton("repere-le-piege") +
            '<button class="btn btn-ghost" data-action="again">Rejouer avec d\'autres messages</button>' +
            '<a class="btn btn-ghost" href="#/">Retour à l\'accueil</a>' +
          "</div>" +
        "</section>";
      container.querySelector('[data-action="again"]').addEventListener("click", function () {
        start(container, params);
      });
    }

    // Raccourcis clavier (ordinateur) : F = fiable, P = piège, Entrée = suivant.
    if (H._keyHandler) document.removeEventListener("keydown", H._keyHandler);
    H._keyHandler = function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (location.hash.indexOf("#/repere-le-piege") !== 0) return;
      var k = e.key.toLowerCase();
      var active = document.activeElement && document.activeElement.tagName;
      var target = null;
      if (k === "f") target = container.querySelector('[data-choice="fiable"]');
      else if (k === "p") target = container.querySelector('[data-choice="piege"]');
      else if (k === "enter" && active !== "BUTTON" && active !== "A" && active !== "SUMMARY") {
        target = container.querySelector('[data-action="next"], [data-action="go"]');
      }
      if (target) { e.preventDefault(); target.click(); }
    };
    document.addEventListener("keydown", H._keyHandler);

    intro();
  }

  H.modules = H.modules || {};
  H.modules["repere-le-piege"] = start;
})();
