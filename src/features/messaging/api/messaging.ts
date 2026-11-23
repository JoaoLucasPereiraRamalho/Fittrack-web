import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
  type InfiniteData,
} from "@tanstack/react-query";
import {
  messagingAttachmentUrl,
  messagingHistory,
  messagingList,
  messagingRead,
  messagingSend,
  type MessagingHistory200,
  type MessagingList200,
} from "@/api/generated/fittrack";

export type Conversation = MessagingList200["data"][number];
export type Message = MessagingHistory200["data"][number];
type HistoryPages = InfiniteData<MessagingHistory200, string | null>;

export const messagingKeys = {
  all: ["messaging"] as const,
  conversations: () => [...messagingKeys.all, "conversations"] as const,
  history: (conversationId: string) =>
    [...messagingKeys.all, "history", conversationId] as const,
};

export function useConversations() {
  return useQuery({
    queryKey: messagingKeys.conversations(),
    queryFn: async () => (await messagingList()).data,
  });
}

/** Histórico da conversa, mais recentes primeiro (cursor opaco). */
export function useMessages(conversationId: string) {
  return useInfiniteQuery({
    queryKey: messagingKeys.history(conversationId),
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      messagingHistory(conversationId, {
        limit: 30,
        ...(pageParam ? { cursor: pageParam } : {}),
      }),
    getNextPageParam: (last) => (last.page.hasMore ? last.page.nextCursor : null),
  });
}

/**
 * Põe a mensagem no topo do histórico em cache, sem duplicar (a mesma chega pela resposta do envio
 * e pelo WebSocket).
 */
export function addToHistory(
  client: ReturnType<typeof useQueryClient>,
  message: Message,
): void {
  client.setQueryData<HistoryPages>(
    messagingKeys.history(message.conversationId),
    (current) => {
      if (!current) return current;
      const exists = current.pages.some((page) =>
        page.data.some((m) => m.id === message.id),
      );
      if (exists) {
        return {
          ...current,
          pages: current.pages.map((page) => ({
            ...page,
            data: page.data.map((m) => (m.id === message.id ? message : m)),
          })),
        };
      }
      const [first, ...rest] = current.pages;
      if (!first) return current;
      return {
        ...current,
        pages: [{ ...first, data: [message, ...first.data] }, ...rest],
      };
    },
  );
}

/** O outro lado leu até uma mensagem: as minhas até ela viram "Lida". */
export function markReadInHistory(
  client: ReturnType<typeof useQueryClient>,
  read: { conversationId: string; upToMessageId: string; readAt: string },
): void {
  client.setQueryData<HistoryPages>(
    messagingKeys.history(read.conversationId),
    (current) => {
      if (!current) return current;
      const all = current.pages.flatMap((page) => page.data);
      const upTo = all.find((m) => m.id === read.upToMessageId);
      if (!upTo) return current;
      return {
        ...current,
        pages: current.pages.map((page) => ({
          ...page,
          data: page.data.map((m) =>
            m.readAt === null && m.sentAt <= upTo.sentAt
              ? { ...m, readAt: read.readAt, status: "READ" as const }
              : m,
          ),
        })),
      };
    },
  );
}

/** Envia com o messageId da intenção: tentar de novo reaproveita o mesmo e não duplica. */
export function useSendMessage(conversationId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: {
      messageId: string;
      text?: string;
      attachmentFileId?: string;
    }) => (await messagingSend(conversationId, input)).data,
    onSuccess: (message) => {
      addToHistory(client, message);
      void client.invalidateQueries({ queryKey: messagingKeys.conversations() });
    },
  });
}

export function useMarkRead(conversationId: string) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (upToMessageId: string) =>
      messagingRead(conversationId, { upToMessageId }),
    onSuccess: () =>
      void client.invalidateQueries({ queryKey: messagingKeys.conversations() }),
  });
}

/** URL assinada do anexo (vale poucos minutos; o cache acompanha). */
export function useAttachmentUrl(
  conversationId: string,
  messageId: string,
  enabled: boolean,
) {
  return useQuery({
    queryKey: [...messagingKeys.all, "attachment", messageId] as const,
    enabled,
    staleTime: 4 * 60_000,
    queryFn: async () => (await messagingAttachmentUrl(conversationId, messageId)).data,
  });
}

export async function attachmentUrlOf(conversationId: string, messageId: string) {
  return (await messagingAttachmentUrl(conversationId, messageId)).data.url;
}
