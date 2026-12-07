import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Outlet } from "react-router";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

export interface ShellUser {
  name: string | null;
  role: "TRAINER" | "STUDENT";
}

interface AppShellProps {
  user?: ShellUser | null;
  onLogout?: () => void;
  isLoggingOut?: boolean;
  /** Ações extras na barra superior, compostas por quem monta o layout (ex.: feedback). */
  actions?: ReactNode;
  /** Contadores ao lado dos itens do menu (ex.: vídeos aguardando revisão), por caminho. */
  navigationBadges?: Record<string, number>;
}

export function AppShell({
  user = null,
  onLogout,
  isLoggingOut = false,
  actions,
  navigationBadges,
}: AppShellProps) {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const wasNavigationOpen = useRef(false);

  const closeNavigation = useCallback(() => {
    setIsNavigationOpen(false);
  }, []);

  useEffect(() => {
    if (wasNavigationOpen.current && !isNavigationOpen) {
      menuButtonRef.current?.focus();
    }
    wasNavigationOpen.current = isNavigationOpen;
  }, [isNavigationOpen]);

  useEffect(() => {
    if (!isNavigationOpen) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeNavigation();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeNavigation, isNavigationOpen]);

  return (
    <div className="min-h-screen bg-surface-muted md:flex">
      <a
        className="absolute left-4 top-4 z-50 -translate-y-20 rounded-md bg-surface px-4 py-2 text-text focus:translate-y-0"
        href="#main-content"
      >
        Pular para o conteúdo
      </a>
      <Sidebar
        isOpen={isNavigationOpen}
        badges={navigationBadges}
        onNavigate={closeNavigation}
        userName={user?.name ?? null}
      />
      {isNavigationOpen ? (
        <button
          aria-label="Fechar navegação"
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={closeNavigation}
          type="button"
        />
      ) : null}
      <div className="min-w-0 flex-1">
        <Topbar
          actions={actions}
          isLoggingOut={isLoggingOut}
          isNavigationOpen={isNavigationOpen}
          menuButtonRef={menuButtonRef}
          onLogout={onLogout}
          onMenuClick={() => setIsNavigationOpen((isOpen) => !isOpen)}
        />
        <main
          className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8"
          id="main-content"
          tabIndex={-1}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
}
