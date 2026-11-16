export type FieldErrors = Record<string, string[]>;

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details: unknown;
  readonly traceId: string | null;
  readonly requestId: string | null;
  readonly retryAfter: string | null;

  constructor({
    status,
    code,
    message,
    details = null,
    traceId = null,
    requestId = null,
    retryAfter = null,
  }: {
    status: number;
    code: string;
    message: string;
    details?: unknown;
    traceId?: string | null;
    requestId?: string | null;
    retryAfter?: string | null;
  }) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
    this.traceId = traceId;
    this.requestId = requestId;
    this.retryAfter = retryAfter;
  }

  static fromResponse(
    status: number,
    payload: unknown,
    requestId: string | null = null,
    retryAfter: string | null = null,
  ): ApiError {
    // TODO(contrato): validar o envelope com o cliente tipado gerado do OpenAPI.
    const body = isRecord(payload) && isRecord(payload.error) ? payload.error : null;

    return new ApiError({
      status,
      code: getString(body?.code) ?? "UNKNOWN_API_ERROR",
      message: getString(body?.message) ?? "Não foi possível concluir a solicitação.",
      details: body?.details ?? null,
      traceId: getString(body?.traceId),
      requestId,
      retryAfter,
    });
  }

  static invalidResponse(status: number, requestId: string | null = null): ApiError {
    return new ApiError({
      status,
      code: "INVALID_API_RESPONSE",
      message: "A API retornou uma resposta fora do formato esperado.",
      requestId,
    });
  }

  getFieldErrors(): FieldErrors {
    if (this.status !== 422 || !isRecord(this.details)) {
      return {};
    }

    return Object.fromEntries(
      Object.entries(this.details).flatMap(([field, value]) => {
        const messages = Array.isArray(value)
          ? value.filter((item): item is string => typeof item === "string")
          : typeof value === "string"
            ? [value]
            : [];
        return messages.length > 0 ? [[field, messages]] : [];
      }),
    );
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}
