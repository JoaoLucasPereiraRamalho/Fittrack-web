import { useEffect, useState, type ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "@/api/query-client";
import { endSession, getSessionState, refreshAccessToken } from "@/api/session";
import { appEnv } from "@/app/env";

/**
 * Ao abrir a página, tenta recuperar a sessão pelo refresh em cookie (o access token não
 * sobrevive ao recarregar). No modo de bypass de desenvolvimento não há API: fica deslogado.
 */
export function SessionBootstrap({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (getSessionState().status !== "unknown") return;
    if (appEnv.devBypassAuth) {
      endSession();
      return;
    }
    void refreshAccessToken();
  }, []);

  return children;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <SessionBootstrap>{children}</SessionBootstrap>
    </QueryClientProvider>
  );
}
