# V390 — tests d'exécution du cycle de construction des maisons joueur — 28 décembre 2026

## État initial vérifié
- Dépôt public : `arnorafter/jeu-schtroumpfs`, permissions GitHub lecture/écriture.
- Branche : `develop/bloc1-v136`, tête avant travail `188c7a0abbebe157149e85562b5fdee02a1e4676`.
- Continuité V384–V389 et rapports V388/V389 relus.
- CI V389 confirmée : workflow #52231071160, SHA exact `f6a834803131805e56280633f7fd9f0be5b36dac`, terminé avec succès. Journaux Node : 470 réussis, 0 échec, 0 ignoré.

## Travail effectué
Ajout de `player_house_construction_runtime.test.js`, trois tests exécutant directement `SmurfEngine.advanceHouseConstruction` :
1. Avec zéro ou un bâtisseur actif, le chantier et le nombre de maisons restent intégralement inchangés.
2. Avec deux bâtisseurs, un seul mois de progression est appliqué et le logement n'est pas accordé prématurément.
3. À la fin du chantier, une maison est ajoutée, le chantier est effacé et un second appel ne peut pas attribuer une deuxième maison.

Ces tests exercent réellement le moteur, contrairement aux seuls contrôles statiques du branchement UI. Aucun code moteur, coût, rendement ou paramètre économique n'a été modifié.

## Publication et validation
- Fichier ajouté et publié sur la branche.
- Commit applicatif/test : `6927be3ee421eb74eb643bcbdc1d879070bbd5fc`.
- Workflow complet #52238814269 déclenché sur ce SHA exact ; statut `queued` lors de la rédaction. Résultat final et nombre de tests après ajout non encore disponibles. Ne pas annoncer de réussite avant lecture des journaux.

## Fichiers
- Ajout : `player_house_construction_runtime.test.js`.
- Rapport : `SUIVI/LIVRAISON_BLOC1_V390_2026-12-28.md`.
- Historique : `SUIVI/AVANCEMENT_HORAIRE.md`.

## Prochaine action
Vérifier le résultat final du workflow #52238814269 et ses journaux. Ensuite, couvrir par exécution le chemin de production mensuelle du joueur avec les affectations réelles, puis sauvegarde/reprise.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Pourcentage officiel inchangé. Aucun changement de règles économiques. Aucune dépense ni modification de facturation.
