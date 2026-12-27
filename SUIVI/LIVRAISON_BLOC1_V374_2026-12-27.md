# V374 — nommer correctement la troisième faction jouable · 27 décembre 2026

## Priorité produit
La troisième communauté définie pour le jeu est celle des Schtroumpfs Amazones. L'écran de démarrage et le nom affiché dans l'interface employaient encore « Village des filles », formulation qui ne correspondait pas au nom de faction validé.

## Modification réellement publiée
- `index.html` : remplacement des trois libellés visibles « Village des filles » par « Schtroumpfs Amazones » : choix de faction, nom de faction dans l'interface et nom de la communauté IA associée.
- L'identifiant technique interne `girls` est conservé pour ne pas casser les sauvegardes, les données existantes ni les règles de faction.
- Aucun effectif, stock, coefficient, bonus, coût ou comportement économique n'a été changé.

## Validation
- Commit de code : `d9fce2485d16224a04e34d93ca88f7e95448f03d`.
- Vérification statique : les trois occurrences prévues ont été remplacées ; l'identifiant interne `girls` est conservé.
- Recherche des exécutions GitHub Actions associées au commit (événement push) : aucune exécution n'était remontée au moment de ce relevé. Les tests automatisés et le navigateur réel ne sont donc pas déclarés réussis.
- Le workflow `bloc1-regressions.yml` surveille `index.html` sur la branche publiée et doit normalement se déclencher après le push.

## Fichiers modifiés
- `index.html`.

## Avancement et périmètre
- Pourcentage officiel inchangé : correction de terminologie, sans clôture d'une tâche métier.
- Bloc 1 uniquement ; Bloc 2 non commencé.
- Aucun achat, frais, paramètre de facturation ou paiement touché.

## Prochain travail produit
Poursuivre la validation du parcours de première partie déjà câblé : choisir la faction, affecter un premier habitant, produire des ressources, lancer un chantier, passer un mois, résoudre l'événement et sauvegarder/recharger. Priorité à une session jouable complète et à ses défauts bloquants, pas à une nouvelle série de retouches de libellés.
