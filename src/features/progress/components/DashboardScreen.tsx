import type { ReactNode } from "react";
import { Link } from "react-router";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { formatDate, formatLocalDate } from "@/lib/format-date";
import { useDashboard, type DashboardView } from "@/features/progress/api/progress";

type Alert = DashboardView["alerts"][number];

/** Texto e destino de cada alerta (o motivo vem do servidor; o texto é nosso). */
function describe(alert: Alert): { text: string; tone: string } {
  switch (alert.type) {
    case "HIGH_RPE":
      return {
        text: `Esforço ${alert.rpe} de 10 no treino de ${formatDate(alert.occurredAt)}`,
        tone: "bg-error-bg text-error",
      };
    case "INACTIVE_4_DAYS":
      return {
        text: `${alert.daysSinceLastWorkout} dias sem treinar`,
        tone: "bg-warning-bg text-warning",
      };
    case "NO_MESOCYCLE_NEXT_WEEK":
      return { text: "Sem ficha para a semana que vem", tone: "bg-soft text-text" };
  }
}

/** Design: web-dashboard. Cartões, quem precisa de atenção, vencimentos e atividades recentes. */
export function DashboardScreen({ greeting }: { greeting: ReactNode }) {
  const dashboard = useDashboard();

  if (dashboard.isPending) {
    return (
      <>
        {greeting}
        <LoadingState label="Carregando painel" />
      </>
    );
  }
  if (dashboard.isError) {
    return (
      <>
        {greeting}
        <ErrorState
          message="Não foi possível carregar o painel."
          onRetry={() => void dashboard.refetch()}
          traceId={
            dashboard.error instanceof ApiError ? dashboard.error.requestId : null
          }
        />
      </>
    );
  }
  const { cards, alerts, agenda, recentActivities } = dashboard.data;
  if (cards.activeStudents.value === 0) {
    return (
      <>
        {greeting}
        <EmptyState
          description="Quando seus alunos começarem a treinar, os números da semana aparecem aqui."
          title="Seu painel ainda está vazio"
        >
          <Link
            className="mt-4 inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-contrast hover:bg-primary-hover"
            to="/alunos?convidar=1"
          >
            Convidar o primeiro aluno
          </Link>
        </EmptyState>
      </>
    );
  }

  const summary = [
    {
      label: "Alunos ativos",
      value: String(cards.activeStudents.value),
      hint:
        cards.activeStudents.variationThisMonth > 0
          ? `+${cards.activeStudents.variationThisMonth} neste mês`
          : "Nenhum novo neste mês",
    },
    {
      label: "Treinos hoje",
      value: `${cards.workoutsToday.completed} de ${cards.workoutsToday.expected}`,
      hint: "concluídos entre os alunos com ficha",
    },
    {
      label: "Fichas vencendo",
      value: String(cards.expiringMesocycles.count),
      hint: `nos próximos ${cards.expiringMesocycles.withinDays} dias`,
    },
    {
      label: "Frequência média",
      value: `${cards.averageWeeklyFrequency.value.toLocaleString("pt-BR")} dias`,
      hint: "por aluno nesta semana",
    },
  ];

  return (
    <div className="grid gap-8">
      {greeting}
      <section aria-label="Resumo" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((card) => (
          <div
            className="rounded-lg border border-border bg-surface p-6 shadow-sm"
            key={card.label}
          >
            <p className="text-sm text-text-muted">{card.label}</p>
            <p className="text-3xl font-bold text-text">{card.value}</p>
            <p className="text-sm text-text-secondary">{card.hint}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-8 xl:grid-cols-3">
        <section
          aria-labelledby="atencao-titulo"
          className="grid content-start gap-3 xl:col-span-2"
        >
          <h2 className="text-lg font-bold text-text" id="atencao-titulo">
            Precisam de atenção
          </h2>
          {alerts.length === 0 ? (
            <p className="text-text-muted">Ninguém precisando de atenção agora.</p>
          ) : (
            <ul className="grid gap-2">
              {alerts.map((alert, index) => {
                const { text, tone } = describe(alert);
                return (
                  <li
                    className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface px-4 py-3"
                    key={`${alert.type}-${alert.student.id}-${index}`}
                  >
                    <Link
                      className="font-semibold text-text hover:underline"
                      to={`/alunos/${alert.student.id}`}
                    >
                      {alert.student.name}
                    </Link>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${tone}`}
                    >
                      {text}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <div className="grid content-start gap-8">
          <section aria-labelledby="agenda-titulo" className="grid gap-3">
            <h2 className="text-lg font-bold text-text" id="agenda-titulo">
              Vencimentos de ficha
            </h2>
            {agenda.length === 0 ? (
              <p className="text-text-muted">
                Nenhuma ficha vence nos próximos 14 dias.
              </p>
            ) : (
              <ul className="grid gap-2">
                {agenda.map((entry) => (
                  <li className="text-sm text-text" key={entry.mesocycleId}>
                    <span className="font-semibold">{formatLocalDate(entry.date)}</span>
                    {" · "}
                    <Link
                      className="hover:underline"
                      to={`/alunos/${entry.student.id}?aba=treinos`}
                    >
                      {`${entry.student.name} (${entry.mesocycleName})`}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="atividades-titulo" className="grid gap-3">
            <h2 className="text-lg font-bold text-text" id="atividades-titulo">
              Atividades recentes
            </h2>
            {recentActivities.length === 0 ? (
              <p className="text-text-muted">Nenhum treino concluído ainda.</p>
            ) : (
              <ul className="grid gap-2">
                {recentActivities.map((activity) => (
                  <li className="text-sm text-text" key={activity.sessionId}>
                    <Link
                      className="font-semibold hover:underline"
                      to={`/alunos/${activity.student.id}?aba=evolucao`}
                    >
                      {activity.student.name}
                    </Link>
                    {` concluiu ${activity.workoutName} · ${formatDate(activity.finishedAt)}`}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
