# Livraison V277 — affichage transparent des provisions d'expédition

Date : 24 décembre 2026
Périmètre : Bloc 1 uniquement.

## Changements livrés

- Le lancement d'une expédition par le joueur affiche maintenant le débit total de provisions et distingue la part de l'équipe de celle du compagnon animal.
- Le journal d'action des factions IA indique également le coût total et sa ventilation.
- Les données de mission conservent déjà `provisions`, `animalProvisions` et `totalProvisions` pour assurer la traçabilité.
- La correction V276 du calcul de réserve IA reste en place : le compagnon partant est exclu de la réserve alimentaire récurrente ; sa ration de mission est ajoutée au coût de départ ; les autres animaux conservent six mois de réserve, selon le seuil utilisé par `allocateAI`.

## Tests ajoutés ou complétés

- Contrôle du débit unique et du coût animal pour l'IA.
- Contrôle de l'absence de coût animal lorsqu'aucun compagnon n'accompagne l'équipe.
- Contrôle de la réserve alimentaire IA pour l'animal partant et pour les animaux restant au village.
- Contrôle du message de confirmation joueur et du journal IA.

## Validation et limites

- Code et tests enregistrés sur `develop/bloc1-v136`.
- Les exécutions Actions précédemment observées sont en échec sans étapes ni logs récupérables ; aucun PASS n'est revendiqué pour les derniers commits.
- Les derniers commits n'ont pas de statut de contrôle exploitable au moment de cette livraison.
- Aucun déploiement Render LIVE n'est confirmé.
- Aucun pourcentage officiel n'est augmenté : il faut une exécution de tests exploitable et la réconciliation du classeur de suivi avant tout recalcul.

Bloc 1 uniquement. Bloc 2 non commencé.
