# Hameçon ?

Outil de sensibilisation au phishing et à NIS2 : une petite application web **mobile-first**, accessible par simple lien, **sans compte ni collecte de données personnelles**. Chaque module se fait en 5 minutes.

## Modules

| # | Module | État |
|---|--------|------|
| 1 | **Repère le piège** : mails et SMS fictifs à trier (fiable / piège) avec explication immédiate | ✅ v1 |
| 2 | **Que fais-tu ?** : 6 situations NIS2 à choix (écran suspect, clé USB trouvée, incident un vendredi soir, mot de passe saisi, faux support, délais 24 h / 72 h / 1 mois) | ✅ v1 |
| 3 | **Après la simulation** : page affichée après un clic sur le faux mail de l'exercice (une phrase, 3 indices max, une action, un lien vers le mini-jeu) | 🔜 |

## Tester en local

Aucune installation : ouvrir `index.html` dans un navigateur (double-clic). Pas de build, pas de dépendance.

## Modifier le contenu (sans coder)

Tout le texte est dans le dossier `data/` :

- `data/app.js` : textes de l'accueil, liste des modules, familles d'indices.
- `data/repere-le-piege.js` : les messages du module 1. Le haut du fichier explique chaque champ ; pour ajouter un message, copier un bloc `{ ... }` et l'adapter.
- `data/que-fais-tu.js` : les situations du module 2 (même principe) et la frise des délais affichée dans le bilan.

Le nom fictif de l'entreprise (`Exemple SA`, `exemple-sa.be`) se change à un seul endroit, dans `data/repere-le-piege.js`.

⚠️ Tous les contenus doivent rester **fictifs** : aucune information interne confidentielle. Contenu à valider par M. Delhuvenne avant diffusion.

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

## Héberger

Site 100 % statique : GitHub Pages, Netlify, ou n'importe quel serveur web. Un workflow GitHub Pages est fourni (`.github/workflows/pages.yml`) : l'activer dans *Settings > Pages > Source : GitHub Actions*. Note : GitHub Pages sur un dépôt privé demande un compte payant ; gratuit une fois le dépôt public.

## Confidentialité

- Aucun cookie, aucun traceur, aucune requête vers un service externe.
- Les réponses et le score restent dans le navigateur et ne sont envoyés nulle part.
- Le seul comptage prévu (module 3) est un compteur **anonyme et agrégé** des clics, annoncé à tous, conformément au RGPD et à la CCT n°81.
