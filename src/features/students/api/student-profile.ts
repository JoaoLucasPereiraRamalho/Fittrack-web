import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  bodyMeasurementsListForTrainer,
  linksRemove,
  studentProfileCreateNote,
  studentProfileDeleteNote,
  studentProfileListNotes,
  studentProfileSummary,
  studentProfileUpdateNote,
  studentsListList,
  type StudentsListList200,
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
export type StudentListItem = StudentsListList200["data"][number];

export interface StudentFilters {
  search: string;
  status: "ACTIVE" | "ALERT" | "INACTIVE" | null;
  sort: "name" | "lastAccessAt" | "lastWorkoutAt" | "status";
}

export const studentKeys = {
  all: ["students"] as const,
  list: (filters: StudentFilters) => [...studentKeys.all, "list", filters] as const,
  detail: (id: string) => [...studentKeys.all, id] as const,
  summary: (id: string) => [...studentKeys.detail(id), "summary"] as const,
  anamnesis: (id: string) => [...studentKeys.detail(id), "anamnesis"] as const,
  measurements: (id: string) => [...studentKeys.detail(id), "measurements"] as const,
  notes: (id: string) => [...studentKeys.detail(id), "notes"] as const,
};

/** GET /students: carteira do treinador, por cursor. */
export function useStudents(filters: StudentFilters) {
  return useInfiniteQuery({
    queryKey: studentKeys.list(filters),
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      studentsListList({
        limit: 20,
        sort: filters.sort,
        ...(filters.search && { search: filters.search }),
        ...(filters.status && { status: filters.status }),
        ...(pageParam && { cursor: pageParam }),
      }),
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
  });
}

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

/** Encerra o vínculo (DELETE /students/{id}/link); o histórico fica (RN02). */
export function useEndLink(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => linksRemove(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: studentKeys.all }),
  });
}
