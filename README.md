# Hameçon ?

Outil de sensibilisation au phishing et à NIS2 : une petite application web **mobile-first**, accessible par simple lien, **sans compte ni collecte de données personnelles**. Chaque module se fait en 5 minutes.

## Modules

| # | Module | État |
|---|--------|------|
| 1 | **Repère le piège** : 16 mails et SMS fictifs (8 tirés au hasard par partie : 5 pièges, 3 fiables) à trier, avec explication immédiate | ✅ v1 |
| 2 | **Que fais-tu ?** : 11 situations NIS2 à choix (6 par partie, dont toujours les délais 24 h / 72 h / 1 mois) : écran suspect, clé USB, incident un vendredi soir, mot de passe saisi, faux support, portable volé, partage de mot de passe, talonnage à la porte, Wi-Fi public, validation MFA inattendue | ✅ v1 |
| 3 | **Comment signaler ?** : le geste en 3 temps (ne clique pas, signale, supprime) puis un quiz vrai/faux de 6 questions | ✅ |
| 4 | **Après la simulation** : page affichée après un clic sur le faux mail de l'exercice (pop-up : une phrase, 3 indices max, une action, un lien vers le mini-jeu ; aucun champ de saisie ; comptage anonyme optionnel) + page « Bravo » pour ceux qui signalent | ✅ v1 |

## Tester en local

Aucune installation : ouvrir `index.html` dans un navigateur (double-clic). Pas de build, pas de dépendance.

## Modifier le contenu (sans coder)

Tout le texte est dans le dossier `data/` :

- `data/app.js` : textes de l'accueil, liste des modules, familles d'indices.
- `data/repere-le-piege.js` : les messages du module 1. Le haut du fichier explique chaque champ ; pour ajouter un message, copier un bloc `{ ... }` et l'adapter.
- `data/que-fais-tu.js` : les situations du module 2 (même principe) et la frise des délais affichée dans le bilan.
- `data/a-propos.js` : la page « À propos et confidentialité » (les mentions entre crochets sont à compléter).
- `data/signaler.js` : le module « Comment signaler ? ». **À compléter** : la façon de signaler dans l'entreprise (`signalement`).
- `data/simulation.js` : les campagnes de simulation (pop-up), les textes de transparence et la page « Bravo ».

Le nom fictif de l'entreprise (`Exemple SA`, `exemple-sa.be`) se change à un seul endroit, dans `data/repere-le-piege.js`.

⚠️ Tous les contenus doivent rester **fictifs** : aucune information interne confidentielle. Contenu à valider par M. Delhuvenne avant diffusion.

## Simulation de phishing (module 3)

- Lien à mettre dans le faux mail : `https://<site>/#/simulation?c=<campagne>` (campagnes : `colis`, `mot-de-passe`, `document-partage`, à éditer dans `data/simulation.js`).
- **Le même lien pour tout le monde** : ne jamais y ajouter d'e-mail, de numéro d'employé ou de jeton individuel.
- Lien à mettre dans la réponse du service IT à ceux qui **signalent** le mail : `https://<site>/#/bravo`.
- `#/simulation` sans paramètre explique l'exercice et montre des aperçus du pop-up (non comptés).

### Comptage anonyme des clics

Désactivé par défaut (`compteur.url` vide dans `data/simulation.js` : rien n'est envoyé). Si on le renseigne, l'app envoie une seule requête `GET <url>?campagne=<id>` par session, **sans cookie ni référent**. Le service qui reçoit cette requête doit seulement incrémenter un compteur par campagne, sans enregistrer d'adresse IP ni d'identifiant. Le choix de ce service se fait avec le DPO (RGPD, CCT n°81).

L'indicateur principal reste le **taux de signalement** et son délai, mesurés côté messagerie (nombre de signalements reçus par le service IT), pas par cette app.

Modèles des faux mails, annonce, réponse « Bravo » et bilan : voir [`docs/simulation/`](docs/simulation/README.md).

## Tirage au hasard

Chaque partie tire au hasard parmi tous les contenus (réglages `tirage` en haut de `data/repere-le-piege.js` et `data/que-fais-tu.js`). Ajouter des messages ou des situations suffit pour varier davantage, sans allonger une partie.

## Lien direct vers un type d'indice

`#/repere-le-piege?indice=lien` lance un entraînement ciblé sur un seul type d'indice (`expediteur`, `lien`, `urgence`, `demande`, `piece-jointe`, `forme`). C'est ce lien que le pop-up de la simulation (module 3) utilisera.

## Structure

```
index.html            page unique
css/style.css         styles (mobile-first)
data/                 contenus éditables, un fichier par module
js/util.js            fonctions partagées
js/app.js             routeur (#/...) et page d'accueil
js/modules/           un moteur par module
```

## Installable et hors connexion

L'app peut être ajoutée à l'écran d'accueil du téléphone (`manifest.webmanifest`, icônes dans `icons/`). Une fois ouverte une première fois, elle fonctionne sans connexion grâce au service worker (`sw.js`) : les pages s'affichent depuis le cache et la dernière version est téléchargée en arrière-plan pour la visite suivante. Cela ne marche qu'une fois le site publié en `https` ; en ouvrant `index.html` en local, l'app fonctionne normalement mais sans mode hors connexion.

Si un nouveau fichier est ajouté au site, l'ajouter aussi à la liste `FICHIERS` de `sw.js` pour qu'il soit disponible hors connexion dès la première visite.

## Accessibilité

Vérifiée avec axe-core (WCAG 2.1 A et AA) sur tous les écrans, sur mobile et sur ordinateur : aucune violation. Navigation complète au clavier, lien « Aller au contenu », animations coupées si le système le demande, compatible avec le mode contraste élevé.

## Héberger

Site 100 % statique : GitHub Pages, Netlify, ou n'importe quel serveur web. Un workflow GitHub Pages est fourni (`.github/workflows/pages.yml`) : l'activer dans *Settings > Pages > Source : GitHub Actions*. Note : GitHub Pages sur un dépôt privé demande un compte payant ; gratuit une fois le dépôt public.

## Confidentialité

- Aucun cookie, aucun traceur, aucune requête vers un service externe.
- Les réponses et le score restent dans le navigateur et ne sont envoyés nulle part.
- Le seul comptage prévu (module 3) est un compteur **anonyme et agrégé** des clics, désactivé par défaut, annoncé à tous, conformément au RGPD et à la CCT n°81.
