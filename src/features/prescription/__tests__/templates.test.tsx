import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import {
  BuilderScreen,
  NewMesocycleScreen,
  TemplatesScreen,
} from "@/features/prescription";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";
import { exerciseCard, MESOCYCLE_ID, STUDENT_ID, view } from "./view-fixture";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const TEMPLATE_ID = "0193e700-0000-7000-8000-000000000001";
const NEW_ID = "0193e600-0000-7000-8000-000000000009";

const summary = {
  id: TEMPLATE_ID,
  name: "ABC iniciante",
  description: "Base para quem está começando",
  focus: "Hipertrofia",
  weeks: 8,
  sessionCount: 1,
  itemCount: 1,
  createdAt: "2026-11-21T12:00:00Z",
  updatedAt: "2026-11-21T12:00:00Z",
};
const detail = {
  ...summary,
  sessions: [
    {
      name: "Treino A",
      subtitle: null,
      order: 1,
      estimatedMinutes: 10,
      items: [
        {
          order: 1,
          exerciseId: "e1",
          exercise: exerciseCard("e1", "Supino reto"),
          sets: 4,
          repsMin: 8,
          repsMax: 10,
          restSeconds: 90,
          cadence: null,
          note: null,
          group: null,
        },
      ],
    },
  ],
};

let templates: (typeof summary)[] = [];
let failList = false;
const calls: { method: string; path: string; body: unknown; key: string | null }[] = [];

beforeEach(() => {
  templates = [summary];
  failList = false;
  calls.length = 0;
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const path = new URL(String(input)).pathname;
      const method = init?.method ?? "GET";
      calls.push({
        method,
        path,
        body: init?.body ? JSON.parse(String(init.body)) : null,
        key: new Headers(init?.headers).get("Idempotency-Key"),
      });
      const empty = { page: { limit: 12, nextCursor: null, hasMore: false } };
      if (path.endsWith("/exercises"))
        return Promise.resolve(jsonResponse({ data: [], ...empty }));
      if (path.endsWith("/versions"))
        return Promise.resolve(jsonResponse({ data: [] }));
      if (path.endsWith("/students"))
        return Promise.resolve(
          jsonResponse({
            data: [
              {
                id: STUDENT_ID,
                name: "Ana Lima",
                avatarUrl: null,
                goal: null,
                lastAccessAt: null,
                linkEndedAt: null,
                linkStatus: "ACTIVE",
                linkedSince: "2026-10-01T12:00:00Z",
                status: "ACTIVE",
              },
            ],
            ...empty,
          }),
        );
      if (path.endsWith("/instantiate"))
        return Promise.resolve(
          jsonResponse(
            {
              data: {
                ...view({
                  id: NEW_ID,
                  name: "ABC iniciante",
                  startsOn: null,
                  endsOn: null,
                }),
                removedItems: [],
              },
            },
            201,
          ),
        );
      if (path.endsWith("/templates") && method === "POST")
        return Promise.resolve(jsonResponse({ data: detail }, 201));
      if (path.endsWith("/templates"))
        return Promise.resolve(
          failList
            ? jsonResponse(
                { error: { code: "RATE_LIMITED", message: "x", traceId: "t-1" } },
                429,
              )
            : jsonResponse({ data: templates }),
        );
      if (path.endsWith(`/templates/${TEMPLATE_ID}`)) {
        if (method === "DELETE") {
          templates = [];
          return Promise.resolve(new Response(null, { status: 204 }));
        }
        return Promise.resolve(jsonResponse({ data: detail }));
      }
      if (path.endsWith(NEW_ID))
        return Promise.resolve(jsonResponse({ data: view({ id: NEW_ID }) }));
      return Promise.resolve(jsonResponse({ data: view() }));
    }),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

const routes = [
  { path: "/treinos", element: <TemplatesScreen /> },
  {
    path: "/alunos/:alunoId/fichas/nova",
    element: <NewMesocycleScreen studentId={STUDENT_ID} />,
  },
  { path: "/fichas/:fichaId", element: <BuilderScreen mesocycleId={MESOCYCLE_ID} /> },
];

describe("templates", () => {
  it("salva a ficha como template pelo construtor", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    await user.click(
      await screen.findByRole("button", { name: "Salvar como template" }),
    );
    const dialog = screen.getByRole("dialog", { name: "Salvar como template" });
    await user.type(within(dialog).getByLabelText("Descrição (opcional)"), "Base");
    await user.click(within(dialog).getByRole("button", { name: "Salvar template" }));

    expect(
      await within(dialog).findByText(/Template ABC iniciante salvo/),
    ).toBeVisible();
    const post = calls.find(
      (c) => c.method === "POST" && c.path.endsWith("/templates"),
    );
    expect(post?.body).toEqual({
      name: "Hipertrofia ABC",
      description: "Base",
      fromMesocycleId: MESOCYCLE_ID,
    });
    expect(post?.key).toEqual(expect.any(String));
  });

  it("nova ficha a partir de template em um clique abre o rascunho", async () => {
    const user = userEvent.setup();
    const { router } = renderWithProviders(routes, [
      `/alunos/${STUDENT_ID}/fichas/nova`,
    ]);

    await user.click(
      await screen.findByRole("button", { name: "Usar template ABC iniciante" }),
    );

    await waitFor(() =>
      expect(router.state.location.pathname).toBe(`/fichas/${NEW_ID}`),
    );
    const post = calls.find((c) => c.path.endsWith("/instantiate"));
    expect(post?.body).toEqual({ studentId: STUDENT_ID });
    expect(post?.key).toEqual(expect.any(String));
  });

  it("tela de templates: ver sessões e excluir", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, ["/treinos"]);

    expect(
      await screen.findByText("1 sessão · 1 exercício · 8 semanas"),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Ver sessões" }));
    expect(await screen.findByText("Supino reto — 4 × 8–10")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Excluir" }));
    const confirm = screen.getByRole("dialog", { name: "Excluir template" });
    await user.click(within(confirm).getByRole("button", { name: "Excluir" }));
    expect(await screen.findByText("Nenhum template ainda")).toBeInTheDocument();
  });

  it("usar da tela de templates pede o aluno", async () => {
    const user = userEvent.setup();
    const { router } = renderWithProviders(routes, ["/treinos"]);

    await user.click(await screen.findByRole("button", { name: "Usar template" }));
    const dialog = screen.getByRole("dialog", { name: "Usar ABC iniciante" });
    await within(dialog).findByRole("option", { name: "Ana Lima" });
    await user.click(within(dialog).getByRole("button", { name: "Criar ficha" }));

    await waitFor(() =>
      expect(router.state.location.pathname).toBe(`/fichas/${NEW_ID}`),
    );
  });

  it("erro ao carregar permite tentar de novo", async () => {
    const user = userEvent.setup();
    failList = true;
    renderWithProviders(routes, ["/treinos"]);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não foi possível carregar seus templates.",
    );
    failList = false;
    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(await screen.findByText("ABC iniciante")).toBeInTheDocument();
  });
});
