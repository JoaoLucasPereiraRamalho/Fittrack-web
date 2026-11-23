import { act, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { MessagesScreen } from "@/features/messaging";
import { FakeWebSocket } from "@/test/fake-websocket";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const CONVERSATION = "0193a900-0000-7000-8000-000000000001";
const ANA = {
  id: "0193c400-0000-7000-8000-000000000001",
  name: "Ana Souza",
  role: "STUDENT",
};
const message = (n: number, extra: Record<string, unknown> = {}) => ({
  id: `0193aa10-0000-7000-8000-00000000000${n}`,
  conversationId: CONVERSATION,
  sender: ANA,
  text: `Mensagem ${n}`,
  attachment: null,
  sentAt: `2026-11-20T21:0${n}:00Z`,
  readAt: null,
  status: "SENT",
  ...extra,
});
const conversation = (extra: Record<string, unknown> = {}) => ({
  id: CONVERSATION,
  participant: ANA,
  lastMessage: {
    text: "Mensagem 2",
    hasAttachment: false,
    sentAt: "2026-11-20T21:02:00Z",
    fromMe: false,
  },
  unreadCount: 2,
  readOnly: false,
  ...extra,
});

type Call = { url: string; method: string; body: unknown };
let calls: Call[];
let conversations: unknown[];
let history: unknown[];
let sendStatus: number[];

beforeEach(() => {
  calls = [];
  conversations = [conversation()];
  history = [message(2), message(1)];
  sendStatus = [];
  FakeWebSocket.instances = [];
  vi.stubGlobal("WebSocket", FakeWebSocket);
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = init?.method ?? "GET";
      const body = init?.body ? (JSON.parse(String(init.body)) as unknown) : null;
      calls.push({ url, method, body });
      if (url.endsWith("/conversations"))
        return Promise.resolve(jsonResponse({ data: conversations }));
      if (url.includes("/messages") && method === "GET") {
        return Promise.resolve(
          jsonResponse({
            data: history,
            page: { limit: 30, nextCursor: null, hasMore: false },
          }),
        );
      }
      if (url.includes("/messages") && method === "POST") {
        const status = sendStatus.shift() ?? 201;
        const sent = body as { messageId: string; text: string };
        return Promise.resolve(
          status === 201
            ? jsonResponse(
                {
                  data: {
                    ...message(9),
                    id: sent.messageId,
                    text: sent.text,
                    sender: {
                      id: "0192f000-0000-7000-8000-000000000001",
                      name: "João",
                      role: "TRAINER",
                    },
                  },
                },
                201,
              )
            : jsonResponse({ error: { code: "RATE_LIMITED", message: "x" } }, status),
        );
      }
      if (url.includes("/read")) {
        return Promise.resolve(
          jsonResponse({
            data: {
              conversationId: CONVERSATION,
              upToMessageId: "x",
              readAt: "2026-11-20T21:05:00Z",
              marked: 2,
            },
          }),
        );
      }
      return Promise.resolve(jsonResponse({ data: null }));
    }),
  );
  startSession(fakeAccessToken(), "João");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

const routes = [{ path: "/mensagens", element: <MessagesScreen /> }];
const openConversation = () =>
  renderWithProviders(routes, [`/mensagens?conversa=${CONVERSATION}`]);

describe("chat do treinador", () => {
  it("lista as conversas com não lidas; abre na ordem e marca como lidas", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, ["/mensagens"]);

    const list = await screen.findByRole("navigation", { name: "Conversas" });
    expect(within(list).getByLabelText("2 não lidas")).toBeInTheDocument();
    await user.click(within(list).getByRole("button", { name: /Ana Souza/ }));

    const items = within(
      await screen.findByRole("list", { name: "Mensagens" }),
    ).getAllByRole("listitem");
    expect(items.map((item) => item.textContent)).toEqual([
      expect.stringContaining("Mensagem 1"),
      expect.stringContaining("Mensagem 2"),
    ]);
    await vi.waitFor(() =>
      expect(calls.find((c) => c.url.includes("/read"))?.body).toEqual({
        upToMessageId: message(2).id,
      }),
    );
  });

  it("Enter envia: mostra Enviando e depois Enviada", async () => {
    const user = userEvent.setup();
    openConversation();
    const field = await screen.findByLabelText("Mensagem");
    await user.type(field, "Bom treino hoje!{Enter}");

    expect(await screen.findByText("Bom treino hoje!")).toBeInTheDocument();
    await vi.waitFor(() => expect(screen.getByText(/Enviada/)).toBeInTheDocument());
    const post = calls.find((c) => c.method === "POST" && c.url.includes("/messages"));
    expect(post?.body).toEqual({
      messageId: expect.any(String) as string,
      text: "Bom treino hoje!",
    });
    expect(field).toHaveValue("");
  });

  it("falha no envio: Não enviada e Tentar de novo reenvia com o mesmo messageId", async () => {
    const user = userEvent.setup();
    sendStatus = [429];
    openConversation();
    await user.type(await screen.findByLabelText("Mensagem"), "Oi?{Enter}");

    expect(await screen.findByText("Não enviada")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Tentar de novo" }));
    await vi.waitFor(() => expect(screen.getByText(/Enviada/)).toBeInTheDocument());
    const posts = calls.filter(
      (c) => c.method === "POST" && c.url.includes("/messages"),
    );
    expect(posts).toHaveLength(2);
    expect((posts[0]!.body as { messageId: string }).messageId).toBe(
      (posts[1]!.body as { messageId: string }).messageId,
    );
  });

  it("mensagem nova pelo WebSocket aparece e é anunciada; o token vai na primeira mensagem", async () => {
    openConversation();
    await screen.findByRole("list", { name: "Mensagens" });
    const socket = FakeWebSocket.latest();
    act(() => socket.open());
    expect(JSON.parse(socket.sent[0]!)).toEqual({
      event: "auth",
      data: { accessToken: expect.any(String) as string },
    });
    expect(socket.url).toBe("ws://localhost:3000/v1/ws");
    act(() => socket.emit("auth.ok", { userId: "x" }));
    act(() => socket.emit("message.created", message(3, { text: "Chegou agora" })));

    expect(await screen.findByText("Chegou agora")).toBeInTheDocument();
    expect(screen.getByText("Nova mensagem de Ana Souza")).toBeInTheDocument();
  });

  it("conversa de vínculo encerrado é só leitura", async () => {
    conversations = [conversation({ readOnly: true, unreadCount: 0 })];
    openConversation();
    expect(await screen.findByText(/só para leitura/)).toBeInTheDocument();
    expect(screen.getByLabelText("Mensagem")).toBeDisabled();
  });

  it("sem conversas mostra o estado vazio; erro mostra tentar de novo", async () => {
    conversations = [];
    const { unmount } = renderWithProviders(routes, ["/mensagens"]);
    expect(await screen.findByText("Nenhuma conversa ainda")).toBeInTheDocument();
    unmount();

    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve(
          jsonResponse({ error: { code: "RATE_LIMITED", message: "x" } }, 429),
        ),
      ),
    );
    renderWithProviders(routes, ["/mensagens"]);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não conseguimos carregar as conversas.",
    );
  });
});
