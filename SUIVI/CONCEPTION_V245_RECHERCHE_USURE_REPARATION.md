# V245 — Conception recherche, usure et réparation — 23 décembre 2026

## Périmètre
Bloc 1 uniquement. Bloc 2 reste fermé. Cette note est une conception, pas une activation de règles de jeu.

## État vérifié du système de sauvegarde
- La sauvegarde persistante est en **version 16** : le nouvel état créé dans `index.html` porte `saveVersion: 16`, et le chargement réaffecte également `state.saveVersion = 16`.
- La clé de stockage est `smurfPrototypeSave`.
- `engine.js` expose `serializeSaveState`, `parseSaveState`, `readSaveFromStorage` et `writeSaveToStorage`.
- Le parseur effectue déjà des migrations additives : initialise `eventQueue`, récupère un événement en attente si nécessaire, initialise `missions`, puis répare uniquement les liens de réservation de mission non ambigus.
- Avant d'accepter une sauvegarde, le moteur vérifie l'intégrité des réservations habitants/animaux et des projets/infrastructures partagés. Une sauvegarde invalide est refusée ; l'écriture passe par un instantané JSON.
- Le chargement UI normalise ensuite les champs historiques des habitants, factions, routes, animaux et relations diplomatiques.

## Conséquence pour V246
Ne pas remplacer le parseur, ne pas réécrire les sauvegardes et ne pas changer de version au seul motif d'ajouter un champ. Toute évolution devra être additive, idempotente et testée sur des sauvegardes V16 réelles et des objets minimaux historiques. Les sauvegardes corrompues ou contradictoires doivent rester refusées, sans écrasement de la sauvegarde locale.

## Recherche
Le compteur `knowledge` existant est acquis par le travail de construction (`eff.builder * 0.25`) et ne doit pas être détourné en arbre technologique. Une recherche indépendante devra avoir son propre registre, projet actif, progression et déblocages. Aucun coût, durée, rendement ou bonus n'est validé à ce stade ; aucune formule provisoire ne doit être activée.

## Usure et réparations
L'entretien courant reste distinct de l'usure et de la réparation. L'état de condition par bâtiment, les événements de dégâts et les actions de réparation sont absents du moteur audité. Une future migration pourrait initialiser une condition à 100 uniquement si l'absence de champ est confirmée, sans toucher aux autres données ; cette décision reste à tester avant toute activation.

## Garde-fous et ordre de travail
1. Constituer des fixtures de sauvegardes V16 réelles et des cas historiques minimaux.
2. Tester parse/serialize sans perte de champs, migration idempotente et refus des états corrompus.
3. Ajouter uniquement le schéma additif de condition, sans effets de gameplay, après preuve de compatibilité.
4. Tester les trois factions et les sauvegardes avant d'activer dégâts/réparation.
5. Concevoir puis implémenter la recherche indépendante avec ses propres tests.
6. Lancer la campagne longue et vérifier l'absence de pénurie ou de régression.

## Statut
Aucune modification moteur, aucun coefficient de jeu activé, aucun déploiement revendiqué. Classeur de suivi inchangé ; aucun pourcentage ajouté.