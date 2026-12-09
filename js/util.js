/* Petites fonctions partagées par tous les modules. */
window.HAMECON = window.HAMECON || {};
window.HAMECON.util = (function () {
  // Échappe le texte avant insertion dans le HTML.
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Remplace les variables {{cle}} par leur valeur.
  function fill(text, vars) {
    return String(text == null ? "" : text).replace(/\{\{(\w+)\}\}/g, function (m, key) {
      return vars && key in vars ? vars[key] : m;
    });
  }

  // Mélange de Fisher-Yates (copie).
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function indice(type) {
    var all = (window.HAMECON.app && window.HAMECON.app.indices) || {};
    return all[type] || { label: type, icone: "•" };
  }

  return { esc: esc, fill: fill, shuffle: shuffle, indice: indice };
})();

/*
 * Progression du parcours, gardée UNIQUEMENT dans le navigateur (localStorage).
 * On n'enregistre que la liste des modules terminés (aucun score, aucun nom),
 * rien n'est jamais envoyé. Effaçable depuis l'accueil.
 */
window.HAMECON.progress = (function () {
  var KEY = "hamecon-parcours-v1";
  var esc = window.HAMECON.util.esc;

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function write(v) {
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* stockage indisponible : tant pis */ }
  }
  function parcours() { return (window.HAMECON.app && window.HAMECON.app.parcours) || []; }
  function isDone(id) { return !!read()[id]; }
  function done(id) { var v = read(); if (!v[id]) { v[id] = true; write(v); } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) { /* rien */ } }
  function count() { return parcours().filter(isDone).length; }
  function next(after) {
    var list = parcours();
    var start = after ? list.indexOf(after) + 1 : 0;
    for (var i = start; i < list.length; i++) if (!isDone(list[i])) return list[i];
    for (var j = 0; j < start; j++) if (!isDone(list[j])) return list[j];
    return null;
  }
  // Bouton « module suivant » à afficher dans les bilans.
  function nextButton(after) {
    var n = next(after);
    if (!n) {
      return '<p class="callout parcours-fini">🎉 Parcours terminé ! Merci d\'avoir pris ce temps : tu connais maintenant les bons réflexes.</p>';
    }
    var m = window.HAMECON.app.module(n);
    return '<a class="btn btn-primary" href="#/' + esc(n) + '">Module suivant : ' + esc(m ? m.titre : n) + " →</a>";
  }
  return { isDone: isDone, done: done, reset: reset, count: count, next: next, nextButton: nextButton, parcours: parcours };
})();
