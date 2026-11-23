import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { StudentAchievementsTab } from "@/features/gamification";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const STUDENT = "0193c400-0000-7000-8000-000000000001";
const card = {
  currentStreak: 3,
  bestStreak: 5,
  completedWeeks: 9,
  trainedDaysThisWeek: 2,
  goalDays: 5,
  latestBadges: [],
};
const badges = [
  {
    key: "FIRST_WORKOUT",
    name: "Primeiro Treino",
    description: "Primeira sessão de treino finalizada.",
    category: "CONSISTENCY",
    icon: "primeiro-treino",
    state: "UNLOCKED",
    progress: { current: 1, target: 1, unit: "SESSIONS", percent: 100 },
    unlockedAt: "2026-11-02T22:10:00Z",
    origin: { type: "SESSION", sessionId: "0193b000-0000-7000-8000-000000000001" },
  },
  {
    key: "BENCH_100",
    name: "Clube dos 100",
    description: "Série de supino reto com 100 kg ou mais.",
    category: "STRENGTH",
    icon: "clube-dos-100",
    state: "IN_PROGRESS",
    progress: { current: 80, target: 100, unit: "KG", percent: 80 },
    unlockedAt: null,
    origin: null,
  },
];
const week = (
  weekStart: string,
  weekEnd: string,
  extra: Record<string, unknown> = {},
) => ({
  weekStart,
  weekEnd,
  trainedDays: 5,
  goalDays: 5,
  completed: true,
  completedAt: "2026-11-13T21:00:00Z",
  closed: true,
  ...extra,
});

type Responder = (url: string) => Response;
let respond: Responder;
const page = (data: unknown[], nextCursor: string | null = null) =>
  jsonResponse({ data, page: { limit: 12, nextCursor, hasMore: nextCursor !== null } });

beforeEach(() => {
  respond = (url) => {
    if (url.includes("/gamification/weeks")) {
      return url.includes("cursor=c2")
        ? page([week("2026-11-02", "2026-11-08", { completed: false, trainedDays: 3 })])
        : page(
            [
              week("2026-11-16", "2026-11-22", {
                completed: false,
                closed: false,
                trainedDays: 2,
              }),
              week("2026-11-09", "2026-11-15"),
            ],
            "c2",
          );
    }
    if (url.includes("/badges")) return jsonResponse({ data: badges });
    return jsonResponse({ data: card });
  };
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL) => Promise.resolve(respond(String(input)))),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

const routes = [{ path: "/", element: <StudentAchievementsTab studentId={STUDENT} /> }];

describe("aba Conquistas do aluno (treinador, só leitura)", () => {
  it("mostra sequência, semanas e badges como vêm da API, sem nenhuma ação de edição", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes);

    expect(screen.getByText("Carregando conquistas")).toBeInTheDocument();
    expect(await screen.findByText("3 sem.")).toBeInTheDocument();
    expect(screen.getByText("5 sem.")).toBeInTheDocument();
    expect(screen.getByText("2 de 5")).toBeInTheDocument();

    const table = await screen.findByRole("table");
    expect(within(table).getByText("16/11/2026 a 22/11/2026")).toBeInTheDocument();
    expect(within(table).getByText("Em andamento")).toBeInTheDocument();
    expect(within(table).getByText("Concluída")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Ver semanas anteriores" }));
    expect(await within(table).findByText("Não concluída")).toBeInTheDocument();

    expect(await screen.findByText("Primeiro Treino")).toBeInTheDocument();
    expect(screen.getByText(/Conquistado em/)).toBeInTheDocument();
    // Bloqueado mostra o critério e o progresso.
    expect(
      screen.getByText("Série de supino reto com 100 kg ou mais."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("progressbar", { name: "Progresso de Clube dos 100" }),
    ).toHaveAttribute("aria-valuenow", "80");
    expect(screen.getByText("80 de 100 kg")).toBeInTheDocument();

    const actions = screen
      .queryAllByRole("button")
      .map((button) => button.textContent)
      .filter((text) => text !== "Ver semanas anteriores");
    expect(actions).toEqual([]);
  });

  it("aluno sem semanas mostra o estado vazio", async () => {
    respond = (url) => {
      if (url.includes("/gamification/weeks")) return page([]);
      if (url.includes("/badges")) return jsonResponse({ data: badges });
      return jsonResponse({ data: { ...card, currentStreak: 0 } });
    };
    renderWithProviders(routes);
    expect(await screen.findByText("Nenhuma semana registrada")).toBeInTheDocument();
  });

  it("erro mostra o identificador do atendimento e tenta de novo", async () => {
    const user = userEvent.setup();
    let fail = true;
    respond = (url) => {
      if (url.includes("/gamification/weeks")) return page([]);
      if (url.includes("/badges")) return jsonResponse({ data: [] });
      if (fail) {
        return jsonResponse(
          { error: { code: "RATE_LIMITED", message: "x", traceId: "t" } },
          429,
        );
      }
      return jsonResponse({ data: card });
    };
    renderWithProviders(routes);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não conseguimos carregar as conquistas do aluno.",
    );
    expect(screen.getByText(/Identificador do atendimento/)).toBeInTheDocument();
    fail = false;
    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(await screen.findByText("3 sem.")).toBeInTheDocument();
  });
});
