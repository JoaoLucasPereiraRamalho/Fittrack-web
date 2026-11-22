import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { StudentProfileScreen, StudentsScreen } from "@/features/students";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const ID = "0193c4aa-0000-7000-8000-000000000001";
const summary = {
  id: ID,
  name: "Carlos Eduardo",
  age: 28,
  heightCm: 178,
  goal: "Hipertrofia",
  level: "INTERMEDIATE",
  status: "ACTIVE",
  lastAccessAt: null,
  link: { since: "2026-08-03" },
  latestMeasurement: { weightKg: 78.4, measuredAt: "2026-11-10T08:00:00Z" },
  anamnesisSummary: {
    hasAnamnesis: true,
    painAlerts: ["Ombro direito: leve"],
    updatedAt: null,
  },
  activeMesocycle: null,
  lastSession: null,
};
const page = (data: unknown[]) =>
  jsonResponse({ data, page: { limit: 20, nextCursor: null, hasMore: false } });

let notes: { id: string; content: string; createdAt: string; updatedAt: string }[] = [];

function api(overrides: { summary?: () => Response } = {}) {
  vi.mocked(fetch).mockImplementation((input, init) => {
    const path = new URL(String(input)).pathname.replace("/v1", "");
    if (path === `/students/${ID}`)
      return Promise.resolve(overrides.summary?.() ?? jsonResponse({ data: summary }));
    if (path.endsWith("/anamnesis")) {
      return Promise.resolve(
        jsonResponse({
          data: {
            objective: { goal: "Hipertrofia", desiredFrequencyPerWeek: 5 },
            experience: { level: "INTERMEDIATE", yearsTraining: 3 },
            health: {
              conditions: ["Asma"],
              injuries: [],
              surgeries: [],
              medications: ["Losartana"],
              familyHistory: [],
              restrictions: [],
              currentPains: [],
            },
            lifestyle: {
              routine: null,
              sleepHours: 7,
              waterLitersPerDay: null,
              supplements: [],
            },
            previousTraining: null,
            version: 2,
            updatedAt: "2026-11-01T10:00:00Z",
            updatedBy: { id: "u", name: "Carlos Eduardo", role: "STUDENT" },
            painAlerts: [],
          },
        }),
      );
    }
    if (path.endsWith("/body-measurements")) {
      return Promise.resolve(
        page([
          {
            id: "m1",
            measuredAt: "2026-11-10T08:00:00Z",
            weightKg: 78.4,
            bodyFatPercent: 14.8,
            waistCm: null,
            armCm: null,
            thighCm: null,
          },
        ]),
      );
    }
    if (path.endsWith("/notes") && init?.method === "POST") {
      const content = (JSON.parse(String(init.body)) as { content: string }).content;
      const note = {
        id: `n${notes.length + 1}`,
        content,
        createdAt: "2026-11-21T12:00:00Z",
        updatedAt: "2026-11-21T12:00:00Z",
      };
      notes = [note, ...notes];
      return Promise.resolve(jsonResponse({ data: note }, 201));
    }
    if (path.endsWith("/notes")) return Promise.resolve(page(notes));
    if (path.endsWith("/link") && init?.method === "DELETE") {
      return Promise.resolve(new Response(null, { status: 204 }));
    }
    return Promise.resolve(
      jsonResponse({ error: { code: "NOT_FOUND", message: "x" } }, 404),
    );
  });
}

const calls = (suffix: string) =>
  vi
    .mocked(fetch)
    .mock.calls.filter(([input]) => new URL(String(input)).pathname.endsWith(suffix));

