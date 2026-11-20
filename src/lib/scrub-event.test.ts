import type { ErrorEvent } from "@sentry/react";
import { describe, expect, it } from "vitest";
import { scrubBreadcrumb, scrubEvent, scrubUrl } from "@/lib/scrub-event";

const event = (overrides: Partial<ErrorEvent>): ErrorEvent => ({
  type: undefined,
  ...overrides,
});

describe("scrubEvent", () => {
  it("mantém só o id do usuário e tira cabeçalhos, cookies e corpo da requisição", () => {
    const scrubbed = scrubEvent(
      event({
        user: { id: "u-1", email: "ana@example.com", ip_address: "10.0.0.1" },
        request: {
          method: "GET",
          url: "https://painel.fittrack.app/redefinir-senha?token=abc",
          headers: { Cookie: "refresh=abc", "User-Agent": "Firefox" },
          cookies: { refresh: "abc" },
        },
      }),
    );

    expect(scrubbed.user).toEqual({ id: "u-1" });
    expect(scrubbed.request).toEqual({
      method: "GET",
      url: "https://painel.fittrack.app/redefinir-senha",
    });
  });

  it("redige campos sensíveis e e-mails em extra, contexts e textos", () => {
    const scrubbed = scrubEvent(
      event({
        message: "falhou para ana@example.com",
        exception: {
          values: [{ type: "ApiError", value: "bia@example.com já existe" }],
        },
        extra: {
          aluno: { email: "ana@example.com", anamnesis: { notas: "x" }, nome: "Ana" },
        },
        contexts: { medidas: { weightKg: 80 } },
      }),
    );

    expect(scrubbed.message).toBe("falhou para [REDACTED]");
    expect(scrubbed.exception?.values?.[0]?.value).toBe("[REDACTED] já existe");
    expect(scrubbed.extra).toEqual({
      aluno: { email: "[REDACTED]", anamnesis: "[REDACTED]", nome: "Ana" },
    });
    expect(scrubbed.contexts).toEqual({ medidas: { weightKg: "[REDACTED]" } });
  });

  it("marca com o requestId o erro da API que escapou sem tratamento", () => {
    const apiError = Object.assign(new Error("Erro interno."), { requestId: "req-42" });

    const scrubbed = scrubEvent(event({ tags: { client: "web" } }), {
      originalException: apiError,
    });

    expect(scrubbed.tags).toEqual({ client: "web", requestId: "req-42" });
  });
});

describe("scrubBreadcrumb", () => {
  it("tira a query das URLs de fetch e de navegação", () => {
    expect(
      scrubBreadcrumb({
        category: "fetch",
        data: { url: "http://localhost:3000/v1/students?search=ana", status_code: 200 },
      }).data,
    ).toEqual({ url: "http://localhost:3000/v1/students", status_code: 200 });
    expect(
      scrubBreadcrumb({
        category: "navigation",
        data: { from: "/alunos?busca=ana", to: "/redefinir-senha?token=abc" },
      }).data,
    ).toEqual({ from: "/alunos", to: "/redefinir-senha" });
  });
});

describe("scrubUrl", () => {
  it("remove query e fragmento", () => {
    expect(scrubUrl("/alunos/1?aba=medidas#topo")).toBe("/alunos/1");
  });
});
