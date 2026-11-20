import { useEffect } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router";
import { ErrorState } from "@/components/layout/ErrorState";
import { reportError } from "@/lib/error-tracking";

function requestIdOf(error: unknown): string | null {
  if (typeof error !== "object" || error === null || !("requestId" in error)) {
    return null;
  }
  return typeof error.requestId === "string" ? error.requestId : null;
}

/**
 * errorElement das rotas: sem ele, o React Router trata o erro na própria tela padrão e ele
 * nunca chega ao serviço de erros. Respostas de rota (404 de loader) não são falhas do app.
 */
export function RouteErrorBoundary() {
  const error = useRouteError();
  const unexpected = !isRouteErrorResponse(error);
  const requestId = requestIdOf(error);

  useEffect(() => {
    if (unexpected) reportError(error, { requestId });
  }, [error, unexpected, requestId]);

  return (
    <main className="p-6">
      <ErrorState
        message="Algo deu errado nesta página. Tente de novo."
        onRetry={() => window.location.reload()}
        traceId={requestId}
      />
    </main>
  );
}
