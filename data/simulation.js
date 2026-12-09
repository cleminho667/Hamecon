/*
 * MODULE 3 — Page d'atterrissage de la simulation de phishing
 * ------------------------------------------------------------------
 * Le faux mail de l'exercice (envoyé avec l'accord de la direction et
 * annoncé comme exercice) pointe vers :
 *     https://<adresse-du-site>/#/simulation?c=<id de campagne>
 * Exemple : .../#/simulation?c=colis
 *
 * ⚠️ Ne JAMAIS ajouter d'identifiant personnel dans le lien (pas d'e-mail,
 * pas de numéro d'employé, pas de jeton unique par personne) : tout le
 * monde reçoit exactement le même lien pour une campagne donnée.
 *
 * Page ouverte -> un pop-up s'affiche aussitôt : une phrase, 3 indices
 * maximum, une action concrète, un lien vers le mini-jeu du même type
 * d'indice. Aucun champ de saisie.
 *
 * Champs d'une campagne :
 *   id        identifiant utilisé dans le lien (?c=...)
 *   sujet     objet du faux mail (rappel affiché sur la page)
 *   phrase    UNE phrase sur ce qui était suspect
 *   indices   3 au maximum : { type, texte } (types : voir data/app.js)
 *   action    l'action concrète à faire la prochaine fois
 *   jeu       type d'indice travaillé dans le mini-jeu « Repère le piège »
 */
window.HAMECON = window.HAMECON || {};
window.HAMECON.simulation = {
  /*
   * Comptage ANONYME du clic (optionnel).
   * Laisser url vide = aucun comptage, rien n'est envoyé.
   * Sinon, l'app envoie une seule requête GET  <url>?campagne=<id>
   * sans cookie, sans référent et sans aucune autre information.
   * Le service choisi ne doit enregistrer ni adresse IP ni identifiant
   * (à valider avec le DPO). Voir README.
   */
  compteur: { url: "" },

  titre: "C'était un exercice",
  intro: "Ce mail faisait partie de l'exercice de sensibilisation annoncé par la direction. Rien de grave : aucune donnée n'a été collectée.",
  transparence: [
    "Seul le fait qu'un clic a eu lieu est compté, de façon anonyme. Ni ton nom, ni ton adresse, ni ton appareil ne sont enregistrés.",
    "Il n'y a aucun champ à remplir sur cette page, et on ne te demandera jamais de mot de passe.",
    "Les résultats sont uniquement globaux (ex. « 30 % ont signalé le mail ») et partagés avec tout le monde."
  ],
  inconnue: {
    phrase: "Ce lien faisait partie de l'exercice de sensibilisation.",
    indices: [
      { type: "expediteur", texte: "Vérifie toujours l'adresse complète de l'expéditeur, pas seulement le nom affiché." },
      { type: "lien", texte: "Avant de cliquer, regarde où mène vraiment le lien (appui long sur mobile, survol sur ordinateur)." },
      { type: "urgence", texte: "Un message qui presse ou menace doit éveiller la méfiance." }
    ],
    action: "La prochaine fois, ne clique pas et signale le message avec le bouton prévu ou au service IT.",
    jeu: "lien"
  },
  campagnes: [
    {
      id: "colis",
      sujet: "Votre colis est en attente : frais de livraison à régler",
      phrase: "Ce mail imitait un transporteur pour te faire payer de faux frais via un lien inconnu.",
      indices: [
        { type: "lien", texte: "Le lien menait à un site qui n'était pas celui du transporteur." },
        { type: "demande", texte: "Un vrai transporteur ne demande pas de payer par carte via un lien reçu par mail." },
        { type: "urgence", texte: "« Sous 24 h, sinon retour à l'expéditeur » : la pression pousse à cliquer vite." }
      ],
      action: "La prochaine fois : ne clique pas, ouvre toi-même le site ou l'appli du transporteur, et signale le mail.",
      jeu: "lien"
    },
    {
      id: "mot-de-passe",
      sujet: "Votre mot de passe expire aujourd'hui",
      phrase: "Ce mail se faisait passer pour le service informatique afin de récupérer ton mot de passe.",
      indices: [
        { type: "expediteur", texte: "L'adresse de l'expéditeur ne se terminait pas par le domaine de l'entreprise." },
        { type: "demande", texte: "Le service IT ne te demande jamais ton mot de passe par mail." },
        { type: "urgence", texte: "« Aujourd'hui » : un délai très court pour t'empêcher de vérifier." }
      ],
      action: "La prochaine fois : vérifie l'adresse complète de l'expéditeur et signale le mail au service IT.",
      jeu: "expediteur"
    },
    {
      id: "document-partage",
      sujet: "Un document « Primes » a été partagé avec vous",
      phrase: "Ce mail utilisait un faux partage de document pour t'amener sur une page de connexion piégée.",
      indices: [
        { type: "lien", texte: "Le vrai site est ce qui précède le premier « / » dans l'adresse : ici, ce n'était pas un site de l'entreprise." },
        { type: "forme", texte: "Un titre qui attise la curiosité (« Primes ») est un appât classique." },
        { type: "demande", texte: "Se reconnecter pour « voir un fichier » : c'est là que le mot de passe aurait été volé." }
      ],
      action: "La prochaine fois : si tu attends un document, demande à la personne par un autre canal, et signale le mail.",
      jeu: "lien"
    }
  ],

  /*
   * Page « Bravo » pour les personnes qui SIGNALENT le mail de l'exercice.
   * Lien à mettre dans la réponse du service IT :  .../#/bravo
   */
  bravo: {
    titre: "Bravo, tu l'as signalé !",
    texte: [
      "Le mail que tu as signalé faisait partie de l'exercice de sensibilisation. Tu as eu exactement le bon réflexe.",
      "Signaler, c'est ce qui protège le plus l'entreprise : chaque signalement permet de prévenir les collègues et de bloquer une vraie attaque plus vite."
    ],
    suite: "Envie de t'entraîner encore ? Les mini-jeux prennent 5 minutes."
  }
};
