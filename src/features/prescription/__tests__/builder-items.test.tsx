import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { BuilderScreen } from "@/features/prescription";
import {
  builderReducer,
  fromView,
  type BuilderState,
} from "@/features/prescription/builder/state";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";
import { exerciseCard, MESOCYCLE_ID, view } from "./view-fixture";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const NAMES = [
  "Supino inclinado",
  "Crucifixo",
  "Crossover",
  "Tríceps corda",
  "Tríceps testa",
];
const library = NAMES.map((name, i) => ({
  ...exerciseCard(`x${i + 1}`, name),
  scope: "BASE",
  videoUrl: null,
  mediaUrl: null,
  mediaType: null,
  instructions: [],
  badgeKey: null,
  inUse: false,
}));

const routes = [
  { path: "/fichas/:fichaId", element: <BuilderScreen mesocycleId={MESOCYCLE_ID} /> },
];
const putBodies = () =>
  vi
    .mocked(fetch)
    .mock.calls.filter(([, init]) => init?.method === "PUT")
    .map(
      ([, init]) =>
        JSON.parse(String(init?.body)) as {
          sessions: { items: Record<string, unknown>[] }[];
        },
    );

function api(onPut?: () => Response) {
  vi.mocked(fetch).mockImplementation((input, init) => {
    const url = new URL(String(input));
    if (url.pathname.endsWith("/versions"))
      return Promise.resolve(jsonResponse({ data: [] }));
    if (url.pathname.endsWith("/exercises")) {
      return Promise.resolve(
        jsonResponse({
          data: library,
          page: { limit: 12, nextCursor: null, hasMore: false },
        }),
      );
    }
    if (init?.method === "PUT")
      return Promise.resolve(onPut?.() ?? jsonResponse({ data: view({ version: 4 }) }));
    return Promise.resolve(jsonResponse({ data: view() }));
  });
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("construtor: exercícios e parâmetros", () => {
  it("monta uma ficha de 6 exercícios, edita parâmetros e agrupa um bi-set", async () => {
    const user = userEvent.setup();
    api();
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    for (const name of NAMES) {
      await user.click(
        await screen.findByRole("button", { name: `Adicionar ${name}` }),
      );
    }
    const list = screen.getByRole("list", { name: "Exercícios de Treino A" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(6);

    const sets = within(list).getAllByLabelText("Séries");
    await user.clear(sets[5]!);
    await user.type(sets[5]!, "5");
    await user.type(within(list).getAllByLabelText("Cadência")[5]!, "30x0");
    await user.selectOptions(
      within(list).getAllByLabelText("Agrupar com o próximo")[3]!,
      "BISET",
    );

    await user.click(screen.getByRole("button", { name: "Salvar agora" }));
    await waitFor(() => expect(putBodies()).toHaveLength(1));

    const items = putBodies()[0]!.sessions[0]!.items;
    expect(items.map((item) => item.order)).toEqual([1, 2, 3, 4, 5, 6]);
    expect(items[5]).toMatchObject({
      exerciseId: "x5",
      sets: 5,
      cadence: "30X0",
      repsMin: 10,
      repsMax: 12,
    });
    expect([items[3]?.group, items[4]?.group]).toEqual([
      { key: expect.any(String) as string, type: "BISET" },
      { key: expect.any(String) as string, type: "BISET" },
    ]);
    expect(items[2]?.group).toBeNull();
  });

  it("valida no campo antes de salvar (repetições) e não chama a API", async () => {
    const user = userEvent.setup();
    api();
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    const min = await screen.findByLabelText("Rep. mín.");
    await user.clear(min);
    await user.type(min, "15");

    // No campo e no painel de validação.
    expect(
      screen.getAllByText("O máximo não pode ser menor que o mínimo."),
    ).toHaveLength(2);
    expect(screen.getByLabelText("Rep. máx.")).toHaveAttribute("aria-invalid", "true");
    await user.click(screen.getByRole("button", { name: "Salvar agora" }));
    expect(
      screen.getByText("Corrija os campos destacados antes de salvar."),
    ).toBeInTheDocument();
    expect(putBodies()).toHaveLength(0);
  });

  it("422 da API no exercício aparece na linha dele", async () => {
    const user = userEvent.setup();
    api(() =>
      jsonResponse(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "x",
            traceId: "t",
            details: [
              {
                field: "sessions[0].items[0].exerciseId",
                rule: "exercise",
                message: "Exercício não encontrado na sua biblioteca.",
              },
            ],
          },
        },
        422,
      ),
    );
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    await user.click(await screen.findByRole("button", { name: "Salvar agora" }));

    expect(
      await screen.findByText("Exercício não encontrado na sua biblioteca."),
    ).toBeInTheDocument();
  });
});

describe("blocos no estado", () => {
  const withItems = (count: number): BuilderState => {
    let state = fromView(view());
    const sessionKey = state.sessions[0]!.key;
    for (let i = 0; i < count; i++) {
      state = builderReducer(state, {
        type: "addItem",
        sessionKey,
        exercise: { id: `x${i}`, name: `E${i}`, muscleGroup: "Peito" },
      });
    }
    return state;
  };

  it("remover um item de um bi-set desfaz o bloco que ficou com um só", () => {
    let state = withItems(2);
    const session = state.sessions[0]!;
    state = builderReducer(state, {
      type: "groupWithNext",
      sessionKey: session.key,
      itemKey: session.items[1]!.key,
      groupType: "SUPERSET",
    });
    expect(state.sessions[0]!.items.filter((item) => item.group)).toHaveLength(2);

    state = builderReducer(state, {
      type: "removeItem",
      sessionKey: session.key,
      itemKey: session.items[2]!.key,
    });
    expect(state.sessions[0]!.items.every((item) => item.group === null)).toBe(true);
  });

  it("agrupar o terceiro com o quarto estende o bloco do segundo", () => {
    let state = withItems(3);
    const { key, items } = state.sessions[0]!;
    state = builderReducer(state, {
      type: "groupWithNext",
      sessionKey: key,
      itemKey: items[1]!.key,
      groupType: "CIRCUIT",
    });
    state = builderReducer(state, {
      type: "groupWithNext",
      sessionKey: key,
      itemKey: items[2]!.key,
      groupType: "CIRCUIT",
    });

    const groups = state.sessions[0]!.items.map((item) => item.group?.key ?? null);
    expect(groups[0]).toBeNull();
    expect(new Set(groups.slice(1))).toHaveProperty("size", 1);
  });
});
