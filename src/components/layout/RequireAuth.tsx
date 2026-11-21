import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { appEnv } from "@/app/env";
import { Spinner } from "@/components/ui/Spinner";

interface RequireAuthProps {
  children: ReactNode;
  /** Estado da sessão (o app passa o da sessão em memória). */
  status?: "unknown" | "anonymous" | "authenticated";
  bypassAuth?: boolean;
}

/**
 * Enquanto a sessão está sendo recuperada, mostra o carregamento; sem sessão, vai para o login
 * guardando de onde veio (state.from).
 */
export function RequireAuth({
  children,
  status = "anonymous",
  bypassAuth = appEnv.devBypassAuth,
}: RequireAuthProps) {
  const location = useLocation();

  if (bypassAuth || status === "authenticated") {
    return children;
  }
  if (status === "unknown") {
    return (
      <div className="grid min-h-screen place-items-center">
        <Spinner label="Verificando sua sessão" />
      </div>
    );
  }
  return <Navigate replace state={{ from: location }} to="/login" />;
}
