import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  invitesCreate,
  invitesList,
  type InvitesCreate201,
  type InvitesList200,
} from "@/api/generated/fittrack";

export type Invite = InvitesList200["data"][number];
export type InviteStatus = Invite["status"];
export type CreatedInvite = InvitesCreate201["data"];

export const invitesKeys = {
  all: ["invites"] as const,
  list: () => [...invitesKeys.all, "list"] as const,
};

const PAGE_SIZE = 20;

/** GET /invites, mais novos primeiro, por cursor opaco. */
export function useInvites() {
  return useInfiniteQuery({
    queryKey: invitesKeys.list(),
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      invitesList({ limit: PAGE_SIZE, ...(pageParam && { cursor: pageParam }) }),
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
  });
}

/** POST /invites com Idempotency-Key gerado uma vez por intenção (abertura do diálogo). */
export function useCreateInvite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: { email?: string; idempotencyKey: string }) => {
      const { data } = await invitesCreate(input.email ? { email: input.email } : {}, {
        headers: { "Idempotency-Key": input.idempotencyKey },
      });
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: invitesKeys.all }),
  });
}
