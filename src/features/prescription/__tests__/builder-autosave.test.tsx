import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { BuilderScreen } from "@/features/prescription";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";
import { MESOCYCLE_ID, view } from "./view-fixture";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const routes = [
  { path: "/fichas/:fichaId", element: <BuilderScreen mesocycleId={MESOCYCLE_ID} /> },
  { path: "/alunos/:alunoId", element: <p>Perfil do aluno</p> },
];

let server = view();
let putResponse: (body: { version: number; name: string }) => Response;

const puts = () =>
  vi
    .mocked(fetch)
    .mock.calls.filter(([, init]) => init?.method === "PUT")
    .map(
      ([, init]) => JSON.parse(String(init?.body)) as { version: number; name: string },
    );

beforeEach(() => {
  server = view();
  putResponse = (body) => {
    server = view({ name: body.name, version: server.version + 1 });
    return jsonResponse({ data: server });
  };
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      if (/\/(exercises|versions)$/.test(new URL(String(input)).pathname)) {
        return Promise.resolve(
          jsonResponse({
            data: [],
            page: { limit: 12, nextCursor: null, hasMore: false },
          }),
        );
      }
      if (init?.method === "PUT") {
        return Promise.resolve(
          putResponse(
            JSON.parse(String(init.body)) as { version: number; name: string },
          ),
        );
      }
      return Promise.resolve(jsonResponse({ data: server }));
    }),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

const WAIT = { timeout: 4000 };

describe("construtor: salvamento automático", () => {
  it("salva sozinho depois da pausa, mostra quando salvou e usa a versão nova no próximo", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);
    const name = await screen.findByLabelText("Nome da ficha");

    await user.type(name, " v2");
    expect(screen.getByText("Alterações não salvas")).toBeInTheDocument();
    expect(puts()).toHaveLength(0);

    await waitFor(() => expect(puts()).toHaveLength(1), WAIT);
    expect(puts()[0]).toMatchObject({ name: "Hipertrofia ABC v2", version: 3 });
    expect(
      await screen.findByText(/Salvo automaticamente às \d{2}:\d{2}/),
    ).toBeInTheDocument();

    await user.type(name, "!");
    await waitFor(() => expect(puts()).toHaveLength(2), WAIT);
    expect(puts()[1]).toMatchObject({ name: "Hipertrofia ABC v2!", version: 4 });
  }, 12_000);

  it("não salva ficha com campo inválido e avisa", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    await user.clear(await screen.findByLabelText("Nome da ficha"));

    expect(
      screen.getByText("Alterações não salvas (corrija os campos)"),
    ).toBeInTheDocument();
    await new Promise((resolve) => setTimeout(resolve, 1800));
    expect(puts()).toHaveLength(0);
  }, 8_000);

  it("conflito de duas abas: para de salvar e oferece recarregar a versão nova", async () => {
    const user = userEvent.setup();
    putResponse = () => {
      server = view({ name: "Editada na outra aba", version: 9 });
      return jsonResponse(
        { error: { code: "VERSION_CONFLICT", message: "x", traceId: "t" } },
        409,
      );
    };
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    await user.type(await screen.findByLabelText("Nome da ficha"), " daqui");
    expect(
      await screen.findByText(/foi alterada em outra aba/, {}, WAIT),
    ).toBeInTheDocument();
    await user.type(screen.getByLabelText("Nome da ficha"), "!");
    await new Promise((resolve) => setTimeout(resolve, 1800));
    expect(puts()).toHaveLength(1);

    await user.click(screen.getByRole("button", { name: "Recarregar a ficha" }));

    await waitFor(() =>
      expect(screen.getByLabelText("Nome da ficha")).toHaveValue(
        "Editada na outra aba",
      ),
    );
    expect(screen.queryByText(/foi alterada em outra aba/)).not.toBeInTheDocument();
    expect(screen.getByText("Tudo salvo")).toBeInTheDocument();
  }, 12_000);

  it("sair com alteração pendente pede confirmação", async () => {
    const user = userEvent.setup();
    const { router } = renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    await user.type(await screen.findByLabelText("Nome da ficha"), "x");
    await user.click(screen.getByRole("link", { name: "Voltar ao aluno" }));

    const dialog = screen.getByRole("alertdialog", { name: "Alterações não salvas" });
    expect(dialog).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Continuar editando" }));
    expect(router.state.location.pathname).toBe(`/fichas/${MESOCYCLE_ID}`);

    await user.click(screen.getByRole("link", { name: "Voltar ao aluno" }));
    await user.click(screen.getByRole("button", { name: "Sair sem salvar" }));
    await waitFor(() => expect(router.state.location.pathname).toMatch(/^\/alunos\//));
  });
});
