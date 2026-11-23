import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import { endSession, getSessionState, startSession, useSession } from "@/api/session";
import { useSessionProfile } from "@/api/use-session-profile";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

function Greeting() {
  useSessionProfile();
  const { user } = useSession();
  return <p>{user?.name ?? "sem nome"}</p>;
}

const profile = {
  data: {
    id: "trainer-1",
    name: "Marina Duarte",
    email: "marina@exemplo.com",
    role: "TRAINER",
    timezone: "America/Sao_Paulo",
    loadUnit: "KG",
    studentProfile: null,
    trainerProfile: { cref: "123456-G/SP", specialties: [], plan: "PRO" },
    link: null,
    unreadNotifications: 0,
  },
};

describe("nome da sessão", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    endSession();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("depois de recarregar (refresh sem nome) busca o nome em GET /me", async () => {
    vi.mocked(fetch).mockResolvedValue(jsonResponse(profile));
    startSession(fakeAccessToken());

    renderWithProviders([{ path: "/", element: <Greeting /> }]);

    expect(await screen.findByText("Marina Duarte")).toBeInTheDocument();
    const [url] = vi.mocked(fetch).mock.calls[0] ?? [];
    expect(String(url)).toBe("http://localhost:3000/v1/me");
    expect(getSessionState().user?.name).toBe("Marina Duarte");
  });

  it("com o nome do login não chama a API", async () => {
    startSession(fakeAccessToken(), "Marina Duarte");

    renderWithProviders([{ path: "/", element: <Greeting /> }]);

    expect(screen.getByText("Marina Duarte")).toBeInTheDocument();
    await waitFor(() => expect(fetch).not.toHaveBeenCalled());
  });

  it("se GET /me falhar, fica sem nome e a tela continua", async () => {
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse({ error: { code: "INTERNAL_ERROR", message: "x" } }, 500),
    );
    startSession(fakeAccessToken());

    renderWithProviders([{ path: "/", element: <Greeting /> }]);

    await waitFor(() => expect(fetch).toHaveBeenCalled());
    expect(screen.getByText("sem nome")).toBeInTheDocument();
  });
});
