import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  consentsGrant,
  consentsRevoke,
  consentsStatus,
  type ConsentsStatus200,
} from "@/api/generated/fittrack";

export type Consents = ConsentsStatus200["data"];
export type ConsentType = Consents["consents"][number]["type"];

export const consentsKeys = {
  all: ["consents"] as const,
};

/** Consentimentos e o que falta aceitar de novo (GET /me/consents). */
export function useConsents(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: consentsKeys.all,
    queryFn: async () => (await consentsStatus()).data,
    enabled: options.enabled ?? true,
  });
}

/** Aceite da versão que a tela mostrou; a resposta já é o estado novo. */
export function useGrantConsent() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: { type: ConsentType; version: string }) =>
      (await consentsGrant(input)).data,
    onSuccess: (data) => client.setQueryData(consentsKeys.all, data),
  });
}

export function useRevokeConsent() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (type: ConsentType) => (await consentsRevoke(type)).data,
    onSuccess: (data) => client.setQueryData(consentsKeys.all, data),
  });
}
