import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { StudentEvolution } from "@/features/progress";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const STUDENT = "0193c400-0000-7000-8000-000000000001";
const item = (n: number, extra: Record<string, unknown> = {}) => ({
  sessionId: `0193b000-0000-7000-8000-00000000000${n}`,
  student: { id: STUDENT, name: "Ana Souza" },
  workoutName: `Treino ${n}`,
  finishedAt: "2026-11-12T20:58:10Z",
  localDate: `2026-11-1${n}`,
  durationSeconds: 3367,
  volumeKg: 5200,
  rpe: 8,
  highRpe: false,
  hasSubstitutions: false,
  hasNotes: false,
  ...extra,
});

const progressView = (overrides: Record<string, unknown> = {}) => ({
  metric: "VOLUME",
  unit: "KG",
  period: "4W",
  points: [],
  variationPercent: null,
  variationComparedTo: "PREVIOUS_PERIOD",
  estimatedOneRepMax: null,
  cards: { oneRm: [], completedSessionsThisMonth: 0 },
  availableExercises: [],
  ...overrides,
});

let pages: Response[] = [];
beforeEach(() => {
  pages = [];
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL) =>
      Promise.resolve(
        String(input).includes("/sessions/timeline")
          ? (pages.shift() ??
              jsonResponse({
                data: [],
                page: { limit: 20, nextCursor: null, hasMore: false },
              }))
          : jsonResponse({ data: progressView() }),
      ),
    ),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

const routes = [{ path: "/", element: <StudentEvolution studentId={STUDENT} /> }];

describe("histórico de treinos do aluno", () => {
  it("lista as sessões com dia local, duração, volume e destaques; carrega mais pelo cursor", async () => {
    const user = userEvent.setup();
    pages = [
      jsonResponse({
        data: [
          item(2, { rpe: 10, highRpe: true, hasNotes: true }),
          item(1, { hasSubstitutions: true }),
        ],
        page: { limit: 20, nextCursor: "c1", hasMore: true },
      }),
      jsonResponse({
        data: [item(0)],
        page: { limit: 20, nextCursor: null, hasMore: false },
      }),
    ];
    renderWithProviders(routes, ["/"]);

    const table = await screen.findByRole("table", { name: /Sessões concluídas/ });
    const rows = within(table).getAllByRole("row");
    expect(within(rows[1]!).getByText("12/11/2026")).toBeInTheDocument();
    expect(within(rows[1]!).getByText("56 min")).toBeInTheDocument();
    expect(within(rows[1]!).getByText("5.200 kg")).toBeInTheDocument();
    expect(within(rows[1]!).getByText(/RPE 10/)).toHaveTextContent(
      "RPE 10 (esforço muito alto)",
    );
    expect(within(rows[1]!).getByText("Deixou observação")).toBeInTheDocument();
    expect(within(rows[2]!).getByText("Trocou exercício")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Carregar mais" }));
    expect(await screen.findByText("Treino 0")).toBeInTheDocument();
    const timelineCalls = vi
      .mocked(fetch)
      .mock.calls.map(([input]) => String(input))
      .filter((url) => url.includes("/sessions/timeline"));
    expect(timelineCalls[1]).toContain("cursor=c1");
    expect(
      screen.queryByRole("button", { name: "Carregar mais" }),
    ).not.toBeInTheDocument();
  });

  it("sem treinos mostra o estado vazio", async () => {
    renderWithProviders(routes, ["/"]);
    expect(
      await screen.findByText("Nenhum treino registrado ainda"),
    ).toBeInTheDocument();
  });

  it("erro mostra o código para o suporte e permite tentar de novo", async () => {
    const user = userEvent.setup();
    pages = [
      jsonResponse(
        { error: { code: "RATE_LIMITED", message: "x", traceId: "t-7" } },
        429,
      ),
    ];
    renderWithProviders(routes, ["/"]);
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não foi possível carregar o histórico de treinos.",
    );
    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(
      await screen.findByText("Nenhum treino registrado ainda"),
    ).toBeInTheDocument();
  });
});
