import { useRef, type KeyboardEvent } from "react";

export const PROFILE_TABS = [
  { id: "visao", label: "Visão geral" },
  { id: "anamnese", label: "Anamnese" },
  { id: "medidas", label: "Medidas" },
  { id: "treinos", label: "Treinos" },
  { id: "evolucao", label: "Evolução" },
  { id: "conquistas", label: "Conquistas" },
  { id: "anotacoes", label: "Anotações" },
] as const;

export type ProfileTab = (typeof PROFILE_TABS)[number]["id"];

export const isProfileTab = (value: string | null): value is ProfileTab =>
  PROFILE_TABS.some((tab) => tab.id === value);

/** Abas acessíveis (padrão WAI-ARIA): setas e Home/End trocam de aba. */
export function ProfileTabs({
  active,
  onChange,
}: {
  active: ProfileTab;
  onChange: (tab: ProfileTab) => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const index = PROFILE_TABS.findIndex((tab) => tab.id === active);
    const last = PROFILE_TABS.length - 1;
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % PROFILE_TABS.length
        : event.key === "ArrowLeft"
          ? (index - 1 + PROFILE_TABS.length) % PROFILE_TABS.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    onChange(PROFILE_TABS[next]!.id);
    refs.current[next]?.focus();
  };

  return (
    <div
      aria-label="Seções do aluno"
      className="flex gap-2 overflow-x-auto border-b border-border"
      role="tablist"
    >
      {PROFILE_TABS.map((tab, index) => {
        const selected = tab.id === active;
        return (
          <button
            aria-controls={`painel-${tab.id}`}
            aria-selected={selected}
            className={`-mb-px border-b-2 px-4 py-3 font-semibold whitespace-nowrap ${selected ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-text"}`}
            id={`aba-${tab.id}`}
            key={tab.id}
            onClick={() => onChange(tab.id)}
            onKeyDown={onKeyDown}
            ref={(element) => {
              refs.current[index] = element;
            }}
            role="tab"
            tabIndex={selected ? 0 : -1}
            type="button"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
