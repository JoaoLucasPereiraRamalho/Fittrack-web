import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ApiError } from "@/api/errors";
import { apiRequest } from "@/api/http";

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

    expect(result).toEqual({ data: { ready: true }, requestId: "request-123" });
    expect(url).toBe("http://localhost:3000/v1/students");
    expect(init?.credentials).toBe("include");
    expect(headers.get("Accept")).toBe("application/json");
    expect(headers.get("X-Client")).toBe("web");
  });

  it("converte erros 422 em ApiError com erros por campo", async () => {
    vi.mocked(fetch).mockResolvedValue(
      new Response(
        JSON.stringify({
          error: {
            code: "VALIDATION_FAILED",
            message: "Dados inválidos.",
            details: { email: ["E-mail inválido"] },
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
    await expect(request).rejects.toMatchObject({
      details: { email: ["E-mail inválido"] },
    });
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
  });
});
