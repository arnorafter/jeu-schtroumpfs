# Livraison V311 — cycle de vie des constructions et sauvegardes · 26 décembre 2026

Périmètre : Bloc 1 — Personnages et économie. Bloc 2 reste fermé.

## Test livré

Nouveau fichier `building_construction_save_reload_lifecycle.test.js` :

- Construction IA d'un atelier : débit des ressources au démarrage, blocage si le bâtisseur requis manque, progression sur trois mois, sauvegardes/rechargements intermédiaires, création unique de l'atelier.
- Construction IA d'une maison : règle distincte de deux bâtisseurs, sauvegarde/reprise à mi-parcours, augmentation de la capacité une seule fois.
- Construction de maison joueur : blocage sous deux bâtisseurs, progression après reprise de sauvegarde, achèvement unique et absence de seconde attribution.

Le test ne modifie aucun comportement du moteur, aucune règle validée ni aucun coefficient. Il vérifie le contrat des fonctions existantes.

## Correction du scénario de test

La première exécution a révélé une attente incorrecte dans le test : après l'atelier, le moteur démarre légitimement le prochain projet éligible (une maison). Le scénario a été corrigé pour vérifier que l'atelier n'est pas recréé et que le projet suivant est bien une maison. Aucun correctif moteur n'était nécessaire.

## Validation

- Première exécution : 304/305 PASS ; un échec d'assertion dans l'attente du test, conservé dans l'historique.
- Après correction : suite complète **305/305 PASS, 0 échec**, Node.js 22 — [GitHub Actions run 51934969765](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51934969765).
- Commit final testé : [f78b6ec](https://github.com/arnorafter/jeu-schtroumpfs/commit/f78b6ec2574c111b50080b81bc38c5dac7a46fdd).

## Publication et suivi métier

- Render : déploiement `dep-dcnpejp5efls73e0armg` confirmé **LIVE** sur le même commit `f78b6ec2574c111b50080b81bc38c5dac7a46fdd`.
- Registre métier maj69_2 : dernier relevé connu 438 tâches, 340 terminées, 18 en cours, 80 à faire ; **79,68036529680366 %**. Aucun statut métier clôturé par ce test ; delta officiel **+0,00 point**.
- Aucune dépense ni activation de facturation. Aucun test manuel iPhone/Safari revendiqué.
