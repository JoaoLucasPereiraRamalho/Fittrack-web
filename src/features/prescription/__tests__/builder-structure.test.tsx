import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { BuilderScreen, NewMesocycleScreen } from "@/features/prescription";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";
import { MESOCYCLE_ID, STUDENT_ID, view } from "./view-fixture";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const routes = [
  { path: "/fichas/:fichaId", element: <BuilderScreen mesocycleId={MESOCYCLE_ID} /> },
  {
    path: "/alunos/:alunoId/fichas/nova",
    element: <NewMesocycleScreen studentId={STUDENT_ID} />,
  },
];

const requests = (method: string) =>
  api.mock.calls.filter(([, init]) => init?.method === method);
const bodyOf = (call: unknown[] | undefined) =>
  JSON.parse(String((call?.[1] as RequestInit | undefined)?.body)) as Record<
    string,
    unknown
  >;

/** A busca da biblioteca responde vazia; o resto vai para o mock de cada teste. */
const api = vi.fn<typeof fetch>();

beforeEach(() => {
  api.mockReset();
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) =>
      /\/(exercises|versions|templates)$/.test(new URL(String(input)).pathname)
        ? Promise.resolve(
            jsonResponse({
              data: [],
              page: { limit: 12, nextCursor: null, hasMore: false },
            }),
          )
        : api(input, init),
    ),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("construtor: estrutura", () => {
  it("cria a ficha pelo nome e abre o construtor", async () => {
    const user = userEvent.setup();
    api.mockImplementation((_input, init) =>
      Promise.resolve(
        init?.method === "POST"
          ? jsonResponse({ data: view() }, 201)
          : jsonResponse({ data: view() }),
      ),
    );
    const { router } = renderWithProviders(routes, [
      `/alunos/${STUDENT_ID}/fichas/nova`,
    ]);

    await user.click(
      screen.getByRole("button", { name: "Criar e abrir o construtor" }),
    );
    expect(screen.getByText("Dê um nome à ficha.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Nome da ficha"), "Hipertrofia ABC");
    await user.click(
      screen.getByRole("button", { name: "Criar e abrir o construtor" }),
    );

    await waitFor(() =>
      expect(router.state.location.pathname).toBe(`/fichas/${MESOCYCLE_ID}`),
    );
    expect(bodyOf(requests("POST")[0])).toMatchObject({
      studentId: STUDENT_ID,
      name: "Hipertrofia ABC",
    });
    expect(
      (requests("POST")[0]?.[1]?.headers as Headers).get("Idempotency-Key"),
    ).toBeTruthy();
  });

  it("monta 3 sessões, renomeia e salva o rascunho com a versão lida", async () => {
    const user = userEvent.setup();
    api.mockImplementation((_input, init) =>
      Promise.resolve(
        jsonResponse({ data: init?.method === "PUT" ? view({ version: 4 }) : view() }),
      ),
    );
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    expect(
      await screen.findByRole("heading", { name: "Hipertrofia ABC" }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Sessão" }));
    await user.click(screen.getByRole("button", { name: "Sessão" }));
    expect(screen.getAllByRole("tab")).toHaveLength(3);

    await user.click(screen.getByRole("tab", { name: "Treino C" }));
    await user.type(screen.getByLabelText("Subtítulo"), "Pernas");
    expect(screen.getByRole("tab", { name: "Treino C · Pernas" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("Treino B sem exercícios.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Salvar agora" }));

    await waitFor(() => expect(requests("PUT")).toHaveLength(1));
    const body = bodyOf(requests("PUT")[0]);
    expect(body.version).toBe(3);
    expect(
      (body.sessions as { name: string; subtitle: string | null; order: number }[]).map(
        (s) => [s.name, s.subtitle, s.order],
      ),
    ).toEqual([
      ["Treino A", "Peito e tríceps", 1],
      ["Treino B", null, 2],
      ["Treino C", "Pernas", 3],
    ]);
  });

  it("erro 422 da API aparece no campo", async () => {
    const user = userEvent.setup();
    api.mockImplementation((_input, init) =>
      Promise.resolve(
        init?.method === "PUT"
          ? jsonResponse(
              {
                error: {
                  code: "VALIDATION_ERROR",
                  message: "x",
                  traceId: "t",
                  details: [
                    {
                      field: "sessions[0].name",
                      rule: "max",
                      message: "Nome longo demais.",
                    },
                  ],
                },
              },
              422,
            )
          : jsonResponse({ data: view() }),
      ),
    );
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    await user.click(await screen.findByRole("button", { name: "Salvar agora" }));

    expect(await screen.findByText("Nome longo demais.")).toBeInTheDocument();
    expect(screen.getByText("Revise os campos destacados.")).toBeInTheDocument();
  });

  it("ficha ativa é somente leitura", async () => {
    api.mockResolvedValue(jsonResponse({ data: view({ status: "ACTIVE" }) }));
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    expect(await screen.findByText(/está ativa e não muda/)).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Salvar agora" }),
    ).not.toBeInTheDocument();
    expect(screen.getByLabelText("Nome da ficha")).toBeDisabled();
  });
});
