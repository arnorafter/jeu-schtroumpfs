# Relevé technique Bloc 1 — 20 décembre 2026, 14h40

Branche : `develop/bloc1-v136`

## Périmètre
Audit ciblé du moteur `engine.js` : affectations, identités, missions et production mensuelle.

## Constats vérifiés dans la source
- Les anciens libellés de métier inconnus sont interprétés comme repos par `effectiveJob`, sans réécriture de la valeur sauvegardée.
- Les personnes en mission et les identités signalées en conflit sont exclues des candidats au travail mensuel.
- Les identités dupliquées sont signalées avant le calcul des affectations actives.
- `assignPerson` refuse une personne en mission et refuse les identités conflictuelles.

## Décision
Aucune modification moteur n'a été effectuée : les sources des tests reproductibles ne sont pas localisées dans l'arborescence connue et aucun nouveau test ne peut être exécuté honnêtement à partir de ce contrôle. Ne pas assimiler cet audit à une tâche du classeur terminée.

## Progression
Delta horaire : +0 point. Les 79,56 %, 331 terminées, 19 en cours et 78 à faire restent les chiffres historiques du classeur V87 fourni dans la conversation ; le classeur n'est pas présent dans la branche GitHub et la ventilation par bloc n'est pas certifiée.

## Tests et déploiement
- Les 6/6 tests mentionnés dans V142 sont une preuve historique, non rejouée pendant ce cycle.
- L'intégration Render n'a retourné aucun service exploitable dans ce cycle.
- L'ouverture du site HTTPS n'a pas fourni de réponse exploitable.
- Aucun statut LIVE ni commit déployé n'est revendiqué.

## Prochaine action
Retrouver dans le dépôt le classeur de référence et les tests exacts, puis exécuter les régressions avant toute correction du moteur. Bloc 2 reste fermé.
