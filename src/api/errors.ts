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
    // O envelope de erro é o mesmo em todas as rotas; o cliente gerado só tipa as respostas 2xx.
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

  /** Erros por campo do 422: `details` é `[{ field, rule, message }]` (API, seção 2). */
  getFieldErrors(): FieldErrors {
    if (this.status !== 422 || !Array.isArray(this.details)) {
      return {};
    }

    const errors: FieldErrors = {};
    for (const detail of this.details) {
      if (!isRecord(detail)) continue;
      const field = getString(detail.field);
      const message = getString(detail.message);
      if (field && message) (errors[field] ??= []).push(message);
    }
    return errors;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}
