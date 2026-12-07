import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  studentsListList,
  trainerVideosDetail,
  trainerVideosList,
  trainerVideosPendingCount,
  trainerVideosReview,
  type TrainerVideosDetail200,
  type TrainerVideosList200,
  type TrainerVideosListStatus,
} from "@/api/generated/fittrack";

export type VideoItem = TrainerVideosList200["data"][number];
export type VideoDetail = TrainerVideosDetail200["data"];

export interface VideoFilters {
  studentId: string | null;
  status: TrainerVideosListStatus | null;
  /** AAAA-MM */
  month: string | null;
}

export const videoKeys = {
  all: ["videos"] as const,
  list: (filters: VideoFilters) => [...videoKeys.all, "list", filters] as const,
  pending: () => [...videoKeys.all, "pending"] as const,
  detail: (id: string) => [...videoKeys.all, "detail", id] as const,
  students: () => [...videoKeys.all, "students"] as const,
};

/** Caixa de entrada do treinador, mais recentes primeiro (cursor opaco). */
export function useVideos(filters: VideoFilters) {
  return useInfiniteQuery({
    queryKey: videoKeys.list(filters),
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      trainerVideosList({
        limit: 20,
        ...(filters.studentId && { studentId: filters.studentId }),
        ...(filters.status && { status: filters.status }),
        ...(filters.month && { month: filters.month }),
        ...(pageParam && { cursor: pageParam }),
      }),
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
  });
}

/** Indicador da aba: vídeos aguardando revisão. */
export function usePendingVideos(enabled = true) {
  return useQuery({
    queryKey: videoKeys.pending(),
    queryFn: async () => (await trainerVideosPendingCount()).data.pending,
    enabled,
    refetchInterval: 60_000,
  });
}

/** Detalhe com a URL para assistir; ela vale 1 hora, então o cache dura menos que isso. */
export function useVideo(id: string | null) {
  return useQuery({
    queryKey: videoKeys.detail(id ?? ""),
    queryFn: async () => (await trainerVideosDetail(id ?? "")).data,
    enabled: id !== null,
    staleTime: 30 * 60_000,
    gcTime: 45 * 60_000,
  });
}

export function useReviewVideo(id: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (feedback: string) =>
      (
        await trainerVideosReview(
          id,
          feedback.trim() ? { feedback: feedback.trim() } : {},
        )
      ).data,
    onSuccess: (video) => {
      client.setQueryData(videoKeys.detail(id), video);
      void client.invalidateQueries({ queryKey: [...videoKeys.all, "list"] });
      void client.invalidateQueries({ queryKey: videoKeys.pending() });
    },
  });
}

/** Alunos da carteira para o filtro (até 100, o tamanho de uma carteira comum). */
export function useStudentOptions() {
  return useQuery({
    queryKey: videoKeys.students(),
    queryFn: async () =>
      (await studentsListList({ limit: 100, sort: "name" })).data.map((student) => ({
        id: student.id,
        name: student.name,
      })),
    staleTime: 5 * 60_000,
  });
}
