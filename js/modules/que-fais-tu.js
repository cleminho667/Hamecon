/*
 * Moteur du module 2 « Que fais-tu ? ».
 * Le contenu est dans data/que-fais-tu.js.
 */
(function () {
  var H = window.HAMECON;
  var U = H.util;
  var esc = U.esc;
  var ROUTE = "que-fais-tu";

  function start(container, params) {
    var data = H.queFaisTu;
    var v = { contact: data.contact };
    var t = function (s) { return esc(U.fill(s, v)); };
    // Tirage : les situations « toujours » à la fin, les autres au hasard.
    var fixes = data.situations.filter(function (x) { return x.toujours; });
    var autres = U.shuffle(data.situations.filter(function (x) { return !x.toujours; }));
    var n = Math.max(0, (data.tirage || data.situations.length) - fixes.length);
    var list = autres.slice(0, n).concat(fixes);
    var state = { index: 0, score: 0, choix: null };

    function intro() {
      container.innerHTML =
        '<section class="card">' +
          '<p class="eyebrow">Module 2 · ' + list.length + " situations · 5 min</p>" +
          '<h1><span aria-hidden="true">🧭 </span>' + esc(data.titre) + "</h1>" +
          "<p>" + esc(data.consigne) + "</p>" +
          '<button class="btn btn-primary" data-action="go">C\'est parti <kbd class="kbd">Entrée</kbd></button>' +
        "</section>";
      container.querySelector('[data-action="go"]').addEventListener("click", question);
    }

    function progress() {
      var pct = Math.round((state.index / list.length) * 100);
      return (
        '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + list.length +
          '" aria-valuenow="' + state.index + '" aria-label="Progression">' +
          '<span style="width:' + pct + '%"></span></div>' +
        '<p class="muted small">Situation ' + (state.index + 1) + " / " + list.length + "</p>"
      );
    }

    function question() {
      var s = list[state.index];
      state.choix = s.ordreFixe ? s.choix.slice() : U.shuffle(s.choix);
      var options = state.choix.map(function (c, i) {
        return '<button class="btn choice" data-index="' + i + '">' +
          '<span class="choice-num" aria-hidden="true">' + (i + 1) + "</span>" +
          '<span class="choice-text">' + t(c.texte) + "</span></button>";
      }).join("");

      container.innerHTML =
        '<h1 class="sr-only">' + esc(data.titre) + " : situation " + (state.index + 1) + "</h1>" +
        progress() +
        '<article class="card scenario">' +
          '<p class="scenario-icon" aria-hidden="true">' + esc(s.icone) + "</p>" +
          "<h2>" + esc(s.titre) + "</h2>" +
          s.situation.map(function (p) { return "<p>" + t(p) + "</p>"; }).join("") +
          '<p class="scenario-question">' + t(s.question) + "</p>" +
        "</article>" +
        '<div class="choices" role="group" aria-label="Réponses possibles">' + options + "</div>" +
        '<div class="feedback-slot" aria-live="polite"></div>';
      window.scrollTo(0, 0);

      Array.prototype.forEach.call(container.querySelectorAll(".choice"), function (b) {
        b.addEventListener("click", function () { answer(s, +b.getAttribute("data-index")); });
      });
    }

    function answer(s, i) {
      var picked = state.choix[i];
      if (!picked || container.querySelector(".feedback")) return;
      if (picked.correct) state.score++;
      var bonne = state.choix.filter(function (c) { return c.correct; })[0];

      Array.prototype.forEach.call(container.querySelectorAll(".choice"), function (b, j) {
        b.disabled = true;
        if (state.choix[j].correct) b.classList.add("is-correct");
        else if (j === i) b.classList.add("is-wrong");
      });

      var last = state.index === list.length - 1;
      container.querySelector(".feedback-slot").innerHTML =
        '<section class="feedback ' + (picked.correct ? "is-ok" : "is-ko") + '" tabindex="-1">' +
          '<p class="feedback-head">' + (picked.correct ? "✅ Bon réflexe !" : "💡 Pas tout à fait.") + "</p>" +
          "<p>" + t(picked.retour) + "</p>" +
          (picked.correct ? "" : '<p><strong>Le meilleur choix :</strong> ' + t(bonne.texte) + "</p>") +
          '<p class="reflexe"><strong>À retenir :</strong> ' + t(s.reflexe) + "</p>" +
          (s.delai ? '<p class="callout">⏱️ ' + t(s.delai) + "</p>" : "") +
        "</section>" +
        '<div class="answer-bar"><button class="btn btn-primary" data-action="next">' +
          (last ? "Voir le bilan" : "Situation suivante →") + ' <kbd class="kbd">Entrée</kbd></button></div>';

      var fb = container.querySelector(".feedback");
      fb.scrollIntoView({ behavior: "smooth", block: "start" });
      fb.focus({ preventScroll: true });
      container.querySelector('[data-action="next"]').addEventListener("click", function () {
        state.index++;
        if (state.index < list.length) question(); else bilan();
      });
    }

    function bilan() {
      H.progress.done(ROUTE);
      var total = list.length;
      var msg =
        state.score === total ? "Tous les bons réflexes, bravo !" :
        state.score >= total * 0.6 ? "Très bien ! Tu as les bons réflexes dans la plupart des cas." :
        "Merci d'avoir joué : tu connais maintenant les bons réflexes. Le plus important : alerter vite.";
      var frise = data.frise.map(function (f) {
        return '<li><span class="frise-quand">' + esc(f.quand) + '</span><span class="frise-quoi">' + esc(f.quoi) + "</span></li>";
      }).join("");

      container.innerHTML =
        '<section class="card bilan">' +
          '<p class="eyebrow">Module 2 terminé</p>' +
          '<p class="score">' + state.score + " / " + total + "</p>" +
          "<p>" + esc(msg) + "</p>" +
        "</section>" +
        '<section class="card">' +
          '<h2 class="small-title">En cas d\'incident : qui fait quoi, et quand ?</h2>' +
          '<ol class="frise">' + frise + "</ol>" +
          '<p class="muted small">Ton score reste sur ton téléphone : il n\'est envoyé nulle part.</p>' +
          '<div class="stack">' +
            H.progress.nextButton(ROUTE) +
            '<button class="btn btn-ghost" data-action="again">Rejouer avec d\'autres situations</button>' +
            '<a class="btn btn-ghost" href="#/">Retour à l\'accueil</a>' +
          "</div>" +
        "</section>";
      container.querySelector('[data-action="again"]').addEventListener("click", function () {
        start(container, params);
      });
    }

    // Clavier (ordinateur) : 1 à 4 pour répondre, Entrée pour continuer.
    if (H._keyHandler) document.removeEventListener("keydown", H._keyHandler);
    H._keyHandler = function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (location.hash.indexOf("#/" + ROUTE) !== 0) return;
      var active = document.activeElement && document.activeElement.tagName;
      var target = null;
      if (/^[1-4]$/.test(e.key)) target = container.querySelector('.choice[data-index="' + (+e.key - 1) + '"]:not([disabled])');
      else if (e.key === "Enter" && active !== "BUTTON" && active !== "A" && active !== "SUMMARY") {
        target = container.querySelector('[data-action="next"], [data-action="go"]');
      }
      if (target) { e.preventDefault(); target.click(); }
    };
    document.addEventListener("keydown", H._keyHandler);

    intro();
  }

  H.modules = H.modules || {};
  H.modules[ROUTE] = start;
})();
