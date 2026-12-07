import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { Sidebar } from "@/components/layout/Sidebar";
import { VideosScreen } from "@/features/videos";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const LUCAS = { id: "0193a100-0000-7000-8000-000000000001", name: "Lucas Andrade" };
const video = (n: number, extra: Record<string, unknown> = {}) => ({
  id: `0193fa00-0000-7000-8000-00000000000${n}`,
  student: LUCAS,
  exercise: { id: "0193f700-0000-7000-8000-000000000001", name: "Agachamento livre" },
  note: "Senti o joelho na descida",
  status: "PENDING_REVIEW",
  durationSeconds: 42,
  sizeBytes: 48_000_000,
  createdAt: "2026-12-06T12:00:00Z",
  submittedAt: "2026-12-06T12:01:00Z",
  reviewedAt: null,
  feedback: null,
  playbackUrl: null,
  ...extra,
});

type Call = { url: string; method: string; body: unknown };
let calls: Call[];
let list: unknown[];
let failList: boolean;

beforeEach(() => {
  calls = [];
  list = [video(1)];
  failList = false;
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      const method = init?.method ?? "GET";
      const body = init?.body ? (JSON.parse(String(init.body)) as unknown) : null;
      calls.push({ url, method, body });
      const path = new URL(url).pathname.replace(/^\/v1/, "");
      if (path === "/students") {
        return Promise.resolve(
          jsonResponse({
            data: [LUCAS],
            page: { limit: 100, nextCursor: null, hasMore: false },
          }),
        );
      }
      if (path === "/videos") {
        return Promise.resolve(
          failList
            ? jsonResponse({ error: { code: "FORBIDDEN", message: "x" } }, 403)
            : jsonResponse({
                data: list,
                page: { limit: 20, nextCursor: null, hasMore: false },
              }),
        );
      }
      if (path.endsWith("/review")) {
        const feedback = (body as { feedback?: string }).feedback ?? null;
        return Promise.resolve(
          jsonResponse({
            data: video(1, {
              status: "REVIEWED",
              feedback,
              reviewedAt: "2026-12-06T18:00:00Z",
              playbackUrl: "https://armazenamento.teste/v1.mp4",
            }),
          }),
        );
      }
      if (path.startsWith("/videos/")) {
        return Promise.resolve(
          jsonResponse({
            data: video(1, { playbackUrl: "https://armazenamento.teste/v1.mp4" }),
          }),
        );
      }
      return Promise.resolve(
        jsonResponse({ error: { code: "NOT_FOUND", message: "x" } }, 404),
      );
    }),
  );
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  endSession();
  vi.unstubAllGlobals();
});

const render = (url = "/videos") =>
  renderWithProviders([{ path: "/videos", element: <VideosScreen /> }], [url]);

describe("aba Vídeos", () => {
  it("lista os pendentes, abre o vídeo e revisa com comentário", async () => {
    const user = userEvent.setup();
    const { router } = render();

    const item = await screen.findByRole("button", {
      name: /Lucas Andrade.*Agachamento livre/,
    });
    expect(calls.find((call) => call.url.includes("/videos?"))?.url).toContain(
      "status=PENDING_REVIEW",
    );
    await user.click(item);

    expect(router.state.location.search).toContain("video=0193fa00");
    const player = await screen.findByLabelText(
      "Vídeo de Lucas Andrade: Agachamento livre",
    );
    expect(player).toHaveAttribute("src", "https://armazenamento.teste/v1.mp4");
    expect(screen.getByText("Senti o joelho na descida")).toBeInTheDocument();

    await user.type(
      screen.getByLabelText("Comentário para o aluno (opcional)"),
      "Desça mais o quadril.",
    );
    await user.click(screen.getByRole("button", { name: "Marcar como revisado" }));

    expect(
      await screen.findByText("Revisão salva. O aluno foi avisado."),
    ).toBeInTheDocument();
    const review = calls.find((call) => call.url.endsWith("/review"));
    expect(review?.body).toEqual({ feedback: "Desça mais o quadril." });
    expect(
      screen.getByRole("button", { name: "Atualizar comentário" }),
    ).toBeInTheDocument();
  });

  it("filtros de situação, aluno e mês vão para a URL e para a consulta", async () => {
    const user = userEvent.setup();
    const { router } = render();
    await screen.findByRole("button", { name: /Lucas Andrade/ });

    await user.click(screen.getByRole("button", { name: "Todos" }));
    await user.selectOptions(screen.getByLabelText("Aluno"), LUCAS.id);

    await waitFor(() =>
      expect(router.state.location.search).toBe(`?status=todos&aluno=${LUCAS.id}`),
    );
    const last = calls.filter((call) => call.url.includes("/videos?")).at(-1)!.url;
    expect(last).toContain(`studentId=${LUCAS.id}`);
    expect(last).not.toContain("status=");
  });

  it("vazio e erro", async () => {
    list = [];
    render();
    expect(await screen.findByText("Nada para revisar")).toBeInTheDocument();

    failList = true;
    render("/videos?status=revisados");
    expect(
      await screen.findByText("Não conseguimos carregar os vídeos."),
    ).toBeInTheDocument();
  });

  it("menu mostra quantos vídeos aguardam revisão", () => {
    renderWithProviders([
      {
        path: "/",
        element: (
          <Sidebar badges={{ "/videos": 3 }} isOpen onNavigate={() => undefined} />
        ),
      },
    ]);

    expect(
      screen.getByRole("link", { name: "Vídeos, 3 pendentes" }),
    ).toBeInTheDocument();
  });
});
