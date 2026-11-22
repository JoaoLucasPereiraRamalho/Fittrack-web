import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { StudentEvolution } from "@/features/progress";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const STUDENT = "0193c400-0000-7000-8000-000000000001";
const BENCH = "0193f700-0000-7000-8000-000000000001";
const weeks = ["2026-10-26", "2026-11-02", "2026-11-09", "2026-11-16"];

const view = (metric: string) => ({
  metric,
  unit: "KG",
  period: "4W",
  points: weeks.map((weekStart, i) => ({
    weekStart,
    label: `Sem ${i + 1}`,
    value: metric === "VOLUME" ? [1350, 1052.5, 0, 510][i] : [75, 82.5, null, 85][i],
  })),
  variationPercent: metric === "VOLUME" ? 316.1 : null,
  variationComparedTo: "PREVIOUS_PERIOD",
  estimatedOneRepMax: null,
  cards: { oneRm: [], completedSessionsThisMonth: 3 },
  availableExercises: [{ id: BENCH, name: "Supino reto" }],
});

let failProgress = false;
const progressCalls = () =>
  vi
    .mocked(fetch)
    .mock.calls.map(([input]) => new URL(String(input)))
    .filter((url) => url.pathname.endsWith("/progress"));

beforeEach(() => {
  failProgress = false;
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL) => {
      const url = new URL(String(input));
      if (url.pathname.endsWith("/sessions/timeline")) {
        return Promise.resolve(
          jsonResponse({
            data: [],
            page: { limit: 20, nextCursor: null, hasMore: false },
          }),
        );
      }
      if (failProgress) {
        return Promise.resolve(
          jsonResponse(
            { error: { code: "RATE_LIMITED", message: "x", traceId: "t" } },
            429,
          ),
        );
      }
      return Promise.resolve(
        jsonResponse({ data: view(url.searchParams.get("metric") ?? "VOLUME") }),
      );
    }),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

const routes = [
  { path: "/alunos/:id", element: <StudentEvolution studentId={STUDENT} /> },
];

describe("gráficos de evolução", () => {
  it("volume por semana com a variação e a tabela alternativa com os mesmos números", async () => {
    renderWithProviders(routes, [`/alunos/${STUDENT}`]);

    expect(
      await screen.findByText("+316,1% em relação ao período anterior."),
    ).toBeInTheDocument();
    const table = screen.getByRole("table", {
      name: "Volume por semana (carga × repetições)",
    });
    expect(
      within(table)
        .getAllByRole("row")
        .slice(1)
        .map((row) => row.textContent),
    ).toEqual(["Sem 11.350 kg", "Sem 21.052,5 kg", "Sem 30 kg", "Sem 4510 kg"]);
    expect(screen.getByText("3 treinos concluídos neste mês")).toBeInTheDocument();
  });

  it("carga máxima pede o exercício; semana sem treino aparece como tal; filtros vão na consulta", async () => {
    const user = userEvent.setup();
    const { router } = renderWithProviders(routes, [`/alunos/${STUDENT}`]);

    await user.selectOptions(await screen.findByLabelText("Métrica"), "LOAD");
    expect(
      await screen.findByText(
        "Escolha um exercício para ver a evolução dele por semana.",
      ),
    ).toBeInTheDocument();
    await user.selectOptions(screen.getByLabelText("Exercício"), BENCH);
    await user.selectOptions(screen.getByLabelText("Período"), "3M");

    const table = await screen.findByRole("table", {
      name: "Carga máxima por semana · Supino reto",
    });
    expect(within(table).getByText("Sem treino")).toBeInTheDocument();
    expect(screen.getByText("Sem período anterior para comparar.")).toBeInTheDocument();
    const last = progressCalls()
      .filter((url) => url.searchParams.get("metric") === "LOAD")
      .at(-1);
    expect(Object.fromEntries(last?.searchParams ?? [])).toEqual({
      metric: "LOAD",
      period: "3M",
      exerciseId: BENCH,
    });
    expect(router.state.location.search).toBe(
      `?metrica=LOAD&exercicio=${BENCH}&periodo=3M`,
    );
  });

  it("erro da evolução mostra o estado de erro", async () => {
    failProgress = true;
    renderWithProviders(routes, [`/alunos/${STUDENT}`]);
    expect(
      await screen.findByText("Não foi possível carregar a evolução."),
    ).toBeInTheDocument();
  });

  it("1RM: com base mostra o valor como estimativa e a série-base; sem base, quantos treinos faltam", async () => {
    const user = userEvent.setup();
    let estimate: Record<string, unknown> = {
      valueKg: 102,
      reason: null,
      basedOn: { localDate: "2026-11-17", loadKg: 85, reps: 6 },
      validExecutions: 4,
      requiredExecutions: 3,
      missingExecutions: 0,
    };
    vi.mocked(fetch).mockImplementation((input: RequestInfo | URL) => {
      const url = new URL(String(input));
      if (url.pathname.endsWith("/sessions/timeline")) {
        return Promise.resolve(
          jsonResponse({
            data: [],
            page: { limit: 20, nextCursor: null, hasMore: false },
          }),
        );
      }
      const metric = url.searchParams.get("metric") ?? "VOLUME";
      return Promise.resolve(
        jsonResponse({
          data: {
            ...view(metric),
            estimatedOneRepMax: metric === "VOLUME" ? null : estimate,
            cards: {
              completedSessionsThisMonth: 3,
              oneRm: [
                {
                  exerciseId: BENCH,
                  exerciseName: "Supino reto",
                  valueKg: 102,
                  reason: null,
                  missingExecutions: 0,
                },
                {
                  exerciseId: "r",
                  exerciseName: "Remada",
                  valueKg: null,
                  reason: "INSUFFICIENT_DATA",
                  missingExecutions: 2,
                },
              ],
            },
          },
        }),
      );
    });
    renderWithProviders(routes, [`/alunos/${STUDENT}`]);

    const cards = await screen.findByRole("list", {
      name: "1RM estimado por exercício",
    });
    expect(within(cards).getByText("102 kg")).toBeInTheDocument();
    expect(
      within(cards).getByText("Sem estimativa: faltam 2 treinos"),
    ).toBeInTheDocument();

    await user.selectOptions(screen.getByLabelText("Métrica"), "ONE_RM");
    await user.selectOptions(screen.getByLabelText("Exercício"), BENCH);
    expect(await screen.findByText(/1RM estimado: 102 kg/)).toHaveTextContent(
      "(estimativa)",
    );
    expect(
      screen.getByText("Pela fórmula de Epley, a partir de 85 kg × 6 em 17/11/2026."),
    ).toBeInTheDocument();

    estimate = {
      valueKg: null,
      reason: "INSUFFICIENT_DATA",
      basedOn: null,
      validExecutions: 2,
      requiredExecutions: 3,
      missingExecutions: 1,
    };
    await user.selectOptions(screen.getByLabelText("Período"), "6M");
    expect(
      await screen.findByText(
        "Falta 1 treino com este exercício nas últimas 4 semanas para estimar.",
      ),
    ).toBeInTheDocument();
  });
});
