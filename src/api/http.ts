import { appEnv } from "@/app/env";
import { ApiError } from "@/api/errors";
import { getAccessToken, refreshAccessToken } from "@/api/session";
import { reportError } from "@/lib/error-tracking";

// 401 que pede renovação (API.md, seção 10). INVALID_CREDENTIALS é do login e não renova.
const SESSION_ERRORS = new Set(["TOKEN_EXPIRED", "UNAUTHENTICATED"]);

/**
 * Instância HTTP única, usada por todas as funções de `src/api/generated/` (mutator do orval).
 * Manda os cabeçalhos do cliente e o access token da sessão; se a API disser que o token venceu,
 * renova uma vez e repete. Devolve o corpo como está no contrato (`{ data }` ou
 * `{ data, page }`) e transforma o envelope de erro em `ApiError`.
 */
export async function apiFetch<T>(url: string, init: RequestInit = {}): Promise<T> {
  const ownToken = new Headers(init.headers).has("Authorization");
  const token = ownToken ? null : getAccessToken();
  try {
    return await send<T>(url, init, token);
  } catch (error) {
    if (!token || !(error instanceof ApiError) || !SESSION_ERRORS.has(error.code))
      throw error;
    const renewed = await refreshAccessToken();
    if (!renewed) throw error;
    return send<T>(url, init, renewed);
  }
}

async function send<T>(
  url: string,
  init: RequestInit,
  accessToken: string | null,
): Promise<T> {
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  headers.set("X-Client", "web");
  // Gerado aqui para o mesmo id aparecer no Sentry da web e no da API, mesmo se a resposta
  // não expuser o cabeçalho (CORS).
  const sentRequestId = crypto.randomUUID();
  headers.set("X-Request-Id", sentRequestId);
  if (accessToken) headers.set("Authorization", `Bearer ${accessToken}`);

  const response = await fetch(`${appEnv.apiUrl}/${url.replace(/^\/+/, "")}`, {
    ...init,
    headers,
    credentials: "include",
  });
  const requestId = response.headers.get("X-Request-Id") ?? sentRequestId;
  const retryAfter = response.headers.get("Retry-After");

  if (response.status === 204) {
    // Rotas 204 são tipadas como Promise<void> no cliente gerado.
    return undefined as T;
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw reported(
      response.ok
        ? ApiError.invalidResponse(response.status, requestId)
        : ApiError.fromResponse(response.status, null, requestId, retryAfter),
    );
  }

  if (!response.ok) {
    throw reported(
      ApiError.fromResponse(response.status, payload, requestId, retryAfter),
    );
  }
  if (typeof payload !== "object" || payload === null || !("data" in payload)) {
    throw reported(ApiError.invalidResponse(response.status, requestId));
  }
  // O formato de cada rota vem do contrato; o teste de contrato do CI garante que bate.
  return payload as T;
}

/**
 * Falha do servidor (5xx) ou resposta fora do contrato vai para o serviço de erros com o
 * requestId. 4xx são situações esperadas e ficam só na tela.
 */
function reported(error: ApiError): ApiError {
  if (error.status >= 500 || error.code === "INVALID_API_RESPONSE") {
    reportError(error, {
      requestId: error.requestId,
      status: error.status,
      code: error.code,
    });
  }
  return error;
}
