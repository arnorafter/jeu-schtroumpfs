# Livraison V335 — résolution et retour des missions de sauvetage

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie uniquement.

## Fonctionnalité livrée
- Ajout d'une calibration de prototype, explicitement non validée, qui calcule une chance de réussite bornée à partir des facteurs déjà collectés : approche, tactique, compétences d'exploration et d'observation, fatigue, santé, sécurité adverse et animal assigné.
- Ajout de trois issues : réussite, réussite partielle et échec. Le tirage peut être fourni explicitement pour rendre les tests reproductibles.
- Les réussites et réussites partielles libèrent le captif uniquement au retour de l'équipe, pas au moment du jet.
- Le retour conserve les éclaireurs indisponibles jusqu'à la fin du trajet et leur applique une fatigue proportionnée au résultat.
- Si le logement devient complet pendant le retour, l'équipe rentre et se libère; l'accueil du prisonnier attend une place libre. Le bouton d'accueil permet de terminer ensuite la restitution.
- L'échec conserve le prisonnier chez le détenteur et ramène l'équipe fatiguée.
- Les événements de résolution sont inscrits dans l'historique diplomatique des deux factions.

## Garde-fous et limites
- Les coefficients de `RESCUE_CALIBRATION` sont des paramètres de prototype, pas des valeurs officiellement validées. Ils devront être équilibrés sur plusieurs campagnes avant toute clôture de la calibration.
- Le même résolveur moteur est réutilisable par les factions IA; le raccordement des décisions autonomes de sauvetage IA reste le prochain travail.
- Aucune perte définitive n'est déclenchée par cette mécanique.
- Le captif n'est pas ajouté à la population avant le retour de l'équipe.

## Tests ajoutés
- `prisoner_rescue_resolution.test.js` : 7 scénarios (réussite, réussite partielle, échec, logement devenu complet pendant le retour, logement indisponible au moment de la décision, tirage invalide, bornes et répétabilité).
- `prisoner_rescue_ui_contract.test.js` : vérification du bouton de résolution, du raccord moteur et de la libération de l'équipe après retour.
- La suite complète GitHub Actions doit encore s'exécuter sur le commit exact de cette livraison; aucun résultat n'est présumé.

## Fichiers modifiés
- `engine.js`
- `index.html`
- `prisoner_rescue_resolution.test.js` (nouveau)
- `prisoner_rescue_ui_contract.test.js`
- `SUIVI/AVANCEMENT_HORAIRE.md`

## Gouvernance
- Bloc 1 uniquement; Bloc 2 reste fermé.
- Aucun pourcentage officiel ni statut du classeur n'est modifié.
- Aucun coût économique validé, paramètre de paiement ou service payant modifié.
- Aucun déploiement Render ni test physique iPhone/Safari revendiqué.
