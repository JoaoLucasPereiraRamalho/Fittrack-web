import type { Ref } from "react";
import { Button } from "@/components/ui/Button";

interface TopbarProps {
  onMenuClick: () => void;
  isNavigationOpen: boolean;
  menuButtonRef: Ref<HTMLButtonElement>;
  userName?: string | null;
  onLogout?: () => void;
  isLoggingOut?: boolean;
}

export function Topbar({
  onMenuClick,
  isNavigationOpen,
  menuButtonRef,
  userName = null,
  onLogout,
  isLoggingOut = false,
}: TopbarProps) {
  return (
    <header className="flex min-h-16 items-center justify-between gap-4 border-b border-border bg-surface px-4 sm:px-6">
      <Button
        aria-controls="primary-navigation"
        aria-expanded={isNavigationOpen}
        buttonRef={menuButtonRef}
        className="md:hidden"
        onClick={onMenuClick}
        variant="secondary"
      >
        Menu
      </Button>
      <div className="ml-auto flex items-center gap-3">
        {userName ? (
          <span className="hidden text-sm text-text-muted sm:inline">{userName}</span>
        ) : null}
        {onLogout ? (
          <Button disabled={isLoggingOut} onClick={onLogout} variant="secondary">
            {isLoggingOut ? "Saindo..." : "Sair"}
          </Button>
        ) : null}
      </div>
    </header>
  );
}
