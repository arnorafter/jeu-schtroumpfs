# Livraison V331 — interface et progression mensuelle des expéditions de sauvetage

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## Fonctionnalités raccordées

### Écran Diplomatie

Lorsqu'un habitant du joueur est détenu chez un peuple rival, l'écran Relations affiche deux commandes :
- **Sauvetage prudent** : durée de 3 mois.
- **Sauvetage rapide** : durée de 2 mois.

Ces durées correspondent aux règles déjà décrites dans le classeur. Les commandes appellent `startRescueMission` avec le bon peuple détenteur et l'identifiant du captif.

Les erreurs de départ sont expliquées au joueur : captif introuvable, absence de logement au retour, provisions insuffisantes, aucun éclaireur admissible ou capacité de travail déjà mobilisée.

Le départ utilise les règles moteur existantes : jusqu'à deux éclaireurs disponibles, plafond de travail respecté, trois rations engagées une seule fois et mission conservée dans la sauvegarde.

### Progression mensuelle et carte

Les missions `prisoner_rescue` sont désormais traitées séparément des expéditions classiques de récolte :
- chaque fin de mois retire un mois à la durée restante ;
- à l'arrivée, la mission passe au statut `awaiting_resolution` ;
- l'écran Diplomatie indique l'équipe en route ou arrivée ;
- la carte identifie explicitement le sauvetage et n'affiche plus à tort un « retour de récolte ».

Les éclaireurs restent réservés à l'arrivée. Le prisonnier n'est pas libéré automatiquement.

## Limites non masquées

Cette tranche n'implémente pas encore les incidents de patrouille, les choix « se cacher », « profiter d'une ouverture » ou « battre en retraite », ni la formule de réussite/échec et le retour effectif du captif.

Le dossier de conception précise que la réussite dépend des compétences, de la préparation, des animaux et de la sécurité adverse. Aucune probabilité ni valeur de risque n'étant validée dans les règles retrouvées, aucune formule n'a été inventée. L'équipe arrivée attend donc une résolution ultérieure et le prisonnier reste détenu.

## Tests et validation

Nouveau fichier `prisoner_rescue_ui_contract.test.js`, trois scénarios :
1. présence des deux approches dans l'écran Diplomatie et syntaxe du JavaScript intégré ;
2. appel correct du moteur et présentation de la durée et du coût annoncés ;
3. progression mensuelle jusqu'à l'arrivée, sans appel du résolveur d'expédition de récolte et sans libération prématurée.

Suite complète GitHub Actions : [run #51986763147](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51986763147).

Commit testé : `03ee34e3b4f7391af365e9cfbd887fa333558755`.

Résultat : **354 tests exécutés, 354 réussis, 0 échec, 0 ignoré**. Le journal du job confirme les trois nouveaux scénarios.

## Fichiers modifiés

- `index.html` — boutons de lancement, affichage de l'état du sauvetage et progression mensuelle.
- `prisoner_rescue_ui_contract.test.js` — trois tests d'interface et de cycle mensuel.
- `SUIVI/AVANCEMENT_HORAIRE.md` — suivi append-only.

## Suivi métier et gouvernance

- Aucun statut du classeur n'est modifié et aucun pourcentage métier n'est augmenté.
- Les tâches de sauvetage 436–438 restent ouvertes jusqu'à la réalisation des incidents et de la résolution.
- Bloc 1 uniquement ; Bloc 2 fermé.
- Aucun coût économique validé modifié au-delà des trois rations déjà spécifiées pour le lancement.
- Aucune dépense ni activation de facturation.
- Aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.

## Prochaine étape

Retrouver les paramètres de risque et les règles de résolution déjà validées. Puis implémenter les décisions de patrouille, leur historisation et la résolution du sauvetage sans inventer de probabilités.
