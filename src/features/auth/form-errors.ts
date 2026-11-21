import type { z } from "zod";
import { ApiError } from "@/api/errors";

export type FormErrors = Record<string, string>;

/** Primeiro erro de cada campo do schema do formulário. */
export function zodFieldErrors(error: z.ZodError): FormErrors {
  const errors: FormErrors = {};
  for (const issue of error.issues) {
    const field = issue.path.join(".");
    errors[field] ??= issue.message;
  }
  return errors;
}

/** Erros do 422 da API, no campo que ela apontou. */
export function apiFieldErrors(error: unknown): FormErrors {
  if (!(error instanceof ApiError)) return {};
  return Object.fromEntries(
    Object.entries(error.getFieldErrors()).map(([field, messages]) => [
      field,
      messages[0] ?? "",
    ]),
  );
}

function retryAfterMinutes(error: ApiError): number | null {
  const detail = Array.isArray(error.details) ? (error.details[0] as unknown) : null;
  const seconds =
    typeof detail === "object" && detail !== null && "retryAfterSeconds" in detail
      ? Number(detail.retryAfterSeconds)
      : Number(error.retryAfter);
  return Number.isFinite(seconds) && seconds > 0 ? Math.ceil(seconds / 60) : null;
}

/** Mensagem do topo do formulário, escolhida pelo código do erro (nunca pela message da API). */
export function formErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return "Não foi possível conectar. Verifique sua internet e tente de novo.";
  }
  switch (error.code) {
    case "INVALID_CREDENTIALS":
      return "E-mail ou senha incorretos.";
    case "ACCOUNT_LOCKED": {
      const minutes = retryAfterMinutes(error);
      return `Conta bloqueada por muitas tentativas. Tente de novo${minutes ? ` em ${minutes} min` : " mais tarde"}.`;
    }
    case "RATE_LIMITED": {
      const minutes = retryAfterMinutes(error);
      return `Muitas tentativas seguidas. Aguarde${minutes ? ` ${minutes} min` : " um pouco"} e tente de novo.`;
    }
    case "EMAIL_ALREADY_EXISTS":
      return "Já existe uma conta com este e-mail.";
    case "LINK_TOKEN_INVALID":
      return "Este link é inválido, expirou ou já foi usado. Peça um novo.";
    case "VALIDATION_ERROR":
      return "Revise os campos destacados.";
    default:
      return error.status >= 500
        ? `Algo deu errado do nosso lado. Tente de novo.${error.requestId ? ` (código ${error.requestId})` : ""}`
        : "Não foi possível concluir. Tente de novo.";
  }
}
