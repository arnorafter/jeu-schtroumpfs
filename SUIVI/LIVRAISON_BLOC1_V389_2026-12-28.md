# V389 — correction du contrat de test de chantier sans bâtisseur — 28 décembre 2026

## V389 — correction du contrat de test de chantier sans bâtisseur · 28 décembre 2026

- **État initial vérifié :** branche `develop/bloc1-v136`, tête `9961449b9aea61358637201b87cf4998e15578e7`. Continuité V385–V388 et rapport V388 relus.
- **CI V388 vérifiée :** workflow #52223792838 terminé en échec sur `bd620d975ffda681acbfac96778d8c4887d5971e` ; journaux détaillés : 469 réussis, 1 échec, 0 ignoré. Le seul échec est le test « ordinary player construction pauses without an active builder » : le test cherchait littéralement `if(builders<1)return`, alors que le code réel utilise `if(builders<1){...return;}`. Le moteur bloque bien le chantier avant la décrémentation ; l'assertion était trop restrictive.
- **Correction publiée :** dans `player_construction_requirements.test.js`, le test repère maintenant le garde réellement présent `if(builders<1){` puis vérifie que la décrémentation arrive après celui-ci. Aucun changement de comportement moteur ou de règle économique.
- **Commit correctif :** `f6a834803131805e56280633f7fd9f0be5b36dac`.
- **Tests :** le test V388 avait 469/470 réussis ; nouvelle suite déclenchée par le push correctif. Son statut terminal et le nombre final restent à relever sur le SHA exact du nouveau run ; aucun succès n'est anticipé.
- **Fichiers modifiés :** `player_construction_requirements.test.js`, présent rapport V389 et historique horaire.
- **Prochaine priorité :** une fois CI verte, compléter le parcours d'intégration joueur affectation → production → chantier → événement → sauvegarde/reprise, en commençant par un test de production mensuelle liée aux affectations réelles.
- **Périmètre :** Bloc 1 uniquement ; Bloc 2 non commencé ; règles économiques et pourcentage officiel inchangés ; aucune dépense ni modification de facturation.
