import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/errors";
import { apiRequest } from "@/api/http";
import {
  endSession,
  getAccessToken,
  getSessionState,
  refreshAccessToken,
  startSession,
} from "@/api/session";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

describe("sessão", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    endSession();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("guarda o token só em memória e lê o usuário do payload", () => {
    startSession(fakeAccessToken({ sub: "u-7" }), "Marina Duarte");

    expect(getAccessToken()).toBe(fakeAccessToken({ sub: "u-7" }));
    expect(getSessionState()).toEqual({
      status: "authenticated",
      user: { id: "u-7", role: "TRAINER", name: "Marina Duarte" },
    });
    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
  });

  it("renova pelo cookie com o cabeçalho anti-CSRF e mantém o nome do mesmo usuário", async () => {
    startSession(fakeAccessToken({ sub: "u-7" }), "Marina Duarte");
    const renewed = fakeAccessToken({ sub: "u-7", exp: 4_102_444_900 });
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse({ data: { accessToken: renewed, expiresIn: 900 } }),
    );

    await expect(refreshAccessToken()).resolves.toBe(renewed);

    const [url, init] = vi.mocked(fetch).mock.calls[0] ?? [];
    expect(url).toBe("http://localhost:3000/v1/auth/refresh");
    expect(init).toMatchObject({ method: "POST", credentials: "include" });
    expect(init?.headers).toMatchObject({
      "X-Client": "web",
      "X-CSRF-Protection": "1",
    });
    expect(getSessionState().user?.name).toBe("Marina Duarte");
  });

  it("chamadas simultâneas esperam uma única renovação", async () => {
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse({ data: { accessToken: fakeAccessToken(), expiresIn: 900 } }),
    );

    await Promise.all([
      refreshAccessToken(),
      refreshAccessToken(),
      refreshAccessToken(),
    ]);

    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("refresh recusado encerra a sessão", async () => {
    startSession(fakeAccessToken());
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse(
        { error: { code: "REFRESH_REUSED", message: "x", traceId: "t" } },
        401,
      ),
    );

    await expect(refreshAccessToken()).resolves.toBeNull();

    expect(getSessionState()).toEqual({ status: "anonymous", user: null });
    expect(getAccessToken()).toBeNull();
  });
});

describe("apiRequest autenticado", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
    endSession();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("manda o token da sessão; no 401 renova uma vez e repete", async () => {
    startSession(fakeAccessToken({ exp: 1 }));
    const renewed = fakeAccessToken({ exp: 4_102_444_900 });
    vi.mocked(fetch)
      .mockResolvedValueOnce(
        jsonResponse(
          { error: { code: "TOKEN_EXPIRED", message: "x", traceId: "t" } },
          401,
        ),
      )
      .mockResolvedValueOnce(
        jsonResponse({ data: { accessToken: renewed, expiresIn: 900 } }),
      )
      .mockResolvedValueOnce(jsonResponse({ data: [] }));

    await expect(apiRequest("/invites", { auth: true })).resolves.toMatchObject({
      data: [],
    });

    const authHeaders = vi
      .mocked(fetch)
      .mock.calls.filter(([url]) => String(url).endsWith("/invites"))
      .map(([, init]) => (init?.headers as Headers).get("Authorization"));
    expect(authHeaders).toEqual([
      `Bearer ${fakeAccessToken({ exp: 1 })}`,
      `Bearer ${renewed}`,
    ]);
  });

  it("se a renovação falhar, devolve o 401 e a sessão fica deslogada", async () => {
    startSession(fakeAccessToken());
    vi.mocked(fetch)
      .mockResolvedValueOnce(
        jsonResponse(
          { error: { code: "TOKEN_EXPIRED", message: "x", traceId: "t" } },
          401,
        ),
      )
      .mockResolvedValueOnce(
        jsonResponse(
          { error: { code: "UNAUTHENTICATED", message: "x", traceId: "t" } },
          401,
        ),
      );

    const error = await apiRequest("/invites", { auth: true }).catch(
      (caught: unknown) => caught,
    );

    expect(error).toBeInstanceOf(ApiError);
    expect(getSessionState().status).toBe("anonymous");
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("rota pública não manda token nem tenta renovar", async () => {
    startSession(fakeAccessToken());
    vi.mocked(fetch).mockResolvedValue(
      jsonResponse(
        { error: { code: "INVALID_CREDENTIALS", message: "x", traceId: "t" } },
        401,
      ),
    );

    await apiRequest("/auth/login", { body: {} }).catch(() => undefined);

    expect(fetch).toHaveBeenCalledTimes(1);
    expect(
      (vi.mocked(fetch).mock.calls[0]?.[1]?.headers as Headers).get("Authorization"),
    ).toBeNull();
  });
});
