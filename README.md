# FitTrack Pro — Web do treinador

Painel web para treinadores acompanharem alunos. As regras de negócio pertencem à API; a aplicação web apresenta os dados fornecidos pelo backend.

## Requisitos

- Node.js `24.21.0` (use `nvm use`).
- pnpm `12.21.0`, gerenciado via Corepack.

## Ambiente local

1. Suba a API seguindo a seção "Ambiente local" do README do `fittrack-api` (`pnpm dev` lá sobe banco, armazenamento e API em `http://localhost:3000/v1`). Para usar a API de homologação, pule este passo.
2. Instale e configure o painel:

   ```sh
   corepack enable
   pnpm install
   cp .env.example .env
   ```

3. Escolha a API no `.env`:

   | Alvo        | `VITE_API_URL`                           |
   | ----------- | ---------------------------------------- |
   | API local   | `http://localhost:3000/v1` (padrão)      |
   | Homologação | URL base de homologação, incluindo `/v1` |

4. Inicie o painel:

   ```sh
   pnpm dev
   ```

O servidor de desenvolvimento abre o painel em `http://localhost:5173`. O Vite lê o `.env` só ao iniciar: depois de trocar a API, pare e rode `pnpm dev` de novo. Para navegar pelas telas sem login enquanto a sessão real não existe, use `VITE_DEV_BYPASS_AUTH=true`.

## Homologação

O painel é publicado como site estático no Cloudflare Pages. Com o CI verde na `master`, o workflow `Deploy staging` gera o build com `VITE_API_URL` apontando para a API de homologação e publica a pasta `dist/` com o commit que passou no CI. Sem um `404.html`, o Cloudflare Pages trata o site como SPA: rotas como `/alunos` funcionam ao recarregar a página.

Configuração inicial (uma vez):

1. No Cloudflare, crie um projeto Pages com upload direto e um token de API com a permissão Account > Cloudflare Pages > Edit.
2. No GitHub, em Settings > Environments, crie o ambiente `staging` com:

   | Tipo     | Nome                       | Valor                                      |
   | -------- | -------------------------- | ------------------------------------------ |
   | Secret   | `CLOUDFLARE_API_TOKEN`     | Token de API do Cloudflare                 |
   | Secret   | `CLOUDFLARE_ACCOUNT_ID`    | ID da conta do Cloudflare                  |
   | Variable | `CLOUDFLARE_PAGES_PROJECT` | Nome do projeto no Cloudflare Pages        |
   | Variable | `STAGING_API_URL`          | URL da API de homologação, incluindo `/v1` |

O bypass de desenvolvimento fica sempre desligado no build de homologação.

## Guias de uso

Guias curtos para quem começa: [treinador](docs/guias/primeiros-passos-treinador.md) e [aluno](docs/guias/primeiros-passos-aluno.md). Roteiros do beta em `docs/beta/`.

## Produção

Projeto separado no Cloudflare Pages (o de homologação não é reaproveitado), com o domínio do painel e HTTPS do próprio Pages. A publicação é manual: em Actions > **Deploy production**, informe a tag da release; o ambiente `production` do GitHub pede a aprovação de quem está em Required reviewers, e só então o workflow roda os testes, gera o build com `VITE_API_URL` de produção e publica no branch de produção do projeto (`main`).

Configuração inicial (uma vez):

1. No Cloudflare, crie o projeto Pages de produção com upload direto e defina `main` como branch de produção; em Custom domains, ligue o domínio do painel.
2. No GitHub, crie o ambiente `production` com Required reviewers e:

   | Tipo     | Nome                       | Valor                                       |
   | -------- | -------------------------- | ------------------------------------------- |
   | Secret   | `CLOUDFLARE_API_TOKEN`     | Token de API do Cloudflare (Pages > Edit)   |
   | Secret   | `CLOUDFLARE_ACCOUNT_ID`    | ID da conta do Cloudflare                   |
   | Variable | `CLOUDFLARE_PAGES_PROJECT` | Nome do projeto Pages de produção           |
   | Variable | `PRODUCTION_API_URL`       | URL da API de produção, incluindo `/v1`     |
   | Variable | `PRODUCTION_WEB_URL`       | Domínio do painel, para a conferência final |
   | Variable | `PRODUCTION_SENTRY_DSN`    | DSN do Sentry de produção (opcional)        |

3. Na API de produção, `WEB_APP_URL` precisa ser esse domínio (o CORS só aceita ele).

**Reversão:** rode **Deploy production** com a tag anterior, ou, sem esperar o build, use Deployments > (publicação anterior) > Rollback no projeto Pages. O painel não guarda estado próprio, então voltar a versão não exige nada no banco; só confira se a API de produção ainda atende o contrato da versão anterior (as mudanças de contrato são sempre aditivas).

## Variáveis de ambiente

| Variável                  | Obrigatória | Descrição                                                                                                |
| ------------------------- | ----------- | -------------------------------------------------------------------------------------------------------- |
| `VITE_API_URL`            | Sim         | URL base da API, incluindo o prefixo `/v1`.                                                              |
| `VITE_DEV_BYPASS_AUTH`    | Não         | `true` libera temporariamente as rotas do painel durante o desenvolvimento. O padrão é `false`.          |
| `VITE_SENTRY_DSN`         | Não         | DSN do projeto no Sentry. Vazio desliga o rastreamento de erros.                                         |
| `VITE_SENTRY_ENVIRONMENT` | Não         | Ambiente mostrado no Sentry (ex.: `staging`). O padrão é o modo do Vite (`development` ou `production`). |

Arquivos `.env*`, exceto `.env.example`, não devem ser versionados.

### Rastreamento de erros

