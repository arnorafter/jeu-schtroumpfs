# Livraison Bloc 1 — V307 — 26 décembre 2026

## Dix ans de projets simultanés et sauvegardes annuelles

### Protocole
Simulation de 120 mois avec trois projets actifs en parallèle :
- bleue–noire ;
- bleue–filles ;
- noire–filles.

Chaque projet demande 120 étapes. Chaque village commence avec 500 bois et 500 fibres et finance deux contributions par mois.

### Résultats
- Les trois projets avancent chaque mois et atteignent chacun 120/120 au mois 120.
- Chaque village dépense 240 bois et 240 fibres et termine avec 260 de chaque ressource.
- Les réserves protégées de 12 bois et 8 fibres restent intactes.
- Une sauvegarde et un rechargement réussis sont effectués à chacun des dix checkpoints annuels. Progression, statut, dernier mois de contribution et stocks sont restaurés à l'identique.
- Au mois 120, trois infrastructures distinctes sont créées, une par partenariat.
- Chaque village reçoit exactement deux bonus de relation (+5 chacun) et deux bonus de moral (+2 chacun), soit relation 45 et moral 74 dans ce scénario. L'historique contient exactement deux événements d'achèvement par village.
- Douze mois supplémentaires ne produisent aucun nouveau débit, bonus, achèvement ou doublon d'infrastructure. L'audit d'intégrité ne signale aucun problème.

### Validation
- Commit : [7b691995](https://github.com/arnorafter/jeu-schtroumpfs/commit/7b69199504698d0edd7b7271723dd01a2063a8fd).
- Suite complète : [GitHub Actions #51929424874](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51929424874) — **300/300 PASS, 0 échec**.
- Régressions ciblées : [GitHub Actions #51929424813](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51929424813) — **241/241 PASS, 0 échec**.
- Render : déploiement `dep-dcnomhfb9u1s73e5kdp0`, **LIVE** sur le SHA testé.
- Aucun test manuel iPhone/Safari revendiqué.

## Avancement et périmètre
Dernière base enregistrée : 438 tâches, 340 terminées, 18 en cours, 80 à faire ; 79,6803652968 %. Delta métier : +0,00 point. Le classeur source `maj69_2` n'a pas été récupéré pour recalcul ; aucune tâche métier n'est clôturée par ce test technique.

Bloc 1 uniquement ; Bloc 2 fermé. Aucun coefficient, coût ou seuil de réserve validé modifié. Aucune dépense ni activation de facturation.

## Prochaine étape
Faire évoluer les stocks avec la production et les dépenses mensuelles réelles des villages sur plusieurs années, puis vérifier la reprise des projets en pause de réserve après retour à un niveau finançable.
