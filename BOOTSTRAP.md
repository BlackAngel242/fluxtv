# BOOTSTRAP — Délégation aux IA

> Ce document décrit comment lancer le projet FluxTV sans que DrSmoke n'ait à faire les étapes de configuration manuellement.
> Il s'adresse à **deux IA différentes** qui se complètent : **Claude in Chrome** (actions web) et **Antigravity** (code + git + terminal).
>
> ⚠️ Lire AGENTS.md avant toute action. Faire `./scripts/ack-handoff.sh` après lecture de HANDOFF.md.

---

## Phase 0a — Pour Claude in Chrome (actions web)

> Tu es Claude in Chrome. Tu peux naviguer, cliquer, remplir des formulaires.
> Ton rôle : préparer toute l'infrastructure web (GitHub, AMO) avant qu'Antigravity ne touche au code.

### Étape 1 — Créer le repo GitHub

1. Aller sur `https://github.com/new` (DrSmoke doit être déjà connecté à son compte).
2. Remplir :
   - **Repository name :** `fluxtv`
   - **Description :** `Lightweight Android TV browser powered by GeckoView, with AMO extensions and userscripts.`
   - **Visibility :** Public
   - ⚠️ **Ne pas cocher** "Add a README", "Add .gitignore", "Choose a license" (Antigravity les pousse en premier).
3. Cliquer "Create repository".
4. Copier l'URL HTTPS du repo (ex : `https://github.com/drsmoke/fluxtv.git`) et la poster dans le chat pour qu'Antigravity puisse l'utiliser.

### Étape 2 — Préparer la collection AMO

> Cette étape contourne la liste blanche d'extensions de Firefox Android. Voir LESSON-001.

1. Aller sur `https://addons.mozilla.org/`.
2. Si DrSmoke n'a pas de compte Mozilla, en créer un (le mot de passe doit être tapé par DrSmoke lui-même — **ne pas remplir** le champ password).
3. Une fois connecté, aller sur `https://addons.mozilla.org/en-US/firefox/collections/`.
4. Cliquer "Create a collection".
5. Remplir :
   - **Name :** `FluxTV Extensions`
   - **Description :** `Curated extensions for FluxTV browser on Android TV.`
6. Ajouter au minimum :
   - uBlock Origin
   - Violentmonkey
   - Dark Reader (bonus)
   - Bypass Paywalls Clean (bonus)
7. Une fois créée, copier l'URL de la collection.
   - Exemple : `https://addons.mozilla.org/en-US/firefox/collections/12345678/fluxtv-extensions/`
   - Le **chiffre 12345678** est le **user ID Mozilla**, à coller dans le chat.
   - Le **slug `fluxtv-extensions`** est aussi à coller dans le chat.
8. Antigravity utilisera ces deux valeurs en `BuildConfig`.

### Étape 3 — Télécharger les XPI à bundler

1. Aller sur `https://addons.mozilla.org/firefox/addon/ublock-origin/`
   - Clic droit sur "Add to Firefox" → "Save link as" → enregistrer comme `ublock-origin.xpi`
2. Aller sur `https://addons.mozilla.org/firefox/addon/violentmonkey/`
   - Même opération → `violentmonkey.xpi`
3. Mettre les deux fichiers dans un dossier accessible par DrSmoke ou par Antigravity (idéalement le repo cloné).

### Étape 4 — STOP et passer la main

Une fois ces 3 étapes terminées, poster dans le chat :

```
✅ Phase 0a terminée.
- Repo URL : <coller>
- AMO User ID : <coller>
- AMO Collection slug : <coller>
- XPI téléchargés : ublock-origin.xpi, violentmonkey.xpi (chemin local)
```

Antigravity prend le relais à partir de Phase 0b.

---

## Phase 0b — Pour Antigravity (code + git + terminal)

> Tu es Antigravity. Tu peux exécuter du code, git, gradle, terminal.
> Phase 0a doit être terminée avant que tu commences. Si tu n'as pas reçu Repo URL + AMO User ID + AMO Collection slug + chemin XPI, demande-les.

### Étape 1 — Cloner ce bootstrap et pousser sur le nouveau repo

```bash
# Décompresser le bootstrap fourni par DrSmoke (fluxtv-bootstrap.zip)
unzip fluxtv-bootstrap.zip
cd fluxtv-bootstrap

git init
git branch -M main
git add .
git commit -m "chore: initial bootstrap"
git remote add origin <REPO_URL_DEPUIS_PHASE_0A>
git push -u origin main
```

