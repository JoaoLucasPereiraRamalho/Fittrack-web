import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useId, useState, type KeyboardEvent } from "react";
import { useSearchParams } from "react-router";
import { ApiError } from "@/api/errors";
import {
  useRealtimeEvent,
  useRealtimeReconnect,
  useRealtimeStatus,
} from "@/api/realtime";
import { useSession } from "@/api/session";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/format-date";
import {
  addToHistory,
  markReadInHistory,
  messagingKeys,
  useConversations,
  useMarkRead,
  useMessages,
  useSendMessage,
  type Conversation,
  type Message,
} from "@/features/messaging/api/messaging";

const MAX_LENGTH = 2000;
const traceOf = (error: unknown) =>
  error instanceof ApiError ? error.requestId : null;

/**
 * Caixa de mensagens do treinador (design: web-mensagens): conversas à esquerda, a selecionada à
 * direita (?conversa=). Mensagens novas chegam pelo WebSocket; ao reconectar, as listas são
 * refeitas pela API, que é a fonte da verdade.
 */
export function MessagesScreen() {
  const [params, setParams] = useSearchParams();
  const selectedId = params.get("conversa");
  const conversations = useConversations();
  const client = useQueryClient();
  const status = useRealtimeStatus();
  const [announcement, setAnnouncement] = useState("");
  const session = useSession();

  useRealtimeEvent("message.created", (data) => {
    const message = data as Message;
    addToHistory(client, message);
    void client.invalidateQueries({ queryKey: messagingKeys.conversations() });
    if (message.sender.id !== session.user?.id) {
      setAnnouncement(`Nova mensagem de ${message.sender.name}`);
    }
  });
  useRealtimeEvent("message.read", (data) => {
    markReadInHistory(
      client,
      data as { conversationId: string; upToMessageId: string; readAt: string },
    );
  });
  useRealtimeReconnect(
    () => void client.invalidateQueries({ queryKey: messagingKeys.all }),
  );

  if (conversations.isPending) return <LoadingState label="Carregando conversas" />;
  if (conversations.isError) {
    return (
      <ErrorState
        message="Não conseguimos carregar as conversas."
        onRetry={() => void conversations.refetch()}
        traceId={traceOf(conversations.error)}
      />
    );
  }
  if (conversations.data.length === 0) {
    return (
      <EmptyState
        description="Quando um aluno aceitar o seu convite, a conversa com ele aparece aqui."
        title="Nenhuma conversa ainda"
      />
    );
  }
  const selected = conversations.data.find((c) => c.id === selectedId) ?? null;

  return (
    <div className="grid gap-4 lg:grid-cols-[20rem_1fr]">
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
      {status === "reconnecting" ? (
        <p
          className="rounded-md border border-border bg-surface-muted p-3 text-sm lg:col-span-2"
          role="status"
        >
          Reconectando ao chat… As mensagens continuam sendo enviadas.
        </p>
      ) : null}
      <ConversationList
        conversations={conversations.data}
        onSelect={(id) => setParams({ conversa: id })}
        selectedId={selected?.id ?? null}
      />
      {selected ? (
        <ConversationView conversation={selected} key={selected.id} />
      ) : (
        <EmptyState
          description="Escolha um aluno na lista para ver a conversa."
          title="Selecione uma conversa"
        />
      )}
    </div>
  );
}

