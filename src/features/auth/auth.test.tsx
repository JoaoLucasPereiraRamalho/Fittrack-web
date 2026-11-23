import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  endSession,
  getAccessToken,
  getSessionState,
  startSession,
} from "@/api/session";
import { ProtectedShell } from "@/app/ProtectedShell";
import { RequireAuth } from "@/components/layout/RequireAuth";
import {
  ForgotPasswordScreen,
  LoginScreen,
  RegisterTrainerScreen,
  ResetPasswordScreen,
} from "@/features/auth";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const apiError = (status: number, code: string, details?: unknown[]) =>
  jsonResponse(
    { error: { code, message: "x", traceId: "t", ...(details && { details }) } },
    status,
  );

const sentBody = (call = 0) =>
  JSON.parse(String(vi.mocked(fetch).mock.calls[call]?.[1]?.body)) as Record<
    string,
    unknown
  >;

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
  endSession();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("login", () => {
  const routes = [
    { path: "/login", element: <LoginScreen /> },
    { path: "/", element: <h1>Painel</h1> },
    { path: "/alunos", element: <h1>Alunos</h1> },
  ];

  it("entra, guarda o token só em memória e volta para a página de origem", async () => {
    const user = userEvent.setup();
    const token = fakeAccessToken();
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse({
        data: {
          accessToken: token,
          expiresIn: 900,
          user: {
            id: "trainer-1",
            name: "Marina Duarte",
            email: "m@x.com",
            role: "TRAINER",
          },
        },
      }),
    );
    renderWithProviders(routes, [
      { pathname: "/login", state: { from: { pathname: "/alunos" } } },
    ]);

    await user.type(await screen.findByLabelText("E-mail"), "marina@exemplo.com");
    await user.type(screen.getByLabelText("Senha"), "Senha1234");
    await user.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByRole("heading", { name: "Alunos" })).toBeInTheDocument();
    expect(sentBody()).toEqual({ email: "marina@exemplo.com", password: "Senha1234" });
    expect(getAccessToken()).toBe(token);
    expect(getSessionState().user).toMatchObject({
      name: "Marina Duarte",
      role: "TRAINER",
    });
    expect(window.localStorage.length + window.sessionStorage.length).toBe(0);
  });

  it("mostra o erro de credencial e o de conta bloqueada pelo código", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch)
      .mockResolvedValueOnce(apiError(401, "INVALID_CREDENTIALS"))
      .mockResolvedValueOnce(
        apiError(423, "ACCOUNT_LOCKED", [{ retryAfterSeconds: 840 }]),
      );
    renderWithProviders(routes, ["/login"]);

    await user.type(await screen.findByLabelText("E-mail"), "marina@exemplo.com");
    await user.type(screen.getByLabelText("Senha"), "errada1");
    await user.click(screen.getByRole("button", { name: "Entrar" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "E-mail ou senha incorretos.",
    );

    await user.click(screen.getByRole("button", { name: "Entrar" }));
    expect(await screen.findByText(/Conta bloqueada.*em 14 min/)).toBeInTheDocument();
  });

  it("valida os campos antes de chamar a API", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, ["/login"]);

    await user.click(await screen.findByRole("button", { name: "Entrar" }));

    expect(screen.getByLabelText("E-mail")).toHaveAccessibleDescription(
      "Informe um e-mail válido.",
    );
    expect(fetch).not.toHaveBeenCalled();
  });

  it("aluno não entra no painel: a sessão aberta é encerrada", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch)
      .mockResolvedValueOnce(
        jsonResponse({
          data: {
            accessToken: fakeAccessToken({ role: "STUDENT" }),
            expiresIn: 900,
            user: { id: "s", name: "Carlos", email: "c@x.com", role: "STUDENT" },
          },
        }),
      )
      .mockResolvedValueOnce(jsonResponse(null, 204));
    renderWithProviders(routes, ["/login"]);

    await user.type(await screen.findByLabelText("E-mail"), "carlos@exemplo.com");
    await user.type(screen.getByLabelText("Senha"), "Senha1234");
    await user.click(screen.getByRole("button", { name: "Entrar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Alunos usam o app FitTrack",
    );
    expect(String(vi.mocked(fetch).mock.calls[1]?.[0])).toMatch(/\/auth\/logout$/);
    expect(getSessionState().status).toBe("anonymous");
  });
});

