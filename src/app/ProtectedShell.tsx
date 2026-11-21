import { useNavigate } from "react-router";
import { useSession } from "@/api/session";
import { AppShell } from "@/components/layout/AppShell";
import { RequireAuth } from "@/components/layout/RequireAuth";
import { useLogout } from "@/features/auth";

/** Liga a sessão em memória ao layout autenticado (componentes de layout não leem a API). */
export function ProtectedShell() {
  const session = useSession();
  const logout = useLogout();
  const navigate = useNavigate();

  return (
    <RequireAuth status={session.status}>
      <AppShell
        isLoggingOut={logout.isPending}
        onLogout={() =>
          logout.mutate(undefined, {
            onSettled: () => navigate("/login", { replace: true }),
          })
        }
        user={session.user}
      />
    </RequireAuth>
  );
}
