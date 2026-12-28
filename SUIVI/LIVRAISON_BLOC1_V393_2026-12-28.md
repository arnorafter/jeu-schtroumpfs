# V393 — test intégré du parcours joueur — 28 décembre 2026

## Validation antérieure
- Branche : `develop/bloc1-v136`.
- V392 confirmé : suite complète #52243280894 = 476/476 ; régressions #52243280881 = 270/270, sur le commit `ac75bb067af923dbeb1acee6c09bacc9db073205`.

## Travail livré
- Nouveau fichier : `player_economy_construction_save_integration.test.js`.
- Le test exécute les affectations par identifiant, la production à partir des habitants réellement affectés, la limite de main-d'œuvre de 60 %, deux mois de progression du chantier maison, puis la sauvegarde et le rechargement avec le contrat de stockage du moteur.
- Aucun changement des règles ou du moteur.
- Commit corrigé : `f1bd155b92118a3a20df17ae11deb13d68d65ca4`.

## Historique de validation
- Run #52244029788 sur le premier commit du test : 476 réussis / 1 échec. Le journal identifiait une assertion de rendement trop stricte, qui omettait les coefficients de compétence et de jardin.
- Le test a été corrigé pour représenter le niveau de compétence et le bonus de jardin existant.
- Run #52244108419 sur le SHA exact `f1bd155b92118a3a20df17ae11deb13d68d65ca4` : SUCCESS. La suite complète a exécuté 118 fichiers de test et validé **477/477**, 0 échec, 0 annulé, 0 ignoré.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Aucune règle économique validée ni aucun pourcentage officiel modifié. Aucune dépense ni modification de facturation.
