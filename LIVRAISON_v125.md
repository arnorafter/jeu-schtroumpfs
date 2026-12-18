# Livraison V125 — Prototype V3.46

Date : 18 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie exclusivement.  
Base : V124 / Prototype V3.45.

## Défaut corrigé : plafond de travail commun aux missions

L'audit du raccordement des expéditions au cycle mensuel a révélé une incohérence : le moteur mensuel comptabilisait correctement les membres en mission dans le plafond de travail de 60 %, mais la fonction de réservation pouvait accepter une équipe dépassant à elle seule ce plafond. La mission pouvait donc démarrer avec trop d'habitants indisponibles au village.

V125 corrige le raccordement aux deux niveaux :
- `reserveMissionTeam()` calcule le plafond à partir de la population de référence (ou du nombre d'habitants si la population n'est pas renseignée) et refuse atomiquement une réservation qui ferait dépasser 60 % avec les membres déjà en mission ;
- l'interface joueur limite la taille de l'équipe aux places de mission réellement disponibles avant le départ ;
- le refus intervient avant toute réservation de personne/animal et avant la dépense de provisions ;
- les contrôles d'identité, de disponibilité, de santé et de réservation restent inchangés.

Le calcul reprend exactement le plafond déjà appliqué par `monthly()` et `allocateAI()`. Aucun coefficient ni règle validée n'est modifié : le plafond reste 60 %.

## Tests et contrôles reproductibles

Nouveau fichier : `mission_work_cap_reservation.test.js` (3 tests) couvrant le dépassement du plafond, la capacité restante après une mission existante et le raccordement de l'interface joueur.

Le test de retour de mission a également été aligné sur une fixture cohérente : deux personnes en mission nécessitent une population de référence de quatre pour respecter le plafond de 60 %.

Suite complète : **136 tests PASS, 0 FAIL, 0 skipped**.
- `node --check engine.js` : PASS ;
- `node --check controller.check.js` : PASS ;
- `node --check sw.js` : PASS ;
- script JavaScript intégré à `index.html` : PASS ;
- archive ZIP : contrôle d'intégrité PASS.

## Règles et hypothèses

Règles validées inchangées : plafond de travail de 60 %, bonus des Schtroumpfs noirs de +8 % bois et +6 % fibres, sans ancien bonus fixe +0,40.

Hypothèses toujours provisoires : coefficients fins de compétences, fatigue, maladies et rendements. V125 ne les recalcule pas et ne les transforme pas en règles.

## Suivi officiel

Le registre des 428 tâches et tous les statuts sont conservés à l'identique. La correction traite une sous-partie du raccordement des expéditions au plafond de travail, mais ne suffit pas à clôturer la tâche globale de développement du moteur mensuel ou celle des villages/affectations.

- Terminées : 333 ; en cours : 18 ; à faire : 77.
- Avancement pondéré officiel inchangé : 79,9065 %.
- Progression nouvellement acquise par clôture de tâches : 0,00 point.

Bloc 1 reste ouvert et prioritaire. Bloc 2 non commencé. Pas de test interactif réel sur iPhone ou ordinateur dans cet environnement.

## Livrables

Prototype V3.46, classeur de suivi maj125, journal des 136 tests, rapport technique et sommes de contrôle SHA-256.
