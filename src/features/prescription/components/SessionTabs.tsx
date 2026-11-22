import type { KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { MAX_SESSIONS, type SessionDraft } from "@/features/prescription/builder/state";

interface SessionTabsProps {
  sessions: SessionDraft[];
  activeKey: string | null;
  onSelect: (key: string) => void;
  onAdd: () => void;
}

/** Abas das sessões (A, B, C…), com setas do teclado, e o botão "+ Sessão". */
export function SessionTabs({
  sessions,
  activeKey,
  onSelect,
  onAdd,
}: SessionTabsProps) {
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next =
      event.key === "ArrowRight"
        ? index + 1
        : event.key === "ArrowLeft"
          ? index - 1
          : null;
    if (next === null) return;
    const target = sessions[(next + sessions.length) % sessions.length];
    if (!target) return;
    event.preventDefault();
    onSelect(target.key);
    document.getElementById(`sessao-aba-${target.key}`)?.focus();
  };

  return (
    <div className="flex items-end justify-between gap-4 border-b border-border">
      <div
        aria-label="Sessões da ficha"
        className="flex gap-2 overflow-x-auto"
        role="tablist"
      >
        {sessions.map((session, index) => {
          const selected = session.key === activeKey;
          return (
            <button
              aria-controls={`sessao-painel-${session.key}`}
              aria-selected={selected}
              className={`-mb-px border-b-2 px-4 py-3 font-semibold whitespace-nowrap ${selected ? "border-primary text-primary" : "border-transparent text-text-muted hover:text-text"}`}
              id={`sessao-aba-${session.key}`}
              key={session.key}
              onClick={() => onSelect(session.key)}
              onKeyDown={(event) => onKeyDown(event, index)}
              role="tab"
              tabIndex={selected ? 0 : -1}
              type="button"
            >
              {session.name || "Sem nome"}
              {session.subtitle ? ` · ${session.subtitle}` : ""}
            </button>
          );
        })}
      </div>
      <button
        className="mb-2 inline-flex min-h-10 items-center gap-1 px-2 font-semibold text-text-secondary hover:text-primary disabled:opacity-50"
        disabled={sessions.length >= MAX_SESSIONS}
        onClick={onAdd}
        type="button"
      >
        <Icon name="plus" size={18} />
        Sessão
      </button>
    </div>
  );
}
