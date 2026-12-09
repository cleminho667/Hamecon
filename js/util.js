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
