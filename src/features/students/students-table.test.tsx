import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { StudentsTable } from "@/features/students/components/StudentsTable";
import { formatRelativeDay } from "@/lib/format-date";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const student = (
  id: string,
  name: string,
  overrides: Record<string, unknown> = {},
) => ({
  id,
  name,
  avatarUrl: null,
  goal: "Hipertrofia",
  status: "ACTIVE",
  lastAccessAt: null,
  linkedSince: "2026-08-03T12:00:00Z",
  linkStatus: "ACTIVE",
  linkEndedAt: null,
  ...overrides,
});

const page = (data: unknown[], nextCursor: string | null = null) =>
  jsonResponse({ data, page: { limit: 20, nextCursor, hasMore: nextCursor !== null } });

const listCalls = () =>
  vi.mocked(fetch).mock.calls.map(([input]) => new URL(String(input)));

const routes = [
  { path: "/alunos", element: <StudentsTable /> },
  { path: "/alunos/:alunoId", element: <p>Perfil aberto</p> },
];

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("tabela de alunos", () => {
  it("lista os alunos com objetivo e status; nome abre o perfil", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch).mockImplementation(() =>
      Promise.resolve(
        page([
          student("s1", "Carlos Eduardo"),
          student("s2", "Ana Souza", { goal: null }),
        ]),
      ),
    );
    const { router } = renderWithProviders(routes, ["/alunos"]);

    expect(
      screen.getByRole("status", { name: "Carregando alunos" }),
    ).toBeInTheDocument();
    const table = await screen.findByRole("table", {
      name: "Alunos com vínculo ativo",
    });
    expect(within(table).getByText("Hipertrofia")).toBeInTheDocument();
    expect(within(table).getAllByText("Ativo")).toHaveLength(2);
    expect(within(table).getAllByText("Nunca entrou")).toHaveLength(2);

    await user.click(within(table).getByRole("link", { name: "Carlos Eduardo" }));
    expect(router.state.location.pathname).toBe("/alunos/s1");
  });

  it("busca depois de parar de digitar, filtra o status e muda a ordem", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch).mockImplementation(() =>
      Promise.resolve(page([student("s1", "Carlos")])),
    );
    renderWithProviders(routes, ["/alunos"]);
    await screen.findByRole("table");

    await user.type(screen.getByRole("searchbox", { name: "Buscar por nome" }), "car");
    await waitFor(() =>
      expect(listCalls().at(-1)?.searchParams.get("search")).toBe("car"),
    );
    expect(listCalls().some((url) => url.searchParams.get("search") === "c")).toBe(
      false,
    );

    await user.click(screen.getByRole("button", { name: "Inativos" }));
    await waitFor(() =>
      expect(listCalls().at(-1)?.searchParams.get("status")).toBe("INACTIVE"),
    );

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Ordenar por" }),
      "acesso",
    );
    await waitFor(() =>
      expect(listCalls().at(-1)?.searchParams.get("sort")).toBe("lastAccessAt"),
    );
  });

  it("carrega a próxima página com o cursor", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch)
      .mockResolvedValueOnce(page([student("s1", "Ana")], "c2"))
      .mockResolvedValueOnce(page([student("s2", "Bruno")]));
    renderWithProviders(routes, ["/alunos"]);

    await user.click(await screen.findByRole("button", { name: "Carregar mais" }));

    expect(await screen.findByRole("link", { name: "Bruno" })).toBeInTheDocument();
    expect(listCalls().at(-1)?.searchParams.get("cursor")).toBe("c2");
    expect(
      screen.queryByRole("button", { name: "Carregar mais" }),
    ).not.toBeInTheDocument();
  });

  it("estado vazio sem filtro e com filtro, e erro com nova tentativa", async () => {
    const user = userEvent.setup();
    let fail = true;
    vi.mocked(fetch).mockImplementation(() =>
      Promise.resolve(
        fail
          ? jsonResponse(
              { error: { code: "RATE_LIMITED", message: "x", traceId: "t" } },
              429,
            )
          : page([]),
      ),
    );
    renderWithProviders(routes, ["/alunos?status=ACTIVE"]);

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Não foi possível carregar seus alunos.",
    );
    fail = false;
    await user.click(screen.getByRole("button", { name: "Tentar novamente" }));
    expect(await screen.findByText("Nenhum aluno encontrado")).toBeInTheDocument();
  });

  it("último acesso em linguagem natural", () => {
    const now = new Date("2026-11-21T15:00:00");
    expect(formatRelativeDay("2026-11-21T08:00:00", now)).toBe("Hoje");
    expect(formatRelativeDay("2026-11-20T08:00:00", now)).toBe("Ontem");
    expect(formatRelativeDay("2026-11-15T08:00:00", now)).toBe("há 6 dias");
  });

  it("vínculo encerrado aparece em inativos, sem abrir o perfil", async () => {
    vi.mocked(fetch).mockImplementation(() =>
      Promise.resolve(
        page([
          student("s9", "Fernanda Rocha", {
            status: "INACTIVE",
            linkStatus: "ENDED",
            linkEndedAt: "2026-11-15T12:00:00Z",
          }),
        ]),
      ),
    );
    renderWithProviders(routes, ["/alunos?status=INACTIVE"]);

    const table = await screen.findByRole("table");
    expect(within(table).getByText("Encerrado")).toBeInTheDocument();
    expect(within(table).getByText(/Vínculo encerrado em/)).toBeInTheDocument();
    expect(within(table).queryByRole("link")).not.toBeInTheDocument();
  });

  it("status do servidor com motivo; filtro Em alerta e ordem por alertas vão na URL e na consulta", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch).mockImplementation(() =>
      Promise.resolve(
        page([
          student("s1", "Carlos Eduardo", {
            status: "ALERT",
            statusReason: "HIGH_RPE",
            lastWorkoutAt: "2026-11-20T20:00:00Z",
          }),
          student("s2", "Ana Souza", {
            status: "INACTIVE",
            statusReason: "NO_WORKOUT_7_DAYS",
          }),
        ]),
      ),
    );
    renderWithProviders(routes, ["/alunos"]);

    const table = await screen.findByRole("table", {
      name: "Alunos com vínculo ativo",
    });
    expect(within(table).getByText("Em alerta")).toHaveTextContent(
      "Em alerta: esforço muito alto recente",
    );
    expect(within(table).getByText("Inativo")).toBeInTheDocument();
    expect(within(table).getByText("Nunca treinou")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Em alerta" }));
    await user.selectOptions(screen.getByLabelText("Ordenar por"), "status");

    const last = listCalls().at(-1);
    expect(last?.searchParams.get("status")).toBe("ALERT");
    expect(last?.searchParams.get("sort")).toBe("status");
  });
});
