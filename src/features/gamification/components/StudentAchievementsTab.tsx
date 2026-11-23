import { useId } from "react";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { formatDate, formatLocalDate } from "@/lib/format-date";
import {
  useStudentBadges,
  useStudentGamification,
  useStudentWeeks,
  type Badge,
} from "@/features/gamification/api/gamification";

const traceOf = (error: unknown) =>
  error instanceof ApiError ? error.requestId : null;

const UNIT: Record<Badge["progress"]["unit"], string> = {
  SESSIONS: "treinos",
  WEEKS: "semanas",
  KG: "kg",
};

/**
 * Aba Conquistas do perfil do aluno (design: web-aluno_conquistas). Só leitura (RN12): o
 * treinador vê a sequência, as semanas e os badges como o aluno vê, sem nenhuma ação de edição.
 */
export function StudentAchievementsTab({ studentId }: { studentId: string }) {
  const card = useStudentGamification(studentId);
  if (card.isPending) return <LoadingState label="Carregando conquistas" />;
  if (card.isError) {
    return (
      <ErrorState
        message="Não conseguimos carregar as conquistas do aluno."
        onRetry={() => void card.refetch()}
        traceId={traceOf(card.error)}
      />
    );
  }
  const summary = card.data;
  return (
    <div className="mt-6 flex flex-col gap-8">
      <section aria-label="Resumo da sequência">
        <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Stat label="Sequência atual" value={`${summary.currentStreak} sem.`} />
          <Stat label="Melhor sequência" value={`${summary.bestStreak} sem.`} />
          <Stat label="Semanas concluídas" value={String(summary.completedWeeks)} />
          <Stat
            label="Dias válidos nesta semana"
            value={`${summary.trainedDaysThisWeek} de ${summary.goalDays}`}
          />
        </dl>
      </section>
      <WeeksSection studentId={studentId} />
      <BadgesSection studentId={studentId} />
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <dt className="text-sm text-text-muted">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold">{value}</dd>
    </div>
  );
}

function WeeksSection({ studentId }: { studentId: string }) {
  const titleId = useId();
  const weeks = useStudentWeeks(studentId);
  const items = weeks.data?.pages.flatMap((page) => page.data) ?? [];
  return (
    <section aria-labelledby={titleId}>
      <h2 className="text-lg font-semibold" id={titleId}>
        Semanas
      </h2>
      {weeks.isPending ? <LoadingState label="Carregando semanas" /> : null}
      {weeks.isError ? (
        <ErrorState
          message="Não conseguimos carregar as semanas."
          onRetry={() => void weeks.refetch()}
          traceId={traceOf(weeks.error)}
        />
      ) : null}
      {weeks.isSuccess && items.length === 0 ? (
        <EmptyState
          description="As semanas aparecem quando o aluno finalizar treinos."
          title="Nenhuma semana registrada"
        />
      ) : null}
      {items.length > 0 ? (
        <table className="mt-3 w-full text-left">
          <caption className="sr-only">
            Semanas do aluno, da mais recente para a mais antiga
          </caption>
          <thead className="text-sm text-text-muted">
            <tr>
              <th className="py-2" scope="col">
                Semana
              </th>
              <th className="py-2" scope="col">
                Dias válidos
              </th>
              <th className="py-2" scope="col">
                Situação
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((week) => (
              <tr className="border-t border-border" key={week.weekStart}>
                <td className="py-2">
                  {formatLocalDate(week.weekStart)} a {formatLocalDate(week.weekEnd)}
                </td>
                <td className="py-2">
                  {week.trainedDays} de {week.goalDays}
                </td>
                <td className="py-2">
                  {week.completed
                    ? "Concluída"
                    : week.closed
                      ? "Não concluída"
                      : "Em andamento"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      {weeks.hasNextPage ? (
        <Button
          className="mt-3"
          disabled={weeks.isFetchingNextPage}
          onClick={() => void weeks.fetchNextPage()}
          variant="secondary"
        >
          {weeks.isFetchingNextPage ? "Carregando…" : "Ver semanas anteriores"}
        </Button>
      ) : null}
    </section>
  );
}

function BadgesSection({ studentId }: { studentId: string }) {
  const titleId = useId();
  const badges = useStudentBadges(studentId);
  return (
    <section aria-labelledby={titleId}>
      <h2 className="text-lg font-semibold" id={titleId}>
        Badges
      </h2>
      {badges.isPending ? <LoadingState label="Carregando badges" /> : null}
      {badges.isError ? (
        <ErrorState
          message="Não conseguimos carregar os badges."
          onRetry={() => void badges.refetch()}
          traceId={traceOf(badges.error)}
        />
      ) : null}
      {badges.isSuccess && badges.data.length === 0 ? (
        <EmptyState description="O catálogo de badges está vazio." title="Sem badges" />
      ) : null}
      {badges.isSuccess && badges.data.length > 0 ? (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {badges.data.map((badge) => (
            <BadgeItem badge={badge} key={badge.key} />
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function BadgeItem({ badge }: { badge: Badge }) {
  const unlocked = badge.state === "UNLOCKED";
  const { current, target, unit, percent } = badge.progress;
  return (
    <li
      className={`rounded-lg border p-4 ${unlocked ? "border-primary bg-surface" : "border-border bg-surface-muted"}`}
    >
      <p className="font-semibold">{badge.name}</p>
      {/* O critério aparece sempre: no bloqueado, é o que falta para conquistar. */}
      <p className="mt-1 text-sm text-text-muted">{badge.description}</p>
      {unlocked && badge.unlockedAt ? (
        <p className="mt-2 text-sm font-medium text-primary">
          Conquistado em {formatDate(badge.unlockedAt)}
        </p>
      ) : (
        <div className="mt-3">
          <div
            aria-label={`Progresso de ${badge.name}`}
            aria-valuemax={100}
            aria-valuemin={0}
            aria-valuenow={percent}
            aria-valuetext={`${current} de ${target} ${UNIT[unit]}`}
            className="h-2 overflow-hidden rounded-full bg-border"
            role="progressbar"
          >
            <div className="h-full bg-primary" style={{ width: `${percent}%` }} />
          </div>
          <p className="mt-1 text-sm text-text-muted">
            {current} de {target} {UNIT[unit]}
          </p>
        </div>
      )}
    </li>
  );
}
