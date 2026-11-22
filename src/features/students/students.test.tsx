import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { appRoutes } from "@/app/router";
import { StudentsScreen } from "@/features/students";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const invite = (overrides: Record<string, unknown> = {}) => ({
  id: "inv-1",
  code: "MD-7K2QX9",
  status: "PENDING",
  invitedEmail: "patricia@exemplo.com",
  expiresAt: "2026-11-27T12:00:00Z",
  createdAt: "2026-11-20T12:00:00Z",
  ...overrides,
});

const page = (items: unknown[], nextCursor: string | null = null) =>
  jsonResponse({
    data: items,
    page: { limit: 20, nextCursor, hasMore: nextCursor !== null },
  });

const routes = [{ path: "/alunos", element: <StudentsScreen /> }];

/** Convites passam por aqui; a carteira (GET /students) responde vazia nestes testes. */
const invitesApi = vi.fn<typeof fetch>();
const emptyDashboard = {
  cards: {
    activeStudents: { value: 0, variationThisMonth: 0 },
    workoutsToday: { completed: 0, expected: 0 },
    expiringMesocycles: { count: 0, withinDays: 7 },
    averageWeeklyFrequency: { value: 0, unit: "DAYS" },
    unreadMessages: null,
  },
  alerts: [],
  agenda: [],
  recentActivities: [],
};

beforeEach(() => {
  invitesApi.mockReset();
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const path = new URL(String(input)).pathname;
      if (path.endsWith("/students")) return Promise.resolve(page([]));
      if (path.endsWith("/dashboard"))
        return Promise.resolve(jsonResponse({ data: emptyDashboard }));
      return invitesApi(input, init);
    }),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("lista de convites", () => {
  it("mostra o carregamento e depois os convites com status", async () => {
    invitesApi.mockResolvedValue(
      page([
        invite(),
        invite({ id: "inv-2", code: "MD-AAAAAA", status: "USED", invitedEmail: null }),
      ]),
    );
    renderWithProviders(routes, ["/alunos"]);

    expect(
      screen.getByRole("status", { name: "Carregando convites" }),
    ).toBeInTheDocument();
    const table = await screen.findByRole("table");
    expect(within(table).getByText("patricia@exemplo.com")).toBeInTheDocument();
    expect(within(table).getByText("Pendente")).toBeInTheDocument();
    expect(within(table).getByText("Link compartilhado")).toBeInTheDocument();
    expect(within(table).getByText("Aceito")).toBeInTheDocument();
    const [url, init] = invitesApi.mock.calls[0] ?? [];
    expect(String(url)).toBe("http://localhost:3000/v1/invites?limit=20");
    expect((init?.headers as Headers).get("Authorization")).toBe(
      `Bearer ${fakeAccessToken()}`,
    );
  });

  it("estado vazio", async () => {
    invitesApi.mockResolvedValue(page([]));
    renderWithProviders(routes, ["/alunos"]);
    expect(
      await screen.findByRole("heading", { name: "Nenhum convite ainda" }),
    ).toBeInTheDocument();
  });

  it("erro com identificador e tentar de novo", async () => {
    const user = userEvent.setup();
    invitesApi
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            error: { code: "RATE_LIMITED", message: "x", traceId: "t" },
          }),
          {
            status: 429,
            headers: { "X-Request-Id": "req-429" },
          },
        ),
      )
      .mockResolvedValueOnce(page([invite()]));
    renderWithProviders(routes, ["/alunos"]);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("req-429");
    await user.click(within(alert).getByRole("button", { name: "Tentar novamente" }));
    expect(await screen.findByText("patricia@exemplo.com")).toBeInTheDocument();
  });

  it("carrega a próxima página com o cursor opaco", async () => {
    const user = userEvent.setup();
    invitesApi
      .mockResolvedValueOnce(page([invite()], "cursor-abc"))
      .mockResolvedValueOnce(
        page([invite({ id: "inv-9", invitedEmail: "bia@exemplo.com" })]),
      );
    renderWithProviders(routes, ["/alunos"]);

    await user.click(await screen.findByRole("button", { name: "Carregar mais" }));

    expect(await screen.findByText("bia@exemplo.com")).toBeInTheDocument();
    expect(String(invitesApi.mock.calls[1]?.[0])).toContain("cursor=cursor-abc");
    expect(
      screen.queryByRole("button", { name: "Carregar mais" }),
    ).not.toBeInTheDocument();
  });
});

