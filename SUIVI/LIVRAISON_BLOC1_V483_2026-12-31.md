# Livraison Bloc 1 — V483 — normalisation des bâtiments fractionnaires

Date : 31 décembre 2026

## Défaut
Des sauvegardes comportant des quantités fractionnaires de bâtiments (ex. entrepôt 1,9, jardin 0,8) étaient interprétées comme des fractions de constructions : elles modifiaient l'entretien, les bonus, les capacités et les conditions.

## Décision de cohérence
Les bâtiments sont des unités construites entières. Les valeurs finies positives sont ramenées à l'entier inférieur ; les valeurs négatives ou non finies restent neutralisées à zéro. Les quantités entières nominales ne changent pas.

## Test rouge préalable
Commit `903e433372a87813f00900eccfbdf576223202bf`, test `monthly_building_economy_contract.test.js` : maisons 1,8, jardin 0,8, entrepôt 1,9 et atelier 0,4 ; contrôle de l'entretien, de la production, des plafonds et de l'initialisation des conditions.

## Correction
Commit moteur `f64701e125471282283ecd5f19f4bf83edbe7824` :
- plancher dans le calcul d'entretien ;
- plancher dans le normaliseur des effets mensuels ;
- pas de condition initiale pour une fraction inférieure à une construction.

## CI — historique et validation finale en cours
- SHA corrigé exact : `f64701e125471282283ecd5f19f4bf83edbe7824`.
- Suite complète #52870365250.
- Régressions affectations/repos #52870365361.
- Provisions animales #52870365334.
- Identité animale #52870365323.
- Identité mensuelle #52870365366.
- Recherche active #52870365302.
- Au dernier contrôle, les six jobs étaient `in_progress`. Les deux workflows sur le commit de test préalable `903e433372a87813f00900eccfbdf576223202bf` étaient également en cours. Aucun succès final n'est revendiqué ; le suivi sera complété après lecture des journaux.

## Progression
Delta officiel : +0. Bloc 1 uniquement ; Bloc 2 non commencé. Aucune dépense ni modification de facturation.


### Complément après analyse des journaux
Le premier test sur le commit `903e433372a87813f00900eccfbdf576223202bf` a échoué sur une assertion trop stricte : le warehouse 1,9 est correctement ramené à 1 et doit recevoir une condition initiale de 100. L'unique assertion fautive a été corrigée dans `0ca23ec7aab2cccf241bff23be0c8775afa1db76`.

Sur le commit moteur `f64701e125471282283ecd5f19f4bf83edbe7824`, quatre workflows complémentaires sont SUCCESS (provisions, recherche active, identité animale, identité mensuelle). Suite complète et régressions ont chacune échoué sur cette même assertion uniquement. Les deux workflows finaux ont été déclenchés sur le SHA corrigé `0ca23ec7aab2cccf241bff23be0c8775afa1db76` : #52870457430 et #52870457418 ; au dernier contrôle ils sont encore en cours. Livraison non déclarée validée tant que ces deux résultats ne sont pas SUCCESS.