### Étape 2 — Activer les hooks et acquitter HANDOFF

```bash
./scripts/install-hooks.sh
./scripts/ack-handoff.sh
```

### Étape 3 — Générer le keystore

```bash
keytool -genkey -v -keystore fluxtv.keystore -alias fluxtv \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -dname "CN=DrSmoke, OU=FluxTV, O=FluxTV, L=Brazzaville, ST=Brazzaville, C=CG" \
  -storepass <DEMANDER_A_DRSMOKE> -keypass <DEMANDER_A_DRSMOKE>
```

⚠️ Le mot de passe doit venir de DrSmoke. Demande-le-lui dans le chat avant de générer.

### Étape 4 — Encoder le keystore en base64

```bash
base64 -w 0 fluxtv.keystore > fluxtv.keystore.base64
cat fluxtv.keystore.base64
```

Affiche le contenu pour DrSmoke. Il devra le coller manuellement dans GitHub Settings → Secrets, **OU** demander à Claude in Chrome de le faire (Phase 0c).

### Étape 5 — Bundler les XPI

```bash
mkdir -p assets/extensions
cp <chemin_xpi>/ublock-origin.xpi assets/extensions/
cp <chemin_xpi>/violentmonkey.xpi assets/extensions/
git add assets/extensions/*.xpi
git commit -m "chore: bundle uBlock Origin and Violentmonkey XPI"
```

### Étape 6 — Mettre à jour HANDOFF.md

Ajouter une section "Configuration" avec :
- AMO User ID
- AMO Collection slug
- Confirmation que XPI sont bundlés
- Statut keystore (généré localement, en attente d'ajout aux secrets GitHub)

### Étape 7 — Passer la main à Phase 0c (si keystore pas encore en secret)

Si DrSmoke n'a pas encore ajouté le keystore en secret GitHub, poster dans le chat :

```
✅ Phase 0b code terminée.
⚠️ Reste à faire : ajouter 4 secrets sur GitHub (Claude in Chrome peut le faire).
```

Sinon, passer directement à **Phase 1** du PRD (squelette Android).

---

## Phase 0c — Pour Claude in Chrome (configuration secrets)

> Antigravity a généré un keystore et l'a encodé en base64. Il faut maintenant l'enregistrer en secret GitHub.

### Étape 1 — Ajouter les 4 secrets

1. Aller sur `https://github.com/<owner>/fluxtv/settings/secrets/actions`
2. Cliquer "New repository secret" et créer dans cet ordre :
   - **Nom :** `KEYSTORE_BASE64`
     **Valeur :** le contenu base64 généré par Antigravity (gros pavé)
   - **Nom :** `KEYSTORE_PASSWORD`
     **Valeur :** le mot de passe que DrSmoke a fourni à Antigravity
   - **Nom :** `KEY_ALIAS`
     **Valeur :** `fluxtv`
   - **Nom :** `KEY_PASSWORD`
     **Valeur :** le même mot de passe que `KEYSTORE_PASSWORD` (Antigravity l'a configuré identique)

### Étape 2 — Vérifier

1. Aller sur l'onglet "Actions" du repo.
2. Vérifier qu'aucun workflow n'est en échec à cause d'un secret manquant.

### Étape 3 — Confirmer

Poster dans le chat : `✅ Phase 0c terminée. Antigravity peut commencer la Phase 1.`

---

## Phase 1 et suivantes — Antigravity en pleine autonomie

Antigravity reprend la main et exécute les phases 1 à 6 du PRD selon la roadmap.
Il met à jour HANDOFF, JOURNAL, MEMORY, LESSONS à chaque jalon.

DrSmoke n'a plus rien à faire jusqu'à la Phase 6 (tests sur Mi TV Stick réel).

---

## Aide-mémoire pour DrSmoke

| Quand intervenir | Action |
|---|---|
| Antigravity demande mot de passe keystore | Le donner (à inventer, à mémoriser ailleurs) |
| Phase 6 atteinte | Installer l'APK arm64 sur Mi TV Stick et tester |
| Bug critique en V1 | Ouvrir une issue GitHub, ping Antigravity |

Mot de passe keystore suggéré : utiliser un gestionnaire de mots de passe (Bitwarden, KeePassXC).
**Ne JAMAIS** stocker le mot de passe dans le repo.
