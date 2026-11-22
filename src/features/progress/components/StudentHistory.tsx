import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { formatLocalDate } from "@/lib/format-date";
import { useStudentTimeline } from "@/features/progress/api/progress";
import { formatDuration, formatKg } from "@/features/progress/format";

/** Histórico de treinos do aluno: sessões concluídas, com o dia no fuso dele. */
export function StudentHistory({ studentId }: { studentId: string }) {
  const timeline = useStudentTimeline(studentId);

  if (timeline.isPending) return <LoadingState label="Carregando histórico" />;
  if (timeline.isError) {
    return (
      <ErrorState
        message="Não foi possível carregar o histórico de treinos."
        onRetry={() => void timeline.refetch()}
        traceId={timeline.error instanceof ApiError ? timeline.error.requestId : null}
      />
    );
  }
  const items = timeline.data.pages.flatMap((page) => page.data);
  if (items.length === 0) {
    return (
      <EmptyState
        description="Os treinos que o aluno concluir no app aparecem aqui."
        title="Nenhum treino registrado ainda"
      />
    );
  }

  return (
    <section aria-labelledby="historico-titulo" className="grid gap-4">
      <h2 className="text-lg font-bold text-text" id="historico-titulo">
        Histórico de treinos
      </h2>
      <div className="overflow-x-auto rounded-lg border border-border bg-surface shadow-sm">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">
            Sessões concluídas, mais recentes primeiro
          </caption>
          <thead className="text-xs font-semibold text-text-muted">
            <tr className="border-b border-border">
              <th className="px-6 py-3" scope="col">
                Dia
              </th>
              <th className="px-6 py-3" scope="col">
                Treino
              </th>
              <th className="px-6 py-3" scope="col">
                Duração
              </th>
              <th className="px-6 py-3" scope="col">
                Volume
              </th>
              <th className="px-6 py-3" scope="col">
                Esforço
              </th>
              <th className="px-6 py-3" scope="col">
                Observações
              </th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr className="border-b border-border last:border-0" key={item.sessionId}>
                <td className="px-6 py-4 text-text">
                  {formatLocalDate(item.localDate)}
                </td>
                <td className="px-6 py-4 font-semibold text-text">
                  {item.workoutName}
                </td>
                <td className="px-6 py-4 text-text">
                  {formatDuration(item.durationSeconds)}
                </td>
                <td className="px-6 py-4 text-text">{formatKg(item.volumeKg)}</td>
                <td className="px-6 py-4">
                  {item.rpe === null ? (
                    <span className="text-text-muted">—</span>
                  ) : (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${item.highRpe ? "bg-error-bg text-error" : "bg-soft text-text"}`}
                    >
                      {`RPE ${item.rpe}`}
                      {item.highRpe ? (
                        <span className="sr-only"> (esforço muito alto)</span>
                      ) : null}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-text-secondary">
                  {[
                    item.hasSubstitutions ? "Trocou exercício" : null,
                    item.hasNotes ? "Deixou observação" : null,
                  ]
                    .filter(Boolean)
                    .join(" · ") || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {timeline.hasNextPage ? (
        <div className="flex justify-end">
          <Button
            disabled={timeline.isFetchingNextPage}
            onClick={() => void timeline.fetchNextPage()}
            variant="secondary"
          >
            {timeline.isFetchingNextPage ? "Carregando…" : "Carregar mais"}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
