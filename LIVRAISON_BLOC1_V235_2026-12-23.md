# Livraison Bloc 1 — V235

Date : 23 décembre 2026  
Périmètre : raccordement des profils de compétences des trois factions IA aux métiers et à leur rendement. Bloc 2 non commencé.

## Travail livré

- `seedAIResidentProfiles(actor)` fusionne maintenant les compétences manquantes de chaque profil de faction dans la fiche de l'habitant.
- Les compétences déjà présentes et personnalisées sont conservées : aucune valeur existante n'est écrasée.
- Les compétences de spécialité sont désormais disponibles pour `personWorkFactor`, qui les applique au métier réellement exercé.
- Les facteurs existants de fatigue, santé, maladie et traits restent inchangés. Aucun coefficient économique global n'a été recalibré.

## Régression ajoutée

`ai_resident_skill_profile_merge.test.js` vérifie :
- les profils des trois factions ;
- la fusion des compétences absentes ;
- la conservation des valeurs déjà renseignées ;
- l'effet d'une compétence métier sur le facteur de travail réel.

## Validation

- CI Bloc 1 : **150/150 PASS, 0 échec** — [run #51307759922](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51307759922).
- Commit code : `fde8da6`.
- HEAD de livraison : `7cb2103`.
- Render : déploiement `dep-dclq06oifm8c73ffimg0` confirmé **LIVE** sur le commit `7cb2103`.

## Avancement

- V89 : 334 terminées / 19 en cours / 75 à faire — 80,26 %.
- V90 : 335 terminées / 19 en cours / 74 à faire — **80,49 %**.
- Variation : **+0,23 point** ; une seule tâche changée de statut.
- Classeur V89 conservé ; V90 est un nouveau fichier.

## Limites et suite

Le raccordement des profils IA aux métiers est couvert par la régression dédiée. La calibration comparative des rendements sur de longues campagnes reste à réaliser ; les tests réels navigateur/iPhone ne sont pas revendiqués. La suite reste dans le Bloc 1.
