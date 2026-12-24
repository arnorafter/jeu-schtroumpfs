# V283 — quarantaine des animaux dupliqués pendant le soin mensuel

Date : 24 décembre 2026

## Correctif moteur
Le contrôle des identités animales est maintenant appliqué aussi au cycle mensuel de soin. Avant ce correctif, deux fiches portant le même identifiant pouvaient chacune consommer la nourriture du village et recevoir des soins, alors que les réservations de mission sont désormais refusées pour ces identifiants ambigus.

Le cycle mensuel :
- repère les identifiants animaux présents plusieurs fois ;
- marque toutes les fiches concernées `identityConflict=true` et les rend indisponibles ;
- ne leur attribue ni ration ni évolution de confiance, santé ou fatigue ;
- reprend le soin normal si l'identifiant redevient unique.

## Tests et intégration
`animal_monthly_duplicate_identity_contract.test.js` couvre le refus de double ration et la reprise du soin après résolution du doublon. Le test est intégré au workflow `.github/workflows/bloc1-regressions.yml`.

## Traçabilité
- Commit moteur : `5b04d65cb8f3e914dee07f51263ded0852791cdd`.
- Commit tests : `c7541507a371873526200b0ff40cd1d52d92f547`.
- Commit workflow : `f2e649b052bd1cff5baf3aa76ccc971b7b0115fe`.
- Tests non exécutés avec succès au moment de la livraison ; aucun PASS revendiqué.
- Règles économiques et paramètres gelés inchangés.
- Progression certifiée : **+0 point**, aucune tâche du classeur clôturée sur cette livraison.
- Bloc 2 reste fermé.
