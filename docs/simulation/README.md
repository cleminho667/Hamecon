# Kit de la simulation de phishing

Modèles prêts à l'emploi pour l'exercice. **Tous les textes sont fictifs** et à faire valider par M. Delhuvenne avant envoi.

| Fichier | À quoi il sert | Qui l'envoie | Quand |
|---|---|---|---|
| [`00-annonce.md`](00-annonce.md) | Annonce de l'exercice et des règles de confidentialité | Direction | 1 à 2 semaines avant |
| [`campagne-colis.md`](campagne-colis.md) | Faux mail « frais de livraison » | Outil de simulation | Pendant l'exercice |
| [`campagne-mot-de-passe.md`](campagne-mot-de-passe.md) | Faux mail « mot de passe expiré » | Outil de simulation | Pendant l'exercice |
| [`campagne-document-partage.md`](campagne-document-partage.md) | Faux mail « document partagé » | Outil de simulation | Pendant l'exercice |
| [`reponse-bravo.md`](reponse-bravo.md) | Réponse à ceux qui **signalent** le faux mail | Service IT | Dès le signalement |
| [`bilan-collectif.md`](bilan-collectif.md) | Résultats globaux partagés avec tout le monde | Direction | Après l'exercice |

## Règles à respecter (brief du projet, RGPD, CCT n°81)

1. **Exercice autorisé par la direction et annoncé** à l'avance (voir l'annonce).
2. **Le même lien pour tout le monde** dans une campagne : `https://<site>/#/simulation?c=<campagne>`. Jamais d'identifiant individuel (e-mail, matricule, jeton unique). Désactiver le suivi par destinataire dans l'outil d'envoi, s'il en a un.
3. **Seul le clic est compté**, de façon anonyme et globale. La page d'arrivée n'a aucun champ de saisie et ne demande jamais de mot de passe.
4. **Indicateur principal : le taux de signalement** et le délai de signalement (nombre de signalements reçus par l'IT, heure du premier et délai moyen), plutôt que le seul taux de clic.
5. **Ton factuel, jamais de reproche**, même format pour tout le monde. Les personnes qui signalent sont félicitées.
6. **Aucune information interne confidentielle** dans les faux mails, et pas de vraie marque imitée : les expéditeurs sont inventés.
7. Tout suivi nominatif éventuel se décide **avec le DPO**, jamais par défaut.

## Avant l'envoi

- [ ] Contenus validés par M. Delhuvenne
- [ ] Annonce envoyée par la direction
- [ ] Le service IT est prévenu (il va recevoir des signalements) et a la réponse « Bravo »
- [ ] Le domaine d'envoi et les liens sont testés depuis une boîte de test
- [ ] Le compteur anonyme est configuré (ou volontairement désactivé) dans `data/simulation.js`
- [ ] Les filtres anti-spam sont réglés pour laisser passer l'exercice (liste blanche côté IT)

Les éléments entre `[crochets]` sont à remplacer.
