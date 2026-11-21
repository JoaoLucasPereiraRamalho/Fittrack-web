import { useMutation } from "@tanstack/react-query";
import {
  authForgotPassword,
  authLogin,
  authLogout,
  authRegisterTrainer,
  authResetPassword,
} from "@/api/generated/fittrack";
import { endSession, startSession } from "@/api/session";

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
      const { data } = await authLogin(input);
      if (data.user.role !== "TRAINER") {
        // Aluno entra pelo app; a sessão aberta é encerrada na hora.
        await authLogout({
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
      authRegisterTrainer({
        ...input,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        loadUnit: "KG",
        specialties: [],
        acceptedTerms: true,
      }),
  });
}

export function useForgotPassword() {
  return useMutation({
    mutationFn: (email: string) => authForgotPassword({ email }),
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: (input: { token: string; password: string }) =>
      authResetPassword(input),
  });
}

/** Encerra a sessão no servidor e na página; sai mesmo se a chamada falhar. */
export function useLogout() {
  return useMutation({
    mutationFn: async () => {
      try {
        await authLogout();
      } finally {
        endSession();
      }
    },
  });
}
