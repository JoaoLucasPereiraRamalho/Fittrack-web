import { appEnv } from "@/app/env";
import { ApiError } from "@/api/errors";

export interface ApiRequestOptions extends Omit<RequestInit, "body" | "credentials"> {
  body?: unknown;
  accessToken?: string;
  refreshSession?: () => Promise<string | null>;
}

export interface ApiResponse<T> {
  data: T;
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
  const {
    accessToken,
    refreshSession: _refreshSession,
    body,
    headers,
    ...requestOptions
  } = options;
  const requestHeaders = new Headers(headers);
  requestHeaders.set("Accept", "application/json");
  requestHeaders.set("X-Client", "web");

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
  const requestId = response.headers.get("X-Request-Id");
  let payload: unknown;

  try {
    payload = await response.json();
  } catch {
    if (!response.ok) {
      throw ApiError.fromResponse(
        response.status,
        null,
        requestId,
        response.headers.get("Retry-After"),
      );
    }
    throw ApiError.invalidResponse(response.status, requestId);
  }

  if (!response.ok) {
    const apiError = ApiError.fromResponse(
      response.status,
      payload,
      requestId,
      response.headers.get("Retry-After"),
    );
    if (apiError.status === 401) {
      // TODO(auth): refresh the in-memory access token and retry once in FT-14.
      void _refreshSession;
    }
    throw apiError;
  }

  if (!isApiEnvelope<T>(payload)) {
    throw ApiError.invalidResponse(response.status, requestId);
  }

  return { data: payload.data, requestId };
}

function isApiEnvelope<T>(value: unknown): value is ApiEnvelope<T> {
  return typeof value === "object" && value !== null && "data" in value;
}
