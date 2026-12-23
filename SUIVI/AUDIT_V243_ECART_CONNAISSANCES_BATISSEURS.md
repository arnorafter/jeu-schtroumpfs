# Audit V243 — écart de connaissances et affectation des bâtisseurs

Date : 23 décembre 2026
Périmètre : Bloc 1 uniquement.
Commit diagnostique : `00d5803fab4e4963a3ea4c82dcfa145d836345b0`.
CI : workflow #228, 158 tests PASS, 0 échec.

## 1. Mesures issues de la simulation réelle

Simulation de 50 ans, 12 graines par faction, 600 mois par graine : 7 200 mois-village par faction.

| Mesure | Bleus | Noirs | Amazones |
|---|---:|---:|---:|
| Connaissances cumulées | 532,95 | 38,61 | 735,01 |
| Affectations bâtisseur | 2 123 | 164 | 3 021 |
| Bâtisseurs actifs | 2 123 | 164 | 3 021 |
| Travail effectif bâtisseur | 2 131,82 | 154,45 | 2 940,03 |
| Moyenne bâtisseurs affectés/mois | 0,295 | 0,023 | 0,420 |
| Travailleurs en mission-mois | 2 128 | 2 140 | 2 164 |
| Fatigue moyenne cumulée par mois | 5,18 | 4,63 | 5,39 |

## 2. Cause technique identifiée

L'écart ne vient pas d'une pénalité de connaissances appliquée à la faction noire. Le moteur applique le même taux pratique de `0,25` par bâtisseur effectif à chaque faction.

La différence vient de `allocateAI()` :
- pour les Bleus et les Amazones, la cible de bâtisseurs monte à deux lorsque le stock de bois passe sous `max(30, population × 2,5)` ;
- pour les Noirs, elle ne monte qu'à un sous `max(18, population × 1,2)` ;
- les Noirs disposent d'une production de bois spécialisée plus forte, ce qui les maintient plus souvent au-dessus de leur seuil et laisse donc beaucoup moins de mois avec des bâtisseurs affectés hors chantier.

La simulation montre que les mois de travailleurs en expédition et la fatigue moyenne sont proches entre factions. Ils n'expliquent pas l'écart de bâtisseurs.

## 3. Conclusion de conception

Le compteur actuel `knowledge` est alimenté par le travail de construction. Il mesure donc indirectement le volume de construction et les choix de l'IA, pas une activité de recherche indépendante.

Il ne faut pas :
- augmenter artificiellement le coefficient de connaissances des Noirs ;
- réduire les bonus de production de bois noirs uniquement pour gonfler leur compteur ;
- présenter les connaissances cumulées actuelles comme un classement scientifique des factions.

## 4. Décisions à préparer avant le code du système de recherche

1. Distinguer les connaissances pratiques issues des travaux et les points de recherche consacrés à des projets.
2. Prévoir un moyen d'accès à la recherche pour chacune des trois factions, sans exiger qu'elles aient les mêmes profils ou la même spécialité.
3. Vérifier les profils existants : les Bleus disposent notamment de l'Inventeur (compétence recherche 5), de l'Intendant (3) et de l'Observateur (3) ; le profil noir actuel ne déclare pas de compétence recherche explicite ; les Amazones disposent d'un trait réfléchi qui porte déjà un bonus de recherche dans le moteur.
4. Définir les bâtiments, conditions, coûts, durée, plafonds, effets débloqués et règles de sauvegarde avant de les implémenter.
5. Mesurer la progression sur les trois factions avec graines appariées, et contrôler qu'aucune faction n'est bloquée ni favorisée par sa seule affectation de bâtisseurs.

Aucun coût, bâtiment de recherche ou coefficient nouveau n'est introduit par cet audit. Les choix restent à spécifier ; le moteur de jeu n'est pas modifié dans V243.

## 5. État de livraison

- Test CI : 158/158 PASS, 0 échec, run #228.
- Le test de 50 ans imprime les diagnostics ci-dessus.
- Aucun changement moteur ni déploiement Render nécessaire pour cet audit.
- Classeur et pourcentage global : inchangés ; aucune tâche clôturée.
- Bloc 2 : non commencé.
