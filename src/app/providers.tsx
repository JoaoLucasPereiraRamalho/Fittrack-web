import { createContext, useState, type ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { createQueryClient } from "@/api/query-client";

export type SessionStatus = "unknown" | "anonymous" | "authenticated";

export const SessionContext = createContext<SessionStatus>("unknown");

export function SessionProvider({ children }: { children: ReactNode }) {
  return <SessionContext.Provider value="unknown">{children}</SessionContext.Provider>;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <SessionProvider>{children}</SessionProvider>
    </QueryClientProvider>
  );
}
