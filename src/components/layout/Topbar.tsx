import type { ReactNode, Ref } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

interface TopbarProps {
  onMenuClick: () => void;
  isNavigationOpen: boolean;
  menuButtonRef: Ref<HTMLButtonElement>;
  onLogout?: () => void;
  isLoggingOut?: boolean;
  actions?: ReactNode;
}

/** Design: barra superior do web-dashboard, com o atalho para convidar aluno. */
export function Topbar({
  onMenuClick,
  isNavigationOpen,
  menuButtonRef,
  onLogout,
  isLoggingOut = false,
  actions,
}: TopbarProps) {
  return (
    <header className="flex min-h-18 items-center justify-between gap-4 border-b border-border bg-surface px-4 sm:px-8">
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
        {actions}
        <Link
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-contrast hover:bg-primary-hover"
          to="/alunos?convidar=1"
        >
          <Icon name="plus" />
          Convidar aluno
        </Link>
        {onLogout ? (
          <Button disabled={isLoggingOut} onClick={onLogout} variant="secondary">
            <Icon name="logout" />
            {isLoggingOut ? "Saindo..." : "Sair"}
          </Button>
        ) : null}
      </div>
    </header>
  );
}
