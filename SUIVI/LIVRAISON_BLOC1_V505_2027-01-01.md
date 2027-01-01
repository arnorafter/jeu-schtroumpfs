# Livraison Bloc 1 — V505 — contrat de charges discrètes d'entretien des bâtiments

Date : 1er janvier 2027  
Branche : `develop/bloc1-v136`

## État initial

- HEAD initial contrôlé : `4d729817d0328c5a6ca811578f4fb33678be8c6a`.
- Référentiel Bloc 1, journal horaire et rapport V504 relus.
- `SUIVI/CONTINUITE.md` absent (404).
- Priorité métier conservée : rapprochement des provisions d'expédition et des écritures mensuelles ; règles gelées non modifiées.

## Travail effectué

### `building_maintenance_discrete_counts.test.js`

Ajout de deux tests de contrat autour de `E.maintenance()` et du normaliseur `buildingCount()` existant :

1. Les quantités fractionnaires sont tronquées à l'entier inférieur ; les valeurs négatives et infinies ne créent pas de charges ; une chaîne numérique est convertie. Le résultat attendu est `{wood: 0.6, fibres: 0.06}`.
2. Les valeurs absentes, non numériques ou objets ne génèrent aucune charge.
3. Le calcul ne réécrit pas les quantités stockées dans la sauvegarde.

Aucun coût ou coefficient n'a été changé dans le moteur.

Commit du test : `de286c1d89ce3c14b185aeb483cee8711b71b426`.

### `.github/workflows/bloc1-regressions.yml`

Ajout du fichier de test à la liste des chemins déclenchant la campagne de régressions Bloc 1.

Commit CI : `1694e0b21ecb8576821baab872b92f8cf8831f1a`.

## Tests GitHub Actions

Deux workflows ont été déclenchés sur le SHA exact `1694e0b21ecb8576821baab872b92f8cf8831f1a` :

- Suite complète #53107281487.
- Régressions Bloc 1 #53107281501.

Le checkout du SHA exact et l'installation de Node.js sont confirmés pour les deux jobs. Au moment de la rédaction, les deux jobs sont encore **in_progress** ; aucun résultat final n'est revendiqué. Les journaux finaux restent à vérifier.

Aucun test local n'est revendiqué.

## Fichiers modifiés

- `building_maintenance_discrete_counts.test.js` — nouveau.
- `.github/workflows/bloc1-regressions.yml` — chemin du test ajouté.
- `SUIVI/AVANCEMENT_HORAIRE.md` — entrée V505 ajoutée.
- `SUIVI/LIVRAISON_BLOC1_V505_2027-01-01.md` — présent rapport.

## Progression et périmètre

- Delta officiel : +0 ; test de contrat, sans clôture d'une tâche métier.
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Aucun changement des règles économiques, coefficients ou priorités de rationnement.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochain travail

Vérifier les conclusions et journaux des deux workflows sur le SHA exact. Ensuite poursuivre le rapprochement des provisions d'expédition au lancement, prolongation, retour et cycle mensuel, sans inventer de règle métier.
