# Livraison Bloc 1 — V340 — reprise effective du trajet après rechargement

Date : 26 décembre 2026  
Branche : `develop/bloc1-v136`  
Commit de code testé : `c228d912c41b7d84492b1695407a7bb3fd12c905`

## Travail effectué

Extension de `save_rescue_mission_roundtrip_three_factions.test.js`. Au-delà de la conservation des données déjà vérifiée en V339, le nouveau scénario sauvegarde puis recharge une mission de sauvetage en déplacement et exécute réellement ses deux mois de trajet.

Pour les trois factions (bleue, noire, Amazones), le test vérifie :
- une faction détentrice distincte de la faction sauveteuse ;
- la progression du trajet après rechargement ;
- le passage de `travelling` à `awaiting_patrol_decision` au mois attendu ;
- le maintien des deux éclaireurs affectés à la mission ;
- l'intégrité de la main-d'œuvre après progression.

Aucun changement moteur, règle économique ou coefficient n'a été nécessaire.

## Validation complète

[GitHub Actions — run #52010847548](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52010847548)

- Commit exact testé : `c228d912c41b7d84492b1695407a7bb3fd12c905`.
- Node.js 22 installé et utilisé sur GitHub Actions.
- Suite complète : **401 tests réussis, 0 échec, 0 ignoré**.
- Journal du job relu ; durée rapportée par Node test runner : 12,75 secondes.

La validation précédente V339 est également confirmée : run #52003757865, 400/400 tests réussis.

## Fichiers et commits

- `save_rescue_mission_roundtrip_three_factions.test.js` — scénario de reprise effective ajouté (commit de test ci-dessus).
- `SUIVI/AVANCEMENT_HORAIRE.md` — suivi V340 complété avec le résultat final.
- Présente livraison V340.

## Conclusion

Le trajet d'une mission sauvegardée et rechargée reprend correctement pour chacune des trois civilisations dans le scénario couvert. La suite complète ne révèle aucune régression. Cette validation ne clôt pas le Bloc 1 et ne justifie aucun changement de pourcentage.

Bloc 1 uniquement ; Bloc 2 reste fermé. Aucun coût, paramètre de paiement ou facturation touché.

## Prochain travail

Tester la reprise effective des étapes suivantes : choix de patrouille après rechargement, résolution du sauvetage, trajet retour, puis attente et libération du captif lorsque le logement devient disponible.
