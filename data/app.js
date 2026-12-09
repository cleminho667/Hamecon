/*
 * Textes généraux de l'application et liste des modules.
 * Pour ajouter un module plus tard : ajouter une entrée dans "modules"
 * (status "disponible" ou "bientot") puis son fichier de données et son moteur.
 */
window.HAMECON = window.HAMECON || {};
window.HAMECON.app = {
  accueil: {
    titre: "Mordras-tu à l'hameçon ?",
    intro: "Quelques mini-modules de 2 à 5 minutes pour apprendre à repérer les pièges et avoir les bons réflexes. Pas de note, pas de classement : on apprend en jouant.",
    parcours: "Le parcours complet enchaîne les modules en 20 minutes maximum. Tu peux t'arrêter quand tu veux : ta progression reste sur ton appareil.",
    transparence: [
      "Aucun compte, aucun nom, aucune donnée personnelle.",
      "Tes réponses restent sur ton téléphone et ne sont envoyées nulle part.",
      "Ta progression dans le parcours est gardée uniquement dans ton navigateur, pour reprendre plus tard. Tu peux l'effacer à tout moment.",
      "Seules des statistiques globales et anonymes pourront être partagées (ex. « 62 % ont terminé le parcours »)."
    ]
  },
  modules: [
    {
      id: "repere-le-piege",
      numero: 1,
      titre: "Repère le piège",
      resume: "Mails et SMS fictifs : vrai ou piège ? Tu trouves les indices.",
      duree: "5 min",
      icone: "🔍",
      status: "disponible"
    },
    {
      id: "que-fais-tu",
      numero: 2,
      titre: "Que fais-tu ?",
      resume: "Clé USB trouvée, écran bizarre, incident un vendredi soir : le bon réflexe.",
      duree: "5 min",
      icone: "🧭",
      status: "disponible"
    },
    {
      id: "signaler",
      numero: 3,
      titre: "Comment signaler ?",
      resume: "Le geste qui protège le plus : ne clique pas, signale, supprime.",
      duree: "3 min",
      icone: "📣",
      status: "disponible"
    },
    {
      id: "simulation",
      numero: 4,
      titre: "Après la simulation",
      resume: "Tu as cliqué sur le faux mail de l'exercice ? On t'explique les indices.",
      duree: "2 min",
      icone: "📨",
      status: "disponible"
    }
  ],
  // Ordre du parcours guidé (20 minutes maximum au total).
  parcours: ["repere-le-piege", "que-fais-tu", "signaler", "simulation"],
  // Familles d'indices, réutilisées par tous les modules (et le pop-up de simulation).
  indices: {
    expediteur: { label: "Expéditeur", icone: "👤" },
    lien: { label: "Lien", icone: "🔗" },
    urgence: { label: "Urgence / pression", icone: "⏰" },
    demande: { label: "Ce qu'on te demande", icone: "🔑" },
    "piece-jointe": { label: "Pièce jointe", icone: "📎" },
    forme: { label: "Forme du message", icone: "✏️" }
  },
  // Petites fonctions utilitaires (ne pas modifier)
  module: function (id) {
    for (var i = 0; i < this.modules.length; i++) if (this.modules[i].id === id) return this.modules[i];
    return null;
  },
  numero: function (id) { var m = this.module(id); return m ? m.numero : ""; }
};
