# JOURNAL — FluxTV

> Append-only. Une entrée par session de travail. Ne jamais réécrire le passé.

---

## 2026-05-01 21:45 UTC — Agent: Claude (Anthropic, via DrSmoke)

- **Action :** Bootstrap initial du projet FluxTV.
- **Détails :**
  - Rédaction du PRD complet (10 sections, ~2000 mots)
  - Mise en place du système 4 fichiers (HANDOFF, JOURNAL, MEMORY, LESSONS)
  - AGENTS.md avec protocole strict de prise de contexte
  - Pre-commit hook bash bloquant si HANDOFF.md non lu
  - Workflow GitHub Actions pour build APK auto + release signée sur tag
  - 3 userscripts initiaux : Netflix, YouTube, Prime
  - Choix techniques validés avec DrSmoke par questionnaires successifs :
    - Moteur : GeckoView + collection AMO custom
    - Navigation : focus natif Android TV (D-Pad pur)
    - Extensions : uBlock + Violentmonkey pré-installés, AMO ouvert
    - Cible : Android TV 9+ universel
    - Branding : "FluxTV"
    - Télémétrie : strict zéro réseau, crash report local
    - Distribution : public open-source, CI/CD GitHub Actions
- **Résultat :** Bootstrap prêt à pousser sur GitHub. Aucun code Android écrit à ce stade — c'est la mission de la prochaine IA (Antigravity).
- **Prochaine étape :** DrSmoke crée le repo GitHub, pousse le bootstrap, configure les secrets keystore, lance Antigravity sur la Phase 1.

---

## 2026-05-01 23:03 UTC — Agent: Antigravity (Google DeepMind)

- **Action :** Exécution Phase 0b — setup technique complet.
- **Détails :**
  - Lecture AGENTS.md, HANDOFF.md, MEMORY.md, LESSONS.md (protocole respecté)
  - Git init propre dans le dossier WebTv (repo home mal initialisé corrigé)
  - Remote → `https://github.com/BlackAngel242/fluxtv.git`
  - Scaffold : `.gitignore`, `.githooks/pre-commit`, `.github/workflows/build-apk.yml`, `scripts/install-hooks.sh`, `scripts/ack-handoff.sh`
  - XPI copiés depuis `C:\Users\DrSmoke\Downloads\Xpi\` → `assets/extensions/`
  - 3 userscripts : netflix-autoplay.user.js, youtube-skip-ads.user.js, prime-skip-intro.user.js
  - Commit initial `29101e3` poussé sur `main` (19 fichiers, 1402 insertions)
  - Keystore généré via Android Studio JBR keytool (RSA 2048, 10000 jours, alias: fluxtv)
  - Keystore encodé base64 → affiché à DrSmoke pour GitHub Secrets
- **Résultat :** Push GitHub réussi ✅. Keystore généré ✅. Base64 fourni à DrSmoke ✅.
- **Prochaine étape :** DrSmoke / Claude in Chrome ajoute 4 secrets GitHub → Phase 1 Squelette Android.
