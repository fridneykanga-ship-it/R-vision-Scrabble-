# Scrabble KG

Application personnelle pour réviser les mots du Scrabble (ODS) et compter les points d'une partie. Elle s'utilise sur iPhone depuis l'écran d'accueil et fonctionne hors connexion.

## Fonctions

- **Réviser** : les lettres mélangées sur des jetons, retrouver le mot. Les mots ratés reviennent plus souvent (5 niveaux, révisions espacées). Choix de la longueur (4, 5, 6, 7, 8 lettres ou un mélange) et terminaisons (-IN, -INE, -ATE, -ITE, -BLE…), une seule ou plusieurs mélangées. Choix des mots proposés : nouveaux, mélange (2 nouveaux pour 1 à revoir) ou à revoir (tous les mots déjà appris, sans limite, ou seulement ceux d'une période : aujourd'hui, hier, il y a 2 jours, 1 semaine, 1 mois ou plus). Entraînement libre pour rejouer les mots du jour, ses erreurs ou tous les mots déjà étudiés, avec les terminaisons de son choix, même si elles ont été apprises séparément.
- **Sessions** : rien ne démarre tout seul. On touche « Commencer la session » et « Arrêter la session » quand on veut, même en changeant de mode, de catégorie ou de longueur.
- **Objectif du jour** : 20, 50, 100 mots ou sans limite. Une fois atteint, l'appli s'arrête et propose de continuer ou de s'arrêter là.
- **Apprendre** : diaporama animé de 5 à 30 mots sur des jetons (30 s à 5 min), avec la longueur et les terminaisons de son choix, puis l'appli demande les mots retenus. Les mots oubliés peuvent repasser.
- **Citer** : citer de mémoire tous les mots d'une longueur, ou ceux qui commencent par une ou plusieurs lettres (H, P, IN…), choisies ou tirées au hasard, parmi les mots déjà appris ou toute la liste.
- **Définitions** : cherchées dans le [Wiktionnaire](https://fr.wiktionary.org) quand un mot s'affiche, puis gardées sur le téléphone. Aucune définition inventée : si le mot n'y est pas, l'appli le dit.
- **Modes** : Classique (avec indice et chrono par mot), Rallonge (tirage + une lettre du plateau), Toutes les anagrammes d'un tirage, Sprint de 2 minutes.
- **Verbes** : conjugaison d'un verbe à tous les temps (749 verbes courants, valables à l'ODS), format Scrabble, ajout de toutes les formes d'un verbe à la liste, quiz de conjugaison (réponse écrite ou QCM), verbes repérés dans la liste de mots.
- **Ajouter** : depuis des captures, des PDF, des fichiers texte ou à la main, sans doublon. Liste prête : mots de 5 lettres (8 059 mots, ODS 9).
- **Objectif** : objectif de la semaine, plan d'entraînement quotidien, suivi par niveaux, statistiques (série de jours, réussite par longueur, record au sprint).
- **Mots** : recherche, modification, suppression, sauvegarde et restauration complètes.
- **Partie** : compteur de points de 2 à 4 joueurs et tableau des 102 jetons.

## Fichiers

- `index.html` : l'application
- `sw.js` : fonctionnement hors connexion
- `icon.png` : icône de l'écran d'accueil
- `mots-5-lettres.txt` : liste des mots de 5 lettres
- `mots-7-lettres.txt` : 1 336 mots de 7 lettres par terminaison (-ALE, -ILE, -IRE, -EUR, -OIR, -ON, -AN, -ISE, -OSE, -USE)

Les mots et la progression de l'utilisateur restent sur son téléphone : ils ne sont pas dans ce dépôt.

© 2026 KANGA KOUMOU Gloire Fridney (Congo). Tous droits réservés.
Toute reproduction, même partielle, est interdite sans autorisation écrite de l'auteur. Voir [LICENSE](LICENSE).

Les définitions affichées viennent du Wiktionnaire et restent sous leur licence, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.fr).
