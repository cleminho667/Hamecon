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
 * {{entreprise}}, {{domaine}} (ex. exemple-sa.be) et {{marque}} (le domaine
 * sans extension, ex. exemple-sa) sont remplacés automatiquement par les
 * valeurs ci-dessous : changer ici le nom fictif de l'entreprise.
 */
window.HAMECON = window.HAMECON || {};
window.HAMECON.repereLePiege = {
  titre: "Repère le piège",
  consigne: "Lis chaque message comme si tu le recevais. Fiable ou piège ? Après chaque réponse, on te montre les indices.",
  entreprise: { nom: "Exemple SA", domaine: "exemple-sa.be", marque: "exemple-sa" },
  // Nombre de messages tirés au hasard à chaque partie (≈ 5 minutes).
  // Ajouter des messages ci-dessous suffit : on retombe moins souvent sur les mêmes.
  tirage: { pieges: 5, fiables: 3 },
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
    },
    {
      id: "sms-remboursement-impots",
      canal: "sms",
      de: { nom: "Admin-Fiscale", adresse: "Admin-Fiscale" },
      date: "Hier, 19:41",
      corps: [
        "Administration fiscale : vous avez droit à un remboursement de 248,60 €. Complétez vos coordonnées bancaires avant ce soir minuit pour le recevoir."
      ],
      lien: { texte: "remboursement-impot-be.com", url: "https://remboursement-impot-be.com/dossier" },
      verdict: "piege",
      resume: "Une bonne nouvelle qui demande tes coordonnées bancaires via un lien : c'est l'appât classique du faux remboursement.",
      indices: [
        { type: "lien", texte: "Une administration n'envoie pas de lien vers un site en .com pour un remboursement." },
        { type: "demande", texte: "On te demande tes coordonnées bancaires par SMS : l'administration les a déjà ou passe par son espace sécurisé." },
        { type: "urgence", texte: "« Avant ce soir minuit » : la pression empêche de vérifier." }
      ],
      reflexe: "Ne clique pas. Connecte-toi toi-même au site officiel de l'administration, en tapant l'adresse."
    },
    {
      id: "mail-compte-rendu-collegue",
      canal: "mail",
      de: { nom: "Thomas Lemaire", adresse: "thomas.lemaire@{{domaine}}" },
      objet: "Compte rendu de la réunion de ce matin",
      date: "Jeudi, 11:47",
      corps: [
        "Salut,",
        "Comme convenu tout à l'heure, voici le compte rendu de la réunion d'équipe. Dis-moi si j'ai oublié quelque chose.",
        "Bonne fin de journée,",
        "Thomas"
      ],
      pieceJointe: "CR_reunion_equipe.pdf",
      verdict: "fiable",
      resume: "Message attendu, d'un collègue, avec l'adresse interne et une pièce jointe PDF annoncée : rien d'anormal.",
      indices: [
        { type: "expediteur", texte: "Adresse interne correcte : « @{{domaine}} »." },
        { type: "piece-jointe", texte: "Un PDF annoncé « comme convenu » : tu attendais ce document." },
        { type: "forme", texte: "Ton habituel, aucune urgence, aucune demande inhabituelle." }
      ],
      reflexe: "Une pièce jointe que tu n'attendais pas, même d'un collègue ? Demande-lui de vive voix avant de l'ouvrir."
    },
    {
      id: "mail-changement-iban",
      canal: "mail",
      de: { nom: "Fourniture Bureau Pro — Comptabilité", adresse: "compta@fourniture-bureaupro.be" },
      objet: "Changement de coordonnées bancaires",
      date: "Mardi, 15:22",
      corps: [
        "Bonjour,",
        "Suite à un changement de banque, merci de mettre à jour nos coordonnées et d'effectuer le règlement des prochaines factures sur notre nouveau compte : BE71 0000 0000 0069.",
        "Le paiement de la facture en cours doit être fait cette semaine sur ce nouveau compte.",
        "Merci de traiter ce changement en priorité et de ne pas tenir compte des anciennes coordonnées."
      ],
      verdict: "piege",
      resume: "C'est une « fraude au RIB » : un faux fournisseur essaie de détourner les paiements vers son compte.",
      indices: [
        { type: "expediteur", texte: "Le domaine ressemble à celui du vrai fournisseur, à un tiret près (« bureaupro » au lieu de « bureau-pro »)." },
        { type: "demande", texte: "Un changement d'IBAN par simple mail : à vérifier systématiquement." },
        { type: "urgence", texte: "« En priorité », « cette semaine » : on veut éviter que tu vérifies." }
      ],
      reflexe: "Tout changement de coordonnées bancaires se vérifie par téléphone, au numéro habituel du fournisseur (pas celui du mail)."
    },
    {
      id: "sms-nouveau-numero",
      canal: "sms",
      de: { nom: "Numéro inconnu", adresse: "+32 465 00 00 00" },
      date: "Aujourd'hui, 17:05",
      corps: [
        "Coucou c'est moi, j'ai cassé mon téléphone, voici mon nouveau numéro. Tu peux m'aider ? J'ai une facture urgente à payer aujourd'hui et je n'ai pas accès à mon appli bancaire. Je te rembourse demain 🙏"
      ],
      verdict: "piege",
      resume: "Arnaque au « nouveau numéro » : l'escroc se fait passer pour un proche pour obtenir de l'argent.",
      indices: [
        { type: "expediteur", texte: "Un numéro inconnu qui ne dit même pas son prénom." },
        { type: "demande", texte: "Payer une facture pour quelqu'un : demande inhabituelle." },
        { type: "urgence", texte: "« Aujourd'hui », « urgent », un emoji qui joue sur l'émotion." }
      ],
      reflexe: "Appelle ton proche sur son ancien numéro ou pose-lui une question que seul lui connaît. Ne paie rien avant."
    },
    {
      id: "mail-bon-achat",
      canal: "mail",
      de: { nom: "Avantages du personnel", adresse: "avantages@{{marque}}-rh-avantages.com" },
      objet: "🎁 Un bon d'achat de 200 € pour chaque employé",
      date: "Lundi, 09:02",
      corps: [
        "Bonjour,",
        "Pour vous remercier de votre engagement cette année, la direction offre à chaque employé un bon d'achat de 200 €.",
        "Pour le recevoir, répondez à notre courte enquête de satisfaction et connectez-vous avec vos identifiants professionnels. Offre limitée aux 100 premiers inscrits !"
      ],
      lien: { texte: "Recevoir mon bon d'achat", url: "https://{{marque}}-rh-avantages.com/enquete" },
      verdict: "piege",
      resume: "Une offre trop belle, limitée dans le temps, qui demande tes identifiants : c'est un appât.",
      indices: [
        { type: "expediteur", texte: "Le domaine commence par « {{marque}} » mais se termine par « -rh-avantages.com » : ce n'est pas l'entreprise." },
        { type: "lien", texte: "Le lien demande de se connecter avec ses identifiants professionnels sur un site externe." },
        { type: "forme", texte: "Trop beau pour être vrai, « limité aux 100 premiers » : on joue sur l'envie et la vitesse." }
      ],
      reflexe: "Une vraie annonce de la direction passe par les canaux habituels. Au moindre doute, demande aux RH et signale le mail."
    },
    {
      id: "mail-reservation-salle",
      canal: "mail",
      de: { nom: "Réservation de salles", adresse: "salles@{{domaine}}" },
      objet: "Confirmation : salle Écluse, mardi 14 h – 15 h",
      date: "Vendredi, 10:15",
      corps: [
        "Votre réservation est confirmée.",
        "Salle Écluse (2e étage) — mardi de 14 h à 15 h.",
        "Pour modifier ou annuler, utilisez l'outil de réservation habituel."
      ],
      verdict: "fiable",
      resume: "Confirmation automatique d'une action que tu viens de faire, depuis une adresse interne, sans lien ni demande.",
      indices: [
        { type: "expediteur", texte: "Adresse interne correcte : « @{{domaine}} »." },
        { type: "forme", texte: "Message attendu : il confirme une réservation que tu as faite." },
        { type: "demande", texte: "Rien n'est demandé, on te renvoie vers l'outil habituel." }
      ],
      reflexe: "Une confirmation pour une réservation que tu n'as jamais faite ? Là, il faut se méfier et vérifier."
    },
    {
      id: "sms-rappel-rdv",
      canal: "sms",
      de: { nom: "Cabinet dentaire", adresse: "+32 2 000 00 00" },
      date: "Aujourd'hui, 10:00",
      corps: [
        "Rappel : vous avez rendez-vous demain à 9 h 30 au cabinet du Dr Martin. En cas d'empêchement, merci d'appeler le cabinet."
      ],
      verdict: "fiable",
      resume: "Simple rappel d'un rendez-vous que tu as pris : pas de lien, pas de paiement, pas de donnée demandée.",
      indices: [
        { type: "lien", texte: "Aucun lien à cliquer." },
        { type: "demande", texte: "On te demande seulement d'appeler si besoin, au numéro que tu connais." },
        { type: "forme", texte: "Message attendu, en lien avec un rendez-vous que tu as réellement pris." }
      ],
      reflexe: "Même un rappel légitime ne demande jamais de payer ou de saisir des données via un lien."
    },
    {
      id: "mail-qr-code-mfa",
      canal: "mail",
      de: { nom: "Sécurité des comptes", adresse: "securite@auth-{{marque}}.net" },
      objet: "Action obligatoire : réactivez la double authentification",
      date: "Mercredi, 08:31",
      corps: [
        "Bonjour,",
        "Suite à une mise à jour de sécurité, votre double authentification doit être réactivée avant vendredi.",
        "Scannez le QR code ci-dessous avec votre téléphone et suivez les instructions."
      ],
      lien: { texte: "▦ QR code à scanner", url: "https://auth-{{marque}}.net/mfa (adresse cachée dans le QR code)" },
      verdict: "piege",
      resume: "Le QR code cache l'adresse du site : c'est une technique pour contourner les filtres et voler tes identifiants.",
      indices: [
        { type: "lien", texte: "Un QR code empêche de voir l'adresse avant de scanner, et on le scanne avec son téléphone, souvent moins protégé." },
        { type: "expediteur", texte: "Le domaine « auth-{{marque}}.net » n'est pas celui de l'entreprise." },
        { type: "urgence", texte: "« Obligatoire », « avant vendredi » : la pression est là." }
      ],
      reflexe: "Ne scanne pas un QR code reçu par mail pour te connecter. Vérifie auprès du service IT."
    }
  ]
};