describe("cadastro de treinador", () => {
  const routes = [
    { path: "/cadastro", element: <RegisterTrainerScreen /> },
    { path: "/login", element: <LoginScreen /> },
  ];

  async function fill(user: ReturnType<typeof userEvent.setup>) {
    await user.type(await screen.findByLabelText("Nome completo"), "Marina Duarte");
    await user.type(screen.getByLabelText("CREF"), "012345-g/sp");
    await user.type(screen.getByLabelText("E-mail"), "marina@exemplo.com");
    await user.type(screen.getByLabelText("Senha"), "Senha1234");
    await user.type(screen.getByLabelText("Confirmar senha"), "Senha1234");
    await user.click(screen.getByRole("checkbox"));
  }

  it("cria a conta com fuso detectado e vai para o login com aviso", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch).mockResolvedValue(jsonResponse({ data: { userId: "u" } }, 201));
    renderWithProviders(routes, ["/cadastro"]);

    await fill(user);
    await user.click(screen.getByRole("button", { name: "Criar conta" }));

    expect(await screen.findByRole("heading", { name: "Entrar" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Conta criada");
    expect(sentBody()).toEqual({
      name: "Marina Duarte",
      cref: "012345-G/SP",
      email: "marina@exemplo.com",
      password: "Senha1234",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      loadUnit: "KG",
      specialties: [],
      acceptedTerms: true,
    });
  });

  it("confere senha, confirmação e aceite dos termos antes de enviar", async () => {
    const user = userEvent.setup();
    renderWithProviders(routes, ["/cadastro"]);

    await user.type(await screen.findByLabelText("Senha"), "semnumero");
    await user.type(screen.getByLabelText("Confirmar senha"), "outra");
    await user.click(screen.getByRole("button", { name: "Criar conta" }));

    expect(screen.getByLabelText("Senha")).toHaveAccessibleDescription(
      /Inclua ao menos um número/,
    );
    expect(screen.getByLabelText("Confirmar senha")).toHaveAccessibleDescription(
      "As senhas não são iguais.",
    );
    expect(screen.getByText("Aceite os termos para continuar.")).toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("mostra o 422 da API ao lado do campo e o e-mail repetido no topo", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch)
      .mockResolvedValueOnce(
        apiError(422, "VALIDATION_ERROR", [
          { field: "cref", rule: "regex", message: "CREF no formato 123456-G/SP." },
        ]),
      )
      .mockResolvedValueOnce(apiError(409, "EMAIL_ALREADY_EXISTS"));
    renderWithProviders(routes, ["/cadastro"]);

    await fill(user);
    await user.click(screen.getByRole("button", { name: "Criar conta" }));
    expect(await screen.findByText("CREF no formato 123456-G/SP.")).toBeInTheDocument();
    expect(screen.getByLabelText("CREF")).toHaveAttribute("aria-invalid", "true");

    await user.click(screen.getByRole("button", { name: "Criar conta" }));
    expect(
      await screen.findByText("Já existe uma conta com este e-mail."),
    ).toBeInTheDocument();
  });
});

describe("recuperação de senha", () => {
  it("esqueci a senha: confirma sem dizer se a conta existe", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch).mockResolvedValue(jsonResponse(null, 204));
    renderWithProviders(
      [{ path: "/esqueci-senha", element: <ForgotPasswordScreen /> }],
      ["/esqueci-senha"],
    );

    await user.type(await screen.findByLabelText("E-mail"), "marina@exemplo.com");
    await user.click(screen.getByRole("button", { name: "Enviar link" }));

    expect(await screen.findByRole("status")).toHaveTextContent("Se houver uma conta");
    expect(sentBody()).toEqual({ email: "marina@exemplo.com" });
  });

  it("redefine com o token da URL e volta ao login; link vencido mostra o motivo", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch)
      .mockResolvedValueOnce(apiError(410, "LINK_TOKEN_INVALID"))
      .mockResolvedValueOnce(jsonResponse(null, 204));
    renderWithProviders(
      [
        { path: "/redefinir-senha", element: <ResetPasswordScreen /> },
        { path: "/login", element: <LoginScreen /> },
      ],
      ["/redefinir-senha?token=tok-123"],
    );

    await user.type(await screen.findByLabelText("Nova senha"), "NovaSenha42");
    await user.type(screen.getByLabelText("Confirmar nova senha"), "NovaSenha42");
    await user.click(screen.getByRole("button", { name: "Redefinir senha" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(
      "inválido, expirou ou já foi usado",
    );

    await user.click(screen.getByRole("button", { name: "Redefinir senha" }));
    expect(
      await screen.findByText("Senha redefinida. Entre com a nova senha."),
    ).toBeInTheDocument();
    expect(sentBody(1)).toEqual({ token: "tok-123", password: "NovaSenha42" });
  });

  it("sem token na URL, oferece pedir outro link", async () => {
    renderWithProviders(
      [{ path: "/redefinir-senha", element: <ResetPasswordScreen /> }],
      ["/redefinir-senha"],
    );
    expect(
      await screen.findByRole("link", { name: "Pedir novo link" }),
    ).toBeInTheDocument();
  });
});

