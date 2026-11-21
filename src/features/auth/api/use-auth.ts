import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/api/http";
import { endSession, startSession } from "@/api/session";

// TODO(contrato): trocar pelos tipos do cliente gerado do OpenAPI (FT-68).
interface LoginData {
  accessToken: string;
  expiresIn: number;
  user: { id: string; name: string; email: string; role: "TRAINER" | "STUDENT" };
}

export class StudentOnWebError extends Error {
  constructor() {
    super("O painel web é para treinadores. Alunos usam o app FitTrack.");
    this.name = "StudentOnWebError";
  }
}

/** Login da web: o refresh volta em cookie HttpOnly; o access token fica só em memória. */
export function useLogin() {
  return useMutation({
    mutationFn: async (input: { email: string; password: string }) => {
      const { data } = await apiRequest<LoginData>("/auth/login", { body: input });
      if (data.user.role !== "TRAINER") {
        // Aluno entra pelo app; a sessão aberta é encerrada na hora.
        await apiRequest("/auth/logout", {
          method: "POST",
          headers: { Authorization: `Bearer ${data.accessToken}` },
        }).catch(() => undefined);
        throw new StudentOnWebError();
      }
      startSession(data.accessToken, data.user.name);
      return data.user;
    },
  });
}

export function useRegisterTrainer() {
  return useMutation({
    mutationFn: (input: {
      name: string;
      cref: string;
      email: string;
      password: string;
    }) =>
      apiRequest("/auth/register/trainer", {
        body: {
          ...input,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          loadUnit: "KG",
          specialties: [],
          acceptedTerms: true,
        },
      }),
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (email: string) =>
      apiRequest("/auth/forgot-password", { body: { email } }),
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (input: { token: string; password: string }) =>
      apiRequest("/auth/reset-password", { body: input }),
  });
}

/** Encerra a sessão no servidor e na página; sai mesmo se a chamada falhar. */
export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      try {
        await apiRequest("/auth/logout", { method: "POST", auth: true });
      } finally {
        endSession();
      }
    },
  });
}
