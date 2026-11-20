import type { Breadcrumb, ErrorEvent, EventHint } from "@sentry/react";

const REDACTED = "[REDACTED]";

/** Mesmos campos que a API nunca registra em log. */
const SENSITIVE_KEYS = new Set(
  [
    "authorization",
    "cookie",
    "password",
    "passwordHash",
    "accessToken",
    "refreshToken",
    "idToken",
    "token",
    "email",
    "anamnesis",
    "health",
    "weightKg",
    "bodyFatPercent",
    "waistCm",
    "armCm",
    "thighCm",
    "text",
  ].map((key) => key.toLowerCase()),
);

const URL_KEYS = new Set(["url", "to", "from"]);
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
const MAX_DEPTH = 8;

function scrubText(text: string): string {
  return text.replace(EMAIL, REDACTED);
}

/** Sem query nem fragmento: é onde ficam o token de redefinição de senha e filtros de busca. */
export function scrubUrl(url: string): string {
  const cut = url.search(/[?#]/);
  return scrubText(cut === -1 ? url : url.slice(0, cut));
}

function scrubDeep(value: unknown, depth = 0): unknown {
  if (typeof value === "string") return scrubText(value);
  if (depth >= MAX_DEPTH || value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return value.map((item) => scrubDeep(item, depth + 1));
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => {
      const lower = key.toLowerCase();
      if (SENSITIVE_KEYS.has(lower)) return [key, REDACTED];
      if (URL_KEYS.has(lower) && typeof item === "string") return [key, scrubUrl(item)];
      return [key, scrubDeep(item, depth + 1)];
    }),
  );
}

export function scrubBreadcrumb(breadcrumb: Breadcrumb): Breadcrumb {
  return {
    ...breadcrumb,
    message:
      breadcrumb.message === undefined ? undefined : scrubText(breadcrumb.message),
    data:
      breadcrumb.data === undefined
        ? undefined
        : (scrubDeep(breadcrumb.data) as Breadcrumb["data"]),
  };
}

function requestIdOf(error: unknown): string | null {
  if (typeof error !== "object" || error === null || !("requestId" in error)) {
    return null;
  }
  return typeof error.requestId === "string" ? error.requestId : null;
}

/**
 * Remove dados pessoais antes do envio (beforeSend): do usuário fica só o id; da requisição,
 * método e URL sem query; e-mails saem dos textos. Erro da API que escapa sem tratamento ganha
 * a tag requestId, para achar a mesma requisição nos logs e no Sentry da API.
 */
export function scrubEvent(event: ErrorEvent, hint?: EventHint): ErrorEvent {
  const scrubbed: ErrorEvent = { ...event };

  if (event.user) {
    scrubbed.user = event.user.id === undefined ? {} : { id: event.user.id };
  }
  if (event.request) {
    scrubbed.request = {
      method: event.request.method,
      url: event.request.url === undefined ? undefined : scrubUrl(event.request.url),
    };
  }
  if (event.message !== undefined) scrubbed.message = scrubText(event.message);
  if (event.exception?.values) {
    scrubbed.exception = {
      ...event.exception,
      values: event.exception.values.map((exception) => ({
        ...exception,
        value: exception.value === undefined ? undefined : scrubText(exception.value),
      })),
    };
  }
  if (event.extra) scrubbed.extra = scrubDeep(event.extra) as ErrorEvent["extra"];
  if (event.contexts) {
    scrubbed.contexts = scrubDeep(event.contexts) as ErrorEvent["contexts"];
  }
  if (event.breadcrumbs) scrubbed.breadcrumbs = event.breadcrumbs.map(scrubBreadcrumb);

  const requestId = requestIdOf(hint?.originalException);
  if (requestId && !event.tags?.requestId) {
    scrubbed.tags = { ...event.tags, requestId };
  }

  return scrubbed;
}
