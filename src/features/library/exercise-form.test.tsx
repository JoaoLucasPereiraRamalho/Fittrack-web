import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { endSession, startSession } from "@/api/session";
import { ExerciseFormScreen } from "@/features/library";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

/** PUT na URL assinada: avisa 50% e 100% de progresso e responde 200 (ou `status`). */
class FakeUpload {
  static sent: { url: string; headers: Record<string, string>; body: unknown }[] = [];
  static status = 200;
  upload: { onprogress: ((event: ProgressEvent) => void) | null } = {
    onprogress: null,
  };
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onabort: (() => void) | null = null;
  status = 0;
  private url = "";
  private headers: Record<string, string> = {};
  open(_method: string, url: string) {
    this.url = url;
  }
  setRequestHeader(name: string, value: string) {
    this.headers[name] = value;
  }
  abort() {
    this.onabort?.();
  }
  send(body: unknown) {
    FakeUpload.sent.push({ url: this.url, headers: this.headers, body });
    queueMicrotask(() => {
      for (const loaded of [50, 100]) {
        this.upload.onprogress?.({
          lengthComputable: true,
          loaded,
          total: 100,
        } as ProgressEvent);
      }
      this.status = FakeUpload.status;
      this.onload?.();
    });
  }
}

const catalogs = (url: URL) =>
  url.pathname.endsWith("/catalog/muscle-groups")
    ? jsonResponse({ data: [{ key: "BACK", label: "Costas" }] })
    : url.pathname.endsWith("/catalog/equipment")
      ? jsonResponse({ data: [{ key: "MACHINE", label: "Máquina" }] })
      : null;

const created = {
  id: "ex-1",
  name: "Remada no TRX",
  muscleGroup: { key: "BACK", label: "Costas" },
  equipment: { key: "MACHINE", label: "Máquina" },
  scope: "CUSTOM",
  thumbnailUrl: null,
  videoUrl: null,
  mediaUrl: null,
  mediaType: null,
  instructions: [],
  badgeKey: null,
  inUse: false,
};

function api(handle: (url: URL, init?: RequestInit) => Response | undefined) {
  vi.mocked(fetch).mockImplementation((input, init) => {
    const url = new URL(String(input));
    return Promise.resolve(
      catalogs(url) ??
        handle(url, init) ??
        jsonResponse({
          data: [],
          page: { limit: 24, nextCursor: null, hasMore: false },
        }),
    );
  });
}

const calls = (path: string) =>
  vi
    .mocked(fetch)
    .mock.calls.filter(([input]) => new URL(String(input)).pathname.endsWith(path));

const routes = [
  { path: "/biblioteca/novo", element: <ExerciseFormScreen /> },
  { path: "/biblioteca", element: <p>Biblioteca</p> },
];

async function fillRequired(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Nome do exercício"), "Remada no TRX");
  await user.selectOptions(
    await screen.findByLabelText("Grupamento principal"),
    "BACK",
  );
  await user.selectOptions(screen.getByLabelText("Equipamento"), "MACHINE");
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
  vi.stubGlobal("XMLHttpRequest", FakeUpload);
  FakeUpload.sent = [];
  FakeUpload.status = 200;
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  vi.unstubAllGlobals();
  endSession();
});

