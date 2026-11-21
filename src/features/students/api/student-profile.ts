import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  bodyMeasurementsListForTrainer,
  studentProfileCreateNote,
  studentProfileDeleteNote,
  studentProfileListNotes,
  studentProfileSummary,
  studentProfileUpdateNote,
  trainerHealthAnamnesisOf,
  type BodyMeasurementsListForTrainer200,
  type StudentProfileListNotes200,
  type StudentProfileSummary200,
  type TrainerHealthAnamnesisOf200,
} from "@/api/generated/fittrack";

export type StudentSummary = StudentProfileSummary200["data"];
export type StudentAnamnesis = NonNullable<TrainerHealthAnamnesisOf200["data"]>;
export type StudentMeasurement = BodyMeasurementsListForTrainer200["data"][number];
export type TrainerNote = StudentProfileListNotes200["data"][number];

export const studentKeys = {
  all: ["students"] as const,
  detail: (id: string) => [...studentKeys.all, id] as const,
  summary: (id: string) => [...studentKeys.detail(id), "summary"] as const,
  anamnesis: (id: string) => [...studentKeys.detail(id), "anamnesis"] as const,
  measurements: (id: string) => [...studentKeys.detail(id), "measurements"] as const,
  notes: (id: string) => [...studentKeys.detail(id), "notes"] as const,
};

/** Cabeçalho e Visão geral; fica em cache ao trocar de aba. */
export function useStudentSummary(id: string) {
  return useQuery({
    queryKey: studentKeys.summary(id),
    queryFn: async () => (await studentProfileSummary(id)).data,
  });
}

/** Cada abertura da aba é uma leitura auditada; o cache evita registrar a cada clique. */
export function useStudentAnamnesis(id: string) {
  return useQuery({
    queryKey: studentKeys.anamnesis(id),
    queryFn: async () => (await trainerHealthAnamnesisOf(id)).data,
    staleTime: 5 * 60_000,
  });
}

export function useStudentMeasurements(id: string) {
  return useInfiniteQuery({
    queryKey: studentKeys.measurements(id),
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      bodyMeasurementsListForTrainer(id, {
        limit: 20,
        ...(pageParam && { cursor: pageParam }),
      }),
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
    staleTime: 5 * 60_000,
  });
}

export function useTrainerNotes(id: string) {
  return useInfiniteQuery({
    queryKey: studentKeys.notes(id),
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      studentProfileListNotes(id, {
        limit: 20,
        ...(pageParam && { cursor: pageParam }),
      }),
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
  });
}

export function useNoteMutations(id: string) {
  const queryClient = useQueryClient();
  const invalidate = () =>
    queryClient.invalidateQueries({ queryKey: studentKeys.notes(id) });
  return {
    create: useMutation({
      mutationFn: async (content: string) =>
        (await studentProfileCreateNote(id, { content })).data,
      onSuccess: invalidate,
    }),
    update: useMutation({
      mutationFn: async (input: { noteId: string; content: string }) =>
        (await studentProfileUpdateNote(id, input.noteId, { content: input.content }))
          .data,
      onSuccess: invalidate,
    }),
    remove: useMutation({
      mutationFn: (noteId: string) => studentProfileDeleteNote(id, noteId),
      onSuccess: invalidate,
    }),
  };
}
