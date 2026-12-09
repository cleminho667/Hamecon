/*
 * Page « À propos / confidentialité »  (#/a-propos)
 * ------------------------------------------------------------------
 * Chaque section : { titre, icone, paragraphes: [...], liste: [...] (optionnel) }
 * Les éléments entre crochets [ ... ] sont à compléter avant diffusion
 * (avec le DPO / la direction).
 */
window.HAMECON = window.HAMECON || {};
window.HAMECON.aPropos = {
  titre: "À propos et confidentialité",
  intro: "Hameçon ? est un outil de sensibilisation à la cybersécurité, au phishing et aux bons réflexes attendus par la directive européenne NIS2. Ce n'est ni un examen ni un outil de contrôle : on apprend de ses erreurs, on ne les sanctionne pas.",
  sections: [
    {
      icone: "🙈",
      titre: "Ce que l'application ne collecte pas",
      paragraphes: ["Les mini-jeux « Repère le piège » et « Que fais-tu ? » fonctionnent entièrement sur ton appareil."],
      liste: [
        "Aucun compte, aucune connexion, aucun nom.",
        "Aucun cookie, aucun traceur publicitaire ou statistique.",
        "Aucun champ de saisie : on ne te demandera jamais de mot de passe ni d'information personnelle.",
        "Tes réponses et tes scores ne quittent jamais ton téléphone ou ton ordinateur.",
        "Pour que tu puisses reprendre le parcours plus tard, la liste des modules terminés est gardée dans ton navigateur (stockage local). Elle n'est jamais envoyée, et un bouton sur l'accueil permet de l'effacer."
      ]
    },
    {
      icone: "📊",
      titre: "Ce qui est compté pendant l'exercice de simulation",
      paragraphes: [
        "Pendant l'exercice de phishing annoncé par la direction, de faux mails sont envoyés. Tout le monde reçoit le même lien, sans aucun identifiant personnel.",
        "Si le comptage est activé, l'ouverture de la page après un clic ajoute +1 à un compteur global pour la campagne concernée. Rien d'autre : ni nom, ni adresse e-mail, ni adresse IP, ni appareil."
      ],
      liste: [
        "Les signalements du faux mail sont comptés par le service IT de façon globale (nombre et délai), sans classement individuel.",
        "Ces chiffres servent uniquement à mesurer les progrès collectifs et à adapter la sensibilisation."
      ]
    },
    {
      icone: "📣",
      titre: "Des résultats globaux, annoncés à tous",
      paragraphes: [
        "Les seuls résultats publiés sont des statistiques agrégées, partagées avec l'ensemble du personnel. Par exemple :"
      ],
      liste: [
        "« 62 % ont terminé le parcours »",
        "« 35 % ont signalé le faux mail, en moyenne en 20 minutes »",
        "« Le taux de signalement a doublé depuis le dernier exercice »"
      ]
    },
    {
      icone: "🚫",
      titre: "Pas de suivi individuel",
      paragraphes: [
        "Aucun nom n'apparaît dans les résultats et il n'y a pas de classement individuel. Il n'existe aucun suivi caché.",
        "Tout éventuel suivi nominatif ne pourrait être décidé qu'avec le délégué à la protection des données (DPO) de l'entreprise, dans le respect du cadre légal ci-dessous, et serait annoncé au préalable."
      ]
    },
    {
      icone: "⚖️",
      titre: "Cadre légal",
      liste: [
        "RGPD : l'outil applique le principe de minimisation des données. Il ne traite pas de données personnelles.",
        "CCT n°81 (contrôle des données de communications électroniques en réseau) : l'exercice respecte ses principes de finalité, de proportionnalité et de transparence. Il est annoncé à tout le monde à l'avance.",
        "NIS2 : la directive demande aux entreprises concernées de former leur personnel et de signaler rapidement les incidents importants (alerte sous 24 h, notification sous 72 h)."
      ]
    },
    {
      icone: "✅",
      titre: "Un exercice validé et annoncé",
      liste: [
        "Le contenu est validé par la direction avant diffusion.",
        "Les simulations de phishing sont autorisées par la direction et annoncées comme un exercice.",
        "Tous les messages et situations sont fictifs. Aucune information interne confidentielle n'y figure."
      ]
    },
    {
      icone: "📲",
      titre: "L'installer sur ton téléphone",
      paragraphes: ["Tu peux ajouter Hameçon ? à l'écran d'accueil de ton téléphone, comme une application. Une fois ouverte une première fois, elle fonctionne aussi sans connexion."],
      liste: [
        "iPhone (Safari) : bouton Partager, puis « Sur l'écran d'accueil ».",
        "Android (Chrome) : menu ⋮, puis « Ajouter à l'écran d'accueil » ou « Installer l'application ».",
        "Rien n'est installé en dehors de ton navigateur, et aucune donnée n'est collectée."
      ]
    },
    {
      icone: "✉️",
      titre: "Une question ?",
      paragraphes: [
        "Pour toute question sur l'exercice ou sur tes données, contacte [le DPO de l'entreprise : adresse à compléter] ou [le service IT : contact à compléter]."
      ]
    }
  ]
};
