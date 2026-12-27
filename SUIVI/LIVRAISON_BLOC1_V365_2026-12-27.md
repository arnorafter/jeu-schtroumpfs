# V365 — sécuriser les identités canoniques et legacy des personnages

Date : 27 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## État réel au démarrage

- Dépôt public : `arnorafter/jeu-schtroumpfs`.
- Branche de travail publiée : `develop/bloc1-v136`.
- Tête vérifiée avant intervention : `c3476d587bcd93273feaba650368e0cb08c30b03`.
- Le suivi V364 et le référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md` ont été relus.
- Le run précédent #52130627895 est confirmé SUCCESS sur le commit `063a572a1de876066734f1b32ae7314499f76a9d` : 433 tests réussis, 0 échec, 0 ignoré.

## Défaut fonctionnel corrigé

L'audit des réservations de personnages n'examinait que l'identifiant prioritaire `id ?? personId`. Deux habitants pouvaient donc partager un alias legacy `personId` tout en ayant des identifiants canoniques différents. Le chargement de sauvegarde et certaines opérations en mémoire risquaient de ne pas reconnaître cette collision.

## Modifications

- `auditWorkforceIntegrity` recense désormais les deux alias non vides de chaque personnage, avec déduplication locale pour ne pas compter deux fois un même identifiant présent dans les deux champs du même personnage.
- `normalizePersonIdentityConflicts` détecte les collisions croisées entre identifiants canoniques et legacy et met tous les personnages concernés en quarantaine ; aucun gagnant n'est choisi selon l'ordre du tableau.
- `assignPerson` accepte désormais un alias legacy unique lorsqu'un identifiant canonique existe, mais refuse explicitement un alias partagé au lieu de choisir arbitrairement le premier personnage.
- Aucun coefficient économique, coût, règle de production ou paramètre de jeu gelé n'a été modifié.

## Tests de non-régression ajoutés

Nouveau fichier : `person_identity_cross_alias.test.js`.

Il couvre cinq cas :
1. rejet d'une sauvegarde où deux personnages distincts partagent un alias legacy ;
2. acceptation de deux alias identiques portés par un seul personnage ;
3. mise en quarantaine de tous les personnages concernés lors de l'allocation IA ;
4. refus d'une affectation manuelle par alias partagé, sans mutation de l'état ;
5. affectation possible via un alias legacy unique, sans remplacer l'identifiant canonique.

## Validation GitHub Actions

- Commit moteur : `cc1671ebc2269f8ad9f729f8dd6f2ecc36f1c9ec`.
- Commit final testé : `18343377328db55192246e6f617d624992bb9f0e`.
- Suite complète finale [#52131022780](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52131022780) : SUCCESS ; journal vérifié, checkout du SHA final exact ; 114 fichiers de tests découverts ; **438 tests réussis, 0 échec, 0 ignoré**.
- Suite complète sur le commit moteur [#52131017704](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52131017704) : 433/433.
- Régression mensuelle personnages [#52131017707](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52131017707) : 70/70.
- Identité animale [#52131017701](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52131017701) : 18/18.
- Recherche active [#52131017715](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52131017715) : 25/25.
- Affectations/repos [#52131017750](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52131017750) : 254/254.
- Provisions des animaux en expédition [#52131017784](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/52131017784) : 36/36.
- Tous les workflows cités sont SUCCESS ; les journaux ont été consultés.

## Fichiers modifiés

- `engine.js` — validation des alias, quarantaine runtime et résolution d'affectation.
- `person_identity_cross_alias.test.js` — cinq tests ciblés ajoutés.
- `SUIVI/LIVRAISON_BLOC1_V365_2026-12-27.md` — présent rapport.
- `SUIVI/AVANCEMENT_HORAIRE.md` — ajout de l'entrée V365 en tête, historique antérieur conservé.

## Avancement et prochaine tâche

- Avancement métier officiel : inchangé ; aucune tâche du classeur n'est clôturée par cette correction de robustesse.
- Bloc 1 uniquement ; Bloc 2 reste fermé.
- Aucun paiement, paramètre de facturation ou dépense n'a été touché.
- Prochaine priorité du référentiel : auditer l'imputation mensuelle des coûts d'animaux en expédition et les charges d'exploitation des bâtiments, sans modifier les coefficients validés.
