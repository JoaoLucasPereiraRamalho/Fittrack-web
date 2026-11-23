import { ApiError } from "@/api/errors";

/** Mensagem do campo de senha a partir do erro da API (422 no campo `password`). */
export function passwordError(error: unknown): string | undefined {
  if (!(error instanceof ApiError) || error.status !== 422) return undefined;
  return "Senha incorreta.";
}

/** Horas que faltam, a partir de `details[0].retryAfterSeconds` do 429. */
export function retryAfterHours(error: unknown): number | null {
  if (!(error instanceof ApiError) || error.code !== "DATA_EXPORT_TOO_SOON")
    return null;
  const first: unknown = Array.isArray(error.details) ? error.details[0] : null;
  const seconds =
    typeof first === "object" && first !== null && "retryAfterSeconds" in first
      ? Number(first.retryAfterSeconds)
      : NaN;
  return Number.isFinite(seconds) ? Math.max(1, Math.ceil(seconds / 3600)) : null;
}
