import { useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Icon, type IconName } from "@/components/ui/Icon";

interface SidebarProps {
  isOpen: boolean;
  onNavigate: () => void;
  userName?: string | null;
  /** Número ao lado do item, por caminho (0 ou ausente não mostra nada). */
  badges?: Record<string, number>;
}

const navigationItems: { label: string; to: string; icon: IconName; end?: boolean }[] =
  [
    { label: "Dashboard", to: "/", icon: "home", end: true },
    { label: "Meus alunos", to: "/alunos", icon: "users" },
    { label: "Treinos", to: "/treinos", icon: "pencil" },
    { label: "Biblioteca", to: "/biblioteca", icon: "layers" },
    { label: "Vídeos", to: "/videos", icon: "video" },
    { label: "Mensagens", to: "/mensagens", icon: "message" },
    { label: "Configurações", to: "/configuracoes", icon: "sliders" },
  ];

function initials(name: string): string {
  const words = name.trim().split(/\s+/);
  return `${words[0]?.[0] ?? ""}${words.length > 1 ? (words.at(-1)?.[0] ?? "") : ""}`.toUpperCase();
}

/** Design: menu lateral escuro do web-dashboard. */
export function Sidebar({
  isOpen,
  onNavigate,
  userName = null,
  badges = {},
}: SidebarProps) {
  const firstNavigationLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (isOpen) {
      firstNavigationLink.current?.focus();
    }
  }, [isOpen]);

  return (
    <aside
      aria-label="Navegação do treinador"
      className="fixed inset-y-0 left-0 z-30 hidden w-64 -translate-x-full flex-col bg-ink p-5 text-ink-text transition-transform data-[open=true]:flex data-[open=true]:translate-x-0 md:static md:flex md:translate-x-0"
      data-open={isOpen}
    >
      <NavLink className="mb-8 block" onClick={onNavigate} to="/">
        <BrandLogo inverted />
        <span className="sr-only">Ir para o Dashboard</span>
      </NavLink>
      <nav aria-label="Navegação principal" className="flex-1" id="primary-navigation">
        <ul className="grid gap-1">
          {navigationItems.map(({ label, to, end, icon }) => (
            <li key={to}>
              <NavLink
                className={({ isActive }) =>
                  `flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium ${isActive ? "bg-primary text-primary-contrast" : "hover:bg-ink-2 hover:text-on-ink"}`
                }
                end={end}
                onClick={onNavigate}
                ref={to === "/" ? firstNavigationLink : undefined}
                to={to}
              >
                <Icon name={icon} />
                {label}
                {badges[to] ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="ml-auto rounded-full bg-primary-soft px-2 text-xs font-bold text-text"
                    >
                      {badges[to]}
                    </span>
                    <span className="sr-only">
                      {`, ${badges[to]} ${badges[to] === 1 ? "pendente" : "pendentes"}`}
                    </span>
                  </>
                ) : null}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      {userName ? (
        <div className="mt-6 flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-10 place-items-center rounded-full bg-primary-soft text-sm font-bold text-text"
          >
            {initials(userName)}
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold text-on-ink">{userName}</span>
            <span className="block text-xs">Treinador</span>
          </span>
        </div>
      ) : null}
    </aside>
  );
}
