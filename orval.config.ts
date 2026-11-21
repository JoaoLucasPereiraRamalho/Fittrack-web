import { defineConfig, type InputTransformerFn } from "orval";

const RELEASES = "https://github.com/JoaoLucasPereiraRamalho/Backend_FitApi/releases";

/**
 * De onde vem o contrato: OPENAPI_SOURCE (arquivo ou URL) > OPENAPI_VERSION (tag da release,
 * ex.: v0.2.0) > última release do backend.
 */
function contractSource(): string {
  const source = process.env.OPENAPI_SOURCE?.trim();
  if (source) return source;
  const version = process.env.OPENAPI_VERSION?.trim();
  return version
    ? `${RELEASES}/download/${version}/openapi.json`
    : `${RELEASES}/latest/download/openapi.json`;
}

type Contract = Parameters<InputTransformerFn>[0];
type PathItem = NonNullable<Contract["paths"]>[string];

const METHODS = ["get", "put", "post", "delete", "patch"] as const;

/**
 * O corpo de erro é o mesmo envelope em todas as rotas e é lido por `ApiError` pelo `code`;
 * gerar um tipo por rota e status só aumentaria o cliente sem ajudar o front.
 */
function withoutErrorBodies(item: PathItem): PathItem {
  const next = { ...item };
  for (const method of METHODS) {
    const operation = next[method];
    if (!operation) continue;
    const responses = { ...operation.responses };
    for (const status of Object.keys(responses)) {
      if (!/^2\d\d$/.test(status)) delete responses[status];
    }
    // "AuthController_login" vira authLogin no cliente.
    const operationId = operation.operationId?.replace("Controller_", "_");
    next[method] = { ...operation, operationId, responses };
  }
  return next;
}

export default defineConfig({
  fittrack: {
    input: {
      target: contractSource(),
      override: {
        transformer: (spec) => ({
          ...spec,
          paths: Object.fromEntries(
            Object.entries(spec.paths ?? {}).map(([path, item]) => [
              // A versão (/v1) já faz parte de VITE_API_URL.
              path.replace(/^\/v1(?=\/)/, ""),
              item && withoutErrorBodies(item),
            ]),
          ),
        }),
      },
    },
    output: {
      target: "src/api/generated/fittrack.ts",
      client: "fetch",
      mode: "single",
      clean: true,
      override: {
        header: (info) => [
          `Cliente da ${info.title} ${info.version}, a partir do openapi.json.`,
          "Não editar: rode pnpm api:generate.",
        ],
        mutator: { path: "src/api/http.ts", name: "apiFetch" },
        fetch: { includeHttpResponseReturnType: false },
      },
    },
  },
});
