import { useQuery } from "@tanstack/react-query";
import { exercisesList, type ExercisesList200 } from "@/api/generated/fittrack";

export type LibraryExercise = ExercisesList200["data"][number];

/** Busca na biblioteca (base e próprios) para adicionar à sessão. */
export function useExerciseSearch(search: string) {
  return useQuery({
    queryKey: ["mesocycles", "exercise-search", search],
    queryFn: async () =>
      (await exercisesList({ limit: 12, ...(search && { search }) })).data,
    staleTime: 60_000,
  });
}
