import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { endSession, startSession } from "@/api/session";
import { ConsentGate, PrivacySettings, TERMS_OF_USE } from "@/features/settings";
import { LegalDocumentScreen } from "@/features/settings";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

const V = "2026-11-01";

function consents(overrides: Record<string, unknown> = {}) {
  return {
    termsOfUseVersion: V,
    privacyPolicyVersion: V,
    pending: [],
    consents: [
      {
        type: "TERMS_OF_USE",
        granted: true,
        version: V,
        grantedAt: "2026-11-02T13:00:00Z",
      },
      {
        type: "PRIVACY_POLICY",
        granted: true,
        version: V,
        grantedAt: "2026-11-02T13:00:00Z",
      },
      { type: "COMMUNICATION", granted: false, version: null, grantedAt: null },
    ],
    history: [
      {
        type: "TERMS_OF_USE",
        version: V,
        grantedAt: "2026-11-02T13:00:00Z",
        revokedAt: null,
      },
      {
        type: "PRIVACY_POLICY",
        version: V,
        grantedAt: "2026-11-02T13:00:00Z",
        revokedAt: null,
      },
    ],
    ...overrides,
  };
}

const gate = (onLogout = vi.fn()) =>
  renderWithProviders(
    [
      {
        path: "/",
        element: (
          <ConsentGate onLogout={onLogout}>
            <h1>Painel</h1>
          </ConsentGate>
        ),
      },
    ],
    ["/"],
  );

beforeEach(() => {
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  endSession();
});

describe("reaceite dos documentos", () => {
  it("sem pendência abre o painel direto", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(jsonResponse({ data: consents() }));
    gate();
    expect(await screen.findByRole("heading", { name: "Painel" })).toBeInTheDocument();
  });

  it("termos novos bloqueiam até aceitar; o aceite vai com a versão lida", async () => {
    const user = userEvent.setup();
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (_input, init) =>
        init?.method === "POST"
          ? jsonResponse({ data: consents() })
          : jsonResponse({ data: consents({ pending: ["TERMS_OF_USE"] }) }),
      );
    gate();

    expect(
      await screen.findByRole("heading", { name: "Atualizamos nossos documentos" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Painel" })).not.toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Termos de uso (abre em outra aba)" }),
    ).toHaveAttribute("href", "/termos");
    const accept = screen.getByRole("button", { name: "Aceitar e continuar" });
    expect(accept).toBeDisabled();

    await user.click(screen.getByLabelText("Li e aceito as versões novas."));
    await user.click(accept);

    expect(await screen.findByRole("heading", { name: "Painel" })).toBeInTheDocument();
    const post = fetch.mock.calls.find(([, init]) => init?.method === "POST");
    expect(JSON.parse(String(post?.[1]?.body))).toEqual({
      type: "TERMS_OF_USE",
      version: TERMS_OF_USE.version,
    });
  });

  it("versão mais nova que a deste build pede para recarregar, sem aceitar", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      jsonResponse({
        data: consents({ termsOfUseVersion: "2027-01-01", pending: ["TERMS_OF_USE"] }),
      }),
    );
    gate();

    expect(
      await screen.findByText(/Há uma versão ainda mais nova destes documentos/),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Recarregar a página" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Aceitar e continuar" }),
    ).not.toBeInTheDocument();
  });

  it("sair da conta fica disponível no bloqueio", async () => {
    const user = userEvent.setup();
    const onLogout = vi.fn();
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      jsonResponse({ data: consents({ pending: ["PRIVACY_POLICY"] }) }),
    );
    gate(onLogout);
    await user.click(await screen.findByRole("button", { name: "Sair da conta" }));
    expect(onLogout).toHaveBeenCalled();
  });
});

describe("privacidade nas configurações", () => {
  const page = () =>
    renderWithProviders([{ path: "/", element: <PrivacySettings /> }], ["/"]);

  it("mostra carregando e depois documentos aceitos e histórico", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(jsonResponse({ data: consents() }));
    page();
    expect(screen.getByText("Carregando consentimentos")).toBeInTheDocument();
    expect(
      await screen.findByRole("link", { name: "Termos de uso" }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText("versão de 01/11/2026, aceita em 02/11/2026"),
    ).toHaveLength(2);
    expect(
      screen.getByRole("table", { name: "Histórico de consentimentos" }),
    ).toBeInTheDocument();
  });

  it("erro ao carregar oferece tentar de novo", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      jsonResponse({ error: { code: "NOT_FOUND", message: "x" } }, 404),
    );
    page();
    expect(
      await screen.findByRole("button", { name: "Tentar novamente" }),
    ).toBeInTheDocument();
  });

  it("liga e desliga a comunicação por e-mail", async () => {
    const user = userEvent.setup();
    let granted = false;
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (_input, init) => {
        if (init?.method === "POST") granted = true;
        if (init?.method === "DELETE") granted = false;
        return jsonResponse({
          data: consents({
            consents: [
              {
                type: "COMMUNICATION",
                granted,
                version: granted ? V : null,
                grantedAt: granted ? "2026-11-23T10:00:00Z" : null,
              },
            ],
          }),
        });
      });
    page();
    const box = await screen.findByRole("checkbox", {
      name: /Receber novidades e pesquisas por e-mail/,
    });
    expect(box).not.toBeChecked();

    await user.click(box);
    await waitFor(() => expect(box).toBeChecked());
    await user.click(box);
    await waitFor(() => expect(box).not.toBeChecked());

    const methods = fetch.mock.calls.map(([input, init]) => [
      init?.method ?? "GET",
      String(input).replace(/^.*\/v1/, ""),
    ]);
    expect(methods).toContainEqual(["POST", "/me/consents"]);
    expect(methods).toContainEqual(["DELETE", "/me/consents/COMMUNICATION"]);
  });
});

describe("documentos públicos", () => {
  it("termos de uso com versão e seções", () => {
    renderWithProviders(
      [{ path: "/", element: <LegalDocumentScreen document={TERMS_OF_USE} /> }],
      ["/"],
    );
    expect(
      screen.getByRole("heading", { level: 1, name: "Termos de uso" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Versão de 01/11/2026")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "Sua conta" }),
    ).toBeInTheDocument();
  });
});
