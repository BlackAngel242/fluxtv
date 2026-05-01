# HANDOFF — FluxTV

> ⚠️ Lecture obligatoire avant toute action. Mise à jour toutes les 5 min ou à chaque jalon.

**Dernière mise à jour :** 2026-05-01 — Bootstrap initial par Claude (Anthropic)
**Agent actif :** aucun (en attente d'enchaînement Claude in Chrome → Antigravity)
**Phase courante :** Phase 0 — Bootstrap

---

## État courant

Le bootstrap vient d'être finalisé. Tous les documents de cadrage sont en place :

- PRD complet
- Système de bord 4 fichiers (HANDOFF, JOURNAL, MEMORY, LESSONS)
- AGENTS.md avec règles
- BOOTSTRAP.md avec délégation Claude in Chrome ↔ Antigravity
- Pre-commit hook prêt à activer
- Workflow GitHub Actions prêt
- Userscripts initiaux pour Netflix, YouTube, Prime

**Aucune ligne de code Android écrite à ce stade.**

---

## Dernière action

Création de l'écosystème de bootstrap et préparation du repo pour exécution autonome.

---

## Prochaine action

### DrSmoke ne fait PAS le setup manuel

Le bootstrap est délégué aux IA. Lire `BOOTSTRAP.md` pour la répartition.

Workflow :

1. **Claude in Chrome** exécute Phase 0a — actions web (créer repo GitHub, collection AMO, télécharger XPI).
2. **Antigravity** exécute Phase 0b — code/git/terminal (push, hooks, keystore, bundle XPI).
3. **Claude in Chrome** exécute Phase 0c — ajout des 4 secrets GitHub.
4. **Antigravity** enchaîne Phase 1 et suit la roadmap PRD jusqu'à V1.

DrSmoke n'intervient que pour :
- Donner le mot de passe keystore quand Antigravity le demande.
- Tester l'APK final sur Mi TV Stick à la Phase 6.

### Checklist Phase 0

- [ ] Phase 0a (Claude in Chrome) — repo + AMO + XPI
- [ ] Phase 0b (Antigravity) — push + hooks + keystore + bundle
- [ ] Phase 0c (Claude in Chrome) — secrets GitHub
- [ ] Premier workflow CI vert

---

## To-do list complète V1

### Phase 0 — Bootstrap
- [x] PRD rédigé
- [x] Système 4 fichiers
- [x] AGENTS.md
- [x] BOOTSTRAP.md (délégation IA)
- [x] Userscripts initiaux
- [x] Workflow CI prêt
- [x] Pre-commit hook
- [ ] Repo GitHub créé (Phase 0a)
- [ ] Push initial (Phase 0b)
- [ ] Keystore + secrets configurés (Phase 0b + 0c)

### Phase 1 — Squelette Android
- [ ] `app/build.gradle.kts` avec dépendance GeckoView stable
- [ ] `MainActivity` Leanback minimale
- [ ] Module `core-engine` initialisant `GeckoRuntime` (singleton)
- [ ] Affichage about:blank en plein écran sur émulateur Android TV
- [ ] APK debug build vert sur CI

### Phase 2 — Navigation TV
- [ ] Page d'accueil grille focus-based (RecyclerView Leanback)
- [ ] Navigation D-Pad inter-vignettes
- [ ] CSS global focus injection via WebExtension
- [ ] Barre URL + recherche
- [ ] Historique en Room SQLite

### Phase 3 — Extensions
- [ ] uBlock Origin XPI bundlé dans `assets/extensions/`
- [ ] Violentmonkey XPI bundlé
- [ ] `ensureBuiltIn` au démarrage
- [ ] Configuration collection AMO custom (UUID dans BuildConfig)
- [ ] Écran "Extensions" : liste, install/uninstall

### Phase 4 — Userscripts
- [ ] Loader scripts depuis `/files/userscripts/`
- [ ] UI gestion (liste, toggle, édition)
- [ ] Documentation
- [ ] Scripts initiaux fonctionnels (Netflix, YouTube, Prime)

### Phase 5 — Polish
- [ ] Thème "Premium Dark"
- [ ] Halo bleu néon focus
- [ ] Optimisation mémoire mode plein écran
- [ ] Crash logger local rotatif
- [ ] Release tag `v0.1.0`

### Phase 6 — Tests réels
- [ ] Test sur Mi TV Stick (DrSmoke)
- [ ] Itération sur retours
- [ ] Tag `v1.0.0`

---

## Blocages

Aucun pour l'instant.

---

## Notes pour la prochaine IA

- Lis `LESSONS.md` AVANT de toucher à GeckoView. Plusieurs pièges critiques y sont déjà documentés.
- La collection AMO custom doit être créée par Claude in Chrome (Phase 0a). Son UUID + slug seront ajoutés en `BuildConfig` côté Antigravity.
- Si tu hésites entre deux approches, propose dans HANDOFF.md et attends validation de DrSmoke plutôt que de partir dans une direction risquée.
- Ne JAMAIS commiter le keystore (`*.keystore`, `*.jks`) — déjà dans `.gitignore`.
