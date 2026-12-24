# Livraison V276 — cohérence de la réserve alimentaire IA pour les animaux en expédition

Date : 24 décembre 2026
Périmètre : Bloc 1 uniquement.
Référence fonctionnelle : solution 2 validée par l'utilisateur — animal autonome pendant la mission, provisions payées une fois au départ.

## Correction complémentaire du moteur IA

Le calcul de réserve préalable de `planAIMission` conservait l'animal sélectionné dans la réserve alimentaire récurrente du village. Cela revenait à réserver plusieurs mois de nourriture au compagnon qui partait en mission, alors que ses provisions spécifiques sont déjà payées au départ.

Correction :
- le compagnon sélectionné est exclu de la réserve alimentaire récurrente du village ;
- son coût de provisions de mission est ajouté une seule fois à la réserve de départ ;
- les autres animaux restés au village conservent leur réserve de sécurité ;
- le calcul de réserve des autres animaux est aligné sur la règle de six mois utilisée par `allocateAI` (suppression du multiplicateur supplémentaire qui doublait cette durée).

## Tests ajoutés

Dans `animal_mission_lifecycle.test.js` :
- provisions IA débitées une fois et enregistrées sur la mission ;
- absence de débit animal en l'absence de compagnon ;
- absence de réserve alimentaire récurrente pour le compagnon en mission ;
- maintien de la réserve de six mois pour un autre animal resté au village.

## État de validation

- Modifications et tests enregistrés sur `develop/bloc1-v136`.
- Une exécution GitHub Actions de validation a été observée en file d'attente sur le commit précédent ; aucun résultat PASS n'est revendiqué pour les derniers changements.
- Les workflows précédents ont parfois échoué sans fournir de logs ou d'étapes exploitables. La validation automatique reste à confirmer.
- Aucun déploiement Render LIVE n'est revendiqué.
- Aucun pourcentage officiel du classeur n'est modifié : pas de recalcul global ni de clôture de bloc sur cette seule correction.

Bloc 1 uniquement. Bloc 2 non commencé.
