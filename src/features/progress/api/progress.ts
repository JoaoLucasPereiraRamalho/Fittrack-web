import { useInfiniteQuery } from "@tanstack/react-query";
import { timelineList, type TimelineList200 } from "@/api/generated/fittrack";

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
