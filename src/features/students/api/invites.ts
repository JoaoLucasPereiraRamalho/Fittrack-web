import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/api/http";

// TODO(contrato): trocar pelos tipos do cliente gerado do OpenAPI (FT-68).
export type InviteStatus = "PENDING" | "USED" | "EXPIRED" | "REVOKED";

export interface Invite {
  id: string;
  code: string;
  status: InviteStatus;
  invitedEmail: string | null;
  expiresAt: string;
  createdAt: string;
}

export interface CreatedInvite extends Invite {
  url: string;
  qrPayload: string;
}

interface InvitePage {
  data: Invite[];
  page: { limit: number; nextCursor: string | null; hasMore: boolean };
}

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
    queryFn: async ({ pageParam }) => {
      const query = new URLSearchParams({ limit: String(PAGE_SIZE) });
      if (pageParam) query.set("cursor", pageParam);
      return fetchPage(`/invites?${query.toString()}`);
    },
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
  });
}

async function fetchPage(path: string): Promise<InvitePage> {
  const { data, page } = await apiRequest<Invite[]>(path, { auth: true });
  return { data, page: page ?? { limit: PAGE_SIZE, nextCursor: null, hasMore: false } };
}

/** POST /invites com Idempotency-Key gerado uma vez por intenção (abertura do diálogo). */
export function useCreateInvite() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: { email?: string; idempotencyKey: string }) => {
      const { data } = await apiRequest<CreatedInvite>("/invites", {
        auth: true,
        headers: { "Idempotency-Key": input.idempotencyKey },
        body: input.email ? { email: input.email } : {},
      });
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: invitesKeys.all }),
  });
}
