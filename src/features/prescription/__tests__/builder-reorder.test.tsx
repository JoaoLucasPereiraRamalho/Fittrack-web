import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { BuilderScreen } from "@/features/prescription";
import { builderReducer, fromView, move } from "@/features/prescription/builder/state";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";
import { exerciseCard, MESOCYCLE_ID, view } from "./view-fixture";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const item = (n: number, name: string) => ({
  prescribedItemId: `i${n}`,
  order: n,
  exerciseId: `e${n}`,
  exercise: exerciseCard(`e${n}`, name),
  sets: 3,
  repsMin: 10,
  repsMax: 12,
  restSeconds: 60,
  cadence: null,
  note: null,
  group: null,
});

const threeItems = () =>
  view({
    sessions: [
      {
        prescribedSessionId: "s1",
        name: "Treino A",
        subtitle: null,
        order: 1,
        estimatedMinutes: 10,
        items: [item(1, "Supino reto"), item(2, "Crucifixo"), item(3, "Tríceps corda")],
      },
      {
        prescribedSessionId: "s2",
        name: "Treino B",
        subtitle: null,
        order: 2,
        estimatedMinutes: 0,
        items: [],
      },
    ],
  });

const routes = [
  { path: "/fichas/:fichaId", element: <BuilderScreen mesocycleId={MESOCYCLE_ID} /> },
];
const names = () =>
  within(screen.getByRole("list", { name: "Exercícios de Treino A" }))
    .getAllByRole("listitem")
    .map((row) => row.querySelector("p")?.textContent);

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) =>
      Promise.resolve(
        /\/(exercises|versions)$/.test(new URL(String(input)).pathname)
          ? jsonResponse({
              data: [],
              page: { limit: 12, nextCursor: null, hasMore: false },
            })
          : jsonResponse({
              data: init?.method === "PUT" ? threeItems() : threeItems(),
            }),
      ),
    ),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("construtor: reordenar", () => {
  it("só com teclado: Enter no botão move o exercício e anuncia a posição", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);
    await screen.findByRole("list", { name: "Exercícios de Treino A" });

    screen.getByRole("button", { name: "Mover Tríceps corda para cima" }).focus();
    await user.keyboard("{Enter}");

    expect(names()).toEqual(["Supino reto", "Tríceps corda", "Crucifixo"]);
    expect(
      screen.getByText("Tríceps corda movido para a posição 2 de 3."),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Mover Supino reto para cima" }),
    ).toBeDisabled();
  });

  it("com mouse: o botão desce o exercício e o PUT sai na nova ordem", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);
    await user.click(
      await screen.findByRole("button", { name: "Mover Supino reto para baixo" }),
    );
    await user.click(screen.getByRole("button", { name: "Salvar agora" }));

    await waitFor(() =>
      expect(
        vi.mocked(fetch).mock.calls.some(([, init]) => init?.method === "PUT"),
      ).toBe(true),
    );
    const put = vi.mocked(fetch).mock.calls.find(([, init]) => init?.method === "PUT");
    const body = JSON.parse(String(put?.[1]?.body)) as {
      sessions: { items: { exerciseId: string; order: number }[] }[];
    };
    expect(body.sessions[0]?.items.map((i) => [i.exerciseId, i.order])).toEqual([
      ["e2", 1],
      ["e1", 2],
      ["e3", 3],
    ]);
  });

  it("cada exercício tem alça de arrastar com instruções de teclado", async () => {
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);
    const handle = await screen.findByRole("button", { name: "Arrastar Supino reto" });

    expect(handle).toHaveAttribute("aria-roledescription", "sortable");
    const instructions = document.getElementById(
      handle.getAttribute("aria-describedby") ?? "",
    );
    expect(instructions?.textContent).toContain("aperte Espaço");
  });

  it("move a sessão para a direita e anuncia", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);
    await user.click(
      await screen.findByRole("button", { name: "Mover Treino A para a direita" }),
    );

    expect(screen.getAllByRole("tab").map((tab) => tab.textContent)).toEqual([
      "Treino B",
      "Treino A",
    ]);
    expect(
      screen.getByText("Treino A movida para a posição 2 de 2."),
    ).toBeInTheDocument();
  });
});

describe("mover no estado", () => {
  it("move dentro dos limites e ignora índices fora da lista", () => {
    expect(move(["a", "b", "c"], 0, 2)).toEqual(["b", "c", "a"]);
    expect(move(["a", "b"], 0, 5)).toEqual(["a", "b"]);
  });

  it("tirar um exercício do meio de um bloco desfaz o bloco", () => {
    let state = fromView(threeItems());
    const session = state.sessions[0]!;
    state = builderReducer(state, {
      type: "groupWithNext",
      sessionKey: session.key,
      itemKey: session.items[0]!.key,
      groupType: "BISET",
    });
    state = builderReducer(state, {
      type: "moveItem",
      sessionKey: session.key,
      from: 2,
      to: 1,
    });

    expect(state.sessions[0]!.items.map((i) => i.group)).toEqual([null, null, null]);
  });
});
