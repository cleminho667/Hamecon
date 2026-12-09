/*
 * MODULE 2 — « Que fais-tu ? »
 * ------------------------------------------------------------------
 * Situations concrètes liées à NIS2. Contenu FICTIF, sans information interne.
 *
 * Pour modifier / ajouter une situation, copier un bloc { ... } :
 *   id         identifiant unique
 *   icone      un emoji
 *   titre      titre court
 *   situation  le contexte (liste de paragraphes)
 *   question   la question posée
 *   choix      3 ou 4 réponses : { texte, correct (true/false), retour }
 *              "retour" s'affiche quand on choisit cette réponse.
 *              Une seule réponse correcte par situation.
 *   reflexe    l'action concrète à retenir
 *   delai      (optionnel) rappel de délai, affiché en encadré
 *   ordreFixe  (optionnel) true pour ne pas mélanger les réponses
 *   toujours   (optionnel) true pour proposer cette situation à chaque partie (en dernier)
 *
 * Les contacts (service IT, numéro d'urgence...) restent génériques : les
 * remplacer par les vrais contacts internes uniquement après validation.
 */
window.HAMECON = window.HAMECON || {};
window.HAMECON.queFaisTu = {
  titre: "Que fais-tu ?",
  consigne: "Six situations du quotidien, tirées au hasard. Pour chacune, choisis le meilleur réflexe. Il n'y a pas de piège sur la forme : on cherche juste la bonne action.",
  contact: "le service IT (ou le numéro d'urgence informatique)",
  // Nombre de situations par partie (≈ 5 minutes). Les situations « toujours »
  // sont incluses à chaque fois, les autres sont tirées au hasard.
  tirage: 6,
  situations: [
    {
      id: "ecran-suspect",
      icone: "🖥️",
      titre: "Un écran suspect",
      situation: [
        "Tu reviens de pause. Sur ton ordinateur, un message plein écran annonce que tes fichiers sont « chiffrés » et réclame un paiement. Certains dossiers ont des noms bizarres."
      ],
      question: "Que fais-tu en premier ?",
      choix: [
        { texte: "J'éteins l'ordinateur et je le rallume.", correct: false, retour: "Éteindre peut effacer des traces utiles pour comprendre l'attaque, et ça n'arrête pas la propagation sur le réseau." },
        { texte: "Je débranche le câble réseau / coupe le Wi-Fi, sans éteindre, et j'appelle le service IT.", correct: true, retour: "Exactement. Couper le réseau limite la propagation, laisser allumé conserve les traces, et l'IT peut agir vite." },
        { texte: "Je paie, c'est le plus rapide pour récupérer mes fichiers.", correct: false, retour: "Ne paie jamais : rien ne garantit la récupération, et ça finance les attaquants. Cette décision ne revient pas à un employé." },
        { texte: "J'essaie de régler ça moi-même avant d'en parler.", correct: false, retour: "Chaque minute compte : l'entreprise doit être alertée tout de suite pour contenir l'attaque." }
      ],
      reflexe: "Isoler (couper le réseau), ne pas éteindre, prévenir immédiatement {{contact}}.",
      delai: "Plus l'alerte interne est rapide, plus l'entreprise a de temps pour réagir et respecter ses obligations NIS2."
    },
    {
      id: "cle-usb",
      icone: "💾",
      titre: "Une clé USB trouvée",
      situation: [
        "Sur le parking, tu trouves une clé USB étiquetée « Salaires 2027 ». Personne aux alentours."
      ],
      question: "Que fais-tu ?",
      choix: [
        { texte: "Je la branche sur mon ordinateur pour retrouver son propriétaire.", correct: false, retour: "C'est exactement ce qu'espère un attaquant : une clé piégée peut installer un logiciel malveillant dès qu'on la branche." },
        { texte: "Je la branche sur mon ordinateur personnel, pour ne pas risquer celui du travail.", correct: false, retour: "Ton appareil personnel peut aussi être infecté, et tu pourrais ensuite contaminer le réseau de l'entreprise." },
        { texte: "Je la remets au service IT sans la brancher.", correct: true, retour: "Parfait. L'IT pourra l'analyser en sécurité et, si c'est une tentative d'attaque, prévenir tout le monde." },
        { texte: "Je la jette à la poubelle.", correct: false, retour: "Mieux que la brancher, mais l'IT ne saura pas qu'une tentative a peut-être visé l'entreprise." }
      ],
      reflexe: "Ne jamais brancher un support inconnu. Prévenir {{contact}} et lui remettre la clé."
    },
    {
      id: "vendredi-soir",
      icone: "🌙",
      titre: "Un incident un vendredi soir",
      situation: [
        "Vendredi, 18 h 30. En partant, tu remarques que tu ne peux plus accéder au serveur de fichiers et qu'un collègue a reçu des mails envoyés « depuis ton adresse » que tu n'as jamais écrits.",
        "Le week-end commence et tu n'es pas sûr que ce soit grave."
      ],
      question: "Que fais-tu ?",
      choix: [
        { texte: "J'attends lundi : ce n'est peut-être rien et je ne veux déranger personne.", correct: false, retour: "Attendre lundi, c'est 60 heures perdues. Avec NIS2, l'entreprise n'a que 24 h pour envoyer une alerte aux autorités en cas d'incident important." },
        { texte: "Je préviens tout de suite le contact d'urgence informatique, même si je ne suis pas sûr.", correct: true, retour: "Oui. Un doute suffit pour alerter. C'est à l'équipe de juger la gravité, et chaque heure compte." },
        { texte: "J'envoie un mail à mon chef, il le lira lundi.", correct: false, retour: "Bonne intention, mais un mail lu lundi ne permet pas de réagir à temps. Utilise le contact d'urgence prévu." }
      ],
      reflexe: "Au moindre doute, alerter immédiatement, même le soir ou le week-end. Mieux vaut une fausse alerte qu'un incident caché.",
      delai: "NIS2 : alerte précoce aux autorités sous 24 h, notification complète sous 72 h, rapport final sous 1 mois. Ces délais démarrent dès que l'entreprise a connaissance de l'incident."
    },
    {
      id: "mot-de-passe-saisi",
      icone: "🔑",
      titre: "Oups, j'ai cliqué",
      situation: [
        "Tu as cliqué sur un lien dans un mail et saisi ton identifiant et ton mot de passe sur la page qui s'est ouverte. Quelques secondes plus tard, tu te rends compte que l'adresse du site était bizarre."
      ],
      question: "Que fais-tu ?",
      choix: [
        { texte: "Je ne dis rien, j'ai honte et ce n'est sûrement pas grave.", correct: false, retour: "C'est humain, mais le silence laisse le temps à l'attaquant d'utiliser ton compte. Personne ne te reprochera de l'avoir signalé." },
        { texte: "Je change mon mot de passe et je préviens immédiatement le service IT.", correct: true, retour: "Le bon réflexe. Plus c'est rapide, moins l'attaquant a de temps. Signaler une erreur, c'est aider tout le monde." },
        { texte: "Je change juste mon mot de passe, ça suffit.", correct: false, retour: "C'est un bon début, mais l'IT doit savoir : l'attaquant a peut-être déjà agi, et d'autres collègues ont pu recevoir le même mail." }
      ],
      reflexe: "Changer le mot de passe et prévenir {{contact}} tout de suite. Une erreur signalée vite est une erreur rattrapée."
    },
    {
      id: "faux-support",
      icone: "📞",
      titre: "Un appel du « support »",
      situation: [
        "Ton téléphone sonne. « Bonjour, ici le support informatique de votre fournisseur. Nous détectons un virus sur votre poste. Installez ce petit logiciel pour que je puisse le supprimer à distance. »"
      ],
      question: "Que fais-tu ?",
      choix: [
        { texte: "J'installe le logiciel, il a l'air de savoir de quoi il parle.", correct: false, retour: "C'est une arnaque classique : le logiciel donne à l'attaquant le contrôle complet de ton ordinateur." },
        { texte: "Je raccroche et je rappelle le service IT via le numéro interne habituel.", correct: true, retour: "Parfait. Tu vérifies par un canal que tu connais, et l'IT saura qu'une tentative est en cours." },
        { texte: "Je lui demande son nom et son numéro pour le rappeler.", correct: false, retour: "Le numéro qu'il te donnera mènera à l'escroc. Utilise toujours un numéro que tu connais déjà." }
      ],
      reflexe: "Ne jamais installer un logiciel à la demande d'un appel imprévu. Raccrocher et vérifier via le numéro habituel."
    },
    {
      id: "portable-vole",
      icone: "🎒",
      titre: "Ordinateur portable volé",
      situation: [
        "Samedi, en rentrant d'un déplacement, tu te rends compte que ton sac avec l'ordinateur portable du travail a été volé dans le train."
      ],
      question: "Que fais-tu ?",
      choix: [
        { texte: "J'attends lundi pour en parler au bureau.", correct: false, retour: "Pendant ce temps, quelqu'un pourrait accéder aux données ou à tes comptes. Il faut prévenir tout de suite." },
        { texte: "Je préviens immédiatement le contact d'urgence informatique, puis je porte plainte.", correct: true, retour: "Oui. L'IT peut bloquer l'appareil et tes accès à distance, et la plainte sera utile ensuite." },
        { texte: "Je ne dis rien, l'ordinateur a un mot de passe, ça suffit.", correct: false, retour: "Un mot de passe ne protège pas de tout. L'IT doit savoir pour bloquer les accès et vérifier les risques." }
      ],
      reflexe: "Perte ou vol d'un appareil professionnel : prévenir {{contact}} tout de suite, même le week-end.",
      delai: "La perte d'un appareil contenant des données peut être un incident à signaler. Plus l'entreprise le sait tôt, mieux elle peut réagir."
    },
    {
      id: "mot-de-passe-collegue",
      icone: "🤝",
      titre: "Un collègue te demande ton mot de passe",
      situation: [
        "Tu pars en congé demain. Un collègue sympa te propose : « Donne-moi ton mot de passe, comme ça je pourrai répondre à tes mails urgents pendant ton absence. »"
      ],
      question: "Que fais-tu ?",
      choix: [
        { texte: "Je lui donne, c'est un collègue de confiance.", correct: false, retour: "Même entre collègues, un mot de passe est personnel : tout ce qui est fait avec ton compte est fait en ton nom." },
        { texte: "Je refuse gentiment et je mets en place un message d'absence ou une délégation via le service IT.", correct: true, retour: "Parfait. Il existe des solutions prévues pour ça, sans partager de mot de passe." },
        { texte: "Je l'écris sur un post-it collé sur mon écran pour qu'il le trouve.", correct: false, retour: "Encore plus risqué : n'importe qui passant par là pourrait le lire." }
      ],
      reflexe: "Un mot de passe ne se partage jamais. Pour une absence : message d'absence, ou délégation à demander en contactant {{contact}}."
    },
    {
      id: "porte-badge",
      icone: "🚪",
      titre: "Quelqu'un te suit à la porte",
      situation: [
        "Tu entres dans le bâtiment avec ton badge. Une personne que tu ne connais pas, les bras chargés de cartons, te demande de lui tenir la porte : « J'ai oublié mon badge, merci ! »"
      ],
      question: "Que fais-tu ?",
      choix: [
        { texte: "Je tiens la porte, ce serait impoli de refuser.", correct: false, retour: "C'est exactement la technique utilisée pour entrer sans autorisation : profiter de notre politesse." },
        { texte: "Je lui propose poliment de passer par l'accueil, qui pourra l'aider.", correct: true, retour: "Oui : poli et sûr. Une personne autorisée sera accueillie sans problème." },
        { texte: "Je la laisse entrer mais je la surveille de loin.", correct: false, retour: "Une fois à l'intérieur, il est trop tard : elle peut accéder à des bureaux ou à du matériel." }
      ],
      reflexe: "Ne fais pas entrer une personne inconnue avec ton badge : oriente-la vers l'accueil."
    },
    {
      id: "wifi-public",
      icone: "📶",
      titre: "Le Wi-Fi gratuit de la gare",
      situation: [
        "Tu attends ton train et tu dois envoyer d'urgence un dossier client. Un réseau « Gare_WiFi_Gratuit » est disponible, sans mot de passe."
      ],
      question: "Que fais-tu ?",
      choix: [
        { texte: "Je me connecte et j'envoie le dossier, c'est rapide.", correct: false, retour: "Un Wi-Fi ouvert peut être faux ou espionné : tes échanges peuvent être interceptés." },
        { texte: "J'utilise le partage de connexion de mon téléphone (ou le VPN de l'entreprise).", correct: true, retour: "Bon réflexe : ta connexion reste privée." },
        { texte: "Je me connecte, mais seulement pour consulter mes mails.", correct: false, retour: "Même consulter ses mails expose ton identifiant et ton mot de passe sur un réseau non sûr." }
      ],
      reflexe: "Évite les Wi-Fi publics pour le travail : utilise le partage de connexion de ton téléphone ou le VPN."
    },
    {
      id: "notification-mfa",
      icone: "📲",
      titre: "Une demande de validation inattendue",
      situation: [
        "Le soir, ton téléphone affiche une notification : « Approuvez-vous cette connexion à votre compte professionnel ? ». Tu n'es pas en train de te connecter. Elle revient trois fois."
      ],
      question: "Que fais-tu ?",
      choix: [
        { texte: "J'appuie sur « Approuver » pour que ça s'arrête.", correct: false, retour: "C'est ce qu'espère l'attaquant : il a déjà ton mot de passe et attend juste ta validation." },
        { texte: "Je refuse, je préviens le service IT et je change mon mot de passe.", correct: true, retour: "Exactement. Ces demandes veulent dire que quelqu'un connaît probablement ton mot de passe." },
        { texte: "Je refuse et je n'en parle à personne.", correct: false, retour: "Refuser est bien, mais ton mot de passe est sans doute compromis : l'IT doit le savoir." }
      ],
      reflexe: "Ne valide jamais une connexion que tu n'as pas demandée. Refuse, change ton mot de passe et préviens {{contact}}."
    },
    {
      id: "delais-nis2",
      ordreFixe: true, // ne pas mélanger les réponses
      toujours: true,  // toujours proposée, en dernier
      icone: "⏱️",
      titre: "Les délais NIS2",
      situation: [
        "Un incident important touche l'entreprise. NIS2 impose de prévenir les autorités dans des délais précis, à partir du moment où l'entreprise en a connaissance."
      ],
      question: "Sous combien de temps l'entreprise doit-elle envoyer une première alerte ?",
      choix: [
        { texte: "24 heures", correct: true, retour: "Oui : une alerte précoce sous 24 h, puis une notification complète sous 72 h, et un rapport final sous 1 mois." },
        { texte: "72 heures", correct: false, retour: "72 h, c'est le délai de la notification complète. La première alerte, elle, doit partir sous 24 h." },
        { texte: "1 semaine", correct: false, retour: "Beaucoup trop long : la première alerte doit partir sous 24 h." },
        { texte: "Il n'y a pas de délai", correct: false, retour: "Si : 24 h pour l'alerte précoce, 72 h pour la notification, 1 mois pour le rapport final." }
      ],
      reflexe: "Ton rôle : alerter en interne tout de suite. C'est ce qui permet à l'entreprise de tenir ces délais.",
      delai: "24 h : alerte précoce · 72 h : notification · 1 mois : rapport final."
    }
  ],
  // Rappel affiché dans le bilan
  frise: [
    { quand: "Tout de suite", quoi: "Toi : tu alertes en interne, même en cas de doute." },
    { quand: "24 h", quoi: "L'entreprise envoie une alerte précoce aux autorités." },
    { quand: "72 h", quoi: "Elle envoie une notification complète de l'incident." },
    { quand: "1 mois", quoi: "Elle remet un rapport final." }
  ]
};
