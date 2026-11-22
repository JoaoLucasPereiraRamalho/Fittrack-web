import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { BuilderScreen, StudentWorkoutsTab } from "@/features/prescription";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";
import { MESOCYCLE_ID, STUDENT_ID, view } from "./view-fixture";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const summary = (id: string, name: string, status: "DRAFT" | "ACTIVE" | "ARCHIVED") => {
  const full = view({ id, name, status });
  const rest = Object.fromEntries(
    Object.entries(full).filter(([key]) => key !== "sessions"),
  );
  return {
    ...rest,
    sessionCount: 3,
    itemCount: 12,
    activatedAt: status === "DRAFT" ? null : "2026-10-01T12:00:00Z",
    archivedAt: status === "ARCHIVED" ? "2026-11-01T12:00:00Z" : null,
  };
};

const routes = [
  { path: "/fichas/:fichaId", element: <BuilderScreen mesocycleId={MESOCYCLE_ID} /> },
  { path: "/alunos/:alunoId", element: <StudentWorkoutsTab studentId={STUDENT_ID} /> },
];

let list = [
  summary("old", "Força 4 semanas", "ACTIVE"),
  summary(MESOCYCLE_ID, "Hipertrofia ABC", "DRAFT"),
];

beforeEach(() => {
  list = [
    summary("old", "Força 4 semanas", "ACTIVE"),
    summary(MESOCYCLE_ID, "Hipertrofia ABC", "DRAFT"),
  ];
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      if (url.pathname.endsWith("/versions"))
        return Promise.resolve(jsonResponse({ data: [] }));
      if (url.pathname.endsWith("/exercises")) {
        return Promise.resolve(
          jsonResponse({
            data: [],
            page: { limit: 12, nextCursor: null, hasMore: false },
          }),
        );
      }
      if (url.pathname.endsWith("/activate")) {
        list = [
          summary("old", "Força 4 semanas", "ARCHIVED"),
          summary(MESOCYCLE_ID, "Hipertrofia ABC", "ACTIVE"),
        ];
        return Promise.resolve(jsonResponse({ data: view({ status: "ACTIVE" }) }));
      }
      if (url.pathname.endsWith("/mesocycles") && init?.method !== "POST") {
        return Promise.resolve(jsonResponse({ data: list }));
      }
      return Promise.resolve(jsonResponse({ data: view() }));
    }),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("ativar treino", () => {
  it("o diálogo mostra o que será arquivado e o início; ativar volta à aba Treinos com aviso", async () => {
    const user = userEvent.setup();
    const { router } = renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    await user.click(await screen.findByRole("button", { name: "Ativar treino" }));
    const dialog = screen.getByRole("dialog", { name: "Ativar treino" });
    expect(within(dialog).getByText("Início: 23/11/2026.")).toBeInTheDocument();
    expect(
      await within(dialog).findByText(
        "O treino atual (Força 4 semanas) será arquivado; o histórico dele continua.",
      ),
    ).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: "Ativar treino" }));

    await waitFor(() =>
      expect(router.state.location.pathname).toBe(`/alunos/${STUDENT_ID}`),
    );
    expect(
      await screen.findByText(
        "Hipertrofia ABC está ativo. O aluno já pode ver no app.",
      ),
    ).toBeInTheDocument();
    const archived = screen.getByRole("region", { name: "Arquivados" });
    expect(
      within(archived).getByRole("link", { name: "Força 4 semanas" }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("region", { name: "Treino ativo" })).getByText(
        "Hipertrofia ABC",
      ),
    ).toBeInTheDocument();
  });

  it("problemas de validação impedem ativar e são explicados", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);
    await user.click(await screen.findByRole("button", { name: "Sessão" }));

    expect(screen.getByRole("button", { name: "Ativar treino" })).toBeDisabled();
    expect(
      screen.getByText("Resolva os itens da validação para ativar."),
    ).toBeInTheDocument();
  });

  it("aba Treinos agrupa ativo, rascunhos e arquivados", async () => {
    list = [
      summary("a", "Atual", "ACTIVE"),
      summary("d", "Próxima", "DRAFT"),
      summary("x", "Antiga", "ARCHIVED"),
    ];
    renderWithProviders(routes, [`/alunos/${STUDENT_ID}`]);

    expect(
      await screen.findByRole("heading", { name: "Treino ativo" }),
    ).toBeInTheDocument();
    expect(
      within(screen.getByRole("region", { name: "Rascunhos" })).getByRole("link", {
        name: "Editar",
      }),
    ).toHaveAttribute("href", "/fichas/d");
    expect(
      screen.getAllByText(/3 sessões · 12 exercícios/, { selector: "p" }),
    ).toHaveLength(3);
  });
});
