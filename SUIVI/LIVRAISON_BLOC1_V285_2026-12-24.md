# V285 — priorité effective du travail de recherche IA

Date : 24 décembre 2026

## Défaut observé
`allocateAI()` annonçait réserver un poste de recherche lorsque le projet actif et les réserves de nourriture/bois étaient suffisants. En pratique, le poste de recherche était affecté tout à la fin, après les gardes, l'intendance, l'atelier, la cuisine et les soins. Lorsque le plafond commun de 60 % était atteint, la recherche pouvait donc être systématiquement évincée alors même que `researchReady` était vrai et qu'un poste de cueilleur avait déjà été libéré pour elle.

## Correctif moteur
- Le poste de recherche est maintenant affecté juste après les besoins essentiels de production et de construction, dès que `researchReady` est vrai.
- Les soins urgents conservent leur priorité en amont.
- Les postes secondaires de sécurité, intendance, atelier et cuisine ne peuvent plus absorber par inadvertance le poste réservé à la recherche.
- Le plafond global de 60 % reste inchangé ; aucun coefficient de production, seuil de réserve ou règle économique gelée n'a été modifié.

## Test et CI
- Nouveau test `ai_research_workforce_priority.test.js` : scénario contraint (20 habitants, plafond de 12 travailleurs, soins urgents, construction active, atelier et cuisine) ; vérifie qu'un chercheur est effectivement affecté, que les deux bâtisseurs et le soigneur restent présents et que le plafond est respecté.
- Test ajouté au workflow `.github/workflows/bloc1-regressions.yml`.
- Le déclenchement CI sur le commit du workflow n'est pas encore visible dans la liste des runs ; aucun PASS n'est revendiqué.

## Commits
- Moteur : `7a41bdefa7be566d0dc8fd6e7d0a27ea87aeefff`
- Test : `e3b51794e9caa79019e289f69ed60dde628315b9`
- Workflow : `81ba773b8aeb42d6a872a639306670e83892a12d`

## Validation et périmètre
Correctif et fichiers CI ajoutés sur `develop/bloc1-v136`. Exécution des tests non confirmée. Progression officielle : **+0 point**, aucune tâche du classeur clôturée. Bloc 1 uniquement ; Bloc 2 reste fermé.
