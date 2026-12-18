# Livraison V124 — Prototype V3.45

18 décembre 2026 — Bloc 1 exclusivement.

Ajout de `requestPersistentStorage()` : contrôle de `navigator.storage.persisted()`, demande `persist()` si nécessaire, et résultats non bloquants en cas de refus, d'API absente ou d'exception. Le bouton de sauvegarde sollicite cette protection avant d'écrire dans `localStorage`. En cas de refus, la sauvegarde locale reste fonctionnelle et l'interface recommande un export de secours.

Cache service worker : `foret-schtroumpfante-v65`.

Tests : 132 PASS, 0 FAIL, 0 skipped. Contrôles syntaxiques : PASS.

Règles validées inchangées : plafond de travail 60 %, bonus noirs +8 % bois et +6 % fibres. Coefficients expérimentaux de compétences, fatigue, maladies et rendements toujours provisoires.

Registre inchangé : 333 terminées, 18 en cours, 77 à faire / 428. Avancement pondéré : 79,9065 %. Aucune tâche clôturée en V124, progression nette nouvellement acquise : 0,00 point. Bloc 1 ouvert ; Bloc 2 non commencé.

Limite : `localStorage` reste le mécanisme de sauvegarde ; la persistance durable peut être refusée et ne remplace pas un export utilisateur.