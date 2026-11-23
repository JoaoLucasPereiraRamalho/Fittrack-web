import { useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router";
import { Button } from "@/components/ui/Button";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { formatLocalDate } from "@/lib/format-date";
import {
  useStudentSummary,
  type StudentSummary,
} from "@/features/students/api/student-profile";
import { StudentStatusBadge } from "@/features/students/components/StudentStatusBadge";
import { AnamnesisTab } from "./AnamnesisTab";
import { EndLinkDialog } from "./EndLinkDialog";
import { MeasurementsTab } from "./MeasurementsTab";
import { NotesTab } from "./NotesTab";
import { OverviewTab } from "./OverviewTab";
import { isProfileTab, ProfileTabs, type ProfileTab } from "./ProfileTabs";

const LEVEL = {
  BEGINNER: "Iniciante",
  INTERMEDIATE: "Intermediário",
  ADVANCED: "Avançado",
} as const;

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return `${parts[0]?.[0] ?? ""}${parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : ""}`.toUpperCase();
}

/**
 * Design: web-aluno_visao e abas. A aba fica na URL (?aba=); o cabeçalho e cada aba têm a sua
 * consulta em cache, então trocar de aba não recarrega o resto.
 */
export function StudentProfileScreen({
  studentId,
  workoutsTab,
  evolutionTab,
  achievementsTab,
}: {
  studentId: string;
  /** Conteúdo da aba Treinos, montado pela rota (vem de outra feature). */
  workoutsTab?: ReactNode;
  /** Conteúdo da aba Evolução, montado pela rota (feature progress). */
  evolutionTab?: ReactNode;
  /** Conteúdo da aba Conquistas, montado pela rota (feature gamification, só leitura). */
  achievementsTab?: ReactNode;
}) {
  const [params, setParams] = useSearchParams();
  const raw = params.get("aba");
  const tab: ProfileTab = isProfileTab(raw) ? raw : "visao";
  const summary = useStudentSummary(studentId);
  const [ending, setEnding] = useState(false);

  const changeTab = (next: ProfileTab) =>
    setParams(
      (current) => {
        const updated = new URLSearchParams(current);
        if (next === "visao") updated.delete("aba");
        else updated.set("aba", next);
        return updated;
      },
      { replace: true },
    );

  if (summary.isPending) return <LoadingState label="Carregando aluno" />;
  if (summary.isError) {
    const notFound = summary.error instanceof ApiError && summary.error.status === 404;
    return notFound ? (
      <EmptyState
        description="Este aluno não está na sua carteira."
        title="Aluno não encontrado"
      >
        <Link className="mt-4 inline-block font-semibold text-primary" to="/alunos">
          Voltar para Meus alunos
        </Link>
      </EmptyState>
    ) : (
      <ErrorState
        message="Não foi possível carregar o aluno."
        onRetry={() => void summary.refetch()}
        traceId={summary.error instanceof ApiError ? summary.error.requestId : null}
      />
    );
  }

  return (
    <>
      <nav aria-label="Trilha" className="mb-6 text-sm">
        <Link
          className="text-primary underline underline-offset-2 hover:no-underline"
          to="/alunos"
        >
          Meus alunos
        </Link>
        <span aria-hidden="true" className="mx-2 text-text-muted">
          ›
        </span>
        <span className="text-text-secondary">{summary.data.name}</span>
      </nav>
      <section className="mb-6 rounded-lg border border-border bg-surface p-6 pb-0 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <ProfileHeader summary={summary.data} />
          <Button onClick={() => setEnding(true)} variant="secondary">
            Encerrar acompanhamento
          </Button>
        </div>
        <div className="mt-6">
          <ProfileTabs active={tab} onChange={changeTab} />
        </div>
      </section>
      <div aria-labelledby={`aba-${tab}`} id={`painel-${tab}`} role="tabpanel">
        {tab === "visao" ? <OverviewTab summary={summary.data} /> : null}
        {tab === "anamnese" ? <AnamnesisTab studentId={studentId} /> : null}
        {tab === "medidas" ? <MeasurementsTab studentId={studentId} /> : null}
        {tab === "anotacoes" ? <NotesTab studentId={studentId} /> : null}
        {tab === "treinos"
          ? (workoutsTab ?? (
              <EmptyState
                description="Monte a ficha do aluno no construtor: sessões, exercícios e parâmetros."
                title="Fichas de treino"
              >
                <Link
                  className="mt-4 inline-flex min-h-12 items-center rounded-md bg-primary px-5 font-semibold text-primary-contrast hover:bg-primary-hover"
                  to={`/alunos/${studentId}/fichas/nova`}
                >
                  Nova ficha
                </Link>
              </EmptyState>
            ))
          : null}
        {tab === "evolucao"
          ? (evolutionTab ?? (
              <EmptyState
                description="Gráficos de carga e frequência chegam com o registro das sessões."
                title="Evolução em breve"
              />
            ))
          : null}
        {tab === "conquistas"
          ? (achievementsTab ?? (
              <EmptyState
                description="Sequência, semanas e badges do aluno aparecem aqui."
                title="Conquistas"
              />
            ))
          : null}
      </div>
      {ending ? (
        <EndLinkDialog
          onClose={() => setEnding(false)}
          studentId={studentId}
          studentName={summary.data.name}
        />
      ) : null}
    </>
  );
}

function ProfileHeader({ summary }: { summary: StudentSummary }) {
  const details = [
    summary.age !== null ? `${summary.age} anos` : null,
    summary.goal,
    summary.level ? LEVEL[summary.level] : null,
    `vinculado desde ${formatLocalDate(summary.link.since)}`,
  ].filter(Boolean);
  return (
    <div className="flex flex-wrap items-center gap-6">
      <span
        aria-hidden="true"
        className="grid h-20 w-20 place-items-center rounded-full bg-primary-soft text-2xl font-bold text-primary"
      >
        {initials(summary.name)}
      </span>
      <div className="grid gap-2">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-text">
            {summary.name}
          </h1>
          <StudentStatusBadge reason={summary.statusReason} status={summary.status} />
        </div>
        <p className="text-text-muted">{details.join(" · ")}</p>
      </div>
    </div>
  );
}
