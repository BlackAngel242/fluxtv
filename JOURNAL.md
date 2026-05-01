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
