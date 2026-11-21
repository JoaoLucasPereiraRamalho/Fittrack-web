import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { ApiError } from "@/api/errors";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import {
  useCreateExercise,
  useEquipment,
  useMuscleGroups,
  type Exercise,
} from "@/features/library/api/exercises";
import {
  MediaUploadError,
  uploadExerciseMedia,
} from "@/features/library/api/upload-media";
import { exerciseFormSchema } from "@/features/library/schemas/exercise-form.schema";
import { AlternativesPicker } from "./AlternativesPicker";
import { MediaDropzone, type MediaUpload } from "./MediaDropzone";

type Errors = Record<string, string>;

function uploadMessage(error: unknown): string {
  if (error instanceof ApiError && error.code === "FILE_TOO_LARGE") {
    return "O arquivo passa de 10 MB.";
  }
  if (error instanceof ApiError && error.code === "UNSUPPORTED_MEDIA_TYPE") {
    return "O conteúdo não é um vídeo MP4 nem uma imagem JPG ou PNG.";
  }
  if (error instanceof MediaUploadError) return "O envio falhou. Tente de novo.";
  return "Não foi possível enviar a mídia. Tente de novo.";
}

function submitMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return "Não foi possível salvar. Tente de novo.";
  switch (error.code) {
    case "EXERCISE_NAME_TAKEN":
      return "Você já tem um exercício com este nome.";
    case "VALIDATION_ERROR":
      return "Revise os campos destacados.";
    default:
      return error.status >= 500
        ? `Algo deu errado do nosso lado. Tente de novo.${error.requestId ? ` (código ${error.requestId})` : ""}`
        : "Não foi possível salvar. Tente de novo.";
  }
}