describe("convidar aluno", () => {
  it("cria o convite por e-mail, mostra link e código e atualiza a lista", async () => {
    const user = userEvent.setup();
    invitesApi
      .mockResolvedValueOnce(page([]))
      .mockResolvedValueOnce(
        jsonResponse(
          { data: { ...invite(), url: "https://painel/convite/tok", qrPayload: "x" } },
          201,
        ),
      )
      .mockResolvedValueOnce(page([invite()]));
    renderWithProviders(routes, ["/alunos"]);

    await user.click(await screen.findByRole("button", { name: "Convidar aluno" }));
    const dialog = screen.getByRole("dialog", { name: "Convidar aluno" });
    await user.type(
      within(dialog).getByLabelText("E-mail do aluno"),
      "patricia@exemplo.com",
    );
    await user.click(within(dialog).getByRole("button", { name: "Criar convite" }));

    expect(
      await within(dialog).findByDisplayValue("https://painel/convite/tok"),
    ).toBeInTheDocument();
    expect(within(dialog).getByText("MD-7K2QX9")).toBeInTheDocument();
    const [, init] = invitesApi.mock.calls[1] ?? [];
    expect(JSON.parse(String(init?.body))).toEqual({ email: "patricia@exemplo.com" });
    expect((init?.headers as Headers).get("Idempotency-Key")).toMatch(
      /^[0-9a-f-]{36}$/,
    );
    expect(
      await screen.findByText("patricia@exemplo.com", { selector: "td" }),
    ).toBeInTheDocument();
  });

  it("sem e-mail cria o convite para compartilhar e copia o link", async () => {
    const user = userEvent.setup();
    const writeText = vi.fn(() => Promise.resolve());
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    invitesApi
      .mockResolvedValueOnce(page([]))
      .mockResolvedValueOnce(
        jsonResponse(
          {
            data: {
              ...invite({ invitedEmail: null }),
              url: "https://painel/convite/tok",
              qrPayload: "x",
            },
          },
          201,
        ),
      )
      .mockResolvedValue(page([]));
    renderWithProviders(routes, ["/alunos"]);

    await user.click(await screen.findByRole("button", { name: "Convidar aluno" }));
    await user.click(screen.getByRole("button", { name: "Criar convite" }));
    await user.click(await screen.findByRole("button", { name: "Copiar link" }));

    expect(JSON.parse(String(invitesApi.mock.calls[1]?.[1]?.body))).toEqual({});
    expect(writeText).toHaveBeenCalledWith("https://painel/convite/tok");
    expect(screen.getByText("Link copiado.")).toBeInTheDocument();
  });

  it("mostra o 422 da API no campo de e-mail", async () => {
    const user = userEvent.setup();
    invitesApi.mockResolvedValueOnce(page([])).mockResolvedValueOnce(
      jsonResponse(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "x",
            traceId: "t",
            details: [
              {
                field: "email",
                rule: "email",
                message: "E-mail inválido para convite.",
              },
            ],
          },
        },
        422,
      ),
    );
    renderWithProviders(routes, ["/alunos"]);

    await user.click(await screen.findByRole("button", { name: "Convidar aluno" }));
    await user.type(screen.getByLabelText("E-mail do aluno"), "x@exemplo.com");
    await user.click(screen.getByRole("button", { name: "Criar convite" }));

    expect(
      await screen.findByText("E-mail inválido para convite."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("E-mail do aluno")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("pelo teclado: foco entra no diálogo, Escape fecha e o foco volta ao botão", async () => {
    const user = userEvent.setup();
    invitesApi.mockResolvedValue(page([]));
    renderWithProviders(routes, ["/alunos"]);

    const openButton = await screen.findByRole("button", { name: "Convidar aluno" });
    await user.click(openButton);
    const dialog = screen.getByRole("dialog");
    expect(dialog).toContainElement(document.activeElement as HTMLElement);

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(openButton).toHaveFocus();
  });

  it("abre direto pelo link /alunos?convidar=1 (atalho da barra superior)", async () => {
    invitesApi.mockResolvedValue(page([]));
    renderWithProviders(routes, ["/alunos?convidar=1"]);
    expect(
      await screen.findByRole("dialog", { name: "Convidar aluno" }),
    ).toBeInTheDocument();
  });
});

describe("layout autenticado", () => {
  it("cumprimenta o treinador, mostra o painel vazio e o nome no menu", async () => {
    invitesApi.mockResolvedValue(page([]));
    renderWithProviders(appRoutes, ["/"]);

    expect(
      await screen.findByRole("heading", { name: "Olá, Marina" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "Seu painel ainda está vazio" }),
    ).toBeInTheDocument();
    const nav = screen.getByRole("complementary", { name: "Navegação do treinador" });
    expect(within(nav).getByText("Marina Duarte")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Convidar aluno" })).toHaveAttribute(
      "href",
      "/alunos?convidar=1",
    );
    await waitFor(() =>
      expect(screen.getByRole("link", { name: "Dashboard" })).toHaveAttribute(
        "aria-current",
        "page",
      ),
    );
  });
});
