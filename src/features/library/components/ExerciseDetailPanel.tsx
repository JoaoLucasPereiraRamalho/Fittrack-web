import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Icon } from "@/components/ui/Icon";
import { ApiError } from "@/api/errors";
import { useExercise, type ExerciseDetail } from "@/features/library/api/exercises";
import { ScopeBadge } from "./ScopeBadge";

interface ExerciseDetailPanelProps {
  exerciseId: string;
  onSelect: (id: string) => void;
}

/** Painel lateral do design: mídia, como executar, alternativas e selo de badge de força. */
export function ExerciseDetailPanel({
  exerciseId,
  onSelect,
}: ExerciseDetailPanelProps) {
  const exercise = useExercise(exerciseId);

  if (exercise.isPending) return <LoadingState label="Carregando exercício" />;
  if (exercise.isError) {
    const notFound =
      exercise.error instanceof ApiError && exercise.error.status === 404;
    return (
      <ErrorState
        message={
          notFound
            ? "Este exercício não existe mais ou não está visível para você."
            : "Não foi possível abrir o exercício."
        }
        onRetry={() => void exercise.refetch()}
        traceId={exercise.error instanceof ApiError ? exercise.error.requestId : null}
      />
    );
  }

  const detail = exercise.data;
  return (
    <article
      aria-labelledby="exercise-detail-title"
      className="grid gap-5 rounded-lg border border-border bg-surface p-6 shadow-sm"
    >
      <ExerciseMedia exercise={detail} />
      <header className="grid gap-2">
        <div className="flex items-start justify-between gap-3">
          <h2 className="text-2xl font-bold text-text" id="exercise-detail-title">
            {detail.name}
          </h2>
          <ScopeBadge scope={detail.scope} />
        </div>
        <p className="text-text-muted">
          {detail.muscleGroup.label} · {detail.equipment.label}
        </p>
      </header>
      {detail.instructions.length > 0 ? (
        <section aria-labelledby="exercise-instructions">
          <h3
            className="text-sm font-semibold text-text-secondary"
            id="exercise-instructions"
          >
            Como executar
          </h3>
          <ol className="mt-2 grid list-decimal gap-1 pl-5 text-text">
            {detail.instructions.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
      ) : null}
      <section aria-labelledby="exercise-alternatives">
        <h3
          className="text-sm font-semibold text-text-secondary"
          id="exercise-alternatives"
        >
          Alternativas
        </h3>
        {detail.alternatives.length === 0 ? (
          <p className="mt-2 text-sm text-text-muted">Nenhuma alternativa definida.</p>
        ) : (
          <ul className="mt-2 flex flex-wrap gap-2">
            {detail.alternatives.map((alternative) => (
              <li key={alternative.id}>
                <button
                  className="rounded-full border border-border px-4 py-2 text-sm font-semibold text-text hover:border-primary"
                  onClick={() => onSelect(alternative.id)}
                  type="button"
                >
                  {alternative.name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
      {detail.badgeKey ? (
        <p className="flex items-center gap-2 rounded-md bg-primary-soft px-4 py-2 text-sm font-semibold text-ink-2">
          <Icon name="trophy" size={16} />
          Elegível a badge de força
        </p>
      ) : null}
    </article>
  );
}

function ExerciseMedia({ exercise }: { exercise: ExerciseDetail }) {
  if (exercise.mediaUrl && exercise.mediaType?.startsWith("video/")) {
    return (
      <video
        aria-label={`Vídeo: ${exercise.name}`}
        className="aspect-video w-full rounded-md bg-ink"
        controls
        // Vídeo de demonstração, sem fala: mudo, por isso sem legenda.
        muted
        preload="metadata"
        src={exercise.mediaUrl}
      />
    );
  }
  if (exercise.mediaUrl) {
    return (
      <img
        alt={`Demonstração: ${exercise.name}`}
        className="aspect-video w-full rounded-md object-cover"
        src={exercise.mediaUrl}
      />
    );
  }
  return (
    <div className="grid aspect-video place-items-center gap-3 rounded-md bg-soft text-primary">
      <Icon name="video" size={40} />
      {exercise.videoUrl ? (
        <a
          className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          href={exercise.videoUrl}
          rel="noreferrer noopener"
          target="_blank"
        >
          Assistir vídeo
          <Icon name="external" size={16} />
        </a>
      ) : (
        <span className="text-sm text-text-muted">Sem vídeo</span>
      )}
    </div>
  );
}
