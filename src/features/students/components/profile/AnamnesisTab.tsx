import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { formatDate } from "@/lib/format-date";
import {
  useStudentAnamnesis,
  type StudentAnamnesis,
} from "@/features/students/api/student-profile";

const LEVEL = {
  BEGINNER: "Iniciante",
  INTERMEDIATE: "Intermediário",
  ADVANCED: "Avançado",
} as const;

function Item({
  label,
  value,
}: {
  label: string;
  value: string | number | null | undefined;
}) {
  return (
    <div className="grid gap-1">
      <dt className="text-sm font-semibold text-text-secondary">{label}</dt>
      <dd className="text-text">
        {value === null || value === undefined || value === "" ? "—" : value}
      </dd>
    </div>
  );
}

const list = (items: string[] | undefined) =>
  items && items.length > 0 ? items.join(", ") : null;

export function AnamnesisTab({ studentId }: { studentId: string }) {
  const anamnesis = useStudentAnamnesis(studentId);
  if (anamnesis.isPending) return <LoadingState label="Carregando anamnese" />;
  if (anamnesis.isError) {
    return (
      <ErrorState
        message="Não foi possível carregar a anamnese."
        onRetry={() => void anamnesis.refetch()}
        traceId={anamnesis.error instanceof ApiError ? anamnesis.error.requestId : null}
      />
    );
  }
  if (!anamnesis.data) {
    return (
      <EmptyState
        description="Quando o aluno preencher a anamnese no app, ela aparece aqui."
        title="Anamnese não preenchida"
      />
    );
  }
  return <AnamnesisDetails anamnesis={anamnesis.data} />;
}

function AnamnesisDetails({ anamnesis }: { anamnesis: StudentAnamnesis }) {
  return (
    <div className="grid gap-6">
      <p className="text-sm text-text-muted">
        Versão {anamnesis.version} · atualizada em {formatDate(anamnesis.updatedAt)} por{" "}
        {anamnesis.updatedBy.name}
      </p>
      {anamnesis.painAlerts.length > 0 ? (
        <ul className="grid gap-2" aria-label="Dores atuais">
          {anamnesis.painAlerts.map((alert) => (
            <li className="rounded-md bg-warning-bg p-4 text-warning" key={alert}>
              {alert}
            </li>
          ))}
        </ul>
      ) : null}
      <section className="rounded-lg border border-border bg-surface p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-text">Objetivo e experiência</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          <Item label="Objetivo" value={anamnesis.objective?.goal} />
          <Item
            label="Dias por semana"
            value={anamnesis.objective?.desiredFrequencyPerWeek}
          />
          <Item
            label="Nível"
            value={
              anamnesis.experience?.level ? LEVEL[anamnesis.experience.level] : null
            }
          />
          <Item label="Anos de treino" value={anamnesis.experience?.yearsTraining} />
        </dl>
      </section>
      <section className="rounded-lg border border-border bg-surface p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-text">Saúde</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          <Item label="Lesões" value={list(anamnesis.health?.injuries)} />
          <Item label="Condições" value={list(anamnesis.health?.conditions)} />
          <Item label="Medicamentos" value={list(anamnesis.health?.medications)} />
          <Item label="Cirurgias" value={list(anamnesis.health?.surgeries)} />
          <Item
            label="Histórico familiar"
            value={list(anamnesis.health?.familyHistory)}
          />
          <Item label="Restrições" value={list(anamnesis.health?.restrictions)} />
        </dl>
      </section>
      <section className="rounded-lg border border-border bg-surface p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-text">Rotina e histórico</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          <Item label="Rotina" value={anamnesis.lifestyle?.routine} />
          <Item label="Horas de sono" value={anamnesis.lifestyle?.sleepHours} />
          <Item
            label="Água por dia (L)"
            value={anamnesis.lifestyle?.waterLitersPerDay}
          />
          <Item label="Suplementos" value={list(anamnesis.lifestyle?.supplements)} />
          <Item label="Histórico de treino" value={anamnesis.previousTraining} />
        </dl>
      </section>
    </div>
  );
}
