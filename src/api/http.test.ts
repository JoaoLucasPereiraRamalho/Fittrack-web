import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/errors";
import { apiRequest } from "@/api/http";
import { reportError } from "@/lib/error-tracking";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

describe("apiRequest", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("desembrulha o envelope de sucesso e envia os cabeçalhos base", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(JSON.stringify({ data: { ready: true } }), {
        headers: { "X-Request-Id": "request-123" },
      }),
    );

    const result = await apiRequest<{ ready: boolean }>("/students");
    const [url, init] = vi.mocked(fetch).mock.calls[0] ?? [];
    const headers = init?.headers as Headers;

    expect(result).toEqual({
      data: { ready: true },
      page: null,
      requestId: "request-123",
    });
    expect(url).toBe("http://localhost:3000/v1/students");
    expect(init?.credentials).toBe("include");
    expect(headers.get("Accept")).toBe("application/json");
    expect(headers.get("X-Client")).toBe("web");
    expect(headers.get("X-Request-Id")).toMatch(UUID);
  });

  it("usa o X-Request-Id enviado quando a resposta não expõe o cabeçalho", async () => {
    vi.mocked(fetch).mockResolvedValue(new Response(JSON.stringify({ data: {} })));

    const result = await apiRequest("/students");
    const headers = vi.mocked(fetch).mock.calls[0]?.[1]?.headers as Headers;

    expect(result.requestId).toBe(headers.get("X-Request-Id"));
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

    const error = await apiRequest("/students").catch((caught: unknown) => caught);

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

    const request = apiRequest("/students", {
      method: "POST",
      body: { email: "invalido" },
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

    await expect(apiRequest("/students")).rejects.toMatchObject({
      status: 429,
      code: "RATE_LIMITED",
      retryAfter: "30",
    });
  });

  it("rejeita respostas de sucesso sem o envelope esperado", async () => {
    vi.mocked(fetch).mockResolvedValue(new Response(JSON.stringify({ result: "ok" })));

    await expect(apiRequest("/students")).rejects.toMatchObject({
      code: "INVALID_API_RESPONSE",
    });
    expect(reportError).toHaveBeenCalledWith(
      expect.any(ApiError),
      expect.objectContaining({ code: "INVALID_API_RESPONSE" }),
    );
  });
});
