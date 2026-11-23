import { useNavigate } from "react-router";
import { useSession } from "@/api/session";
import { useSessionProfile } from "@/api/use-session-profile";
import { AppShell } from "@/components/layout/AppShell";
import { RequireAuth } from "@/components/layout/RequireAuth";
import { useLogout } from "@/features/auth";
import { ConsentGate, DeletionBanner, FeedbackButton } from "@/features/settings";

/** Liga a sessão em memória ao layout autenticado (componentes de layout não leem a API). */
export function ProtectedShell() {
  const session = useSession();
  useSessionProfile();
  const logout = useLogout();
  const navigate = useNavigate();

  const leave = () =>
    logout.mutate(undefined, {
      onSettled: () => navigate("/login", { replace: true }),
    });

  return (
    <RequireAuth status={session.status}>
      <ConsentGate enabled={session.status === "authenticated"} onLogout={leave}>
        <DeletionBanner enabled={session.status === "authenticated"} />
        <AppShell
          actions={<FeedbackButton />}
          isLoggingOut={logout.isPending}
          onLogout={leave}
          user={session.user}
        />
      </ConsentGate>
    </RequireAuth>
  );
}
