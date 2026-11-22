/** Alternativa ao arrastar: mover uma posição com um clique ou Enter. */
export function MoveButtons({
  label,
  index,
  count,
  onMove,
  direction = "vertical",
}: {
  label: string;
  index: number;
  count: number;
  onMove: (from: number, to: number) => void;
  direction?: "vertical" | "horizontal";
}) {
  const [back, forward] =
    direction === "vertical"
      ? ["para cima", "para baixo"]
      : ["para a esquerda", "para a direita"];
  const [backIcon, forwardIcon] = direction === "vertical" ? ["↑", "↓"] : ["←", "→"];
  const button = (to: number, text: string, icon: string) => (
    <button
      aria-label={`Mover ${label} ${text}`}
      className="grid h-11 w-11 place-items-center rounded-md border border-border text-text hover:bg-soft disabled:opacity-40"
      disabled={to < 0 || to >= count}
      onClick={() => onMove(index, to)}
      type="button"
    >
      <span aria-hidden="true">{icon}</span>
    </button>
  );
  return (
    <div className="flex gap-1 self-center">
      {button(index - 1, back, backIcon)}
      {button(index + 1, forward, forwardIcon)}
    </div>
  );
}
