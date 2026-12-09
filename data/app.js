/*
 * Textes généraux de l'application et liste des modules.
 * Pour ajouter un module plus tard : ajouter une entrée dans "modules"
 * (status "disponible" ou "bientot") puis son fichier de données et son moteur.
 */
window.HAMECON = window.HAMECON || {};
window.HAMECON.app = {
  accueil: {
    titre: "Mordras-tu à l'hameçon ?",
    intro: "Trois mini-modules de 5 minutes pour apprendre à repérer les pièges et avoir les bons réflexes. Pas de note, pas de classement : on apprend en jouant.",
    transparence: [
      "Aucun compte, aucun nom, aucune donnée personnelle.",
      "Tes réponses restent sur ton téléphone et ne sont envoyées nulle part.",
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
      id: "simulation",
      numero: 3,
      titre: "Après la simulation",
      resume: "Tu as cliqué sur le faux mail de l'exercice ? On t'explique les indices.",
      duree: "2 min",
      icone: "📨",
      status: "disponible"
    }
  ],
  // Familles d'indices, réutilisées par tous les modules (et le pop-up de simulation).
  indices: {
    expediteur: { label: "Expéditeur", icone: "👤" },
    lien: { label: "Lien", icone: "🔗" },
    urgence: { label: "Urgence / pression", icone: "⏰" },
    demande: { label: "Ce qu'on te demande", icone: "🔑" },
    "piece-jointe": { label: "Pièce jointe", icone: "📎" },
    forme: { label: "Forme du message", icone: "✏️" }
  }
};
