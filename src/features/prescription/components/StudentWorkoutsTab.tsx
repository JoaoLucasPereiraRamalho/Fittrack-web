import { Link, useLocation } from "react-router";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Notice } from "@/components/ui/Notice";
import { formatDate, formatLocalDate } from "@/lib/format-date";
import {
  useStudentMesocycles,
  type MesocycleSummary,
} from "@/features/prescription/api/mesocycles";
import type { ActivatedNotice } from "./ActivateDialog";

const GROUPS = [
  { status: "ACTIVE", title: "Treino ativo" },
  { status: "DRAFT", title: "Rascunhos" },
  { status: "ARCHIVED", title: "Arquivados" },
] as const;

/** Aba Treinos do perfil: ativo, rascunhos e arquivados, mais novos primeiro. */
export function StudentWorkoutsTab({ studentId }: { studentId: string }) {
  const mesocycles = useStudentMesocycles(studentId);
  const location = useLocation();
  const activated = (location.state as Partial<ActivatedNotice> | null)
    ?.activatedMesocycle;

  const newLink = (
    <Link
      className="inline-flex min-h-12 items-center rounded-md bg-primary px-5 font-semibold text-primary-contrast hover:bg-primary-hover"
      to={`/alunos/${studentId}/fichas/nova`}
    >
      Nova ficha
    </Link>
  );

  if (mesocycles.isPending) return <LoadingState label="Carregando fichas" />;
  if (mesocycles.isError) {
    return (
      <ErrorState
        message="Não foi possível carregar as fichas."
        onRetry={() => void mesocycles.refetch()}
        traceId={
          mesocycles.error instanceof ApiError ? mesocycles.error.requestId : null
        }
      />
    );
  }
  if (mesocycles.data.length === 0) {
    return (
      <EmptyState
        description="Monte a ficha do aluno no construtor: sessões, exercícios e parâmetros."
        title="Nenhuma ficha ainda"
      >
        <div className="mt-4">{newLink}</div>
      </EmptyState>
    );
  }

  return (
    <div className="grid gap-6">
      {activated ? (
        <Notice role="status" tone="success">
          {activated} está ativo. O aluno já pode ver no app.
        </Notice>
      ) : null}
      <div className="flex justify-end">{newLink}</div>
      {GROUPS.map((group) => {
        const items = mesocycles.data.filter((item) => item.status === group.status);
        if (items.length === 0) return null;
        return (
          <section
            aria-labelledby={`fichas-${group.status}`}
            className="grid gap-3"
            key={group.status}
          >
            <h2 className="text-lg font-bold text-text" id={`fichas-${group.status}`}>
              {group.title}
            </h2>
            <ul className="grid gap-3">
              {items.map((item) => (
                <MesocycleCard item={item} key={item.id} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function MesocycleCard({ item }: { item: MesocycleSummary }) {
  const period =
    item.startsOn && item.endsOn
      ? `${formatLocalDate(item.startsOn)} a ${formatLocalDate(item.endsOn)}`
      : item.startsOn
        ? `desde ${formatLocalDate(item.startsOn)}`
        : "sem datas";
  const when =
    item.status === "ARCHIVED" && item.archivedAt
      ? `arquivada em ${formatDate(item.archivedAt)}`
      : item.status === "ACTIVE" && item.activatedAt
        ? `ativa desde ${formatDate(item.activatedAt)}`
        : `atualizada em ${formatDate(item.updatedAt)}`;
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4 shadow-sm">
      <div>
        <Link className="font-bold text-text hover:underline" to={`/fichas/${item.id}`}>
          {item.name}
        </Link>
        <p className="text-sm text-text-muted">
          {item.sessionCount} sessões · {item.itemCount} exercícios · {period} · {when}
        </p>
      </div>
      <Link
        className="text-sm font-semibold text-primary hover:underline"
        to={`/fichas/${item.id}`}
      >
        {item.status === "DRAFT" ? "Editar" : "Ver"}
      </Link>
    </li>
  );
}
