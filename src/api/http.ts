import { appEnv } from "@/app/env";
import { ApiError } from "@/api/errors";
import { getAccessToken, refreshAccessToken } from "@/api/session";
import { reportError } from "@/lib/error-tracking";

export interface ApiRequestOptions extends Omit<RequestInit, "body" | "credentials"> {
  body?: unknown;
  /** Rota autenticada: manda o access token da sessão e, no 401, renova uma vez e repete. */
  auth?: boolean;
}

// TODO(contrato): trocar pelo tipo de página do cliente gerado a partir do OpenAPI.
export interface ApiPage {
  limit: number;
  nextCursor: string | null;
  hasMore: boolean;
}

export interface ApiResponse<T> {
  data: T;
  /** Só nas listas paginadas por cursor (`{ data, page }`). */
  page: ApiPage | null;
  requestId: string | null;
}

// TODO(contrato): substituir pelo tipo do cliente gerado a partir do OpenAPI.
interface ApiEnvelope<T> {
  data: T;
}

export async function apiRequest<T>(
  path: string,
  options: ApiRequestOptions = {},
): Promise<ApiResponse<T>> {
  const { auth, ...request } = options;
  if (!auth) return send<T>(path, request, null);
  try {
    return await send<T>(path, request, getAccessToken());
  } catch (error) {
    if (!(error instanceof ApiError) || error.status !== 401) throw error;
    const renewed = await refreshAccessToken();
    if (!renewed) throw error;
    return send<T>(path, request, renewed);
  }
}

async function send<T>(
  path: string,
  options: Omit<ApiRequestOptions, "auth">,
  accessToken: string | null,
): Promise<ApiResponse<T>> {
  const { body, headers, ...requestOptions } = options;
  const requestHeaders = new Headers(headers);
  requestHeaders.set("Accept", "application/json");
  requestHeaders.set("X-Client", "web");
  // Gerado aqui para o mesmo id aparecer no Sentry da web e no da API, mesmo se a resposta
  // não expuser o cabeçalho (CORS).
  const sentRequestId = crypto.randomUUID();
  requestHeaders.set("X-Request-Id", sentRequestId);

  if (body !== undefined) {
    requestHeaders.set("Content-Type", "application/json");
  }
  if (accessToken) {
    requestHeaders.set("Authorization", `Bearer ${accessToken}`);
  }

  const response = await fetch(`${appEnv.apiUrl}/${path.replace(/^\/+/, "")}`, {
    ...requestOptions,
    method: requestOptions.method ?? (body === undefined ? "GET" : "POST"),
    headers: requestHeaders,
    credentials: "include",
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const requestId = response.headers.get("X-Request-Id") ?? sentRequestId;
  if (response.status === 204) {
    return { data: undefined as T, page: null, requestId };
  }
  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    if (!response.ok) {
      throw reported(
        ApiError.fromResponse(
          response.status,
          null,
          requestId,
          response.headers.get("Retry-After"),
        ),
      );
    }
    throw reported(ApiError.invalidResponse(response.status, requestId));
  }

  if (!response.ok) {
    const apiError = ApiError.fromResponse(
      response.status,
      payload,
      requestId,
      response.headers.get("Retry-After"),
    );
    throw reported(apiError);
  }

  if (!isApiEnvelope<T>(payload)) {
    throw reported(ApiError.invalidResponse(response.status, requestId));
  }

  return { data: payload.data, page: readPage(payload), requestId };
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

function readPage(payload: object): ApiPage | null {
  if (!("page" in payload)) return null;
  const page = payload.page;
  return typeof page === "object" &&
    page !== null &&
    "hasMore" in page &&
    typeof page.hasMore === "boolean" &&
    "limit" in page &&
    typeof page.limit === "number" &&
    "nextCursor" in page &&
    (typeof page.nextCursor === "string" || page.nextCursor === null)
    ? { limit: page.limit, nextCursor: page.nextCursor, hasMore: page.hasMore }
    : null;
}

function isApiEnvelope<T>(value: unknown): value is ApiEnvelope<T> {
  return typeof value === "object" && value !== null && "data" in value;
}
