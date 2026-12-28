# Livraison Bloc 1 — V396 : repli de portée de narration

Date : 28 décembre 2026  
Branche : `develop/bloc1-v136`

## Changement
Le lecteur vocal de `index.html` utilise le document comme portée de repli lorsque le déclencheur ne trouve aucun panneau avec `closest()`, ou ne possède pas cette méthode. Cela évite de tenter un `querySelector` sur une portée nulle.

## Couverture présente sur la branche
Le fichier `narration_scope_fallback.test.js` est présent sur la branche (blob `f2dac6d996ffacc905907b74cee0cfe91b893979`). Il couvre :
- le retour `null` de `closest()` ;
- un déclencheur sans méthode `closest` ;
- la mise à jour du statut vocal au démarrage, pendant la lecture et à la fin ;
- la restauration du libellé du bouton.

## Validation
La présence du test et du code est vérifiée sur la branche. Aucun workflow push n'est associé à la tête documentaire contrôlée `741236447deb91629f7dd66e19ccdeb930a2ea0c`. **La validation CI de V396 reste donc à obtenir** ; la réussite V395 (478/478) ne vaut pas validation de ce changement.

## Périmètre
Bloc 1 uniquement. Bloc 2 non commencé. Aucune règle économique, donnée de sauvegarde, dépense ou configuration de facturation modifiée. Pourcentage officiel inchangé.

## Suite
Obtenir une exécution complète de la CI sur un commit qui contient explicitement le code et ce test, puis vérifier le SHA exact dans les journaux.
