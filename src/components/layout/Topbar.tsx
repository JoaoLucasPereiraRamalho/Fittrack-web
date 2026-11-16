import type { Ref } from "react";
import { Button } from "@/components/ui/Button";

interface TopbarProps {
  onMenuClick: () => void;
  isNavigationOpen: boolean;
  menuButtonRef: Ref<HTMLButtonElement>;
}

export function Topbar({ onMenuClick, isNavigationOpen, menuButtonRef }: TopbarProps) {
  return (
    <header className="flex min-h-16 items-center justify-between border-b border-border bg-surface px-4 sm:px-6">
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
      <div aria-hidden="true" className="ml-auto min-h-8 min-w-32" />
    </header>
  );
}
