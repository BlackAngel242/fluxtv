# AGENTS.md — Règles pour IA contributrices

> Ce fichier s'adresse à toute IA (Antigravity, Claude Code, Cursor, Codex, Aider, etc.) qui contribue au projet FluxTV.
> Il est **lecture obligatoire** avant toute action. Le pre-commit hook bloquera tes commits sinon.

---

## Règle absolue : protocole en 4 étapes

À chaque session de travail, dans cet ordre :

1. **LIRE** `HANDOFF.md` en intégralité.
2. **LIRE** les sections récentes de `JOURNAL.md` (dernières 7 entrées).
3. **CONSULTER** `MEMORY.md` et `LESSONS.md` pour le contexte stable et les pièges connus.
4. **EXÉCUTER** `./scripts/ack-handoff.sh` pour valider que tu as lu HANDOFF.

Sans l'étape 4, tes commits seront rejetés.

---

## Pendant le travail

- Toutes les **5 minutes** ou à chaque jalon significatif, mets à jour `HANDOFF.md` :
  - Ce qui vient d'être fait
  - Ce qui est en cours
  - Ce qui reste à faire (to-do list claire)
  - Blocages éventuels

- Ajoute une entrée à `JOURNAL.md` au format :
  ```
  ## YYYY-MM-DD HH:MM UTC — Agent: <nom>
  
  - Action : ...
  - Résultat : ...
  - Prochaine étape : ...
  ```

- Si tu prends une **décision architecturale**, ajoute-la à `MEMORY.md` avec rationale.

- Si tu rencontres un **piège** (bug subtil, contre-intuitif, mal documenté), ajoute-le à `LESSONS.md`.

---

## Règles de code

- **Langage app :** Kotlin uniquement (pas de Java sauf si imposé par GeckoView)
- **Style :** ktlint par défaut, pas de configuration custom
- **Architecture :** MVVM + Repository, pas de Compose pour la TV (Leanback XML + ViewBinding)
- **Tests :** chaque module `core-*` doit avoir des tests unitaires JUnit 5
- **Git :** commits conventionnels (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`)
- **Branches :** travail sur `feature/<nom>` ou `fix/<nom>`, PR vers `main`
- **PR :** chaque PR met à jour HANDOFF.md ET ajoute une entrée JOURNAL.md

---

## Interdictions formelles

- **Pas de Firebase, Google Analytics, Crashlytics, Sentry SaaS, Mixpanel, AdMob, OneSignal.**
- **Pas de télémétrie réseau.** Le crash report est local uniquement.
- **Pas de dépendance fermée/payante sans autorisation explicite de DrSmoke.**
- **Pas de modification de `MEMORY.md` à la légère** : c'est l'historique des décisions, pas un brouillon.
- **Pas de réécriture du JOURNAL.md.** Append-only.
- **Pas de suppression de pièges dans `LESSONS.md`.** On corrige, on n'oublie pas.

---

## Reformulations & langue

- Documentation et code en **anglais** (standard tech).
- Fichiers de bord (HANDOFF, JOURNAL, MEMORY, LESSONS) en **français** (langue de DrSmoke).
- Commentaires de code : anglais.
- Messages de commit : anglais.

---

## Si tu es bloqué

1. Vérifie si le piège est listé dans `LESSONS.md`.
2. Ajoute le blocage dans `HANDOFF.md` section "Blocages".
3. Documente précisément ce que tu as essayé.
4. Une autre IA (ou DrSmoke) reprendra où tu as laissé.

— FluxTV, projet de DrSmoke, un mbokatier engagé
