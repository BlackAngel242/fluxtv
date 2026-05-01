# MEMORY — FluxTV

> Décisions architecturales gravées. Ne pas modifier sans décision explicite de DrSmoke.
> Format : ADR light (Architecture Decision Record).

---

## ADR-001 — Moteur web : GeckoView (Mozilla)

**Date :** 2026-05-01
**Statut :** Accepté

**Contexte :** Le projet a besoin d'un moteur web embarqué qui supporte les WebExtensions (uBlock, ad-blockers, userscript runtime).

**Alternatives considérées :**
- Android System WebView (Chromium) — pas d'API extensions
- Fork Kiwi Browser (Chromium custom) — code archivé janv. 2025, maintenance Chromium énorme
- Wrapper Edge/Brave — dépendant d'apps tierces installées

**Décision :** GeckoView Stable via Maven `org.mozilla.geckoview:geckoview`.

**Conséquences :**
- (+) API officielle `WebExtensionController` documentée
- (+) Indépendance Chromium / Google
- (+) Mises à jour sécurité automatiques via Maven
- (−) APK ≥ 50 Mo par ABI (irréductible)
- (−) Catalogue extensions limité à AMO (Mozilla)

---

## ADR-002 — Catalogue extensions : collection AMO custom

**Date :** 2026-05-01
**Statut :** Accepté

**Contexte :** Mozilla restreint Firefox Android à une liste blanche d'extensions. La technique de "collection AMO custom" (utilisée par Firefox Nightly) permet de contourner cette restriction de façon officielle et supportée.

**Décision :**
- DrSmoke crée une collection AMO sous son compte Mozilla.
- L'UUID de la collection est codé dans `BuildConfig.AMO_COLLECTION_UUID` au build.
- FluxTV configure `GeckoRuntimeSettings.setExtensionsWebAPIEnabled(true)` et pointe vers cette collection.

**Conséquences :**
- (+) Toute extension AMO peut être ajoutée à la collection par DrSmoke
- (+) Reste dans le cadre légal/Mozilla
- (−) DrSmoke doit maintenir la collection
- (−) Une extension retirée d'AMO devient inaccessible

---

## ADR-003 — Userscript runtime : Violentmonkey (pas Tampermonkey)

**Date :** 2026-05-01
**Statut :** Accepté

**Contexte :** Tampermonkey n'est pas signé sur AMO Firefox Android et son support de Firefox Android n'est plus garanti. Violentmonkey est open-source, présent sur AMO Firefox Android, et compatible Greasemonkey/Tampermonkey à 95%.

**Décision :** Violentmonkey est pré-installé via `installBuiltIn`.

**Conséquences :**
- (+) Open-source, alignement philosophique du projet
- (+) Disponibilité AMO confirmée
- (−) Quelques scripts Tampermonkey pourraient nécessiter une légère adaptation

---

## ADR-004 — Pas de télémétrie réseau

**Date :** 2026-05-01
**Statut :** Accepté

**Décision :** Aucune connexion sortante automatique. Crash report = fichier rotatif local dans `getCacheDir()/crashes/`.

**Conséquences :**
- (+) Pas de RGPD à gérer
- (+) Pas de fuite de données
- (−) Debug en production = DrSmoke récupère le log manuellement par ADB

---

## ADR-005 — Distribution hors Google Play

**Date :** 2026-05-01
**Statut :** Accepté

**Décision :** Distribution par GitHub Releases + sideload (LocalSend, ADB).

**Conséquences :**
- (+) Pas de soumission Google Play, pas de revue, pas de censure possible
- (+) DrSmoke garde le contrôle complet
- (−) Pas de mise à jour automatique → on prévoit un notificateur interne (V2)

---

## ADR-006 — Build CI = GitHub Actions

**Date :** 2026-05-01
**Statut :** Accepté

**Décision :** Workflow `build-apk.yml` déclenché sur push `main`, tag `v*`, ou manuel.

**Conséquences :**
- (+) Gratuit pour repo public (2000 min/mois suffisent largement)
- (+) Cache Gradle agressif → builds < 8 min
- (−) Build local nécessite Android Studio + JDK 17

---

## ADR-007 — Navigation : focus natif Android TV (pas de curseur)

**Date :** 2026-05-01
**Statut :** Accepté

**Décision :** Navigation 100% basée sur le focus système Android TV. Halo bleu `#00F2FF` via selectors XML.

**Conséquences :**
- (+) Conforme aux guidelines Android TV
- (+) Compatible toutes télécommandes
- (−) Demande de bien soigner le focus DOM dans les pages web (CSS injecté global)

---

## ADR-008 — Modules Gradle séparés

**Date :** 2026-05-01
**Statut :** Accepté

**Décision :** Architecture multi-module (`app`, `core-*`, `feature-*`, `ui-tv`). Voir PRD §4.1.

**Conséquences :**
- (+) Build incrémental rapide
- (+) Tests isolés par module
- (+) IA contributrices peuvent travailler sur un module sans tout charger
- (−) Configuration Gradle plus longue à mettre en place initialement
