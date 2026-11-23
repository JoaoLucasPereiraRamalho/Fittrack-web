import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  trainerGamificationBadges,
  trainerGamificationStudent,
  trainerGamificationWeeks,
  type TrainerGamificationBadges200,
  type TrainerGamificationStudent200,
} from "@/api/generated/fittrack";

export type GamificationCard = TrainerGamificationStudent200["data"];
export type Badge = TrainerGamificationBadges200["data"][number];

export const gamificationKeys = {
  all: ["gamification"] as const,
  card: (studentId: string) => [...gamificationKeys.all, "card", studentId] as const,
  badges: (studentId: string) =>
    [...gamificationKeys.all, "badges", studentId] as const,
  weeks: (studentId: string) => [...gamificationKeys.all, "weeks", studentId] as const,
};

/** Sequência e semana atual do aluno, decididas no servidor (o painel só mostra, RN12). */
export function useStudentGamification(studentId: string) {
  return useQuery({
    queryKey: gamificationKeys.card(studentId),
    queryFn: async () => (await trainerGamificationStudent(studentId)).data,
  });
}

/** Catálogo de badges com o estado e o progresso do aluno. */
export function useStudentBadges(studentId: string) {
  return useQuery({
    queryKey: gamificationKeys.badges(studentId),
    queryFn: async () => (await trainerGamificationBadges(studentId)).data,
  });
}

/** Semanas do aluno, da mais recente para a mais antiga (cursor opaco). */
export function useStudentWeeks(studentId: string) {
  return useInfiniteQuery({
    queryKey: gamificationKeys.weeks(studentId),
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      trainerGamificationWeeks(studentId, {
        limit: 12,
        ...(pageParam ? { cursor: pageParam } : {}),
      }),
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
  });
}
