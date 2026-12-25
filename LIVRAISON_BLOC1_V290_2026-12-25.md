# Livraison Bloc 1 — V290 — 25 décembre 2026

## Défaut corrigé
Les chemins d'affectation d'un compagnon animal à une mission transmettaient uniquement le champ `id`. Or le moteur prend aussi en charge l'identifiant historique `animalId`. Une fiche valide utilisant seulement ce champ était donc refusée lors du lancement d'une expédition, côté joueur comme côté IA.

## Correctif
- Le lancement d'expédition joueur transmet `companion.id ?? companion.animalId`.
- Le lancement d'expédition IA transmet le même identifiant stable avec le fallback historique.
- Un test de contrat vérifie qu'une fiche avec `animalId` seul est réservée normalement.

## Commits
- Moteur : https://github.com/arnorafter/jeu-schtroumpfs/commit/8ac19ec1dfbade7c2c2a6e31ccb11889fe25b5bd
- Interface joueur : https://github.com/arnorafter/jeu-schtroumpfs/commit/07c40d259427991b95709bcd6ed2c6827ec03b31
- Test : https://github.com/arnorafter/jeu-schtroumpfs/commit/f0493397998b22c52f7b1215fa2722be0ebf2b62

## Validation
Les commits viennent d'être publiés. Le résultat CI et le déploiement Render de cette livraison ne sont pas encore confirmés. Aucun test PASS ni statut LIVE n'est revendiqué à ce stade.

## Progression
Classeur maj69_2 : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; avancement global pondéré 79,68036529680366 %. Aucune tâche du classeur clôturée ; delta officiel +0 point.

Bloc 1 uniquement ; Bloc 2 fermé. Aucun coefficient ni règle économique validée modifié.
