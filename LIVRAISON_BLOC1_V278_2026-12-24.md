# Livraison V278 — sécurisation du cycle mensuel de soins des animaux

Date : 24 décembre 2026
Périmètre : Bloc 1 uniquement.

## Relecture du cycle mensuel

Contrôle du chemin réellement exécuté par `nextMonth()` dans `index.html` :
- le calcul économique mensuel du village joueur est exécuté avant les soins animaux ;
- `careAnimals(state)` est appelé une fois pour le village joueur ;
- chaque faction IA exécute son économie mensuelle puis `careAnimals(a)` une fois ;
- l'avancement des expéditions intervient ensuite. Les animaux encore en mission sont donc exclus des soins récurrents ; un animal qui revient au cours du mois reprend les soins au cycle suivant.

Aucune modification de la règle économique ou des valeurs d'espèce n'a été effectuée dans cette livraison.

## Corrections de qualité des tests

- Correction d'une assertion de journal IA dont les échappements regex étaient erronés ; remplacement par une comparaison textuelle exacte.
- Ajout de `monthly_animal_care_wiring.test.js`, avec deux contrats : ordre du cycle joueur et ordre du cycle IA, et contrôle d'un seul appel de soins par mois.
- Mise à jour de `.github/workflows/animal-mission-provisions.yml` pour inclure ce test et le déclencher également lorsque `index.html` ou le nouveau test changent.

## Fichiers et commits

- `animal_mission_lifecycle.test.js` — correction assertion : `9f14a21f3835cc69fa109e38caa46c89976ef4d2`
- `monthly_animal_care_wiring.test.js` — nouveau contrat : `7de0a0a2385801129a3ee0457ce96e7157ec2e3e`
- `.github/workflows/animal-mission-provisions.yml` — ajout du test : `a6459f483b0ad488cc831ed3b6a04b096618bc8c`
- Workflow déclenché sur les sources et tests concernés : `118b1f566c200e5a2629deac80d251215a9a6775`

## Validation

- Le workflow GitHub Actions #14 s'est terminé en échec.
- Le job ne fournit aucune étape et aucun journal téléchargeable (endpoint logs en 404). Le test Node n'est donc pas réputé exécuté ; aucun PASS n'est revendiqué.
- Une tentative d'exécution locale n'est pas disponible dans cet environnement : l'accès réseau à GitHub est bloqué et les sources ne peuvent pas être clonées ici.
- Aucun déploiement Render LIVE n'est revendiqué.

## Avancement

- Progression officielle : +0 point ; aucune tâche du classeur clôturée.
- Le 80,90 % reste le taux descriptif historique du noyau strict de cinq phases, pas un taux certifié complet du Bloc 1.
- Le Bloc 1 reste ouvert ; le Bloc 2 reste fermé.

## Prochaine étape

Débloquer un moyen d'exécuter réellement les tests (runner GitHub Actions ou exécution locale), puis poursuivre l'audit des coûts d'exploitation et des réserves mensuelles sans modifier les règles gelées sans arbitrage.
