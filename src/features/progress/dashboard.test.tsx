import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { DashboardScreen } from "@/features/progress";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const ana = { id: "0193c400-0000-7000-8000-000000000001", name: "Ana" };
const bruno = { id: "0193c400-0000-7000-8000-000000000002", name: "Bruno" };

const dashboard = {
  cards: {
    activeStudents: { value: 24, variationThisMonth: 3 },
    workoutsToday: { completed: 6, expected: 14 },
    expiringMesocycles: { count: 4, withinDays: 7 },
    averageWeeklyFrequency: { value: 3.8, unit: "DAYS" },
    unreadMessages: null,
  },
  alerts: [
    {
      type: "HIGH_RPE",
      student: ana,
      sessionId: "0193b000-0000-7000-8000-000000000001",
      occurredAt: "2026-11-21T12:00:00Z",
      rpe: 9,
    },
    { type: "INACTIVE_4_DAYS", student: bruno, daysSinceLastWorkout: 9 },
    { type: "NO_MESOCYCLE_NEXT_WEEK", student: bruno },
  ],
  agenda: [
    {
      type: "MESOCYCLE_EXPIRING",
      date: "2026-11-25",
      student: bruno,
      mesocycleId: "0193e600-0000-7000-8000-000000000002",
      mesocycleName: "Força",
    },
  ],
  recentActivities: [
    {
      sessionId: "0193b000-0000-7000-8000-000000000001",
      student: ana,
      workoutName: "Treino A",
      finishedAt: "2026-11-21T12:00:00Z",
    },
  ],
};

let fail = false;
beforeEach(() => {
  fail = false;
  vi.stubGlobal(
    "fetch",
    vi.fn(() =>
      Promise.resolve(
        fail
          ? jsonResponse(
              { error: { code: "RATE_LIMITED", message: "x", traceId: "t" } },
              429,
            )
          : jsonResponse({ data: dashboard }),
      ),
    ),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

const routes = [
  { path: "/", element: <DashboardScreen greeting={<h1>Olá, Marina</h1>} /> },
  { path: "/alunos/:id", element: <p>Perfil do aluno</p> },
];

describe("painel do treinador", () => {
  it("cartões de resumo com os números do servidor", async () => {
    renderWithProviders(routes, ["/"]);
    const summary = await screen.findByRole("region", { name: "Resumo" });
    expect(within(summary).getByText("24")).toBeInTheDocument();
    expect(within(summary).getByText("+3 neste mês")).toBeInTheDocument();
    expect(within(summary).getByText("6 de 14")).toBeInTheDocument();
    expect(within(summary).getByText("nos próximos 7 dias")).toBeInTheDocument();
    expect(within(summary).getByText("3,8 dias")).toBeInTheDocument();
  });

  it("lista quem precisa de atenção, com o motivo, e abre o aluno", async () => {
    const user = userEvent.setup();
    const { router } = renderWithProviders(routes, ["/"]);

    const attention = await screen.findByRole("region", {
      name: "Precisam de atenção",
    });
    const items = within(attention).getAllByRole("listitem");
    expect(items.map((li) => li.textContent)).toEqual([
      expect.stringMatching(/^AnaEsforço 9 de 10 no treino de /),
      "Bruno9 dias sem treinar",
      "BrunoSem ficha para a semana que vem",
    ]);
    await user.click(within(items[0]!).getByRole("link", { name: "Ana" }));
    expect(router.state.location.pathname).toBe(`/alunos/${ana.id}`);
  });

  it("agenda de vencimentos e atividades recentes", async () => {
    renderWithProviders(routes, ["/"]);
    const agenda = await screen.findByRole("region", { name: "Vencimentos de ficha" });
    expect(within(agenda).getByText("25/11/2026")).toBeInTheDocument();
    expect(within(agenda).getByRole("link", { name: "Bruno (Força)" })).toHaveAttribute(
      "href",
      `/alunos/${bruno.id}?aba=treinos`,
    );
    const recent = screen.getByRole("region", { name: "Atividades recentes" });
    expect(within(recent).getByRole("link", { name: "Ana" })).toHaveAttribute(
      "href",
      `/alunos/${ana.id}?aba=evolucao`,
    );
  });

  it("erro mantém a saudação e mostra o estado de erro", async () => {
    fail = true;
    renderWithProviders(routes, ["/"]);
    expect(
      await screen.findByText("Não foi possível carregar o painel."),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Olá, Marina" })).toBeInTheDocument();
  });
});
