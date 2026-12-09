/*
 * MODULE 1 — « Repère le piège »
 * ------------------------------------------------------------------
 * Contenu 100 % FICTIF. Ne jamais y mettre d'information interne réelle.
 *
 * Pour modifier / ajouter un message, copier un bloc { ... } et l'adapter :
 *   id          identifiant unique (sans espace)
 *   canal       "mail" ou "sms"
 *   de          { nom, adresse }   (adresse = e-mail ou numéro)
 *   objet       objet du mail (ignoré pour un SMS)
 *   date        texte libre affiché ("Aujourd'hui, 08:12")
 *   corps       liste de paragraphes
 *   lien        (optionnel) { texte, url } : affiché, jamais cliquable
 *   pieceJointe (optionnel) nom du fichier joint
 *   verdict     "piege" ou "fiable"
 *   resume      une phrase d'explication affichée après la réponse
 *   indices     3 au maximum : { type, texte }
 *               types possibles : expediteur, lien, urgence, demande,
 *               piece-jointe, forme  (voir data/app.js)
 *   reflexe     l'action concrète à retenir
 *
 * {{entreprise}} et {{domaine}} sont remplacés automatiquement par les
 * valeurs ci-dessous : changer ici le nom fictif de l'entreprise.
 */
window.HAMECON = window.HAMECON || {};
window.HAMECON.repereLePiege = {
  titre: "Repère le piège",
  consigne: "Lis chaque message comme si tu le recevais. Fiable ou piège ? Après chaque réponse, on te montre les indices.",
  entreprise: { nom: "Exemple SA", domaine: "exemple-sa.be" },
  messages: [
    {
      id: "sms-colis",
      canal: "sms",
      de: { nom: "ColisXpress", adresse: "+32 470 00 00 00" },
      date: "Aujourd'hui, 08:12",
      corps: [
        "ColisXpress : votre colis n° BE4471 est bloqué. Des frais de réexpédition de 1,99 € sont à régler sous 24 h, sinon il sera renvoyé à l'expéditeur."
      ],
      lien: { texte: "colisxpress-relivraison.info/paiement", url: "http://colisxpress-relivraison.info/paiement" },
      verdict: "piege",
      resume: "Un petit montant à payer « en urgence » via un lien inconnu : c'est un classique pour voler des données bancaires.",
      indices: [
        { type: "lien", texte: "Le lien ne mène pas au site officiel du transporteur, mais à un domaine inventé en .info." },
        { type: "demande", texte: "On te demande de payer par carte via un SMS : un vrai transporteur ne fait pas ça." },
        { type: "urgence", texte: "« Sous 24 h, sinon… » : la pression pousse à agir sans réfléchir." }
      ],
      reflexe: "Ne clique pas. Si tu attends un colis, va toi-même sur le site ou l'appli officielle du transporteur."
    },
    {
      id: "mail-boite-pleine",
      canal: "mail",
      de: { nom: "Service IT", adresse: "support@exemple-sa-it.com" },
      objet: "⚠️ Votre boîte mail est pleine — action requise",
      date: "Lundi, 07:45",
      corps: [
        "Cher utilisateur,",
        "Votre boîte de messagerie a atteint 99 % de sa capacité. Les nouveaux messages seront bloqués dans les 2 heures.",
        "Pour éviter la suspension, confirmez votre compte en cliquant ci-dessous et en saisissant votre mot de passe actuel.",
        "L'équipe informatique"
      ],
      lien: { texte: "Confirmer mon compte", url: "http://exemple-sa-it.com/login/verif" },
      verdict: "piege",
      resume: "Faux message du service informatique : le but est de récupérer ton mot de passe.",
      indices: [
        { type: "expediteur", texte: "L'adresse finit par « exemple-sa-it.com » et non par « {{domaine}} » : ce n'est pas le domaine de l'entreprise." },
        { type: "demande", texte: "Le service IT ne te demandera jamais ton mot de passe, ni par mail ni par téléphone." },
        { type: "urgence", texte: "« Dans les 2 heures » : on veut te faire agir vite." }
      ],
      reflexe: "Signale le mail avec le bouton prévu (ou transfère-le au service IT), puis supprime-le."
    },
    {
      id: "mail-rh-conges",
      canal: "mail",
      de: { nom: "Ressources humaines", adresse: "rh@{{domaine}}" },
      objet: "Rappel : congés de fin d'année",
      date: "Mardi, 10:03",
      corps: [
        "Bonjour à toutes et à tous,",
        "Petit rappel : merci d'encoder vos congés de fin d'année dans l'outil RH habituel avant le 15 décembre.",
        "Rien à envoyer par mail. En cas de question, passez nous voir au bureau RH ou appelez le poste interne habituel.",
        "Bonne journée,",
        "L'équipe RH"
      ],
      verdict: "fiable",
      resume: "Message cohérent : bon expéditeur, pas de lien, pas de pièce jointe, pas de demande sensible.",
      indices: [
        { type: "expediteur", texte: "L'adresse se termine bien par « @{{domaine}} »." },
        { type: "demande", texte: "On te renvoie vers l'outil habituel, que tu ouvres toi-même. Aucune donnée demandée par mail." },
        { type: "urgence", texte: "Une échéance raisonnable, sans menace." }
      ],
      reflexe: "Même pour un message fiable, ouvre les outils internes depuis tes favoris plutôt que via un lien."
    },
    {
      id: "mail-fraude-president",
      canal: "mail",
      de: { nom: "Marc Delcourt — Direction", adresse: "m.delcourt.direction@gmail.com" },
      objet: "Besoin d'un service rapide",
      date: "Vendredi, 16:52",
      corps: [
        "Bonjour,",
        "Es-tu disponible ? Je suis en réunion et je ne peux pas téléphoner.",
        "J'ai besoin que tu achètes 5 cartes cadeaux de 100 € pour un client. C'est urgent et confidentiel, n'en parle à personne pour l'instant. Envoie-moi les codes par retour de mail.",
        "Merci, je compte sur toi."
      ],
      verdict: "piege",
      resume: "C'est une « fraude au président » : quelqu'un se fait passer pour un dirigeant pour obtenir de l'argent.",
      indices: [
        { type: "expediteur", texte: "Une adresse Gmail personnelle pour un dirigeant, ce n'est pas normal." },
        { type: "demande", texte: "Acheter des cartes cadeaux et envoyer les codes : demande totalement inhabituelle." },
        { type: "urgence", texte: "Urgent, confidentiel, injoignable, un vendredi en fin de journée : tout est fait pour t'isoler." }
      ],
      reflexe: "Vérifie par un autre canal (téléphone connu, en personne) et signale le message. Personne ne te reprochera d'avoir vérifié."
    },
    {
      id: "sms-code-banque",
      canal: "sms",
      de: { nom: "Banque Horizon", adresse: "BqHorizon" },
      date: "Aujourd'hui, 12:30",
      corps: [
        "Votre code de connexion Banque Horizon est 482913. Il expire dans 5 minutes. Ne le communiquez jamais à personne, même à un conseiller."
      ],
      verdict: "fiable",
      resume: "Si tu viens de te connecter à ta banque, ce SMS est normal : aucun lien, et il rappelle de ne jamais partager le code.",
      indices: [
        { type: "lien", texte: "Aucun lien à cliquer, aucune action demandée." },
        { type: "demande", texte: "Le message te dit justement de ne pas transmettre le code." },
        { type: "forme", texte: "Attention : si tu n'as rien demandé, quelqu'un essaie peut-être d'accéder à ton compte. Contacte ta banque via son numéro officiel." }
      ],
      reflexe: "Un code reçu sans l'avoir demandé ? Ne le donne à personne, même si on t'appelle « de la banque »."
    },
    {
      id: "mail-facture-zip",
      canal: "mail",
      de: { nom: "Service Comptabilité", adresse: "factures@fourniture-bureau-pro.net" },
      objet: "RELANCE : Facture impayée n°48213 — avant poursuites",
      date: "Mercredi, 09:18",
      corps: [
        "Madame, Monsieur,",
        "Sauf erreur de notre part, la facture ci-jointe reste impayé malgré nos relances.",
        "Sans réglement sous 48h, le dossier sera transmis a notre service contentieux.",
        "Veuillez ouvrir la facture en pièce jointe pour vérifier le montant."
      ],
      pieceJointe: "Facture_48213.zip",
      verdict: "piege",
      resume: "Une pièce jointe compressée envoyée par un fournisseur inconnu, avec menace : elle peut contenir un logiciel malveillant.",
      indices: [
        { type: "piece-jointe", texte: "Un fichier .zip pour une « facture » : un vrai fournisseur envoie un PDF, et via les canaux habituels." },
        { type: "urgence", texte: "« Avant poursuites », « sous 48h » : la menace sert à te faire ouvrir le fichier." },
        { type: "forme", texte: "Fautes d'orthographe et formule générique « Madame, Monsieur »." }
      ],
      reflexe: "N'ouvre pas la pièce jointe. Transfère le mail à la comptabilité ou au service IT pour vérification."
    },
    {
      id: "mail-partage-document",
      canal: "mail",
      de: { nom: "Julie (via Partage Docs)", adresse: "no-reply@partage-docs.co" },
      objet: "Julie a partagé « Primes 2027.xlsx » avec vous",
      date: "Jeudi, 14:05",
      corps: [
        "Julie vous a invité à consulter le document suivant :",
        "📄 Primes 2027.xlsx",
        "Connectez-vous avec votre compte professionnel pour y accéder."
      ],
      lien: { texte: "Ouvrir le document", url: "https://{{domaine}}.partage-docs.co/connexion" },
      verdict: "piege",
      resume: "Faux partage de document : la page de « connexion » sert à voler ton identifiant et ton mot de passe.",
      indices: [
        { type: "lien", texte: "Le lien contient « {{domaine}} » au début, mais le vrai site est ce qui précède le premier « / » : « partage-docs.co »." },
        { type: "demande", texte: "On te demande de te connecter pour voir un fichier : c'est là que le mot de passe est volé." },
        { type: "forme", texte: "Un titre qui attire la curiosité (« Primes ») : c'est un appât." }
      ],
      reflexe: "Si tu attends un document, demande à la personne par un autre canal. Ne saisis jamais ton mot de passe après avoir cliqué sur un lien reçu."
    },
    {
      id: "mail-maintenance-it",
      canal: "mail",
      de: { nom: "Service IT", adresse: "it@{{domaine}}" },
      objet: "Maintenance planifiée jeudi soir",
      date: "Lundi, 11:20",
      corps: [
        "Bonjour,",
        "Une maintenance de la messagerie aura lieu jeudi de 19 h à 21 h. Le service sera indisponible pendant ce créneau.",
        "Aucune action n'est nécessaire de votre part.",
        "Le service IT"
      ],
      verdict: "fiable",
      resume: "Message d'information classique : bon expéditeur, rien à cliquer, rien à fournir.",
      indices: [
        { type: "expediteur", texte: "Adresse interne correcte : « @{{domaine}} »." },
        { type: "demande", texte: "« Aucune action n'est nécessaire » : rien ne t'est demandé." },
        { type: "urgence", texte: "Annoncé à l'avance, sans pression." }
      ],
      reflexe: "Un doute malgré tout ? Appelle le service IT au numéro habituel, pas à un numéro donné dans le mail."
    }
  ]
};