describe("guarda e sessão", () => {
  it("espera a sessão ser recuperada, redireciona sem sessão e libera com sessão", async () => {
    const routes = (status: "unknown" | "anonymous" | "authenticated") => [
      { path: "/login", element: <h1>Entrar</h1> },
      {
        path: "/",
        element: (
          <RequireAuth bypassAuth={false} status={status}>
            <h1>Painel</h1>
          </RequireAuth>
        ),
      },
    ];

    const { unmount } = renderWithProviders(routes("unknown"), ["/"]);
    expect(
      screen.getByRole("status", { name: "Verificando sua sessão" }),
    ).toBeInTheDocument();
    unmount();

    const anonymous = renderWithProviders(routes("anonymous"), ["/"]);
    expect(await screen.findByRole("heading", { name: "Entrar" })).toBeInTheDocument();
    anonymous.unmount();

    renderWithProviders(routes("authenticated"), ["/"]);
    expect(await screen.findByRole("heading", { name: "Painel" })).toBeInTheDocument();
  });

  it("sair encerra a sessão no servidor e na página e volta ao login", async () => {
    const user = userEvent.setup();
    startSession(fakeAccessToken(), "Marina Duarte");
    vi.mocked(fetch).mockImplementation(async (input) =>
      String(input).endsWith("/me/consents")
        ? jsonResponse({
            data: {
              termsOfUseVersion: "2026-11-01",
              privacyPolicyVersion: "2026-11-01",
              pending: [],
              consents: [],
              history: [],
            },
          })
        : jsonResponse(null, 204),
    );
    renderWithProviders(
      [
        { path: "/login", element: <h1>Entrar</h1> },
        {
          element: <ProtectedShell />,
          children: [{ path: "/", element: <h1>Painel</h1> }],
        },
      ],
      ["/"],
    );

    await user.click(await screen.findByRole("button", { name: "Sair" }));

    expect(await screen.findByRole("heading", { name: "Entrar" })).toBeInTheDocument();
    expect(vi.mocked(fetch).mock.calls.map(([input]) => String(input))).toContainEqual(
      expect.stringMatching(/\/auth\/logout$/),
    );
    await waitFor(() => expect(getSessionState().status).toBe("anonymous"));
  });
});
