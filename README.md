# FitTrack Pro — Web do treinador

Painel web para treinadores acompanharem alunos. As regras de negócio pertencem à API; a aplicação web apresenta os dados fornecidos pelo backend.

## Requisitos

- Node.js `24.21.0` (use `nvm use`).
- pnpm `12.21.0`, gerenciado via Corepack.

## Executar localmente

```sh
pnpm install
cp .env.example .env
pnpm dev
```

O servidor de desenvolvimento abre o painel em `http://localhost:5173`.

## Variáveis de ambiente

| Variável               | Obrigatória | Descrição                                                                                       |
| ---------------------- | ----------- | ----------------------------------------------------------------------------------------------- |
| `VITE_API_URL`         | Sim         | URL base da API, incluindo o prefixo `/v1`.                                                     |
| `VITE_DEV_BYPASS_AUTH` | Não         | `true` libera temporariamente as rotas do painel durante o desenvolvimento. O padrão é `false`. |

Para a API local, use `http://localhost:3000/v1`. Para homologação, defina `VITE_API_URL` com a URL base fornecida pelo ambiente. Arquivos `.env*`, exceto `.env.example`, não devem ser versionados.

O bypass é apenas uma conveniência de desenvolvimento: quando desativado, as rotas protegidas redirecionam para `/login`. A sessão real será adicionada posteriormente; nenhum token deve ser persistido em `localStorage`.

## Scripts

| Comando                | Descrição                                                             |
| ---------------------- | --------------------------------------------------------------------- |
| `pnpm dev`             | Inicia o servidor de desenvolvimento.                                 |
| `pnpm build`           | Executa a verificação de tipos e gera a versão de produção.           |
| `pnpm preview`         | Serve localmente a versão de produção.                                |
| `pnpm lint`            | Executa ESLint, incluindo regras de React Hooks e acessibilidade JSX. |
| `pnpm typecheck`       | Verifica os tipos TypeScript.                                         |
| `pnpm test`            | Executa os testes unitários e de fumaça.                              |
| `pnpm test --coverage` | Executa testes e gera o relatório de cobertura.                       |
| `pnpm check`           | Executa lint, typecheck, testes e build em sequência.                 |
| `pnpm format`          | Formata os arquivos com Prettier.                                     |
| `pnpm api:generate`    | Informa que a geração do cliente depende do contrato OpenAPI (FT-68). |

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

Os tokens em `src/styles/tokens.css` usam valores neutros provisórios marcados com `TODO(design)` e alternam entre temas claro e escuro conforme a preferência do sistema.

## API e contrato

O cliente HTTP usa o prefixo configurado em `VITE_API_URL`, inclui cookies nas requisições e prepara os cabeçalhos comuns. Os tipos de resposta de negócio serão fornecidos pelo cliente gerado do OpenAPI; ainda não há chamadas a endpoints de negócio.
