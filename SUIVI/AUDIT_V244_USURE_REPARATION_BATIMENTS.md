# Audit V244 — maintenance, usure et réparations des bâtiments

Date : 23 décembre 2026
Périmètre : Bloc 1 uniquement.

## 1. État réel du moteur

Le moteur possède déjà un coût d'entretien mensuel, calculé par `maintenance(actor)` et réellement déduit dans `monthly()`.

| Bâtiment / élément | Bois par mois | Fibres par mois |
|---|---:|---:|
| Maison champignon | 0,12 | 0,02 |
| Potager | 0,08 | 0 |
| Cuisine | 0,08 | 0 |
| Entrepôt | 0,08 | 0 |
| Atelier | 0,12 | 0,02 |
| Infirmerie | 0,08 | 0,01 |
| Tour de guet | 0,12 | 0 |

Ce coût d'entretien est une consommation de ressources. Il ne représente pas une perte de condition du bâtiment.

## 2. Fonctionnalités absentes

L'audit du moteur ne trouve aucun état de condition/durabilité des bâtiments, aucun dommage structurel appliqué par la météo, aucune fonction de réparation de bâtiment et aucun besoin de réparateur lié à un bâtiment endommagé.

Le mot `repair` apparaît dans un commentaire de migration des réservations de missions, sans rapport avec les bâtiments. Il ne faut donc pas confondre cette occurrence avec une réparation de bâtiment.

Les tempêtes actuelles retirent du bois et des fibres du stock, ajoutent de la fatigue et peuvent affecter le moral. Elles ne dégradent pas directement les bâtiments.

## 3. Conséquence

Aujourd'hui, les bâtiments peuvent coûter des ressources chaque mois, mais ils ne vieillissent pas et ne deviennent jamais inutilisables par usure. Les réparations ne peuvent donc pas encore être déclenchées par le moteur.

## 4. Architecture à prévoir avant implémentation

Le futur système doit distinguer quatre notions :

1. **Entretien courant :** coût mensuel déjà existant, conservé sans le détourner.
2. **Condition du bâtiment :** état propre à chaque bâtiment, persistant dans les sauvegardes.
3. **Dégradation :** perte de condition causée par des événements définis (intempéries, incident ou usure), avec fréquence et ampleur bornées.
4. **Réparation :** intervention de résidents qualifiés, avec durée, ressources, priorité IA et restauration de condition.

Les règles à fixer avant le code :
- condition initiale et seuils d'état ;
- bâtiments concernés et événements pouvant les endommager ;
- fréquence et amplitude de dégradation ;
- effets fonctionnels des bâtiments endommagés ;
- ressources et durée de réparation ;
- compétences/personnages admissibles ;
- arbitrage IA entre réparation, construction, récolte et services ;
- compatibilité et migration des anciennes sauvegardes ;
- affichage de l'état et des réparations dans l'interface.

## 5. Garde-fous

- Ne pas augmenter les coûts mensuels d'entretien pour simuler l'usure.
- Ne pas dégrader les bâtiments par tempête avant d'avoir défini les effets et les contre-mesures.
- Ne pas utiliser les seuils de construction existants comme coûts de réparation sans spécification.
- Ne pas modifier les coefficients de production ou les règles des factions pendant ce chantier.
- Ajouter des tests de sauvegarde ancienne, de dégradation, de réparation, de priorités IA et de simulation longue avant activation.

## 6. État de livraison

Audit documentaire uniquement : aucun changement moteur, aucune nouvelle règle numérique et aucun déploiement Render.
Classeur et pourcentage global : inchangés.
Bloc 2 : non commencé.
