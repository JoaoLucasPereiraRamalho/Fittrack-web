import { useSearchParams } from "react-router";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { LineChart } from "@/components/ui/LineChart";
import {
  useStudentProgress,
  type ProgressMetric,
  type ProgressPeriod,
} from "@/features/progress/api/progress";
import { formatKg } from "@/features/progress/format";
import { OneRmCards, OneRmSummary } from "./OneRmSummary";

const METRICS = [
  { value: "VOLUME", label: "Volume semanal" },
  { value: "LOAD", label: "Carga máxima" },
  { value: "ONE_RM", label: "1RM estimado" },
] as const satisfies readonly { value: ProgressMetric; label: string }[];

const PERIODS = [
  { value: "4W", label: "4 semanas" },
  { value: "3M", label: "3 meses" },
  { value: "6M", label: "6 meses" },
  { value: "ALL", label: "Tudo" },
] as const satisfies readonly { value: ProgressPeriod; label: string }[];

const pick = <T extends string>(
  raw: string | null,
  options: readonly { value: T }[],
  fallback: T,
): T => options.find((option) => option.value === raw)?.value ?? fallback;

/** Gráficos de evolução; métrica, período e exercício ficam na URL (?metrica=&periodo=&exercicio=). */
export function StudentProgress({ studentId }: { studentId: string }) {
  const [params, setParams] = useSearchParams();
  const metric = pick(params.get("metrica"), METRICS, "VOLUME");
  const period = pick(params.get("periodo"), PERIODS, "4W");
  const exerciseId = params.get("exercicio");
  const progress = useStudentProgress(studentId, { metric, period, exerciseId });
  // A lista de exercícios vem com o volume (sempre disponível); escolher um ativa a carga.
  const catalog = useStudentProgress(studentId, {
    metric: "VOLUME",
    period,
    exerciseId: null,
  });
  const exercises = catalog.data?.availableExercises ?? [];

  const set = (key: string, value: string | null) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );

  return (
    <section aria-labelledby="evolucao-titulo" className="grid gap-4">
      <h2 className="text-lg font-bold text-text" id="evolucao-titulo">
        Evolução
      </h2>
      <div className="flex flex-wrap items-end gap-4">
        <label className="grid gap-1 text-sm font-semibold text-text-secondary">
          Métrica
          <select
            className="min-h-11 rounded-md border border-border bg-surface px-3 font-normal text-text"
            onChange={(event) =>
              set(
                "metrica",
                event.target.value === "VOLUME" ? null : event.target.value,
              )
            }
            value={metric}
          >
            {METRICS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1 text-sm font-semibold text-text-secondary">
          Período
          <select
            className="min-h-11 rounded-md border border-border bg-surface px-3 font-normal text-text"
            onChange={(event) =>
              set("periodo", event.target.value === "4W" ? null : event.target.value)
            }
            value={period}
          >
            {PERIODS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        {metric !== "VOLUME" ? (
          <label className="grid gap-1 text-sm font-semibold text-text-secondary">
            Exercício
            <select
              className="min-h-11 rounded-md border border-border bg-surface px-3 font-normal text-text"
              onChange={(event) => set("exercicio", event.target.value || null)}
              value={exerciseId ?? ""}
            >
              <option value="">Escolha o exercício</option>
              {exercises.map((exercise) => (
                <option key={exercise.id} value={exercise.id}>
                  {exercise.name}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>
      {metric !== "VOLUME" && !exerciseId ? (
        <EmptyState
          description={
            exercises.length === 0
              ? "O aluno ainda não registrou séries."
              : "Escolha um exercício para ver a evolução dele por semana."
          }
          title="Qual exercício?"
        />
      ) : progress.isPending ? (
        <LoadingState label="Carregando evolução" />
      ) : progress.isError ? (
        <ErrorState
          message="Não foi possível carregar a evolução."
          onRetry={() => void progress.refetch()}
          traceId={progress.error instanceof ApiError ? progress.error.requestId : null}
        />
      ) : (
        <div className="grid gap-4 rounded-lg border border-border bg-surface p-6 shadow-sm">
          {progress.data.estimatedOneRepMax ? (
            <OneRmSummary estimate={progress.data.estimatedOneRepMax} />
          ) : null}
          {metric === "VOLUME" ? (
            <OneRmCards cards={progress.data.cards.oneRm} />
          ) : null}
          <p className="text-sm text-text-secondary">
            {progress.data.variationPercent === null
              ? "Sem período anterior para comparar."
              : `${progress.data.variationPercent > 0 ? "+" : ""}${progress.data.variationPercent.toLocaleString("pt-BR")}% em relação ao período anterior.`}
          </p>
          <LineChart
            formatValue={formatKg}
            points={progress.data.points.map((p) => ({
              label: p.label,
              value: p.value,
            }))}
            title={
              metric === "VOLUME"
                ? "Volume por semana (carga × repetições)"
                : `${metric === "LOAD" ? "Carga máxima" : "1RM estimado"} por semana · ${exercises.find((e) => e.id === exerciseId)?.name ?? "exercício"}`
            }
          />
          <p className="text-sm text-text-muted">
            {`${progress.data.cards.completedSessionsThisMonth} treinos concluídos neste mês`}
          </p>
        </div>
      )}
    </section>
  );
}
