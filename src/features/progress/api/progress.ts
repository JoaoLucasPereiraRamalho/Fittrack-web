import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import {
  progressOfStudent,
  timelineList,
  type ProgressOfStudent200,
  type TimelineList200,
} from "@/api/generated/fittrack";

export type TimelineItem = TimelineList200["data"][number];

export const progressKeys = {
  all: ["progress"] as const,
  timeline: (studentId: string) =>
    [...progressKeys.all, "timeline", studentId] as const,
};

/** Sessões concluídas do aluno, mais recentes primeiro (GET /sessions/timeline?studentId=). */
export function useStudentTimeline(studentId: string) {
  return useInfiniteQuery({
    queryKey: progressKeys.timeline(studentId),
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      timelineList({
        studentId,
        limit: 20,
        ...(pageParam ? { cursor: pageParam } : {}),
      }),
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
  });
}

export type ProgressMetric = "VOLUME" | "LOAD" | "ONE_RM";
export type ProgressPeriod = "4W" | "3M" | "6M" | "ALL";
export type ProgressView = ProgressOfStudent200["data"];

/** Série semanal calculada no servidor (o cliente só desenha). */
export function useStudentProgress(
  studentId: string,
  params: { metric: ProgressMetric; period: ProgressPeriod; exerciseId: string | null },
) {
  const ready = params.metric === "VOLUME" || params.exerciseId !== null;
  return useQuery({
    queryKey: [...progressKeys.all, "student", studentId, params] as const,
    enabled: ready,
    queryFn: async () =>
      (
        await progressOfStudent(studentId, {
          metric: params.metric,
          period: params.period,
          ...(params.exerciseId ? { exerciseId: params.exerciseId } : {}),
        })
      ).data,
  });
}
