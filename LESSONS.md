# LESSONS — FluxTV

> Pièges rencontrés (ou anticipés) et leur solution. Ne jamais supprimer une leçon : on apprend, on n'oublie pas.
> Format : `## LESSON-NNN — Titre`, suivi de Symptôme / Cause / Solution / Référence.

---

## LESSON-001 — AMO bloque la plupart des extensions sur Firefox Android

**Statut :** Anticipé avant code

**Symptôme :** Tu installes Firefox Android et tu vois ~20 extensions seulement, alors qu'il y en a des milliers sur AMO desktop.

**Cause :** Depuis Firefox Android 79 (2020), Mozilla restreint l'installation aux extensions de la "Recommended Extensions" list. Seules quelques dizaines passent.

**Solution :** Créer une **collection AMO custom** sous un compte Mozilla, et la configurer dans `GeckoRuntimeSettings`. C'est la technique officiellement supportée pour Firefox Nightly. Voir ADR-002 dans MEMORY.md.

**Référence :** https://blog.mozilla.org/addons/2020/02/11/faq-for-extension-support-in-new-firefox-for-android/

---

## LESSON-002 — GeckoView pèse irréductiblement ~50 Mo par ABI

**Statut :** Anticipé avant code

**Symptôme :** L'APK fait 200 Mo et tu te demandes pourquoi.

**Cause :** GeckoView embarque tout le moteur Gecko avec ses libs natives. Mozilla a explicitement dit qu'on ne peut pas réduire (cf. bug 1578662).

**Solution :**
- **Toujours** publier en APK split par ABI (`splits { abi { ... } }`).
- arm64-v8a sera le plus utilisé, ~70 Mo final.
- Universal APK ~180 Mo réservé au sideload large.

**Référence :** https://bugzilla.mozilla.org/show_bug.cgi?id=1578662

---

## LESSON-003 — Tampermonkey indisponible sur AMO Firefox Android

**Statut :** Anticipé avant code

**Symptôme :** Tu cherches Tampermonkey dans AMO mobile, tu ne le trouves pas ou il refuse de s'installer.

**Cause :** Tampermonkey n'est pas dans la liste recommandée AMO mobile depuis 2020.

**Solution :** Utiliser **Violentmonkey** : équivalent fonctionnel à 95%, open-source, AMO mobile compatible. Voir ADR-003.

**Référence :** https://addons.mozilla.org/en-US/android/addon/violentmonkey/

---

## LESSON-004 — GeckoRuntime ne peut être créé qu'une fois par process

**Statut :** Anticipé avant code

**Symptôme :** L'app crashe au deuxième `GeckoRuntime.create(this)` avec une exception cryptique.

**Cause :** GeckoView est conçu en singleton process-wide. Toute deuxième instanciation est un bug logique.

**Solution :**
```kotlin
object GeckoEngine {
    @Volatile private var runtime: GeckoRuntime? = null
    fun get(context: Context): GeckoRuntime =
        runtime ?: synchronized(this) {
            runtime ?: GeckoRuntime.create(context.applicationContext).also { runtime = it }
        }
}
```

**Référence :** https://firefox-source-docs.mozilla.org/mobile/android/geckoview/consumer/geckoview-quick-start.html

---

## LESSON-005 — Ne jamais build Gecko depuis les sources

**Statut :** Anticipé avant code

**Symptôme :** Tu clones `mozilla-central` pour personnaliser Gecko, tu te retrouves avec 30 Go à compiler 4-8h.

**Cause :** Mozilla-central est gigantesque et l'environnement de build est très exigeant.

**Solution :** **Toujours** utiliser l'AAR Maven officiel (`org.mozilla.geckoview:geckoview-stable`). Si une fonctionnalité manque, on l'expose via WebExtension custom, pas en patchant Gecko.

---

## LESSON-006 — Mi TV Stick = 1 Go RAM, single-tab obligatoire

**Statut :** Anticipé avant code

**Symptôme :** L'app freeze ou est tuée par Android quand on ouvre 2 onglets.

**Cause :** GeckoView consomme facilement 300-500 Mo par session active. Sur 1 Go avec Android + lanceur, il ne reste pas de marge.

**Solution :**
- Single-tab par défaut.
- Mode multi-tab désactivable en paramètres (warning explicite).
- Quand l'utilisateur entre en plein écran vidéo : `setActive(false)` sur toutes les autres sessions, et `gc()` agressif.

---

## LESSON-007 — Autoplay vidéo bloqué par défaut sur GeckoView

**Statut :** Anticipé avant code

**Symptôme :** Sur YouTube/Netflix, la vidéo ne démarre pas seule alors que c'est tout l'intérêt sur TV.

**Cause :** GeckoView applique la même policy que Firefox desktop : autoplay bloqué sans interaction utilisateur.

**Solution :**
```kotlin
runtimeSettings = GeckoRuntimeSettings.Builder()
    .autoplayDefault(GeckoRuntimeSettings.AUTOPLAY_DEFAULT_ALLOWED)
    .build()
```

---

## LESSON-008 — Latence D-Pad si animations Material > 150 ms

**Statut :** Anticipé avant code

**Symptôme :** L'utilisateur appuie sur la flèche droite, et le focus met une demi-seconde à bouger. Sensation très désagréable sur TV.

**Cause :** Animations transition focus par défaut Material = 200-300 ms.

**Solution :** Forcer `android:duration="80"` sur tous les `selector` de focus, désactiver les animations de défilement RecyclerView au-delà de 100 ms.

---

## LESSON-009 — Le pre-commit hook doit être installé manuellement

**Statut :** Anticipé avant code

**Symptôme :** Une IA contributrice ignore le hook parce qu'il est dans `.githooks/` et pas dans `.git/hooks/`.

**Cause :** Git ne lit que `.git/hooks/`, pas un dossier custom, sauf si `core.hooksPath` est configuré.

**Solution :** Le script `scripts/install-hooks.sh` configure `git config core.hooksPath .githooks`. AGENTS.md exige son exécution comme première étape.

---

## LESSON-010 — Splash screen Android TV vs lancement furtif

**Statut :** Anticipé avant code

**Symptôme :** L'app affiche un splash blanc pendant 1-2 sec au démarrage, en contradiction avec l'objectif "lancement furtif" du PRD.

**Cause :** Android 12+ impose un SplashScreen API obligatoire. On ne peut pas le supprimer, mais on peut le rendre invisible.

**Solution :** Définir le splash en thème `@android:color/black` avec icône transparente. L'utilisateur voit un écran noir < 500 ms au lieu d'un logo blanc qui clignote.
