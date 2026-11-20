import * as Sentry from "@sentry/react";
import { scrubBreadcrumb, scrubEvent } from "@/lib/scrub-event";

export interface ErrorTrackingOptions {
  dsn: string | undefined;
  environment: string;
}

export interface ErrorReportContext {
  requestId?: string | null;
  status?: number;
  code?: string;
}

type RootErrorHandler = ReturnType<typeof Sentry.reactErrorHandler>;

let enabled = false;

/**
 * Inicia o Sentry sem coleta de dados pessoais, sem replay de sessão e sem rastreamento de
 * desempenho. Sem DSN, nada é enviado e reportError não faz nada.
 */
export function initErrorTracking({ dsn, environment }: ErrorTrackingOptions): void {
  if (!dsn || enabled) return;
  Sentry.init({
    dsn,
    environment,
    dataCollection: {
      userInfo: false,
      cookies: false,
      httpHeaders: false,
      httpBodies: [],
      urlQueryParams: false,
      databaseQueryData: false,
      queues: false,
      stackFrameVariables: false,
      graphQL: { document: false, variables: false },
      genAI: { inputs: false, outputs: false },
      mcp: { inputs: false, outputs: false },
    },
    tracesSampleRate: 0,
    initialScope: { tags: { client: "web" } },
    beforeSend: scrubEvent,
    beforeBreadcrumb: scrubBreadcrumb,
  });
  enabled = true;
}

export function reportError(error: unknown, context: ErrorReportContext = {}): void {
  if (!enabled) return;
  Sentry.withScope((scope) => {
    if (context.requestId) scope.setTag("requestId", context.requestId);
    if (context.status !== undefined) {
      scope.setTag("http.status", String(context.status));
    }
    if (context.code) scope.setTag("api.code", context.code);
    Sentry.captureException(error);
  });
}

/**
 * Handlers do createRoot (React 19) para erros de renderização fora do errorElement das
 * rotas. Sem DSN, ficam indefinidos e o React segue o comportamento padrão.
 */
export function rootErrorHandlers(): {
  onUncaughtError?: RootErrorHandler;
  onCaughtError?: RootErrorHandler;
  onRecoverableError?: RootErrorHandler;
} {
  if (!enabled) return {};
  return {
    onUncaughtError: Sentry.reactErrorHandler(),
    onCaughtError: Sentry.reactErrorHandler(),
    onRecoverableError: Sentry.reactErrorHandler(),
  };
}
