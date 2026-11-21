import { useId, useState, type DragEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { checkMedia, MEDIA_TYPES } from "@/features/library/api/upload-media";

export type MediaUpload =
  | { status: "idle" }
  | { status: "uploading"; fileName: string; percent: number }
  | { status: "ready"; fileName: string; fileId: string }
  | { status: "failed"; fileName: string; message: string };

interface MediaDropzoneProps {
  upload: MediaUpload;
  onFile: (file: File) => void;
  onRemove: () => void;
}

const PROBLEM_MESSAGE = {
  type: "Use um vídeo MP4 ou uma imagem JPG ou PNG.",
  size: "O arquivo passa de 10 MB.",
} as const;

/** Design: web-exercicio_novo (painel Mídia). Arrastar ou escolher; progresso do envio. */
export function MediaDropzone({ upload, onFile, onRemove }: MediaDropzoneProps) {
  const inputId = useId();
  const [dragging, setDragging] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);

  const pick = (file: File | undefined) => {
    if (!file) return;
    const found = checkMedia(file);
    setProblem(found ? PROBLEM_MESSAGE[found] : null);
    if (!found) onFile(file);
  };

  const onDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setDragging(false);
    pick(event.dataTransfer.files[0]);
  };

  return (
    <section
      aria-labelledby={`${inputId}-title`}
      className="grid gap-4 rounded-lg border border-border bg-surface p-6 shadow-sm"
    >
      <h2 className="text-lg font-bold text-text" id={`${inputId}-title`}>
        Mídia
      </h2>
      <label
        className={`grid cursor-pointer place-items-center gap-2 rounded-lg border-2 border-dashed p-8 text-center ${dragging ? "border-primary bg-primary-soft" : "border-border"}`}
        htmlFor={inputId}
        onDragLeave={() => setDragging(false)}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDrop={onDrop}
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-soft text-primary">
          <Icon name="video" />
        </span>
        <span className="font-bold text-text">Arraste um vídeo ou imagem</span>
        <span className="text-sm text-text-muted">MP4, JPG ou PNG até 10 MB</span>
        <input
          accept={MEDIA_TYPES.join(",")}
          aria-describedby={problem ? `${inputId}-problem` : undefined}
          className="sr-only"
          disabled={upload.status === "uploading"}
          id={inputId}
          onChange={(event) => {
            pick(event.target.files?.[0]);
            event.target.value = "";
          }}
          type="file"
        />
      </label>
      {problem ? (
        <p className="text-sm text-error" id={`${inputId}-problem`} role="alert">
          {problem}
        </p>
      ) : null}
      {upload.status !== "idle" ? (
        <div className="flex items-center gap-4 rounded-md border border-border p-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-soft text-primary">
            <Icon name="video" />
          </span>
          <div className="grid flex-1 gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-semibold text-text">
                {upload.fileName}
              </span>
              {upload.status === "uploading" ? (
                <span className="text-sm text-text-muted">{upload.percent}%</span>
              ) : null}
            </div>
            {upload.status === "uploading" ? (
              <progress
                aria-label={`Enviando ${upload.fileName}`}
                className="h-2 w-full overflow-hidden rounded-full accent-primary"
                max={100}
                value={upload.percent}
              />
            ) : upload.status === "ready" ? (
              <span className="text-sm text-success">Enviado</span>
            ) : (
              <span className="text-sm text-error" role="alert">
                {upload.message}
              </span>
            )}
          </div>
          {upload.status !== "uploading" ? (
            <button
              className="text-sm font-semibold text-text-muted hover:text-error"
              onClick={onRemove}
              type="button"
            >
              Remover
            </button>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
