# PRD — FluxTV

> **Version :** 1.0
> **Statut :** Validé pour exécution autonome par agents IA
> **Plateforme cible :** Android TV 9+ (API 28+)
> **Auteur du brief :** DrSmoke
> **Architecte / rédaction :** Claude (Anthropic)

---

## 1. Vision

FluxTV est un **navigateur Android TV léger, focus-friendly, centré sur la consommation média**.
Il s'appuie sur **GeckoView** (moteur Mozilla embarqué) et étend ses capacités via **WebExtensions AMO** ainsi qu'un système de **userscripts** fait pour piloter automatiquement les sites de streaming (skip intro, épisode suivant, etc.).

Il vise à être **meilleur qu'un navigateur classique sur TV** sur trois axes :

- **Navigation TV native** (D-Pad et focus-based, sans curseur fantaisiste)
- **Extensibilité** (uBlock, Violentmonkey, et toute extension AMO via collection custom)
- **Automatisation streaming** (scripts par site, gestion intro/outro/épisode suivant)

---

## 2. Cibles & contraintes

| Élément | Valeur |
|---|---|
| OS minimum | Android 9 (API 28) |
| OS testé | Android 9, 11, 13 |
| Architectures | `armeabi-v7a`, `arm64-v8a`, `x86_64` |
| Distribution | APK split par ABI **+** APK universel (sideload) |
| Taille APK split arm64 cible | ≤ 80 Mo |
| Taille APK universel cible | ≤ 200 Mo |
| RAM minimale runtime | 1 Go (Mi TV Stick) |
| Connectivité | Hors-ligne après installation, pas d'auth obligatoire |
| Installation | Sideload (LocalSend, ADB, navigateur) — **pas de Play Store en V1** |

---

## 3. Stack technique imposée

| Couche | Choix | Raison |
|---|---|---|
| Moteur web | **GeckoView Stable** | API `WebExtensionController` officielle, signature Mozilla, indépendance Chromium |
| Langage app | **Kotlin** (100%) | Standard Android moderne, NDK non nécessaire |
| Build | **Gradle 8+ avec Kotlin DSL** (`build.gradle.kts`) | Plus typé, mieux supporté par les agents IA |
| Min SDK | 28 (Android 9) | Aligné avec brief utilisateur |
| Target SDK | 34 (dernier LTS Google Play) | Required par GeckoView récent |
| JDK build | **17** | Imposé par GeckoView ≥ 110 |
| IDE de référence | Android Studio Hedgehog ou plus récent | Compat Gradle 8 |
| CI | **GitHub Actions** | Build APK auto à chaque push sur `main` et tag `v*` |
| Crash report | **Local fichier `.log` rotatif dans cache app** | Aucun réseau sortant, conforme exigence stricte |

**Interdit explicite :** Firebase, Google Analytics, Crashlytics, AppCenter, Sentry SaaS, Mixpanel, OneSignal, AdMob, télémétrie Mozilla activée.

---

## 4. Architecture fonctionnelle

### 4.1 Modules

```
app/                          ← Activité Android TV, MainActivity, navigation focus
core-engine/                  ← Wrapper GeckoRuntime, gestion sessions, lifecycle
core-extensions/              ← Installation WebExtensions, collection AMO custom
core-userscripts/             ← Loader userscripts, injection JS par domaine
core-storage/                 ← Préférences, favoris, historique (Room SQLite)
ui-tv/                        ← Composants Leanback adaptés (grille, focus, halo)
feature-home/                 ← Page d'accueil grille de favoris
feature-browser/              ← Vue navigateur, barre URL, tabs
feature-extensions/           ← Écran gestion extensions
feature-userscripts/          ← Écran gestion userscripts (liste, on/off, edit)
feature-settings/             ← Préférences utilisateur
```

### 4.2 Diagramme de dépendances (haut → bas, jamais l'inverse)

```
        feature-*
            ↓
         ui-tv
            ↓
   core-engine + core-extensions + core-userscripts + core-storage
            ↓
       GeckoView SDK
```

### 4.3 Flux extensions

