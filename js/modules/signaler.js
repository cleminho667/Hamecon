/*
 * Moteur du module « Comment signaler ? ».
 * Contenu : data/signaler.js. Étapes à lire, puis quiz vrai/faux.
 */
(function () {
  var H = window.HAMECON;
  var U = H.util;
  var esc = U.esc;
  var ROUTE = "signaler";

  function start(container) {
    var data = H.signaler;
    var v = { signalement: data.signalement };
    var t = function (s) { return esc(U.fill(s, v)); };
    var quiz = U.shuffle(data.quiz);
    var state = { index: 0, score: 0 };

    function etapes() {
      var cartes = data.etapes.map(function (e) {
        return '<li class="step"><span class="step-icon" aria-hidden="true">' + esc(e.icone) + "</span>" +
          '<div><h2 class="step-title">' + esc(e.titre) + "</h2><p>" + t(e.texte) + "</p></div></li>";
      }).join("");
      container.innerHTML =
        '<section class="card">' +
          '<p class="eyebrow">Module ' + H.app.numero(ROUTE) + " · 3 min</p>" +
          '<h1><span aria-hidden="true">📣 </span>' + esc(data.titre) + "</h1>" +
          "<p>" + esc(data.consigne) + "</p>" +
        "</section>" +
        '<ol class="steps">' + cartes + "</ol>" +
        '<div class="answer-bar"><button class="btn btn-primary" data-action="go">Je teste mes réflexes (' + quiz.length + ' questions) <kbd class="kbd">Entrée</kbd></button></div>';
      container.querySelector('[data-action="go"]').addEventListener("click", question);
    }

    function question() {
      var q = quiz[state.index];
      var pct = Math.round((state.index / quiz.length) * 100);
      container.innerHTML =
        '<h1 class="sr-only">' + esc(data.titre) + " : question " + (state.index + 1) + "</h1>" +
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + quiz.length +
          '" aria-valuenow="' + state.index + '" aria-label="Progression"><span style="width:' + pct + '%"></span></div>' +
        '<p class="muted small">Question ' + (state.index + 1) + " / " + quiz.length + "</p>" +
        '<article class="card statement"><p class="eyebrow">Vrai ou faux ?</p><p class="statement-text">' + t(q.texte) + "</p></article>" +
        '<div class="answer-bar" role="group" aria-label="Ta réponse">' +
          '<button class="btn btn-safe" data-choice="vrai">👍 Vrai <kbd class="kbd">V</kbd></button>' +
          '<button class="btn btn-danger" data-choice="faux">👎 Faux <kbd class="kbd">F</kbd></button>' +
        "</div>" +
        '<div class="feedback-slot" aria-live="polite"></div>';
      window.scrollTo(0, 0);
      Array.prototype.forEach.call(container.querySelectorAll("[data-choice]"), function (b) {
        b.addEventListener("click", function () { answer(q, b.getAttribute("data-choice") === "vrai"); });
      });
    }

    function answer(q, choix) {
      var ok = choix === q.vrai;
      if (ok) state.score++;
      var last = state.index === quiz.length - 1;
      var bar = container.querySelector(".answer-bar");
      bar.outerHTML =
        '<section class="feedback ' + (ok ? "is-ok" : "is-ko") + '" tabindex="-1">' +
          '<p class="feedback-head">' + (ok ? "✅ Bien vu ! " : "💡 Pas tout à fait. ") + "C'est " + (q.vrai ? "vrai" : "faux") + ".</p>" +
          "<p>" + t(q.explication) + "</p>" +
        "</section>" +
        '<div class="answer-bar"><button class="btn btn-primary" data-action="next">' +
          (last ? "Voir le bilan" : "Question suivante →") + ' <kbd class="kbd">Entrée</kbd></button></div>';
      var fb = container.querySelector(".feedback");
      fb.scrollIntoView({ behavior: "smooth", block: "start" });
      fb.focus({ preventScroll: true });
      container.querySelector('[data-action="next"]').addEventListener("click", function () {
        state.index++;
        if (state.index < quiz.length) question(); else bilan();
      });
    }

    function bilan() {
      H.progress.done(ROUTE);
      var total = quiz.length;
      var gestes = data.resume.map(function (r, i) {
        return (i ? '<span class="geste-fleche" aria-hidden="true">→</span>' : "") +
          '<span class="geste"><span class="geste-icon" aria-hidden="true">' + esc(r.icone) + "</span>" + esc(r.texte) + "</span>";
      }).join("");
      container.innerHTML =
        '<section class="card bilan">' +
          '<p class="eyebrow">Module terminé</p>' +
          '<p class="score">' + state.score + " / " + total + "</p>" +
          "<p>" + (state.score === total ? "Parfait, tu sais exactement quoi faire !" : "Tu connais maintenant le bon geste. C'est le plus important.") + "</p>" +
          '<h2 class="small-title">Le geste à retenir</h2>' +
          '<p class="gestes">' + gestes + "</p>" +
          '<p class="callout">Pour signaler : ' + t(data.signalement) + ".</p>" +
          '<p class="muted small">Ton score reste sur ton appareil : il n\'est envoyé nulle part.</p>' +
          '<div class="stack">' +
            H.progress.nextButton(ROUTE) +
            '<button class="btn btn-ghost" data-action="again">Rejouer</button>' +
            '<a class="btn btn-ghost" href="#/">Retour à l\'accueil</a>' +
          "</div>" +
        "</section>";
      container.querySelector('[data-action="again"]').addEventListener("click", function () { start(container); });
    }

    if (H._keyHandler) document.removeEventListener("keydown", H._keyHandler);
    H._keyHandler = function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (location.hash.indexOf("#/" + ROUTE) !== 0) return;
      var k = e.key.toLowerCase();
      var active = document.activeElement && document.activeElement.tagName;
      var target = null;
      if (k === "v") target = container.querySelector('[data-choice="vrai"]');
      else if (k === "f") target = container.querySelector('[data-choice="faux"]');
      else if (k === "enter" && active !== "BUTTON" && active !== "A" && active !== "SUMMARY") {
        target = container.querySelector('[data-action="next"], [data-action="go"]');
      }
      if (target) { e.preventDefault(); target.click(); }
    };
    document.addEventListener("keydown", H._keyHandler);

    etapes();
  }

  H.modules = H.modules || {};
  H.modules[ROUTE] = start;
})();
