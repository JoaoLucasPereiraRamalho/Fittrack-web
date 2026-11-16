import { z } from "zod";

const environmentSchema = z.object({
  VITE_API_URL: z
    .url("VITE_API_URL deve ser uma URL válida, por exemplo http://localhost:3000/v1")
    .transform((value) => value.replace(/\/+$/, "")),
  VITE_DEV_BYPASS_AUTH: z
    .enum(["true", "false"])
    .optional()
    .transform((value) => value === "true"),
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
};