describe("formulário de exercício", () => {
  it("valida antes de enviar: nome, grupamento e equipamento", async () => {
    const user = userEvent.setup();
    api(() => undefined);
    renderWithProviders(routes, ["/biblioteca/novo"]);

    await user.click(screen.getByRole("button", { name: "Salvar exercício" }));

    expect(
      await screen.findByText("Dê um nome com pelo menos 2 letras."),
    ).toBeInTheDocument();
    expect(screen.getByText("Escolha o grupamento.")).toBeInTheDocument();
    expect(screen.getByLabelText("Nome do exercício")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    expect(
      calls("/exercises").filter(([, init]) => init?.method === "POST"),
    ).toHaveLength(0);
  });

  it("recusa no cliente arquivo de tipo não aceito ou acima de 10 MB", async () => {
    const user = userEvent.setup({ applyAccept: false });
    api(() => undefined);
    renderWithProviders(routes, ["/biblioteca/novo"]);
    const input = screen.getByLabelText(/Arraste um vídeo ou imagem/);

    await user.upload(input, new File(["gif"], "anim.gif", { type: "image/gif" }));
    expect(
      await screen.findByText("Use um vídeo MP4 ou uma imagem JPG ou PNG."),
    ).toBeInTheDocument();

    const big = new File(["x"], "grande.mp4", { type: "video/mp4" });
    Object.defineProperty(big, "size", { value: 11 * 1024 * 1024 });
    await user.upload(input, big);
    expect(await screen.findByText("O arquivo passa de 10 MB.")).toBeInTheDocument();
    expect(calls("/files/uploads")).toHaveLength(0);
  });

  it("envia o vídeo pela URL assinada com progresso, confirma e cria o exercício com a mídia", async () => {
    const user = userEvent.setup();
    api((url, init) => {
      if (url.pathname.endsWith("/files/uploads")) {
        return jsonResponse(
          {
            data: {
              fileId: "f1",
              uploadUrl: "https://armazenamento.teste/f1?assinatura",
              headers: { "Content-Type": "video/mp4" },
              expiresAt: "2026-11-21T12:15:00Z",
            },
          },
          201,
        );
      }
      if (url.pathname.endsWith("/files/f1/complete")) {
        return jsonResponse({ data: { id: "f1", status: "READY" } });
      }
      if (url.pathname.endsWith("/exercises") && init?.method === "POST") {
        return jsonResponse({ data: created }, 201);
      }
      return undefined;
    });
    const { router } = renderWithProviders(routes, ["/biblioteca/novo"]);

    await user.upload(
      screen.getByLabelText(/Arraste um vídeo ou imagem/),
      new File(["video"], "remada-trx.mp4", { type: "video/mp4" }),
    );
    expect(await screen.findByText("Enviado")).toBeInTheDocument();
    expect(FakeUpload.sent[0]).toMatchObject({
      url: "https://armazenamento.teste/f1?assinatura",
      headers: { "Content-Type": "video/mp4" },
    });
    const uploadBody = calls("/files/uploads")[0]?.[1]?.body;
    expect(JSON.parse(String(uploadBody))).toEqual({
      purpose: "EXERCISE_MEDIA",
      fileName: "remada-trx.mp4",
      contentType: "video/mp4",
      sizeBytes: 5,
    });

    await fillRequired(user);
    await user.type(
      screen.getByLabelText("Instruções"),
      "Segure as alças.{enter}Puxe o peito.",
    );
    await user.click(screen.getByRole("button", { name: "Salvar exercício" }));

    await waitFor(() => expect(router.state.location.pathname).toBe("/biblioteca"));
    expect(router.state.location.search).toBe("?exercicio=ex-1");
    const [, init] =
      calls("/exercises").find(([, request]) => request?.method === "POST") ?? [];
    expect(JSON.parse(String(init?.body))).toEqual({
      name: "Remada no TRX",
      muscleGroupKey: "BACK",
      equipmentKey: "MACHINE",
      instructions: ["Segure as alças.", "Puxe o peito."],
      videoUrl: null,
      mediaFileId: "f1",
    });
    expect((init?.headers as Headers).get("Idempotency-Key")).toMatch(
      /^[0-9a-f-]{36}$/,
    );
  });

  it("mostra nome repetido (409) e erro por campo (422)", async () => {
    const user = userEvent.setup();
    let status = 409;
    api((url, init) => {
      if (url.pathname.endsWith("/exercises") && init?.method === "POST") {
        return status === 409
          ? jsonResponse(
              { error: { code: "EXERCISE_NAME_TAKEN", message: "x", traceId: "t" } },
              409,
            )
          : jsonResponse(
              {
                error: {
                  code: "VALIDATION_ERROR",
                  message: "x",
                  traceId: "t",
                  details: [
                    {
                      field: "equipmentKey",
                      rule: "catalog",
                      message: "Equipamento inexistente.",
                    },
                  ],
                },
              },
              422,
            );
      }
      return undefined;
    });
    renderWithProviders(routes, ["/biblioteca/novo"]);
    await fillRequired(user);

    await user.click(screen.getByRole("button", { name: "Salvar exercício" }));
    expect(
      await screen.findByText("Você já tem um exercício com este nome."),
    ).toBeInTheDocument();

    status = 422;
    await user.click(screen.getByRole("button", { name: "Salvar exercício" }));
    expect(await screen.findByText("Equipamento inexistente.")).toBeInTheDocument();
    expect(screen.getByLabelText("Equipamento")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("busca e adiciona alternativas; elas são gravadas depois de criar o exercício", async () => {
    const user = userEvent.setup();
    api((url, init) => {
      if (url.pathname.endsWith("/exercises") && init?.method === "POST") {
        return jsonResponse({ data: created }, 201);
      }
      if (
        url.pathname.endsWith("/exercises") &&
        url.searchParams.get("search") === "remada"
      ) {
        return jsonResponse({
          data: [{ ...created, id: "alt-1", name: "Remada baixa", scope: "BASE" }],
          page: { limit: 24, nextCursor: null, hasMore: false },
        });
      }
      if (url.pathname.endsWith("/exercises/ex-1/alternatives")) {
        return jsonResponse({ data: [] });
      }
      return undefined;
    });
    renderWithProviders(routes, ["/biblioteca/novo"]);
    await fillRequired(user);

    await user.type(screen.getByLabelText("Buscar alternativa"), "remada");
    await user.click(await screen.findByRole("button", { name: /Remada baixa/ }));
    expect(
      screen.getByRole("button", { name: "Remover Remada baixa" }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Salvar exercício" }));

    await waitFor(() => expect(calls("/exercises/ex-1/alternatives")).toHaveLength(1));
    const [, init] = calls("/exercises/ex-1/alternatives")[0] ?? [];
    expect(init?.method).toBe("PUT");
    expect(JSON.parse(String(init?.body))).toEqual({ exerciseIds: ["alt-1"] });
  });
});
