import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { endSession, getSessionState, startSession } from "@/api/session";
import { AccountDeletionSection, DataExportSection } from "@/features/settings";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

const pending = {
  id: "0193f000-0000-7000-8000-000000000001",
  status: "PENDING",
  requestedAt: "2026-11-23T12:00:00Z",
  completedAt: null,
  expiresAt: null,
  downloadUrl: null,
  sizeBytes: null,
};

const route = (element: React.ReactNode) =>
  renderWithProviders(
    [
      { path: "/", element },
      { path: "/login", element: <h1>Entrar</h1> },
    ],
    ["/"],
  );

beforeEach(() => {
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  endSession();
});

describe("exportar meus dados", () => {
  it("pede com a senha e mostra que está preparando", async () => {
    const user = userEvent.setup();
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (_input, init) =>
        init?.method === "POST"
          ? jsonResponse({ data: pending }, 202)
          : jsonResponse({ data: null }),
      );
    route(<DataExportSection />);

    await user.type(await screen.findByLabelText("Senha atual"), "Senha1234");
    await user.click(screen.getByRole("button", { name: "Pedir exportação" }));

    expect(await screen.findByText(/Preparando o arquivo/)).toBeInTheDocument();
    const post = fetch.mock.calls.find(([, init]) => init?.method === "POST");
    expect(JSON.parse(String(post?.[1]?.body))).toEqual({ password: "Senha1234" });
  });

  it("pronto mostra o link de download e até quando vale", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      jsonResponse({
        data: {
          ...pending,
          status: "READY",
          completedAt: "2026-11-23T12:01:00Z",
          expiresAt: "2026-11-30T12:00:00Z",
          downloadUrl: "https://armazenamento.teste/exports/a.json?assinatura",
          sizeBytes: 2048,
        },
      }),
    );
    route(<DataExportSection />);
    expect(
      await screen.findByRole("link", { name: "Baixar meus dados" }),
    ).toHaveAttribute("href", "https://armazenamento.teste/exports/a.json?assinatura");
    expect(screen.getByText(/disponível até 30\/11\/2026/)).toBeInTheDocument();
  });

  it("senha errada aparece no campo; pedido cedo demais diz quanto falta", async () => {
    const user = userEvent.setup();
    let attempt = 0;
    vi.spyOn(globalThis, "fetch").mockImplementation(async (_input, init) => {
      if (init?.method !== "POST") return jsonResponse({ data: null });
      attempt += 1;
      return attempt === 1
        ? jsonResponse(
            {
              error: {
                code: "VALIDATION_ERROR",
                message: "x",
                details: [{ field: "password", message: "Senha incorreta." }],
              },
            },
            422,
          )
        : jsonResponse(
            {
              error: {
                code: "DATA_EXPORT_TOO_SOON",
                message: "x",
                details: [{ retryAfterSeconds: 18 * 3600 }],
              },
            },
            429,
          );
    });
    route(<DataExportSection />);

    const field = await screen.findByLabelText("Senha atual");
    await user.type(field, "Errada123");
    await user.click(screen.getByRole("button", { name: "Pedir exportação" }));
    expect(await screen.findByText("Senha incorreta.")).toBeInTheDocument();
    expect(field).toHaveAttribute("aria-invalid", "true");

    await user.click(screen.getByRole("button", { name: "Pedir exportação" }));
    expect(
      await screen.findByText(
        "Você já pediu uma exportação recentemente. Tente de novo em 18 h.",
      ),
    ).toBeInTheDocument();
  });
});

describe("excluir minha conta", () => {
  it("confirma com senha, encerra a sessão e volta ao login com a data", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockImplementation(async (_input, init) =>
      init?.method === "DELETE"
        ? jsonResponse(
            {
              data: {
                requestedAt: "2026-11-23T12:00:00Z",
                scheduledFor: "2026-11-30T12:00:00Z",
              },
            },
            202,
          )
        : jsonResponse({ data: null }),
    );
    route(<AccountDeletionSection />);

    await user.click(
      await screen.findByRole("button", { name: "Excluir minha conta" }),
    );
    const dialog = screen.getByRole("dialog", { name: "Excluir minha conta" });
    const submit = screen.getByRole("button", { name: "Excluir conta" });
    expect(submit).toBeDisabled();
    await user.type(screen.getByLabelText("Senha atual"), "Senha1234");
    await user.click(screen.getByLabelText(/não pode ser desfeita/));
    await user.click(submit);

    expect(await screen.findByRole("heading", { name: "Entrar" })).toBeInTheDocument();
    expect(dialog).not.toBeInTheDocument();
    expect(getSessionState().status).toBe("anonymous");
  });

  it("com exclusão agendada mostra a data e permite desistir", async () => {
    const user = userEvent.setup();
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (_input, init) =>
        init?.method === "DELETE"
          ? jsonResponse(null, 204)
          : jsonResponse({
              data: {
                requestedAt: "2026-11-23T12:00:00Z",
                scheduledFor: "2026-11-30T12:00:00Z",
              },
            }),
      );
    route(<AccountDeletionSection />);

    expect(
      await screen.findByText("Exclusão agendada para 30/11/2026."),
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Desistir da exclusão" }));
    await waitFor(() =>
      expect(
        screen.getByRole("button", { name: "Excluir minha conta" }),
      ).toBeInTheDocument(),
    );
    expect(
      fetch.mock.calls.some(
        ([input, init]) =>
          init?.method === "DELETE" && String(input).endsWith("/me/deletion"),
      ),
    ).toBe(true);
  });
});
