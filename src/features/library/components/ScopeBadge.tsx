/** Selo do design: "Base" (somente leitura) ou "Meu" (personalizado). */
export function ScopeBadge({ scope }: { scope: "BASE" | "CUSTOM" }) {
  return scope === "BASE" ? (
    <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-text-secondary">
      Base
    </span>
  ) : (
    <span className="rounded-full bg-primary-soft px-3 py-1 text-xs font-semibold text-ink-2">
      Meu
    </span>
  );
}
