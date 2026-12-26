# Livraison V313 — pénuries et priorités de construction · 26 décembre 2026

Périmètre : Bloc 1 — Personnages et économie. Aucun changement de moteur.

## Tests ajoutés

Fichier `ai_construction_resource_priority.test.js`, trois cas :
1. Le besoin médical place l'infirmerie en priorité, mais si ses ressources manquent, le moteur sélectionne le prochain projet abordable (atelier) sans dépenser les fibres réservées à l'infirmerie.
2. Si aucun projet candidat n'est finançable, aucun chantier ne démarre et les stocks restent strictement inchangés.
3. Aux seuils exacts de coût de l'infirmerie, le chantier démarre et les ressources atteignent zéro sans devenir négatives.

Ces tests valident le comportement de coût et de sélection déjà présent dans le moteur. Ils ne prétendent pas que le système de construction applique les réserves diplomatiques de projets communs : ce mécanisme est distinct et n'est pas modifié ici.

## Validation

- Suite complète GitHub Actions : **310/310 PASS, 0 échec**, Node.js 22 — [run 51935541688](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51935541688).
- Les trois nouveaux tests sont PASS (tests 15 à 17 dans le fichier).
- Commit testé : [dc300cc](https://github.com/arnorafter/jeu-schtroumpfs/commit/dc300cc0ad4c11f84f48fec6b1c406983cec426f).

## Progression métier

Dernier relevé connu du registre maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,68036529680366 %. Aucun statut métier clôturé ; delta officiel +0,00 point.

Aucune règle ou coefficient validé modifié. Bloc 1 uniquement ; Bloc 2 fermé ; aucune dépense ; aucun test manuel iPhone/Safari revendiqué.