1. Au premier lancement, FluxTV initialise `GeckoRuntime` avec une **collection AMO custom** identifiée par UUID hébergée sur AMO (URL configurable).
2. uBlock Origin et Violentmonkey sont **pré-installés** via `WebExtensionController.ensureBuiltIn(...)` depuis `assets/extensions/` (XPI signés Mozilla bundlés dans l'APK).
3. L'utilisateur peut parcourir et installer toute extension présente dans la collection AMO custom via un écran TV-friendly listant : nom, icône, description, bouton "Installer".
4. Les extensions installées par l'utilisateur sont stockées par GeckoView dans son répertoire data interne ; pas de gestion manuelle.

### 4.4 Flux userscripts

- Stockés dans `/data/data/com.fluxtv.app/files/userscripts/*.user.js`.
- Chargés au démarrage par `core-userscripts`, parsés (entête `// ==UserScript== … // ==/UserScript==`) pour extraire `@match`, `@run-at`, `@grant`.
- Injectés via `GeckoSession.loadUri()` + extension Violentmonkey (qui sert de runtime pour les userscripts standards).
- Fournis dans le repo : dossier `/scripts/userscripts/` avec scripts initiaux pour Netflix, YouTube, Prime Video (skip intro / next episode), maintenus communautairement via PR.

### 4.5 Navigation TV

- **Focus natif Android TV uniquement.** Aucun curseur virtuel.
- Halo bleu néon `#00F2FF` autour de l'élément focusé (`android:state_focused="true"` dans selectors XML).
- Touche OK = clic, BACK = retour, MENU = options page.
- Au sein des pages web, on s'appuie sur la **gestion native du focus DOM par GeckoView** + injection d'un CSS global qui force `:focus { outline: 3px solid #00F2FF; outline-offset: 2px; }` pour rendre le focus toujours visible.
- Touches dédiées Mi TV Stick : exposer un menu contextuel via long-press OK.

### 4.6 Page d'accueil

- Grille de **vignettes format affiche** (ratio 2:3, 180×270 dp).
- Première rangée : "Reprendre" (dernière session).
- Rangées suivantes : "Favoris" (custom utilisateur), "Streaming" (presets Netflix, YouTube, Prime, Disney+, etc.).
- Vignettes générées via `og:image` du site, mises en cache dans `coil` (lib Kotlin légère, gratuite).

### 4.7 Mode plein écran vidéo

Lors de la détection de `requestFullscreen()` JS :
- Tous les onglets en arrière-plan sont mis en pause (`GeckoSession.setActive(false)`).
- Le cache mémoire de l'app est purgé (`Runtime.getRuntime().gc()` + `GeckoRuntime.shutdown()` partiel sur sessions inactives).
- L'écran de la TV reste allumé via `WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON`.

---

## 5. Configuration repo & DevOps

### 5.1 Structure racine

```
.
├── PRD.md                    ← Ce document
├── README.md
├── AGENTS.md                 ← Règles pour les IA contributrices
├── HANDOFF.md                ← État courant, prochaine action
├── JOURNAL.md                ← Log chronologique
├── MEMORY.md                 ← Décisions et contexte stable
├── LESSONS.md                ← Pièges rencontrés et résolus
├── CONTRIBUTING.md
├── LICENSE                   ← MPL-2.0 (cohérent GeckoView)
├── .githooks/
│   └── pre-commit            ← Bloque commit si HANDOFF.md non lu récemment
├── .github/
│   └── workflows/
│       └── build-apk.yml     ← CI build + signature + release
├── scripts/
│   ├── userscripts/
│   │   ├── netflix-autoplay.user.js
│   │   ├── youtube-skip-ads.user.js
│   │   └── prime-skip-intro.user.js
│   └── install-hooks.sh      ← Active les git hooks pour le contributeur
├── assets/
│   └── extensions/
│       ├── ublock-origin.xpi
│       └── violentmonkey.xpi
└── app/                      ← Code Android (créé en phase 1)
```

### 5.2 GitHub Actions

Workflow `build-apk.yml` :
- Trigger : `push` sur `main`, tag `v*`, manuel.
- Job 1 : lint Kotlin (ktlint), tests unitaires.
- Job 2 : build APK debug (sans signature).
- Job 3 : sur tag `v*`, build APK release signé (keystore en secret GitHub), publication en GitHub Release.
- Cache Gradle agressif (`actions/cache` sur `~/.gradle/caches` et `~/.gradle/wrapper`).

### 5.3 Signature

- Keystore généré à la création du repo (script fourni).
- Stocké chiffré en secret GitHub (`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`).
- Aucun keystore commité.

---

## 6. Système de bord (4 fichiers obligatoires)

### 6.1 HANDOFF.md
**Lecture obligatoire avant toute action**, mis à jour à chaque changement significatif.
Contient : état courant, dernière action effectuée, prochaine action suggérée, blocages.

### 6.2 JOURNAL.md
Append-only, format : `## YYYY-MM-DD HH:MM UTC — Agent: <nom>`.
Une entrée par session de travail. Pas de réécriture du passé.

### 6.3 MEMORY.md
Décisions architecturales gravées (ADR light). Ne change jamais sauf décision explicite de revenir sur un choix.

### 6.4 LESSONS.md
Pièges rencontrés + solution + signal préventif. Croissance attendue.

### 6.5 Hook de lecture obligatoire

`pre-commit` hook bash qui :
1. Lit le timestamp dans `.agent-state` (gitignored).
2. Le compare au mtime de `HANDOFF.md`.
3. Si HANDOFF.md a été modifié depuis la dernière lecture déclarée, **refuse le commit** et imprime : `❌ HANDOFF.md a changé. Lis-le, puis exécute: scripts/ack-handoff.sh`.
4. Le script `ack-handoff.sh` met à jour `.agent-state`.

---

## 7. Roadmap d'exécution autonome (pour Antigravity)

### Phase 0 — Bootstrap (jour 1)
- [ ] Créer le repo GitHub `fluxtv` (public).
- [ ] Pousser tous les fichiers de ce bootstrap.
- [ ] Activer GitHub Actions.
- [ ] Générer keystore et configurer secrets.
- [ ] Activer les hooks via `scripts/install-hooks.sh`.
- [ ] Créer la première entrée `JOURNAL.md`.

### Phase 1 — Squelette Android (jour 2-3)
- [ ] `app/` avec `MainActivity` Leanback.
- [ ] Module `core-engine` initialisant `GeckoRuntime`.
- [ ] Affichage d'une page web statique (about:blank) en plein écran.
- [ ] Vérifier APK sur émulateur Android TV (`avd` créé via `sdkmanager`).

### Phase 2 — Navigation TV (jour 4-6)
- [ ] Page d'accueil grille focus-based.
- [ ] Navigation D-Pad inter-vignettes.
- [ ] CSS global focus injection.
- [ ] Barre URL + recherche.
- [ ] Gestion historique (Room SQLite).

### Phase 3 — Extensions (jour 7-10)
- [ ] Bundle uBlock Origin + Violentmonkey dans `assets/extensions/`.
- [ ] `ensureBuiltIn` au démarrage.
- [ ] Création collection AMO custom (UUID configurable dans `BuildConfig`).
- [ ] Écran "Extensions" : liste collection, install/uninstall.

### Phase 4 — Userscripts (jour 11-13)
- [ ] Loader scripts depuis `/files/userscripts/`.
- [ ] UI gestion (liste, toggle, édition).
- [ ] Documentation pour ajouter un script.
- [ ] 3 scripts initiaux : Netflix autoplay, YouTube skip ads natif, Prime skip intro.

### Phase 5 — Polish (jour 14-15)
- [ ] Thème "Premium Dark".
- [ ] Halo bleu néon focus.
- [ ] Optimisation mémoire mode plein écran.
- [ ] Crash logger local rotatif.
- [ ] Release tag `v0.1.0`.

### Phase 6 — Tests réels (jour 16+)
- [ ] Test sur Mi TV Stick réel (DrSmoke).
- [ ] Itération sur retours.
- [ ] Tag `v1.0.0`.

---

## 8. Critères d'acceptation V1

- [ ] APK universel < 200 Mo, APK arm64 < 80 Mo.
- [ ] Démarrage cold-start < 4 s sur Mi TV Stick.
- [ ] Navigation 100% D-Pad sans aucune souris/curseur nécessaire.
- [ ] uBlock Origin actif par défaut, blocage publicité YouTube confirmé.
- [ ] Au moins 1 userscript fonctionnel (skip intro Netflix).
- [ ] Aucune connexion sortante non explicitement déclenchée par l'utilisateur (vérifié via `mitmproxy`).
- [ ] Crash logger écrit en local et n'envoie rien.
- [ ] Build CI vert sur `main`.

---

## 9. Hors-scope V1 (explicite)

Pour rester focus, **les éléments suivants ne sont PAS dans la V1** :
- Sync favoris/historique entre appareils
- Comptes utilisateur, profils multiples
- Lecteur vidéo natif (on garde celui des sites)
- Téléchargement de vidéos
- VPN intégré
- Mode lecture, traduction, lecture audio
- Cast vers d'autres écrans
- Curseur virtuel
- Détection automatique boutons "Skip" génériques (V2)
- Notifier de nouvelles versions FluxTV (V2)

---

## 10. Pièges anticipés (déjà notés dans LESSONS.md initial)

| Piège | Mitigation |
|---|---|
| AMO bloque extensions hors liste blanche sur Firefox Android | Utiliser une **collection AMO custom** (technique Firefox Nightly) |
| GeckoView ≥ 50 Mo par ABI | APK split par ABI obligatoire, accepter contrainte taille |
| Tampermonkey indisponible sur AMO Firefox Android | Remplacé par **Violentmonkey** (open-source, signé, équivalent) |
| GeckoRuntime ne peut être instancié qu'une fois par process | Singleton dans `core-engine`, vérifier null avant `create()` |
| Build Gecko complet = 4-8h | On n'embarque que l'AAR Maven, jamais on ne build Gecko depuis sources |
| Mi TV Stick = 1 Go RAM | Single-tab par défaut, garbage collection agressif en mode vidéo |
| Autoplay vidéo bloqué par défaut sur GeckoView | Activer via `GeckoRuntimeSettings.allowInsecureConnections + autoplayDefault = ALLOWED` |
| TV remote latency sur D-Pad | Désactiver les animations Material > 150 ms |

---

— **DrSmoke, un mbokatier engagé**
