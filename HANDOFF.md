# HANDOFF — FluxTV

> ⚠️ Lecture obligatoire avant toute action. Mise à jour toutes les 5 min ou à chaque jalon.

**Dernière mise à jour :** 2026-05-01 23:58 UTC — Antigravity
**Agent actif :** Antigravity
**Phase courante :** Phase 0b — En attente mot de passe keystore de DrSmoke

---

## État courant

Phase 0b démarrée et quasi-terminée par Antigravity :

- ✅ Git init propre dans `C:\Users\DrSmoke\Pictures\Projet Web\WebTv`
- ✅ Remote `origin` configuré → `https://github.com/BlackAngel242/fluxtv.git`
- ✅ Commit initial poussé sur `main` (19 fichiers, 1402 insertions)
- ✅ `.gitignore` créé (keystore exclus)
- ✅ `.githooks/pre-commit` créé
- ✅ `.github/workflows/build-apk.yml` créé
- ✅ `scripts/install-hooks.sh` + `ack-handoff.sh` créés
- ✅ XPI bundlés : `assets/extensions/ublock-origin.xpi` (4.4 MB) + `violentmonkey.xpi` (687 KB)
- ✅ 3 userscripts initiaux (Netflix, YouTube, Prime)
- ⏳ Keystore Android — **EN ATTENTE mot de passe DrSmoke**
- ⏳ Secrets GitHub — En attente Phase 0c

**Aucune ligne de code Android écrite à ce stade.**

---

## Dernière action

Git init + commit initial + push sur `https://github.com/BlackAngel242/fluxtv.git`.
XPI uBlock Origin et Violentmonkey copiés dans `assets/extensions/`.
En attente : mot de passe keystore de DrSmoke pour `keytool -genkey`.

---

## Prochaine action

**Antigravity attend le mot de passe keystore de DrSmoke** pour lancer :
```bash
keytool -genkey -v -keystore fluxtv.keystore -alias fluxtv \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=DrSmoke, OU=FluxTV, O=FluxTV, L=Brazzaville, ST=Brazzaville, C=CG"
```
Ensuite : encode base64 → affiche à DrSmoke → Phase 0c secrets → Phase 1.

### Configuration AMO
- **AMO User ID :** 16133783
- **AMO Collection slug :** FluxTV-Extensions
- **AMO Collection URL :** https://addons.mozilla.org/en-US/firefox/collections/16133783/FluxTV-Extensions/

### XPI bundlés
- ✅ ublock-origin.xpi (v1.70.0 — 4.4 MB)
- ✅ violentmonkey.xpi (v2.37.0 — 687 KB)
- ℹ️ Bypass Paywalls Clean — non disponible AMO, non bundlé
- ℹ️ FastStream — non disponible AMO, non bundlé

### Checklist Phase 0

- [x] Phase 0a (Claude in Chrome) — repo + AMO + XPI
- [/] Phase 0b (Antigravity) — push ✅ | hooks ✅ | bundle XPI ✅ | keystore ⏳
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
- [x] Repo GitHub créé (Phase 0a) — https://github.com/BlackAngel242/fluxtv
- [x] Push initial (Phase 0b) — commit 29101e3
- [/] Keystore + secrets configurés (Phase 0b + 0c) — keystore en attente mot de passe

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
