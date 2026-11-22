import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useParams } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { BuilderScreen } from "@/features/prescription";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";
import { MESOCYCLE_ID, STUDENT_ID, view } from "./view-fixture";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const NEW_ID = "0193e600-0000-7000-8000-000000000009";
const OTHER_STUDENT = "0193c400-0000-7000-8000-000000000002";

function Builder() {
  const { fichaId } = useParams();
  return <BuilderScreen key={fichaId} mesocycleId={fichaId ?? ""} />;
}
const routes = [{ path: "/fichas/:fichaId", element: <Builder /> }];

const student = (id: string, name: string) => ({
  id,
  name,
  avatarUrl: null,
  goal: null,
  lastAccessAt: null,
  linkEndedAt: null,
  linkStatus: "ACTIVE",
  linkedSince: "2026-10-01T12:00:00Z",
  status: "ACTIVE",
});

const version = (id: string, n: number, status: string, isCurrent: boolean) => ({
  id,
  versionNumber: n,
  name: `Hipertrofia ABC`,
  status,
  isCurrent,
  clonedFromId: null,
  createdAt: "2026-11-21T12:00:00Z",
  activatedAt: null,
  archivedAt: null,
});

let original = view();
const cloneBodies: unknown[] = [];

beforeEach(() => {
  original = view();
  cloneBodies.length = 0;
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      const path = url.pathname;
      if (path.endsWith("/exercises"))
        return Promise.resolve(
          jsonResponse({
            data: [],
            page: { limit: 12, nextCursor: null, hasMore: false },
          }),
        );
      if (path.endsWith("/students"))
        return Promise.resolve(
          jsonResponse({
            data: [
              student(STUDENT_ID, "Ana Lima"),
              student(OTHER_STUDENT, "Bruno Reis"),
            ],
            page: { limit: 100, nextCursor: null, hasMore: false },
          }),
        );
      if (path.endsWith("/clone")) {
        cloneBodies.push(JSON.parse(String(init?.body)));
        return Promise.resolve(
          jsonResponse(
            {
              data: {
                ...view({ id: NEW_ID, clonedFromId: MESOCYCLE_ID, version: 1 }),
                removedItems: [
                  {
                    exerciseId: "e9",
                    exerciseName: "Remada alta",
                    sessionName: "Treino B",
                  },
                ],
              },
            },
            201,
          ),
        );
      }
      if (path.endsWith("/versions"))
        return Promise.resolve(
          jsonResponse({
            data: path.includes(NEW_ID)
              ? [
                  version(MESOCYCLE_ID, 1, "ACTIVE", false),
                  version(NEW_ID, 2, "DRAFT", true),
                ]
              : [version(MESOCYCLE_ID, 1, original.status, true)],
          }),
        );
      if (path.endsWith(NEW_ID))
        return Promise.resolve(
          jsonResponse({
            data: view({ id: NEW_ID, clonedFromId: MESOCYCLE_ID, version: 1 }),
          }),
        );
      return Promise.resolve(jsonResponse({ data: original }));
    }),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("clonar e versionar", () => {
  it("clona para outro aluno e abre o rascunho novo avisando o que ficou de fora", async () => {
    const user = userEvent.setup();
    const { router } = renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    await user.click(await screen.findByRole("button", { name: "Clonar" }));
    const dialog = screen.getByRole("dialog", { name: "Clonar ficha" });
    const target = within(dialog).getByLabelText("Aluno de destino");
    await within(dialog).findByRole("option", { name: "Bruno Reis" });
    await user.selectOptions(target, OTHER_STUDENT);
    await user.click(within(dialog).getByRole("button", { name: "Clonar" }));

    await waitFor(() =>
      expect(router.state.location.pathname).toBe(`/fichas/${NEW_ID}`),
    );
    expect(cloneBodies[0]).toEqual({
      studentId: OTHER_STUDENT,
      name: "Hipertrofia ABC (cópia)",
    });
    expect(
      await screen.findByText(
        /Ficaram de fora porque não estão mais disponíveis: Remada alta \(Treino B\)\./,
      ),
    ).toBeInTheDocument();
  });

  it("ficha ativa é somente leitura e 'Editar (nova versão)' cria o rascunho seguinte", async () => {
    original = view({ status: "ACTIVE" });
    const user = userEvent.setup();
    const { router } = renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);

    expect(
      await screen.findByText(/Esta ficha está ativa e não muda/),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Editar (nova versão)" }));

    await waitFor(() =>
      expect(router.state.location.pathname).toBe(`/fichas/${NEW_ID}`),
    );
    expect(cloneBodies[0]).toEqual({});
    const history = await screen.findByRole("region", {
      name: "Histórico de versões",
    });
    expect(
      within(history).getByRole("link", { name: "v1 · Hipertrofia ABC" }),
    ).toHaveAttribute("href", `/fichas/${MESOCYCLE_ID}`);
    expect(within(history).getByText("v2 · Hipertrofia ABC")).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("sem versões anteriores o histórico não aparece", async () => {
    renderWithProviders(routes, [`/fichas/${MESOCYCLE_ID}`]);
    expect(await screen.findByRole("button", { name: "Clonar" })).toBeInTheDocument();
    expect(
      screen.queryByRole("region", { name: "Histórico de versões" }),
    ).not.toBeInTheDocument();
  });
});
