import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/errors";
import { apiFetch } from "@/api/http";
import { configGet, invitesCreate } from "@/api/generated/fittrack";
import { reportError } from "@/lib/error-tracking";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

describe("instância HTTP do cliente gerado", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("chama /config com tipos e envia os cabeçalhos base", async () => {
    const config = {
      weeklyGoalDays: 3,
      validDayMinCompletedSetsPercent: 60,
      validDayMinDurationMinutes: 20,
      sessionEditWindowHours: 48,
      inviteExpiresInDays: 7,
      minAppVersion: "0.1.0",
    };
    vi.mocked(fetch).mockResolvedValue(new Response(JSON.stringify({ data: config })));

    const { data } = await configGet();
    const [url, init] = vi.mocked(fetch).mock.calls[0] ?? [];
    const headers = init?.headers as Headers;

    expect(data.inviteExpiresInDays).toBe(7);
    expect(url).toBe("http://localhost:3000/v1/config");
    expect(init?.credentials).toBe("include");
    expect(headers.get("Accept")).toBe("application/json");
    expect(headers.get("X-Client")).toBe("web");
    expect(headers.get("X-Request-Id")).toMatch(UUID);
  });

  it("usa o X-Request-Id enviado quando a resposta não expõe o cabeçalho", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ error: { code: "RATE_LIMITED" } }), {
        status: 429,
      }),
    );

    const error = await apiFetch("/students").catch((caught: unknown) => caught);
    const headers = vi.mocked(fetch).mock.calls[0]?.[1]?.headers as Headers;

    expect(error instanceof ApiError && error.requestId).toBe(
      headers.get("X-Request-Id"),
    );
  });

  it("manda o corpo e os cabeçalhos extras do cliente gerado", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ data: { id: "i1" } }), { status: 201 }),
    );

    await invitesCreate(
      { email: "ana@exemplo.com" },
      { headers: { "Idempotency-Key": "k1" } },
    );
    const init = vi.mocked(fetch).mock.calls[0]?.[1];
    const headers = init?.headers as Headers;

    expect(init?.method).toBe("POST");
    expect(init?.body).toBe(JSON.stringify({ email: "ana@exemplo.com" }));
    expect(headers.get("Content-Type")).toBe("application/json");
    expect(headers.get("Idempotency-Key")).toBe("k1");
  });

  it("reporta 5xx ao serviço de erros com o requestId", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          error: {
            code: "INTERNAL_ERROR",
            message: "Erro interno.",
            traceId: "req-500",
          },
        }),
        { status: 500, headers: { "X-Request-Id": "req-500" } },
      ),
    );

    const error = await apiFetch("/students").catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(ApiError);
    expect(reportError).toHaveBeenCalledWith(error, {
      requestId: "req-500",
      status: 500,
      code: "INTERNAL_ERROR",
    });
  });

  it("converte erros 422 em ApiError com erros por campo", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          error: {
            code: "VALIDATION_FAILED",
            message: "Dados inválidos.",
            details: [{ field: "email", rule: "email", message: "E-mail inválido" }],
            traceId: "trace-422",
          },
        }),
        { status: 422, headers: { "X-Request-Id": "request-422" } },
      ),
    );

    const request = apiFetch("/students", {
      method: "POST",
      body: JSON.stringify({ email: "invalido" }),
    });

    await expect(request).rejects.toBeInstanceOf(ApiError);
    await expect(request).rejects.toMatchObject({
      status: 422,
      code: "VALIDATION_FAILED",
      traceId: "trace-422",
      requestId: "request-422",
    });
    const error = await request.catch((caught: unknown) => caught);
    expect(error instanceof ApiError && error.getFieldErrors()).toEqual({
      email: ["E-mail inválido"],
    });
    expect(reportError).not.toHaveBeenCalled();
  });

  it("preserva o cabeçalho Retry-After em erros 429", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          error: { code: "RATE_LIMITED", message: "Tente novamente mais tarde." },
        }),
        { status: 429, headers: { "Retry-After": "30" } },
      ),
    );

    await expect(apiFetch("/students")).rejects.toMatchObject({
      status: 429,
      code: "RATE_LIMITED",
      retryAfter: "30",
    });
  });

  it("rejeita respostas de sucesso sem o envelope esperado", async () => {
    vi.mocked(fetch).mockResolvedValue(new Response(JSON.stringify({ result: "ok" })));

    await expect(apiFetch("/students")).rejects.toMatchObject({
      code: "INVALID_API_RESPONSE",
    });
    expect(reportError).toHaveBeenCalledWith(
      expect.any(ApiError),
      expect.objectContaining({ code: "INVALID_API_RESPONSE" }),
    );
  });
});
