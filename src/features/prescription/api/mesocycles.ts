import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  mesocyclesActivate,
  mesocyclesCreate,
  mesocyclesDetail,
  mesocyclesList,
  mesocyclesUpdate,
  type MesocyclesCreateBody,
  type MesocyclesDetail200,
  type MesocyclesList200,
  type MesocyclesUpdateBody,
} from "@/api/generated/fittrack";

export type MesocycleView = MesocyclesDetail200["data"];
export type MesocycleSummary = MesocyclesList200["data"][number];

export const mesocycleKeys = {
  all: ["mesocycles"] as const,
  detail: (id: string) => [...mesocycleKeys.all, "detail", id] as const,
  list: (studentId: string) => [...mesocycleKeys.all, "list", studentId] as const,
};

export function useMesocycle(id: string) {
  return useQuery({
    queryKey: mesocycleKeys.detail(id),
    queryFn: async () => (await mesocyclesDetail(id)).data,
    // O construtor edita uma cópia local; recarregar sozinho apagaria o que está sendo digitado.
    refetchOnWindowFocus: false,
  });
}

/** Cria o rascunho com Idempotency-Key por intenção (clicar duas vezes não cria dois). */
export function useCreateMesocycle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: { body: MesocyclesCreateBody; idempotencyKey: string }) =>
      (
        await mesocyclesCreate(input.body, {
          headers: { "Idempotency-Key": input.idempotencyKey },
        })
      ).data,
    onSuccess: (created) => {
      queryClient.setQueryData(mesocycleKeys.detail(created.id), created);
      void queryClient.invalidateQueries({
        queryKey: mesocycleKeys.list(created.studentId),
      });
    },
  });
}

/** PUT do rascunho inteiro com a versão lida (409 VERSION_CONFLICT se outra aba salvou). */
export function useSaveMesocycle(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (body: MesocyclesUpdateBody) =>
      (await mesocyclesUpdate(id, body)).data,
    onSuccess: (saved) => {
      queryClient.setQueryData(mesocycleKeys.detail(id), saved);
      void queryClient.invalidateQueries({
        queryKey: mesocycleKeys.list(saved.studentId),
      });
    },
  });
}

/** Fichas do aluno (todas as versões), mais novas primeiro. */
export function useStudentMesocycles(studentId: string) {
  return useQuery({
    queryKey: mesocycleKeys.list(studentId),
    queryFn: async () => (await mesocyclesList({ studentId })).data,
  });
}

/** Ativa: a API arquiva a ficha ativa anterior na mesma transação e avisa o aluno. */
export function useActivateMesocycle(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => (await mesocyclesActivate(id)).data,
    onSuccess: (active) => {
      queryClient.setQueryData(mesocycleKeys.detail(id), active);
      void queryClient.invalidateQueries({ queryKey: mesocycleKeys.all });
    },
  });
}
