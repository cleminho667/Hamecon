/*
 * MODULE « Comment signaler ? »
 * ------------------------------------------------------------------
 * Le taux de signalement est l'indicateur principal de l'exercice :
 * ce module apprend le geste, en 3 minutes.
 *
 *   signalement  comment signaler DANS L'ENTREPRISE (à compléter avant diffusion)
 *   etapes       les cartes à lire : { icone, titre, texte }
 *   quiz         affirmations vrai/faux : { texte, vrai (true/false), explication }
 *   resume       le geste en 3 temps, affiché dans le bilan
 *
 * {{signalement}} est remplacé par la valeur ci-dessous.
 */
window.HAMECON = window.HAMECON || {};
window.HAMECON.signaler = {
  titre: "Comment signaler ?",
  consigne: "Signaler un message suspect, c'est le geste qui protège le plus l'entreprise. Voici comment faire, puis un mini-quiz pour vérifier.",
  signalement: "utilise le bouton « Signaler » de ta messagerie [ou transfère le mail à l'adresse du service IT : à compléter]",
  etapes: [
    {
      icone: "✋",
      titre: "1. Ne clique pas",
      texte: "Un doute ? Ne clique sur aucun lien, n'ouvre pas la pièce jointe et ne réponds pas à l'expéditeur, même pour lui demander s'il est légitime."
    },
    {
      icone: "📣",
      titre: "2. Signale",
      texte: "Pour signaler, {{signalement}}. Même si tu n'es pas sûr : c'est l'équipe IT qui vérifie, pas toi."
    },
    {
      icone: "🗑️",
      titre: "3. Supprime",
      texte: "Une fois signalé, supprime le message. Ne le transfère pas à tes collègues pour les prévenir : quelqu'un pourrait cliquer. L'IT préviendra tout le monde si besoin."
    },
    {
      icone: "🙋",
      titre: "Déjà cliqué ? Dis-le",
      texte: "Si tu as cliqué ou saisi des informations, préviens tout de suite le service IT. Aucun reproche : plus c'est rapide, plus c'est facile à rattraper."
    },
    {
      icone: "📱",
      titre: "Et les SMS ?",
      texte: "Un SMS suspect sur ton téléphone professionnel se signale aussi au service IT. Ne réponds jamais, même « STOP », et ne rappelle pas le numéro."
    }
  ],
  quiz: [
    {
      texte: "Je transfère le mail suspect à toute mon équipe pour la prévenir.",
      vrai: false,
      explication: "Mieux vaut le signaler à l'IT et le supprimer : en le transférant, tu multiplies les chances que quelqu'un clique."
    },
    {
      texte: "Je signale le message même si je ne suis pas sûr que ce soit un piège.",
      vrai: true,
      explication: "Exactement. Un doute suffit. Vérifier, c'est le travail de l'IT."
    },
    {
      texte: "Je réponds à l'expéditeur pour lui demander si son mail est vrai.",
      vrai: false,
      explication: "Si c'est un escroc, il te dira que oui ! Et ta réponse lui confirme que ton adresse est active. Vérifie par un autre canal."
    },
    {
      texte: "J'ai cliqué sur un lien piégé : je préviens l'IT, même si ça me gêne.",
      vrai: true,
      explication: "Oui. Tout le monde peut se faire avoir. Prévenir vite, c'est ce qui limite les dégâts."
    },
    {
      texte: "Signaler un mail qui était finalement légitime, c'est déranger l'IT pour rien.",
      vrai: false,
      explication: "Jamais. Un signalement « pour rien » prend quelques secondes à vérifier. Un piège non signalé peut coûter très cher."
    },
    {
      texte: "Plus je signale vite, plus mon signalement est utile.",
      vrai: true,
      explication: "Oui : un signalement rapide permet de bloquer le message pour tout le monde avant que d'autres ne cliquent."
    }
  ],
  resume: [
    { icone: "✋", texte: "Ne clique pas" },
    { icone: "📣", texte: "Signale" },
    { icone: "🗑️", texte: "Supprime" }
  ]
};