function ConversationList({
  conversations,
  selectedId,
  onSelect,
}: {
  conversations: Conversation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <nav aria-label="Conversas">
      <ul className="flex flex-col gap-1">
        {conversations.map((conversation) => {
          const current = conversation.id === selectedId;
          const preview = conversation.lastMessage
            ? (conversation.lastMessage.text ??
              (conversation.lastMessage.hasAttachment ? "Anexo" : ""))
            : "Sem mensagens ainda";
          return (
            <li key={conversation.id}>
              <button
                aria-current={current ? "true" : undefined}
                className={`flex w-full min-h-12 items-start justify-between gap-2 rounded-md px-3 py-2 text-left ${current ? "bg-soft" : "hover:bg-soft"}`}
                onClick={() => onSelect(conversation.id)}
                type="button"
              >
                <span className="min-w-0">
                  <span className="block font-semibold">
                    {conversation.participant.name}
                  </span>
                  <span className="block truncate text-sm text-text-muted">
                    {conversation.lastMessage?.fromMe ? "Você: " : ""}
                    {preview}
                  </span>
                </span>
                {conversation.unreadCount > 0 ? (
                  <span
                    aria-label={`${conversation.unreadCount} não lidas`}
                    className="rounded-full bg-primary px-2 text-sm font-semibold text-primary-contrast"
                  >
                    {conversation.unreadCount}
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

interface Pending {
  messageId: string;
  text: string;
  failed: boolean;
}

function ConversationView({ conversation }: { conversation: Conversation }) {
  const titleId = useId();
  const fieldId = useId();
  const counterId = useId();
  const history = useMessages(conversation.id);
  const send = useSendMessage(conversation.id);
  const markRead = useMarkRead(conversation.id);
  const [text, setText] = useState("");
  const [pending, setPending] = useState<Pending[]>([]);

  const messages = (history.data?.pages.flatMap((page) => page.data) ?? [])
    .slice()
    .reverse();
  const lastFromOther = [...messages]
    .reverse()
    .find((m) => m.sender.id === conversation.participant.id);
  const unreadId =
    lastFromOther && lastFromOther.readAt === null ? lastFromOther.id : null;

  const { mutate: markAsRead } = markRead;
  useEffect(() => {
    if (unreadId) markAsRead(unreadId);
  }, [unreadId, markAsRead]);

  const deliver = (item: Pending) => {
    setPending((list) =>
      list.map((p) => (p.messageId === item.messageId ? { ...p, failed: false } : p)),
    );
    send.mutate(
      { messageId: item.messageId, text: item.text },
      {
        onSuccess: () =>
          setPending((list) => list.filter((p) => p.messageId !== item.messageId)),
        onError: () =>
          setPending((list) =>
            list.map((p) =>
              p.messageId === item.messageId ? { ...p, failed: true } : p,
            ),
          ),
      },
    );
  };

  const submit = () => {
    const value = text.trim();
    if (!value || conversation.readOnly) return;
    // Um id por mensagem escrita: reenviar a mesma não cria outra no servidor.
    const item = { messageId: crypto.randomUUID(), text: value, failed: false };
    setPending((list) => [...list, item]);
    setText("");
    deliver(item);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      submit();
    }
  };

  const shown = pending.filter((p) => !messages.some((m) => m.id === p.messageId));

  return (
    <section
      aria-labelledby={titleId}
      className="flex min-h-96 flex-col rounded-lg border border-border bg-surface"
    >
      <header className="border-b border-border p-4">
        <h2 className="text-lg font-semibold" id={titleId}>
          {conversation.participant.name}
        </h2>
        {conversation.readOnly ? (
          <p className="text-sm text-text-muted">
            O acompanhamento foi encerrado: a conversa é só para leitura.
          </p>
        ) : null}
      </header>
      <div className="flex-1 overflow-y-auto p-4">
        {history.isPending ? <LoadingState label="Carregando mensagens" /> : null}
        {history.isError ? (
          <ErrorState
            message="Não conseguimos carregar as mensagens."
            onRetry={() => void history.refetch()}
            traceId={traceOf(history.error)}
          />
        ) : null}
        {history.hasNextPage ? (
          <Button
            className="mb-3"
            disabled={history.isFetchingNextPage}
            onClick={() => void history.fetchNextPage()}
            variant="secondary"
          >
            {history.isFetchingNextPage
              ? "Carregando…"
              : "Carregar mensagens anteriores"}
          </Button>
        ) : null}
        {history.isSuccess && messages.length === 0 && shown.length === 0 ? (
          <p className="text-text-muted">Nenhuma mensagem ainda. Comece a conversa.</p>
        ) : null}
        <ol aria-label="Mensagens" className="flex flex-col gap-3">
          {messages.map((message) => (
            <MessageItem
              key={message.id}
              message={message}
              mine={message.sender.id !== conversation.participant.id}
            />
          ))}
          {shown.map((item) => (
            <li
              className="ml-auto max-w-[80%] rounded-lg bg-primary-soft p-3"
              key={item.messageId}
            >
              <p className="whitespace-pre-wrap">{item.text}</p>
              <p className="mt-1 text-xs text-text-muted">
                {item.failed ? "Não enviada" : "Enviando…"}
                {item.failed ? (
                  <button
                    className="ml-2 font-semibold text-primary underline"
                    onClick={() => deliver(item)}
                    type="button"
                  >
                    Tentar de novo
                  </button>
                ) : null}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <form
        className="flex items-end gap-2 border-t border-border p-4"
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
      >
        <div className="flex-1">
          <label className="sr-only" htmlFor={fieldId}>
            Mensagem
          </label>
          <textarea
            aria-describedby={counterId}
            className="min-h-12 w-full rounded-md border border-border bg-surface p-3"
            disabled={conversation.readOnly}
            id={fieldId}
            maxLength={MAX_LENGTH}
            onChange={(event) => setText(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Escreva uma mensagem (Enter envia, Shift+Enter quebra linha)"
            rows={2}
            value={text}
          />
          <p className="text-xs text-text-muted" id={counterId}>
            {text.length}/{MAX_LENGTH}
          </p>
        </div>
        <Button
          disabled={conversation.readOnly || text.trim().length === 0}
          type="submit"
        >
          Enviar
        </Button>
      </form>
    </section>
  );
}

function MessageItem({ message, mine }: { message: Message; mine: boolean }) {
  return (
    <li
      className={`max-w-[80%] rounded-lg p-3 ${mine ? "ml-auto bg-primary-soft" : "bg-surface-muted"}`}
    >
      <p className="sr-only">{mine ? "Você" : message.sender.name}:</p>
      {message.text ? <p className="whitespace-pre-wrap">{message.text}</p> : null}
      {message.attachment ? (
        <p className="text-sm font-medium">Anexo: {message.attachment.fileName}</p>
      ) : null}
      <p className="mt-1 text-xs text-text-muted">
        {formatDate(message.sentAt)}
        {mine ? ` · ${message.status === "READ" ? "Lida" : "Enviada"}` : null}
      </p>
    </li>
  );
}
