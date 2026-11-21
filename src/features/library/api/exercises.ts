import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  catalogEquipment,
  catalogMuscleGroups,
  exercisesCreate,
  exercisesDetail,
  exercisesList,
  exercisesReplaceAlternatives,
  type ExercisesCreateBody,
  type ExercisesDetail200,
  type ExercisesList200,
} from "@/api/generated/fittrack";

export type Exercise = ExercisesList200["data"][number];
export type ExerciseDetail = ExercisesDetail200["data"];

export interface ExerciseFilters {
  search: string;
  muscleGroup: string | null;
  equipment: string | null;
}

export const libraryKeys = {
  all: ["library"] as const,
  catalog: (kind: "muscle-groups" | "equipment") =>
    [...libraryKeys.all, "catalog", kind] as const,
  list: (filters: ExerciseFilters) => [...libraryKeys.all, "list", filters] as const,
  detail: (id: string) => [...libraryKeys.all, "detail", id] as const,
};

const PAGE_SIZE = 24;
// Catálogos mudam só com o seed; não precisam ser buscados de novo na mesma visita.
const CATALOG_STALE_MS = 60 * 60 * 1000;

export function useMuscleGroups() {
  return useQuery({
    queryKey: libraryKeys.catalog("muscle-groups"),
    queryFn: async () => (await catalogMuscleGroups()).data,
    staleTime: CATALOG_STALE_MS,
  });
}

export function useEquipment() {
  return useQuery({
    queryKey: libraryKeys.catalog("equipment"),
    queryFn: async () => (await catalogEquipment()).data,
    staleTime: CATALOG_STALE_MS,
  });
}

/** GET /exercises por nome, com busca e filtros, por cursor. */
export function useExercises(
  filters: ExerciseFilters,
  options: { enabled?: boolean } = {},
) {
  return useInfiniteQuery({
    queryKey: libraryKeys.list(filters),
    enabled: options.enabled ?? true,
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      exercisesList({
        limit: PAGE_SIZE,
        ...(filters.search && { search: filters.search }),
        ...(filters.muscleGroup && { muscleGroup: filters.muscleGroup }),
        ...(filters.equipment && { equipment: filters.equipment }),
        ...(pageParam && { cursor: pageParam }),
      }),
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
  });
}

export function useExercise(id: string | null) {
  return useQuery({
    queryKey: libraryKeys.detail(id ?? ""),
    queryFn: async () => (await exercisesDetail(id ?? "")).data,
    enabled: id !== null,
  });
}

/**
 * Cria o exercício e, se houver, grava as alternativas. A mídia já vem enviada e confirmada
 * (`mediaFileId`). Idempotency-Key por intenção: repetir o envio não cria dois exercícios.
 */
export function useCreateExercise() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      exercise: ExercisesCreateBody;
      alternativeIds: string[];
      idempotencyKey: string;
    }) => {
      const { data } = await exercisesCreate(input.exercise, {
        headers: { "Idempotency-Key": input.idempotencyKey },
      });
      if (input.alternativeIds.length > 0) {
        await exercisesReplaceAlternatives(data.id, {
          exerciseIds: input.alternativeIds,
        });
      }
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: libraryKeys.all }),
  });
}
