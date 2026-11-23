# Changelog

Todas as mudanças relevantes do painel web. Segue o [Versionamento Semântico](https://semver.org/lang/pt-BR/) e acompanha a versão do contrato da API: a 1.0.0 usa o `openapi.json` da release `v1.0.0` do `fittrack-api`. As entradas saem dos commits (Conventional Commits).

## [1.0.0] - 2026-11-23

Primeira versão estável (2026-11-16 a 2026-11-23).

### Funcionalidades

- **api:** add generated api client
- **auth:** add web login and registration screens
- **feedback:** add feedback entry point
- **files:** add attachment ui
- **gamification:** add web student achievements tab
- **library:** add web exercise library screen
- **library:** add web exercise form with media upload
- **linking:** add web invite screens
- **linking:** add web link termination flow
- **messaging:** add web chat
- **platform:** add error tracking
- **prescription:** add web builder structure
- **prescription:** add web builder exercise editing
- **prescription:** add reordering with keyboard support
- **prescription:** add builder autosave and conflict handling
- **prescription:** add web activate flow and workouts tab
- **prescription:** add web clone and version history
- **prescription:** add web template screens
- **privacy:** add consent versions and privacy screens
- **privacy:** add export and deletion screens
- **progress:** add timeline screens
- **progress:** add exercise progress charts
- **progress:** expose estimated 1rm
- **progress:** add web trainer dashboard
- **students:** add web student profile page
- **students:** add web students list

### Correções

- **a11y:** address web accessibility audit
- **auth:** load the trainer name from GET /me after a reload

### Documentação

- document local development setup
- add user guides

### Testes

- **e2e:** add web critical flow tests

### Integração contínua

- add web pipeline
- add pull request template
- add staging deploy workflows
- add api contract check

### Manutenção

- **security:** fix findings from dependency and input review
- estrutura inicial do front do treinador
- update api contract for gamification
- update api contract for chat, push and attachments
- add production deployment pipeline
- final cleanup and documentation update
