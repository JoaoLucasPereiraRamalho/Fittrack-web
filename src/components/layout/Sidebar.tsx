import { useEffect, useRef } from "react";
import { NavLink } from "react-router";

interface SidebarProps {
  isOpen: boolean;
  onNavigate: () => void;
}

const navigationItems = [
  { label: "Dashboard", to: "/", end: true },
  { label: "Alunos", to: "/alunos" },
  { label: "Biblioteca", to: "/biblioteca" },
  { label: "Treinos e templates", to: "/treinos" },
  { label: "Mensagens", to: "/mensagens" },
  { label: "Configurações", to: "/configuracoes" },
];

export function Sidebar({ isOpen, onNavigate }: SidebarProps) {
  const firstNavigationLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (isOpen) {
      firstNavigationLink.current?.focus();
    }
  }, [isOpen]);

  return (
    <aside
      aria-label="Navegação do treinador"
      className="fixed inset-y-0 left-0 z-30 hidden w-72 -translate-x-full border-r border-border bg-surface p-5 transition-transform data-[open=true]:block data-[open=true]:translate-x-0 md:static md:block md:translate-x-0"
      data-open={isOpen}
    >
      <NavLink className="mb-8 block text-lg font-semibold" onClick={onNavigate} to="/">
        FitTrack Pro
      </NavLink>
      <nav aria-label="Navegação principal" id="primary-navigation">
        <ul className="grid gap-1">
          {navigationItems.map(({ label, to, end }) => (
            <li key={to}>
              <NavLink
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2 text-sm ${isActive ? "bg-surface-muted font-semibold" : "text-text-muted hover:bg-surface-muted hover:text-text"}`
                }
                end={end}
                onClick={onNavigate}
                ref={to === "/" ? firstNavigationLink : undefined}
                to={to}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
