# Livraison Bloc 1 — V489 — correction du contrat de rationnement animal

Date : 31 décembre 2026

## État initial vérifié
Branche publiée : `develop/bloc1-v136`.
HEAD avant correction : `ba3fd0c20d0c821fb66f6b38213d40094245f602`.
Le référentiel `SUIVI/REFERENTIEL_PERIMETRE_BLOC1.md`, le journal horaire, `engine.js`, le test mensuel et les workflows CI ont été relus.

## Résultat V488
Le test ajouté en V488 échouait dans les deux workflows sur le SHA `d252c93cd3ea8fb1f1de5d3873ba5cd070cbbce6` :
- suite complète : run 560, FAILURE ;
- régressions Bloc 1 : run 713, FAILURE.
Le checkout exact et Node.js 22 ont réussi. L'échec est sur l'étape de tests. Les logs complets ne sont pas exposés par la lecture disponible du endpoint logs, mais l'assertion fautive est identifiable dans le diff du commit.

## Cause et correction
Le test attendait `available: 1` après avoir nourri le premier écureuil et laissé le second en pénurie. Or `careAnimals()` définit `available` par les seuils de santé, confiance et fatigue, pas par le fait d'avoir reçu une ration pendant ce cycle. Le second écureuil passe de santé 80 à 77, confiance 40 à 34 et fatigue 20 à 25 : il reste donc disponible (77 >= 35, 34 >= 25 et 25 < 85). Le résultat correct est `available: 2`.

Seule l'assertion de test a été corrigée. Le moteur, les coûts, les rations et les seuils de disponibilité n'ont pas été modifiés. Le stock final attendu reste 0,25 et un seul animal est nourri.

## Validation
Le commit de correction déclenche les workflows push existants. La validation V489 reste en attente jusqu'à vérification du SHA exact, des statuts finaux et des journaux.

## Périmètre et progression
Bloc 1 uniquement ; Bloc 2 non commencé. Delta officiel +0 : correction d'une assertion erronée, aucune tâche métier du classeur n'est clôturée. Aucune dépense, activation de facturation ou modification des paramètres de paiement.

## Prochain travail
Vérifier les deux workflows sur le commit de correction. En cas de succès, reprendre l'analyse de l'orchestration applicative des soins animaux sans intégrer aveuglément `careAnimals()` dans `monthly()`.
