# Livraison Bloc 1 — V492 : construction autonome des potagers par l'IA

Date : 31 décembre 2026  
Branche : `develop/bloc1-v136`

## Fonctionnalité métier ajoutée

Les factions IA pouvaient affecter des jardiniers et bénéficier de la production d'un potager existant, mais leur système de construction ne proposait jamais le potager. Elles ne pouvaient donc pas développer cette infrastructure lorsque leur réserve alimentaire devenait insuffisante.

Le moteur permet désormais à l'IA de construire ou d'améliorer un potager lorsque la réserve alimentaire passe sous le seuil déjà employé par l'allocation de main-d'œuvre : population × 1,5 + demande alimentaire des animaux présents au village × 6.

Le plan IA reprend strictement le contrat de construction du joueur :
- 5 bois ;
- 2 fibres ;
- 2 mois de chantier ;
- 1 bâtisseur actif.

À la fin du chantier, le niveau de potager est incrémenté (et non remplacé par 1). Les conditions de bâtiment explicitement enregistrées sont préservées. Le calcul de la demande animale exclut les compagnons en mission, les identités en conflit et les identités ambiguës dupliquées, conformément au calcul de réserve de l'allocation IA. Aucun nouveau coefficient de production, coût ou délai n'est introduit.

## Fichiers modifiés

- `engine.js` — plan de construction IA, déclencheur fondé sur la réserve alimentaire existante et incrément du niveau.
- `ai_garden_construction.test.js` — 7 tests dédiés : déclenchement, coûts/durée, achèvement, incrément du niveau, production alimentaire réelle, absence de dépense si la réserve est couverte, demande animale et exclusion des doublons.

Commits :
- Moteur : `ef491cb333ffe77587fdb680fef9d43ce3dd2bf0`.
- Alignement de la demande animale sur les identités uniques : `973b0fafb431f00bf1deec7fc06e4ceb34aa48fa`.
- Tests et fixture finale : `c5719602c400ee7bd9c675413c25cbe435a00863`.

## Validation CI

- Sur le SHA moteur `973b0fafb431f00bf1deec7fc06e4ceb34aa48fa`, suite complète #52925836958 : **SUCCESS, 647/647 PASS**.
- Régressions sur ce SHA : #52925836966 **411/411**, #52925836955 **26/26**, #52925836968 **53/53**, #52925836988 **26/26**, #52925836961 **85/85** — toutes SUCCESS.
- Sur le SHA test intermédiaire `787cad5d6a0740d78fad3955a1787be0911bdbb8`, suite complète #52925845381 : **SUCCESS, 648/648 PASS**.
- Une première suite avec le test de production a échoué car la fixture de test utilisait un tableau vide de résidents, et non le chemin de calcul par jobs synthétiques. Le test a été corrigé pour utiliser explicitement `people:null`, sans modification moteur.
- Suite complète finale #52925994028 sur SHA exact `c5719602c400ee7bd9c675413c25cbe435a00863` : **SUCCESS**, job #163857122509. Log consulté : **649 tests, 649 passés, 0 échec, 0 annulé, 0 ignoré**. Checkout exact, Node.js 22, test ciblé IA et suite complète terminés avec succès. Les sept tests dédiés à la construction du potager IA sont passés.

## Périmètre et progression

Bloc 1 — Personnages et économie uniquement. Bloc 2 non commencé. Delta officiel : +0 tant que la suite finale n'est pas validée et que le classeur de suivi n'a pas été réconcilié. Aucun pourcentage n'est artificiellement augmenté.

Aucune modification du système de recherche, des coefficients économiques, des coûts/délais validés du joueur ou de l'usure/réparation des bâtiments. Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Suite

V492 est validée. Prochaine livraison : intégrer et mesurer la construction autonome des potagers dans la simulation comparative des trois factions, puis poursuivre directement les fonctionnalités métier manquantes du Bloc 1. La priorité reste la livraison de fonctionnalités jouables, pas la multiplication des audits périphériques.
