import { useQueryClient } from "@tanstack/react-query";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
} from "react";
import { useSearchParams } from "react-router";
import { ApiError } from "@/api/errors";
import {
  useRealtimeEvent,
  useRealtimeReconnect,
  useRealtimeStatus,
} from "@/api/realtime";
import { useSession } from "@/api/session";
import { MAX_UPLOAD_BYTES, uploadFile } from "@/api/uploads";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/format-date";
import {
  addToHistory,
  attachmentUrlOf,
  useAttachmentUrl,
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
/** O que o chat aceita como anexo (a API confere de novo pelo conteúdo). */
const ATTACHMENT_TYPES = ["image/jpeg", "image/png", "application/pdf"];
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
  attachmentFileId?: string;
  attachmentName?: string;
  failed: boolean;
}

/** Anexo escolhido no compositor, enquanto sobe ou depois de pronto. */
interface Draft {
  file: File;
  previewUrl: string | null;
  progress: number;
  fileId: string | null;
  error: string | null;
  controller: AbortController;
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
  const [draft, setDraft] = useState<Draft | null>(null);
  const [fileProblem, setFileProblem] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement | null>(null);

  useEffect(
    () => () => {
      if (draft?.previewUrl) URL.revokeObjectURL(draft.previewUrl);
    },
    [draft?.previewUrl],
  );

  const chooseFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!ATTACHMENT_TYPES.includes(file.type)) {
      setFileProblem("Anexe uma imagem (JPG ou PNG) ou um PDF.");
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setFileProblem("O arquivo passa de 10 MB.");
      return;
    }
    setFileProblem(null);
    draft?.controller.abort();
    const controller = new AbortController();
    const next: Draft = {
      file,
      previewUrl: file.type.startsWith("image/") ? URL.createObjectURL(file) : null,
      progress: 0,
      fileId: null,
      error: null,
      controller,
    };
    setDraft(next);
    uploadFile(
      "CHAT_ATTACHMENT",
      file,
      (progress) =>
        setDraft((d) => (d?.controller === controller ? { ...d, progress } : d)),
      controller.signal,
    ).then(
      (fileId) =>
        setDraft((d) =>
          d?.controller === controller ? { ...d, fileId, progress: 100 } : d,
        ),
      (error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setDraft((d) =>
          d?.controller === controller
            ? { ...d, error: "Não foi possível enviar o arquivo. Tente de novo." }
            : d,
        );
      },
    );
  };

  const cancelDraft = () => {
    draft?.controller.abort();
    setDraft(null);
  };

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
      {
        messageId: item.messageId,
        ...(item.text ? { text: item.text } : {}),
        ...(item.attachmentFileId ? { attachmentFileId: item.attachmentFileId } : {}),
      },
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

  const uploading = draft !== null && draft.fileId === null && draft.error === null;
  const canSend =
    !conversation.readOnly &&
    !uploading &&
    (text.trim().length > 0 || (draft?.fileId ?? null) !== null);

  const submit = () => {
    const value = text.trim();
    if (!canSend) return;
    // Um id por mensagem escrita: reenviar a mesma não cria outra no servidor.
    const item: Pending = {
      messageId: crypto.randomUUID(),
      text: value,
      failed: false,
      ...(draft?.fileId
        ? { attachmentFileId: draft.fileId, attachmentName: draft.file.name }
        : {}),
    };
    setPending((list) => [...list, item]);
    setText("");
    setDraft(null);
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
              conversationId={conversation.id}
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
              {item.text ? <p className="whitespace-pre-wrap">{item.text}</p> : null}
              {item.attachmentName ? (
                <p className="text-sm font-medium">Anexo: {item.attachmentName}</p>
              ) : null}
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
      {draft || fileProblem ? (
        <div className="border-t border-border px-4 pt-3" aria-live="polite">
          {fileProblem ? (
            <p className="text-sm text-error" role="alert">
              {fileProblem}
            </p>
          ) : null}
          {draft ? (
            <div className="flex items-center gap-3">
              {draft.previewUrl ? (
                <img
                  alt={`Prévia de ${draft.file.name}`}
                  className="size-16 rounded-md object-cover"
                  src={draft.previewUrl}
                />
              ) : null}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{draft.file.name}</p>
                {draft.error ? (
                  <p className="text-sm text-error" role="alert">
                    {draft.error}
                  </p>
                ) : draft.fileId ? (
                  <p className="text-sm text-text-muted">Pronto para enviar</p>
                ) : (
                  <div
                    aria-label={`Envio de ${draft.file.name}`}
                    aria-valuemax={100}
                    aria-valuemin={0}
                    aria-valuenow={draft.progress}
                    className="mt-1 h-2 overflow-hidden rounded-full bg-border"
                    role="progressbar"
                  >
                    <div
                      className="h-full bg-primary"
                      style={{ width: `${draft.progress}%` }}
                    />
                  </div>
                )}
              </div>
              <Button onClick={cancelDraft} variant="ghost">
                {uploading ? "Cancelar envio" : "Remover anexo"}
              </Button>
            </div>
          ) : null}
        </div>
      ) : null}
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
        <input
          accept={ATTACHMENT_TYPES.join(",")}
          aria-label="Escolher arquivo para anexar"
          className="sr-only"
          onChange={chooseFile}
          ref={fileInput}
          tabIndex={-1}
          type="file"
        />
        <Button
          disabled={conversation.readOnly}
          onClick={() => fileInput.current?.click()}
          variant="secondary"
        >
          Anexar
        </Button>
        <Button disabled={!canSend} type="submit">
          Enviar
        </Button>
      </form>
    </section>
  );
}

function MessageItem({
  conversationId,
  message,
  mine,
}: {
  conversationId: string;
  message: Message;
  mine: boolean;
}) {
  return (
    <li
      className={`max-w-[80%] rounded-lg p-3 ${mine ? "ml-auto bg-primary-soft" : "bg-surface-muted"}`}
    >
      <p className="sr-only">{mine ? "Você" : message.sender.name}:</p>
      {message.text ? <p className="whitespace-pre-wrap">{message.text}</p> : null}
      {message.attachment ? (
        <Attachment conversationId={conversationId} message={message} />
      ) : null}
      <p className="mt-1 text-xs text-text-muted">
        {formatDate(message.sentAt)}
        {mine ? ` · ${message.status === "READ" ? "Lida" : "Enviada"}` : null}
      </p>
    </li>
  );
}

function Attachment({
  conversationId,
  message,
}: {
  conversationId: string;
  message: Message;
}) {
  const attachment = message.attachment!;
  const isImage = attachment.contentType.startsWith("image/");
  const preview = useAttachmentUrl(conversationId, message.id, isImage);
  const [failed, setFailed] = useState(false);

  const download = async () => {
    setFailed(false);
    try {
      window.open(
        await attachmentUrlOf(conversationId, message.id),
        "_blank",
        "noopener",
      );
    } catch {
      setFailed(true);
    }
  };

  return (
    <div className="mt-1">
      {isImage && preview.data ? (
        <img
          alt={attachment.fileName}
          className="max-h-60 rounded-md object-contain"
          src={preview.data.url}
        />
      ) : null}
      <button
        className="text-sm font-semibold text-primary underline"
        onClick={() => void download()}
        type="button"
      >
        Baixar {attachment.fileName}
      </button>
      {failed ? (
        <p className="text-sm text-error" role="alert">
          Não foi possível abrir o anexo. Tente de novo.
        </p>
      ) : null}
    </div>
  );
}
