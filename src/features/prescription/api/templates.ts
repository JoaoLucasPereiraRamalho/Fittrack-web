import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  templatesCreate,
  templatesDetail,
  templatesInstantiate,
  templatesList,
  templatesRemove,
  type TemplatesCreateBody,
  type TemplatesDetail200,
  type TemplatesList200,
} from "@/api/generated/fittrack";
import { mesocycleKeys } from "@/features/prescription/api/mesocycles";

export type TemplateSummary = TemplatesList200["data"][number];
export type TemplateView = TemplatesDetail200["data"];

export const templateKeys = {
  all: ["templates"] as const,
  list: () => [...templateKeys.all, "list"] as const,
  detail: (id: string) => [...templateKeys.all, "detail", id] as const,
};

export function useTemplates() {
  return useQuery({
    queryKey: templateKeys.list(),
    queryFn: async () => (await templatesList()).data,
  });
}

export function useTemplate(id: string | null) {
  return useQuery({
    queryKey: templateKeys.detail(id ?? ""),
    queryFn: async () => (await templatesDetail(id ?? "")).data,
    enabled: id !== null,
  });
}

/** Salva a estrutura da ficha como template (a API não guarda nada do aluno). */
export function useCreateTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: { body: TemplatesCreateBody; idempotencyKey: string }) =>
      (
        await templatesCreate(input.body, {
          headers: { "Idempotency-Key": input.idempotencyKey },
        })
      ).data,
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: templateKeys.all }),
  });
}

export function useDeleteTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => templatesRemove(id),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: templateKeys.all }),
  });
}

/** Rascunho novo e independente do template para um aluno. */
export function useInstantiateTemplate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      templateId: string;
      studentId: string;
      idempotencyKey: string;
    }) =>
      (
        await templatesInstantiate(
          input.templateId,
          { studentId: input.studentId },
          { headers: { "Idempotency-Key": input.idempotencyKey } },
        )
      ).data,
    onSuccess: (created) => {
      queryClient.setQueryData(mesocycleKeys.detail(created.id), created);
      void queryClient.invalidateQueries({
        queryKey: mesocycleKeys.list(created.studentId),
      });
    },
  });
}