/** Design: web-exercicio_novo. */
export function ExerciseFormScreen() {
  const navigate = useNavigate();
  const muscleGroups = useMuscleGroups();
  const equipment = useEquipment();
  const create = useCreateExercise();
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [name, setName] = useState("");
  const [muscleGroupKey, setMuscleGroupKey] = useState("");
  const [equipmentKey, setEquipmentKey] = useState("");
  const [instructions, setInstructions] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [alternatives, setAlternatives] = useState<Exercise[]>([]);
  const [upload, setUpload] = useState<MediaUpload>({ status: "idle" });
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => () => abort.current?.abort(), []);

  const sendMedia = (file: File) => {
    abort.current?.abort();
    const controller = new AbortController();
    abort.current = controller;
    setUpload({ status: "uploading", fileName: file.name, percent: 0 });
    uploadExerciseMedia(
      file,
      (percent) => setUpload({ status: "uploading", fileName: file.name, percent }),
      controller.signal,
    ).then(
      (fileId) => setUpload({ status: "ready", fileName: file.name, fileId }),
      (error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setUpload({
          status: "failed",
          fileName: file.name,
          message: uploadMessage(error),
        });
      },
    );
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setMessage(null);
    const parsed = exerciseFormSchema.safeParse({
      name,
      muscleGroupKey,
      equipmentKey,
      instructions: instructions
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      videoUrl,
    });
    if (!parsed.success) {
      const found: Errors = {};
      for (const issue of parsed.error.issues)
        found[String(issue.path[0])] ??= issue.message;
      setErrors(found);
      return;
    }
    if (upload.status === "uploading") {
      setMessage("Espere o envio da mídia terminar.");
      return;
    }
    setErrors({});
    try {
      const exercise = await create.mutateAsync({
        exercise: {
          name: parsed.data.name,
          muscleGroupKey: parsed.data.muscleGroupKey,
          equipmentKey: parsed.data.equipmentKey,
          instructions: parsed.data.instructions,
          videoUrl: parsed.data.videoUrl || null,
          mediaFileId: upload.status === "ready" ? upload.fileId : null,
        },
        alternativeIds: alternatives.map((item) => item.id),
        idempotencyKey,
      });
      void navigate(`/biblioteca?exercicio=${exercise.id}`);
    } catch (error) {
      if (error instanceof ApiError) {
        setErrors(
          Object.fromEntries(
            Object.entries(error.getFieldErrors()).map(([field, list]) => [
              field.split("[")[0] ?? field,
              list[0] ?? "",
            ]),
          ),
        );
      }
      setMessage(submitMessage(error));
    }
  };

  return (
    <form noValidate onSubmit={(event) => void submit(event)}>
      <PageHeader
        actions={
          <>
            <Link
              className="inline-flex min-h-12 items-center rounded-md border border-border bg-surface px-5 font-semibold text-text hover:bg-soft"
              to="/biblioteca"
            >
              Cancelar
            </Link>
            <Button disabled={create.isPending} type="submit">
              {create.isPending ? "Salvando…" : "Salvar exercício"}
            </Button>
          </>
        }
        description="Crie um exercício só seu e use nas fichas."
        title="Novo exercício"
      />
      {message ? (
        <div className="mb-6">
          <Notice role="alert" tone="error">
            {message}
          </Notice>
        </div>
      ) : null}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <section className="grid gap-5 rounded-lg border border-border bg-surface p-6 shadow-sm">
          <Input
            error={errors.name}
            label="Nome do exercício"
            onChange={(event) => setName(event.target.value)}
            value={name}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <Select
              error={errors.muscleGroupKey}
              label="Grupamento principal"
              onChange={setMuscleGroupKey}
              options={muscleGroups.data ?? []}
              value={muscleGroupKey}
            />
            <Select
              error={errors.equipmentKey}
              label="Equipamento"
              onChange={setEquipmentKey}
              options={equipment.data ?? []}
              value={equipmentKey}
            />
          </div>
          <Textarea
            error={errors.instructions}
            hint="Um passo por linha."
            label="Instruções"
            onChange={setInstructions}
            value={instructions}
          />
          <Input
            error={errors.videoUrl}
            hint="Opcional: link do YouTube ou do Vimeo."
            label="Link de vídeo"
            onChange={(event) => setVideoUrl(event.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            type="url"
            value={videoUrl}
          />
          <AlternativesPicker onChange={setAlternatives} selected={alternatives} />
          {errors.exerciseIds ? (
            <p className="text-sm text-error" role="alert">
              {errors.exerciseIds}
            </p>
          ) : null}
          <Notice>Exercícios personalizados não geram badges de força.</Notice>
        </section>
        <MediaDropzone
          onFile={sendMedia}
          onRemove={() => setUpload({ status: "idle" })}
          upload={upload}
        />
      </div>
      {errors.mediaFileId ? (
        <p className="mt-4 text-sm text-error" role="alert">
          {errors.mediaFileId}
        </p>
      ) : null}
    </form>
  );
}

function Select({
  label,
  value,
  options,
  error,
  onChange,
}: {
  label: string;
  value: string;
  options: { key: string; label: string }[];
  error?: string;
  onChange: (value: string) => void;
}) {
  const id = `select-${label.replace(/\s+/g, "-").toLowerCase()}`;
  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold text-text-secondary" htmlFor={id}>
        {label}
      </label>
      <select
        aria-describedby={error ? `${id}-error` : undefined}
        aria-invalid={error ? true : undefined}
        className={`min-h-12 rounded-md border bg-surface px-4 text-text ${error ? "border-error" : "border-border"}`}
        id={id}
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        <option value="">Escolha</option>
        {options.map((option) => (
          <option key={option.key} value={option.key}>
            {option.label}
          </option>
        ))}
      </select>
      {error ? (
        <p className="text-sm text-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Textarea({
  label,
  value,
  hint,
  error,
  onChange,
}: {
  label: string;
  value: string;
  hint?: string;
  error?: string;
  onChange: (value: string) => void;
}) {
  const id = "exercise-instructions";
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
    .filter(Boolean)
    .join(" ");
  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold text-text-secondary" htmlFor={id}>
        {label}
      </label>
      <textarea
        aria-describedby={describedBy || undefined}
        aria-invalid={error ? true : undefined}
        className={`min-h-36 rounded-md border bg-surface px-4 py-3 text-text ${error ? "border-error" : "border-border"}`}
        id={id}
        onChange={(event) => onChange(event.target.value)}
        value={value}
      />
      {hint ? (
        <p className="text-xs text-text-muted" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="text-sm text-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
