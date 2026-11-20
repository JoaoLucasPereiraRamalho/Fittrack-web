import { z } from "zod";

const emptyAsUndefined = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional());

const environmentSchema = z.object({
  VITE_API_URL: z
    .url("VITE_API_URL deve ser uma URL válida, por exemplo http://localhost:3000/v1")
    .transform((value) => value.replace(/\/+$/, "")),
  VITE_DEV_BYPASS_AUTH: z
    .enum(["true", "false"])
    .optional()
    .transform((value) => value === "true"),
  // O DSN do Sentry é público por desenho (só permite enviar eventos); vazio desliga o envio.
  VITE_SENTRY_DSN: emptyAsUndefined(
    z.url("VITE_SENTRY_DSN deve ser a URL do DSN do projeto no Sentry"),
  ),
  VITE_SENTRY_ENVIRONMENT: emptyAsUndefined(z.string().max(64)),
  MODE: z.string().default("production"),
});

const parsedEnvironment = environmentSchema.safeParse(import.meta.env);

if (!parsedEnvironment.success) {
  const issues = parsedEnvironment.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("; ");
  throw new Error(`Configuração de ambiente inválida: ${issues}`);
}

export const appEnv = {
  apiUrl: parsedEnvironment.data.VITE_API_URL,
  devBypassAuth: parsedEnvironment.data.VITE_DEV_BYPASS_AUTH,
  sentryDsn: parsedEnvironment.data.VITE_SENTRY_DSN,
  /** Ambiente mostrado no Sentry; sem valor, o modo do Vite (development ou production). */
  sentryEnvironment:
    parsedEnvironment.data.VITE_SENTRY_ENVIRONMENT ?? parsedEnvironment.data.MODE,
};
