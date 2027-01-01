# Livraison Bloc 1 — V504 — tolérance aux entrées animales historiques malformées

Date : 1er janvier 2027
Branche : `develop/bloc1-v136`

## État initial

- HEAD constaté au démarrage : `e63e79eb854491b4428193cd93017f5a6715f115`.
- Branche confirmée par l'API GitHub ; dépôt public et accès push disponibles.
- Journal horaire, référentiel Bloc 1 et livraison V503 relus.
- `SUIVI/CONTINUITE.md` absent (404), sans création artificielle.
- Priorité conservée : cohérence des provisions et des stocks des expéditions. L'arbitrage V460 sur la priorité de ration en pénurie reste non tranché.

## Défaut corrigé

`careAnimals(actor)` indiquait dans son commentaire qu'un registre animal historique malformé ne devait pas faire échouer le cycle mensuel, mais une entrée `null` ou primitive provoquait encore une exception lors de l'accès à `missionId` ou du calcul du nombre de compagnons disponibles.

## Modifications

### `engine.js`

- Ignore les entrées nulles ou non-objets lors du comptage des identités et du passage de soins.
- Exclut ces entrées du calcul final des compagnons disponibles.
- Les animaux valides continuent de recevoir leur ration et leurs effets normaux.
- Aucun coût, seuil, coefficient, priorité de rationnement ou effet de soin n'a été modifié.

Commit moteur : `e3d91cc1f7ae6600eac466844f53063e0f1eec1d`.

### `animal_care_invalid_condition_values.test.js`

- Ajout d'un test avec `null`, une chaîne malformée et un compagnon valide.
- Vérifie que le cycle ne plante pas, que le compagnon valide est nourri, que les effets de soin sont appliqués et que le bilan retourné reste exact.

Commit test : `082390daa27bf403476a886f6f890cc0bc018cc9`.

## Tests GitHub Actions

- Le push du commit moteur `e3d91cc1f7ae6600eac466844f53063e0f1eec1d` a déclenché les workflows Bloc 1 (régressions, recherche active, provisions animales, identité mensuelle et suite complète). Au dernier contrôle, ces exécutions étaient encore en cours ; aucun résultat final n'est revendiqué.
- Suite complète #53075767904 sur le SHA exact `082390daa27bf403476a886f6f890cc0bc018cc9` : **SUCCESS, 672/672, 0 échec**. Le journal confirme le fetch et le checkout de ce SHA, Node.js 22.24.0, et les compteurs TAP finaux. Le test ajouté V504 est inclus dans cette exécution.
- Sur le commit moteur `e3d91cc1f7ae6600eac466844f53063e0f1eec1d`, les workflows ciblés sont également terminés avec succès : régressions Bloc 1 **417/417**, identité animale **26/26**, identité mensuelle **87/87**, provisions animales **55/55**, recherche active validée. Les workflows de régressions et suite complète de ce commit ont été remplacés dans la vérification finale par la suite complète sur le commit de test descendant.
- Aucun test local n'est revendiqué ; validation effectuée sur GitHub Actions.

## Périmètre et progression

- Bloc 1 uniquement ; Bloc 2 non commencé.
- Pourcentage officiel inchangé (delta +0) : correctif de robustesse, sans clôture d'une tâche métier du classeur.
- Aucun changement des règles économiques ou des coûts de jeu.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochain travail

Attendre et vérifier les résultats CI sur les SHA exacts, puis poursuivre le rapprochement des écritures alimentaires des expéditions lors du lancement, des prolongations, du retour et des cycles mensuels. Ne pas inventer de priorité d'alimentation en pénurie.