Com `VITE_SENTRY_DSN` definido, vão para o Sentry: erros de renderização (handlers do `createRoot` e o `errorElement` das rotas) e respostas `5xx` ou fora do formato da API, com a tag `requestId`. Cada chamada à API envia um `X-Request-Id` gerado no navegador, que a API reaproveita, então o mesmo id aparece no Sentry da web, no da API e nos logs. Erros `4xx` não são enviados. Antes do envio saem e-mails, cabeçalhos, cookies, corpo, query das URLs e os campos sensíveis; do usuário vai só o id. O DSN pode ficar no bundle: ele só permite enviar eventos. Em homologação, o workflow `Deploy staging` lê o DSN da variável `STAGING_SENTRY_DSN` do repositório.

O bypass é apenas uma conveniência de desenvolvimento: quando desativado, as rotas protegidas redirecionam para `/login`. A sessão real será adicionada posteriormente; nenhum token deve ser persistido em `localStorage`.

## Scripts

| Comando                | Descrição                                                                 |
| ---------------------- | ------------------------------------------------------------------------- |
| `pnpm dev`             | Inicia o servidor de desenvolvimento.                                     |
| `pnpm build`           | Executa a verificação de tipos e gera a versão de produção.               |
| `pnpm preview`         | Serve localmente a versão de produção.                                    |
| `pnpm lint`            | Executa ESLint, incluindo regras de React Hooks e acessibilidade JSX.     |
| `pnpm typecheck`       | Verifica os tipos TypeScript.                                             |
| `pnpm test`            | Executa os testes unitários e de fumaça.                                  |
| `pnpm test --coverage` | Executa testes e gera o relatório de cobertura.                           |
| `pnpm test:e2e`        | Executa os fluxos de ponta a ponta (Playwright) contra uma API local.     |
| `pnpm check`           | Executa lint, typecheck, testes e build em sequência.                     |
| `pnpm format`          | Formata os arquivos com Prettier.                                         |
| `pnpm api:generate`    | Gera o cliente tipado em `src/api/generated/` a partir do `openapi.json`. |

## Testes de ponta a ponta

Os fluxos críticos do treinador ficam em `e2e/` (Playwright): cadastro e login, convite de aluno,
montar e ativar uma ficha e ver a evolução depois do primeiro treino. Rodam contra a API de
verdade, com banco limpo, migrações e seed aplicados; o lado do aluno (cadastro pelo convite e
treino sincronizado) é feito direto pela API.

`e2e/accessibility.e2e.ts` audita com axe (regras WCAG 2.1 A e AA) login, carteira, perfil do
aluno, construtor, evolução e mensagens, nos temas claro e escuro. Violação séria ou crítica
quebra o teste; o resultado completo de cada tela fica anexado ao relatório do Playwright.

1. Suba a API do `fittrack-api` com `WEB_APP_URL=http://localhost:4173` (o CORS só aceita a
   origem do painel), depois de `pnpm prisma migrate deploy` e `pnpm db:seed`.
2. Instale o navegador uma vez: `pnpm exec playwright install chromium`.
3. Rode `pnpm test:e2e`. O Playwright gera o build e serve em `http://localhost:4173`, apontando
   para `E2E_API_URL` (padrão `http://localhost:3000/v1`).

No CI, o workflow `E2E` faz o mesmo com um Postgres de serviço e a branch `master` do backend
(ou a informada ao disparar manualmente). Em falha, o relatório do Playwright e o log da API
ficam no job.

## Estrutura e dependências entre pastas

- `src/app/`: configuração, providers, ambiente e rotas.
- `src/api/`: cliente HTTP, erros, configuração do TanStack Query e destino do cliente gerado.
- `src/features/`: áreas de funcionalidade; uma feature não importa outra.
- `src/components/ui/`: componentes base, sem dependência de features ou API.
- `src/components/layout/`: estrutura e estados reutilizáveis do layout.
- `src/routes/`: páginas finas que compõem layout e funcionalidades.
- `src/styles/`: estilos base e tokens do design system.
- `src/lib/`: utilitários puros e compartilhados.
- `src/test/`: configuração e utilitários de teste.

`app` e `routes` podem importar de `features`, `components`, `api` e `lib`. `features` pode importar de `components`, `api` e `lib`, mas nunca de outra feature. `components/ui` não importa de `features` nem de `api`.

Os tokens em `src/styles/tokens.css` seguem o design do projeto, em tema claro e escuro conforme a preferência do sistema. O primário (`#175fcc`) e o verde de sucesso (`#0e7442`) são mais escuros que os do design, para chegar ao contraste AA (4,5:1) nos fundos em que aparecem (FT-56); o app usa os mesmos valores.

## API e contrato

As chamadas à API usam o cliente gerado com [orval](https://orval.dev) a partir do `openapi.json` publicado nas releases do backend: uma função tipada por rota em `src/api/generated/fittrack.ts` (não editar à mão). Todas passam pela instância única `apiFetch` (`src/api/http.ts`), que usa o prefixo de `VITE_API_URL`, inclui cookies, manda `X-Client`, `X-Request-Id` e o access token, renova a sessão quando a API responde `TOKEN_EXPIRED` e converte o envelope de erro em `ApiError`.

Só os corpos de sucesso são tipados; o envelope de erro é o mesmo em todas as rotas e é lido pelo `code`. As rotas do contrato vêm com `/v1`, que o gerador remove porque a versão já está em `VITE_API_URL`.

```bash
pnpm api:generate                                      # última release do backend
OPENAPI_VERSION=v0.2.0 pnpm api:generate               # release específica
OPENAPI_SOURCE=../fittrack-api/openapi.json pnpm api:generate  # arquivo local ou outra URL
```

O cliente gerado é versionado. Depois de gerar, rode `pnpm typecheck`: se o front usa um campo ou rota que mudou no contrato, o erro aparece aqui.