const routes = [
  { path: "/alunos/:alunoId", element: <StudentProfileScreen studentId={ID} /> },
  { path: "/alunos", element: <StudentsScreen /> },
];

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
  notes = [];
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("perfil do aluno", () => {
  it("cabeçalho e visão geral com dores, última medida e aviso de auditoria", async () => {
    api();
    renderWithProviders(routes, [`/alunos/${ID}`]);

    expect(
      await screen.findByRole("heading", { name: "Carlos Eduardo" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "28 anos · Hipertrofia · Intermediário · vinculado desde 03/08/2026",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Ativo")).toBeInTheDocument();
    expect(screen.getByText(/Ombro direito: leve/)).toBeInTheDocument();
    expect(screen.getByText(/78,4 kg/)).toBeInTheDocument();
    expect(screen.getByText(/cada leitura sua fica registrada/)).toBeInTheDocument();
  });

  it("troca de aba sem buscar o cabeçalho de novo; a aba fica na URL", async () => {
    const user = userEvent.setup();
    api();
    const { router } = renderWithProviders(routes, [`/alunos/${ID}`]);
    await screen.findByRole("heading", { name: "Carlos Eduardo" });

    await user.click(screen.getByRole("tab", { name: "Anamnese" }));
    const panel = await screen.findByRole("tabpanel");
    expect(await within(panel).findByText("Losartana")).toBeInTheDocument();
    expect(router.state.location.search).toBe("?aba=anamnese");

    await user.click(screen.getByRole("tab", { name: "Medidas" }));
    expect(await screen.findByRole("cell", { name: "78,4 kg" })).toBeInTheDocument();
    expect(calls(`/students/${ID}`)).toHaveLength(1);
  });

  it("setas do teclado trocam de aba; Treinos oferece nova ficha", async () => {
    const user = userEvent.setup();
    api();
    renderWithProviders(routes, [`/alunos/${ID}?aba=medidas`]);
    await screen.findByRole("heading", { name: "Carlos Eduardo" });

    screen.getByRole("tab", { name: "Medidas" }).focus();
    await user.keyboard("{ArrowRight}");

    expect(screen.getByRole("tab", { name: "Treinos" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "Treinos" })).toHaveFocus();
    expect(screen.getByText("Fichas de treino")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Nova ficha" })).toHaveAttribute(
      "href",
      `/alunos/${ID}/fichas/nova`,
    );
  });

  it("anotações: cria e aparece na lista", async () => {
    const user = userEvent.setup();
    api();
    renderWithProviders(routes, [`/alunos/${ID}?aba=anotacoes`]);

    expect(await screen.findByText("Nenhuma anotação")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Salvar anotação" }));
    expect(screen.getByText("Escreva a anotação antes de salvar.")).toBeInTheDocument();

    await user.type(screen.getByLabelText("Texto"), "Prefere treinar à noite.");
    await user.click(screen.getByRole("button", { name: "Salvar anotação" }));

    expect(await screen.findByText("Prefere treinar à noite.")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByLabelText("Texto")).toHaveValue(""));
  });

  it("aluno de outro treinador mostra não encontrado", async () => {
    api({
      summary: () => jsonResponse({ error: { code: "NOT_FOUND", message: "x" } }, 404),
    });
    renderWithProviders(routes, [`/alunos/${ID}`]);

    expect(await screen.findByText("Aluno não encontrado")).toBeInTheDocument();
  });

  it("encerrar acompanhamento: confirma, chama a API e volta à lista com aviso", async () => {
    const user = userEvent.setup();
    api();
    const { router } = renderWithProviders(routes, [`/alunos/${ID}`]);
    await screen.findByRole("heading", { name: "Carlos Eduardo" });

    await user.click(screen.getByRole("button", { name: "Encerrar acompanhamento" }));
    const dialog = screen.getByRole("dialog", { name: "Encerrar acompanhamento" });
    expect(
      within(dialog).getByText(/O histórico de treinos e suas anotações são mantidos/),
    ).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: "Cancelar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(calls("/link")).toHaveLength(0);

    await user.click(screen.getByRole("button", { name: "Encerrar acompanhamento" }));
    await user.click(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Encerrar acompanhamento",
      }),
    );

    await waitFor(() => expect(router.state.location.pathname).toBe("/alunos"));
    expect(calls("/link")[0]?.[1]?.method).toBe("DELETE");
    expect(
      await screen.findByText(
        "Acompanhamento de Carlos Eduardo encerrado. O histórico fica em “Inativos”.",
      ),
    ).toBeInTheDocument();
  });
});
