import * as Sentry from "@sentry/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const scope = vi.hoisted(() => ({ setTag: vi.fn() }));

vi.mock("@sentry/react", () => ({
  init: vi.fn(),
  withScope: vi.fn((callback: (value: typeof scope) => void) => callback(scope)),
  captureException: vi.fn(),
  reactErrorHandler: vi.fn(() => vi.fn()),
}));

// O módulo guarda se o SDK foi iniciado; cada teste carrega uma cópia nova.
async function loadTracking() {
  vi.resetModules();
  return import("@/lib/error-tracking");
}

const DSN = "https://public@o1.ingest.sentry.io/2";

beforeEach(() => {
  scope.setTag.mockClear();
});

describe("rastreamento de erros", () => {
  it("sem DSN não inicia o SDK, não envia nada e não troca os handlers do React", async () => {
    const tracking = await loadTracking();

    tracking.initErrorTracking({ dsn: undefined, environment: "development" });
    tracking.reportError(new Error("x"), { requestId: "req-1" });

    expect(Sentry.init).not.toHaveBeenCalled();
    expect(Sentry.captureException).not.toHaveBeenCalled();
    expect(tracking.rootErrorHandlers()).toEqual({});
  });

  it("inicia sem dados pessoais e sem rastreamento de desempenho", async () => {
    const tracking = await loadTracking();

    tracking.initErrorTracking({ dsn: DSN, environment: "staging" });

    expect(Sentry.init).toHaveBeenCalledWith(
      expect.objectContaining({
        dsn: DSN,
        environment: "staging",
        dataCollection: expect.objectContaining({
          userInfo: false,
          cookies: false,
          httpHeaders: false,
          httpBodies: [],
          urlQueryParams: false,
          stackFrameVariables: false,
        }),
        tracesSampleRate: 0,
        beforeSend: expect.any(Function),
        beforeBreadcrumb: expect.any(Function),
      }),
    );
    expect(tracking.rootErrorHandlers()).toEqual({
      onUncaughtError: expect.any(Function),
      onCaughtError: expect.any(Function),
      onRecoverableError: expect.any(Function),
    });
  });

  it("reporta com as tags requestId, status e código", async () => {
    const tracking = await loadTracking();
    tracking.initErrorTracking({ dsn: DSN, environment: "test" });
    const error = new Error("Erro interno.");

    tracking.reportError(error, {
      requestId: "req-500",
      status: 500,
      code: "INTERNAL_ERROR",
    });

    expect(scope.setTag).toHaveBeenCalledWith("requestId", "req-500");
    expect(scope.setTag).toHaveBeenCalledWith("http.status", "500");
    expect(scope.setTag).toHaveBeenCalledWith("api.code", "INTERNAL_ERROR");
    expect(Sentry.captureException).toHaveBeenCalledWith(error);
  });
});
