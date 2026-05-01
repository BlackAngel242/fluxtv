# FluxTV

Navigateur Android TV léger, focus-friendly, propulsé par GeckoView et étendu via WebExtensions AMO + userscripts.

## En bref

- **Plateforme :** Android TV 9+
- **Moteur :** GeckoView (Mozilla)
- **Extensions :** uBlock Origin + Violentmonkey pré-installés, AMO ouvert via collection custom
- **Userscripts :** Système intégré pour automatiser les sites de streaming
- **Navigation :** 100% D-Pad télécommande, focus natif Android TV
- **Télémétrie :** Aucune. Crash report 100% local.
- **Licence :** MPL-2.0

## Documents de référence

- [`PRD.md`](./PRD.md) — Spécification complète du produit
- [`AGENTS.md`](./AGENTS.md) — Règles pour les IA contributrices ⚠️ **Lecture obligatoire**
- [`HANDOFF.md`](./HANDOFF.md) — État courant du projet ⚠️ **Lecture obligatoire avant toute action**
- [`JOURNAL.md`](./JOURNAL.md) — Historique chronologique des sessions
- [`MEMORY.md`](./MEMORY.md) — Décisions architecturales gravées
- [`LESSONS.md`](./LESSONS.md) — Pièges rencontrés et solutions

## Démarrer comme contributeur (humain ou IA)

```bash
git clone https://github.com/<votre-org>/fluxtv.git
cd fluxtv
./scripts/install-hooks.sh   # active le pre-commit obligatoire
```

Lis `HANDOFF.md`, puis :

```bash
./scripts/ack-handoff.sh
```

Tu peux maintenant commiter.

## Build local

Prérequis : Android Studio Hedgehog+, JDK 17, NDK pas nécessaire.

```bash
./gradlew assembleDebug          # APK debug
./gradlew assembleRelease        # APK release (nécessite keystore.jks)
./gradlew app:installDebug       # déploie sur device/émulateur connecté
```

## CI

Chaque push sur `main` déclenche un build APK debug. Les tags `v*` produisent un APK release signé en GitHub Release.

— DrSmoke, un mbokatier engagé
