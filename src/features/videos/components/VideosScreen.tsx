import { useId, useState } from "react";
import { useSearchParams } from "react-router";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { formatDate } from "@/lib/format-date";
import {
  useReviewVideo,
  useStudentOptions,
  useVideo,
  useVideos,
  type VideoFilters,
  type VideoItem,
} from "@/features/videos/api/videos";

const traceOf = (error: unknown) =>
  error instanceof ApiError ? error.requestId : null;

const STATUS = {
  pendentes: "PENDING_REVIEW",
  revisados: "REVIEWED",
} as const;
type StatusParam = keyof typeof STATUS | "todos";

const formatTime = (iso: string) =>
  new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(
    new Date(iso),
  );
const formatDuration = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

function StatusBadge({ status }: { status: VideoItem["status"] }) {
  const pending = status === "PENDING_REVIEW";
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-semibold ${pending ? "bg-primary-soft text-text" : "bg-success-bg text-success"}`}
    >
      {pending ? "Aguardando revisão" : "Revisado"}
    </span>
  );
}

/**
 * Aba Vídeos: o que os alunos enviaram para análise de técnica. Filtros e vídeo aberto ficam na
 * URL (recarregar ou compartilhar o link volta ao mesmo lugar).
 */
export function VideosScreen() {
  const [params, setParams] = useSearchParams();
  const statusParam = (params.get("status") ?? "pendentes") as StatusParam;
  const filters: VideoFilters = {
    studentId: params.get("aluno"),
    status: statusParam === "todos" ? null : (STATUS[statusParam] ?? null),
    month: params.get("mes"),
  };
  const selectedId = params.get("video");
  const videos = useVideos(filters);
  const students = useStudentOptions();

  const setParam = (key: string, value: string | null) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        if (key !== "video") next.delete("video");
        return next;
      },
      { replace: true },
    );

  const items = videos.data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
      <section aria-labelledby="videos-list-title" className="grid content-start gap-4">
        <h2 className="sr-only" id="videos-list-title">
          Vídeos recebidos
        </h2>
        <div aria-label="Situação" className="flex flex-wrap gap-2" role="group">
          {(
            [
              ["pendentes", "Aguardando revisão"],
              ["revisados", "Revisados"],
              ["todos", "Todos"],
            ] as const
          ).map(([value, label]) => (
            <button
              aria-pressed={statusParam === value}
              className={`min-h-11 rounded-full border px-4 text-sm font-medium ${statusParam === value ? "border-primary bg-primary text-primary-contrast" : "border-border bg-surface text-text hover:bg-soft"}`}
              key={value}
              onClick={() => setParam("status", value === "pendentes" ? null : value)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <label className="grid gap-1 text-sm text-text-muted">
            Aluno
            <select
              className="min-h-11 rounded-md border border-border bg-surface px-3 text-text"
              onChange={(event) => setParam("aluno", event.target.value || null)}
              value={filters.studentId ?? ""}
            >
              <option value="">Todos os alunos</option>
              {students.data?.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm text-text-muted">
            Mês do envio
            <input
              className="min-h-11 rounded-md border border-border bg-surface px-3 text-text"
              onChange={(event) => setParam("mes", event.target.value || null)}
              type="month"
              value={filters.month ?? ""}
            />
          </label>
        </div>

        {videos.isPending ? (
          <LoadingState label="Carregando vídeos" />
        ) : videos.isError ? (
          <ErrorState
            message="Não conseguimos carregar os vídeos."
            onRetry={() => void videos.refetch()}
            traceId={traceOf(videos.error)}
          />
        ) : items.length === 0 ? (
          <EmptyState
            description={
              filters.status === "PENDING_REVIEW" &&
              !filters.studentId &&
              !filters.month
                ? "Quando um aluno enviar um vídeo de técnica, ele aparece aqui."
                : "Nenhum vídeo com esses filtros."
            }
            title={
              filters.status === "PENDING_REVIEW" ? "Nada para revisar" : "Nenhum vídeo"
            }
          />
        ) : (
          <>
            <ul className="grid gap-2">
              {items.map((video) => (
                <li key={video.id}>
                  <button
                    aria-current={video.id === selectedId ? "true" : undefined}
                    className={`grid w-full gap-1 rounded-lg border p-4 text-left ${video.id === selectedId ? "border-primary bg-primary-soft" : "border-border bg-surface hover:bg-soft"}`}
                    onClick={() => setParam("video", video.id)}
                    type="button"
                  >
                    <span className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-text">
                        {video.student.name}
                      </span>
                      <StatusBadge status={video.status} />
                    </span>
                    <span className="text-sm text-text">{video.exercise.name}</span>
                    <span className="text-xs text-text-muted">
                      {formatDate(video.createdAt)} às {formatTime(video.createdAt)} ·{" "}
                      {formatDuration(video.durationSeconds)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
            {videos.hasNextPage ? (
              <Button
                disabled={videos.isFetchingNextPage}
                onClick={() => void videos.fetchNextPage()}
                variant="secondary"
              >
                {videos.isFetchingNextPage ? "Carregando…" : "Carregar mais"}
              </Button>
            ) : null}
          </>
        )}
      </section>

      <section aria-label="Vídeo selecionado" className="min-w-0">
        {selectedId ? (
          <VideoReview key={selectedId} videoId={selectedId} />
        ) : (
          <div className="rounded-lg border border-dashed border-border p-8 text-center text-text-muted">
            <h2 className="font-semibold text-text" id="video-detail-title">
              Selecione um vídeo
            </h2>
            <p className="mt-1 text-sm">
              Escolha um vídeo da lista para assistir e revisar.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function VideoReview({ videoId }: { videoId: string }) {
  const video = useVideo(videoId);

  if (video.isPending) return <LoadingState label="Carregando vídeo" />;
  if (video.isError) {
    return (
      <ErrorState
        message={
          video.error instanceof ApiError && video.error.status === 404
            ? "Este vídeo não está mais disponível."
            : "Não conseguimos abrir o vídeo."
        }
        onRetry={() => void video.refetch()}
        traceId={traceOf(video.error)}
      />
    );
  }
  const data = video.data;

  return (
    <article className="grid gap-4 rounded-lg border border-border bg-surface p-5">
      <header className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold text-text" id="video-detail-title">
            {data.exercise.name}
          </h2>
          <p className="text-sm text-text-muted">
            {data.student.name} · {formatDate(data.createdAt)} às{" "}
            {formatTime(data.createdAt)}
          </p>
        </div>
        <StatusBadge status={data.status} />
      </header>
      {data.playbackUrl ? (
        <video
          aria-label={`Vídeo de ${data.student.name}: ${data.exercise.name}`}
          className="aspect-video w-full rounded-md bg-ink"
          controls
          // Gravação de execução: começa sem som (o treinador liga nos controles se quiser).
          muted
          playsInline
          preload="metadata"
          src={data.playbackUrl}
        />
      ) : null}
      {data.note ? (
        <div>
          <h3 className="text-sm font-semibold text-text">Observação do aluno</h3>
          <p className="text-sm text-text">{data.note}</p>
        </div>
      ) : null}
      <ReviewForm
        initialFeedback={data.feedback ?? ""}
        reviewed={data.status === "REVIEWED"}
        videoId={data.id}
      />
    </article>
  );
}

function ReviewForm({
  videoId,
  initialFeedback,
  reviewed,
}: {
  videoId: string;
  initialFeedback: string;
  reviewed: boolean;
}) {
  const review = useReviewVideo(videoId);
  const [feedback, setFeedback] = useState(initialFeedback);
  const [saved, setSaved] = useState(false);
  const feedbackId = useId();

  return (
    <form
      className="grid gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(false);
        review.mutate(feedback, { onSuccess: () => setSaved(true) });
      }}
    >
      <label className="text-sm font-semibold text-text" htmlFor={feedbackId}>
        Comentário para o aluno (opcional)
      </label>
      <textarea
        className="min-h-28 rounded-md border border-border bg-surface p-3 text-text"
        id={feedbackId}
        maxLength={2000}
        onChange={(event) => setFeedback(event.target.value)}
        value={feedback}
      />
      <div aria-live="polite">
        {saved ? (
          <Notice role="status" tone="success">
            Revisão salva. O aluno foi avisado.
          </Notice>
        ) : null}
        {review.isError ? (
          <Notice role="alert" tone="error">
            Não foi possível salvar a revisão. Tente de novo.
          </Notice>
        ) : null}
      </div>
      <Button disabled={review.isPending} type="submit">
        {review.isPending
          ? "Salvando…"
          : reviewed
            ? "Atualizar comentário"
            : "Marcar como revisado"}
      </Button>
    </form>
  );
}
