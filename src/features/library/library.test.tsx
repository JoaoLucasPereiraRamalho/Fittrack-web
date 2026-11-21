import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { LibraryScreen } from "@/features/library";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const exercise = (
  id: string,
  name: string,
  overrides: Record<string, unknown> = {},
) => ({
  id,
  name,
  muscleGroup: { key: "CHEST", label: "Peito" },
  equipment: { key: "BARBELL", label: "Barra" },
  scope: "BASE",
  thumbnailUrl: null,
  videoUrl: null,
  mediaUrl: null,
  mediaType: null,
  instructions: ["Deite no banco.", "Desça a barra até o peito."],
  badgeKey: null,
  inUse: false,
  ...overrides,
});

const page = (items: unknown[], nextCursor: string | null = null) =>
  jsonResponse({
    data: items,
    page: { limit: 24, nextCursor, hasMore: nextCursor !== null },
  });

/** Responde pelo caminho da URL; a lista usa o `list` atual. */
function api(responses: { list: () => Response; detail?: () => Response }) {
  vi.mocked(fetch).mockImplementation((input) => {
    const url = new URL(String(input));
    if (url.pathname.endsWith("/catalog/muscle-groups")) {
      return Promise.resolve(
        jsonResponse({
          data: [
            { key: "CHEST", label: "Peito" },
            { key: "LEGS", label: "Pernas" },
          ],
        }),
      );
    }
    if (url.pathname.endsWith("/catalog/equipment")) {
      return Promise.resolve(
        jsonResponse({ data: [{ key: "DUMBBELL", label: "Halteres" }] }),
      );
    }
    if (url.pathname.endsWith("/exercises")) return Promise.resolve(responses.list());
    return Promise.resolve(
      responses.detail?.() ?? jsonResponse({ error: { code: "NOT_FOUND" } }, 404),
    );
  });
}

const listCalls = () =>
  vi
    .mocked(fetch)
    .mock.calls.map(([input]) => new URL(String(input)))
    .filter((url) => url.pathname.endsWith("/exercises"));

const routes = [{ path: "/biblioteca", element: <LibraryScreen /> }];

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("biblioteca de exercícios", () => {
  it("mostra os exercícios com grupamento, equipamento e selo de escopo", async () => {
    api({
      list: () =>
        page([
          exercise("e1", "Supino reto"),
          exercise("e2", "Remada no TRX", { scope: "CUSTOM" }),
        ]),
    });
    renderWithProviders(routes, ["/biblioteca"]);

    expect(
      screen.getByRole("status", { name: "Carregando exercícios" }),
    ).toBeInTheDocument();
    const card = await screen.findByRole("button", { name: /Supino reto/ });
    expect(within(card).getByText("Peito · Barra")).toBeInTheDocument();
    expect(within(card).getByText("Base")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Remada no TRX/ })).toHaveTextContent(
      "Meu",
    );
  });

  it("busca depois de parar de digitar e filtra por grupamento e equipamento", async () => {
    const user = userEvent.setup();
    api({ list: () => page([exercise("e1", "Supino reto")]) });
    renderWithProviders(routes, ["/biblioteca"]);
    await screen.findByRole("button", { name: /Supino reto/ });

    await user.type(screen.getByRole("searchbox", { name: "Buscar exercício" }), "sup");
    await waitFor(() =>
      expect(listCalls().at(-1)?.searchParams.get("search")).toBe("sup"),
    );
    expect(listCalls().some((url) => url.searchParams.get("search") === "s")).toBe(
      false,
    );

    await user.click(await screen.findByRole("button", { name: "Pernas" }));
    await waitFor(() =>
      expect(listCalls().at(-1)?.searchParams.get("muscleGroup")).toBe("LEGS"),
    );
    expect(screen.getByRole("button", { name: "Pernas" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Equipamento" }),
      "DUMBBELL",
    );
    await waitFor(() =>
      expect(listCalls().at(-1)?.searchParams.get("equipment")).toBe("DUMBBELL"),
    );
  });

  it("abre o detalhe com instruções, alternativas e selo de badge de força", async () => {
    const user = userEvent.setup();
    api({
      list: () => page([exercise("e1", "Supino reto")]),
      detail: () =>
        jsonResponse({
          data: {
            ...exercise("e1", "Supino reto", {
              badgeKey: "BENCH_PRESS",
              videoUrl: "https://youtu.be/x",
            }),
            alternatives: [
              {
                id: "e2",
                name: "Supino com halteres",
                muscleGroup: { key: "CHEST", label: "Peito" },
                equipment: { key: "DUMBBELL", label: "Halteres" },
                scope: "BASE",
              },
            ],
          },
        }),
    });
    renderWithProviders(routes, ["/biblioteca"]);

    await user.click(await screen.findByRole("button", { name: /Supino reto/ }));

    const panel = await screen.findByRole("article", { name: "Supino reto" });
    expect(within(panel).getByText("Desça a barra até o peito.")).toBeInTheDocument();
    expect(
      within(panel).getByRole("button", { name: "Supino com halteres" }),
    ).toBeInTheDocument();
    expect(within(panel).getByText("Elegível a badge de força")).toBeInTheDocument();
    expect(within(panel).getByRole("link", { name: /Assistir vídeo/ })).toHaveAttribute(
      "href",
      "https://youtu.be/x",
    );
  });

  it("estado vazio com filtro e erro com nova tentativa", async () => {
    const user = userEvent.setup();
    let fail = true;
    api({
      list: () =>
        fail
          ? jsonResponse(
              { error: { code: "INTERNAL_ERROR", message: "x", traceId: "t-1" } },
              500,
            )
          : page([]),
    });
    renderWithProviders(routes, ["/biblioteca?grupo=LEGS"]);

    expect(await screen.findByRole("alert", {}, { timeout: 5000 })).toHaveTextContent(
      "Não foi possível carregar a biblioteca.",
    );
    fail = false;
    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(await screen.findByText("Nenhum exercício encontrado")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Nenhum exercício combina com a busca e os filtros. Tente outros termos.",
      ),
    ).toBeInTheDocument();
  });
});
