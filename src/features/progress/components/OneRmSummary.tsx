import { formatLocalDate } from "@/lib/format-date";
import type { ProgressView } from "@/features/progress/api/progress";
import { formatKg } from "@/features/progress/format";

type Estimate = NonNullable<ProgressView["estimatedOneRepMax"]>;
type Card = ProgressView["cards"]["oneRm"][number];

const missing = (count: number) =>
  count === 1 ? "Falta 1 treino" : `Faltam ${count} treinos`;
const missingText = (count: number) =>
  `${missing(count)} com este exercício nas últimas 4 semanas para estimar.`;

/** 1RM estimado de um exercício (calculado no servidor): o valor com aviso, ou o que falta. */
export function OneRmSummary({ estimate }: { estimate: Estimate }) {
  if (estimate.valueKg === null || !estimate.basedOn) {
    return (
      <div className="rounded-md bg-soft p-4">
        <p className="font-semibold text-text">1RM estimado: ainda sem base</p>
        <p className="text-sm text-text-secondary">
          {missingText(estimate.missingExecutions)}
        </p>
      </div>
    );
  }
  const { basedOn } = estimate;
  return (
    <div className="rounded-md bg-primary-soft p-4">
      <p className="font-semibold text-text">
        {`1RM estimado: ${formatKg(estimate.valueKg)}`}{" "}
        <span className="text-xs font-normal text-text-secondary">(estimativa)</span>
      </p>
      <p className="text-sm text-text-secondary">
        {`Pela fórmula de Epley, a partir de ${formatKg(basedOn.loadKg)} × ${basedOn.reps} em ${formatLocalDate(basedOn.localDate)}.`}
      </p>
    </div>
  );
}

/** Cartões de 1RM dos exercícios feitos mais recentemente. */
export function OneRmCards({ cards }: { cards: Card[] }) {
  if (cards.length === 0) return null;
  return (
    <ul aria-label="1RM estimado por exercício" className="grid gap-3 sm:grid-cols-3">
      {cards.map((card) => (
        <li className="rounded-md border border-border p-4" key={card.exerciseId}>
          <p className="text-sm text-text-secondary">{card.exerciseName}</p>
          {card.valueKg === null ? (
            <p className="text-sm text-text-muted">
              {`Sem estimativa: ${missing(card.missingExecutions).toLowerCase()}`}
            </p>
          ) : (
            <p className="text-xl font-bold text-text">
              {formatKg(card.valueKg)}{" "}
              <span className="text-xs font-normal text-text-muted">estimativa</span>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}
