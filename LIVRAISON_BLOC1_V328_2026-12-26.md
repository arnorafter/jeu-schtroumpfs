# Livraison V328 — contrôle d'identité médicale et audit du système de sauvetage

Date : 26 décembre 2026  
Périmètre : Bloc 1 — Personnages et économie.

## 1. Test de construction médicale

Le test `ai_construction_medical_presence.test.js` couvre maintenant trois situations :

1. Un résident malade en expédition ne déclenche pas la construction d'une infirmerie.
2. Un résident malade présent dans le village déclenche toujours la construction prévue, au coût validé de 7 bois et 3 fibres.
3. Un résident malade dont l'identité est en conflit avec un autre enregistrement ne déclenche pas la construction et ne provoque aucune dépense.

Le troisième scénario vérifie aussi que les deux fiches dupliquées sont mises en quarantaine.

## 2. Régression intermédiaire et correction sur la branche

Le premier lancement complet sur le commit de test `2094a6c417bc885505a7dcb60f65aea980ce044a` a révélé quatre échecs dans la récupération des anciennes constructions IA et la préservation des chantiers joueur.

Les commits suivants sur la même branche ont corrigé ce point :
- `761db57f8282f9f13b4f7517a8fc6da475f30b35` : la mise en quarantaine d'une construction inconnue est déclenchée uniquement pendant l'avancement d'une construction IA ; elle ne doit pas intercepter un chantier joueur. La propriété technique `source: 'ai'` a été retirée afin de préserver la forme des sauvegardes.
- `4f728d68615c01ebbfe497489bbabfab332fbbcd` : les tests vérifient explicitement la récupération et la préservation des chantiers joueur sans exiger une modification de leur structure persistée.

## 3. Validation complète

Tête de branche testée : `4f728d68615c01ebbfe497489bbabfab332fbbcd`.

GitHub Actions : [workflow #51984774583](https://github.com/arnorafter/jeu-schtroumpfs/actions/runs/51984774583).

Résultat confirmé dans le journal :
- 331 tests exécutés ;
- 331 réussis ;
- 0 échec ;
- 0 ignoré.

Le nouveau test sur l'identité médicale est présent dans le journal et réussi.

## 4. Audit des tâches 439 et 440 du classeur

Le classeur `Suivi_avancement_Projet_Schtroumpfs_maj69_2.xlsx` marque les deux tâches suivantes comme terminées :

- **439 — Approches prudente et rapide :** le descriptif annonce une approche prudente en 3 mois avec risque réduit et une approche rapide en 2 mois avec risque accru.
- **440 — Incidents de patrouille :** le descriptif annonce des choix pour se cacher, profiter d'une ouverture ou battre en retraite, avec une résolution dépendant de la compétence, de la fatigue, du risque et de la sécurité adverse.

Vérification de la branche active :
- `engine.js` contient les expéditions ordinaires et les incidents génériques de détour, fatigue et blessure, mais aucune mécanique de capture, de prisonnier, de sauvetage ou de patrouille.
- `index.html` présente les expéditions ordinaires, mais aucune interface de préparation ou de décision pour un sauvetage de prisonnier.
- Les autres fichiers JavaScript de premier niveau ne constituent pas un module de sauvetage séparé.

**Conclusion :** les lignes 439 et 440 sont marquées terminées dans le classeur, mais leur fonctionnalité n'est pas démontrée par le code de la branche active. Elles ne sont donc pas considérées comme validées par cet audit. Il faut développer et tester le système manquant avant de s'appuyer sur ces clôtures.

Le cadre de conception du classeur précise que la confrontation doit rester familiale et non graphique, que la capture ne doit pas entraîner automatiquement une perte définitive, et que les probabilités, durées et coûts restent à équilibrer. Les paramètres non validés ne sont pas inventés ici.

## 5. Suivi et gouvernance

- Le classeur XLSX n'a pas été modifié.
- Le taux officiel reste inchangé à **79,68036529680366 %** ; aucune hausse n'est revendiquée.
- Bloc 1 uniquement ; Bloc 2 fermé.
- Aucun tarif, coefficient ou seuil économique validé modifié.
- Aucune dépense, activation de facturation ou modification des paramètres de paiement.
- Aucun déploiement Render LIVE ni test physique iPhone/Safari revendiqué.

## 6. Prochaine étape

Développer le véritable cycle de sauvetage : état du captif, alerte, préparation de l'équipe, choix d'approche prudente ou rapide, incidents de patrouille et décisions, retour et journalisation. Réutiliser les règles familiales déjà décrites dans le classeur et faire valider les valeurs numériques qui ne sont pas encore définies.
