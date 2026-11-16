import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router";
import { appEnv } from "@/app/env";

interface RequireAuthProps {
  children: ReactNode;
  bypassAuth?: boolean;
}

export function RequireAuth({
  children,
  bypassAuth = appEnv.devBypassAuth,
}: RequireAuthProps) {
  const location = useLocation();

  if (!bypassAuth) {
    return <Navigate replace state={{ from: location }} to="/login" />;
  }

  return children;
}
