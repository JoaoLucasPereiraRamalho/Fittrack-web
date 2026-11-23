import { useState, type FormEvent } from "react";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { formatDate } from "@/lib/format-date";
import {
  useNoteMutations,
  useTrainerNotes,
  type TrainerNote,
} from "@/features/students/api/student-profile";

/** Design: web-aluno_notas. Só o treinador autor vê; o aluno nunca. */
export function NotesTab({ studentId }: { studentId: string }) {
  const notes = useTrainerNotes(studentId);
  const { create, update, remove } = useNoteMutations(studentId);
  const [content, setContent] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (content.trim() === "") {
      setError("Escreva a anotação antes de salvar.");
      return;
    }
    setError(null);
    try {
      await create.mutateAsync(content.trim());
      setContent("");
    } catch {
      setError("Não foi possível salvar a anotação. Tente de novo.");
    }
  };

  const items = notes.data?.pages.flatMap((page) => page.data) ?? [];

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <section
        aria-labelledby="notas-titulo"
        className="rounded-lg border border-border bg-surface p-6 shadow-sm"
      >
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold text-text" id="notas-titulo">
            Anotações privadas
          </h2>
          <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-text-secondary">
            Só você vê
          </span>
        </div>
        {notes.isPending ? (
          <LoadingState label="Carregando anotações" />
        ) : notes.isError ? (
          <ErrorState
            message="Não foi possível carregar as anotações."
            onRetry={() => void notes.refetch()}
            traceId={notes.error instanceof ApiError ? notes.error.requestId : null}
          />
        ) : items.length === 0 ? (
          <EmptyState
            description="Registre aqui o que só você precisa lembrar."
            title="Nenhuma anotação"
          />
        ) : (
          <ul className="grid">
            {items.map((note) => (
              <NoteItem
                key={note.id}
                note={note}
                onDelete={() => remove.mutate(note.id)}
                onSave={(text) =>
                  update.mutateAsync({ noteId: note.id, content: text })
                }
              />
            ))}
          </ul>
        )}
      </section>
      <form
        aria-labelledby="nova-nota"
        className="grid gap-4 rounded-lg border border-border bg-surface p-6 shadow-sm"
        noValidate
        onSubmit={(event) => void submit(event)}
      >
        <h2 className="text-lg font-bold text-text" id="nova-nota">
          Nova anotação
        </h2>
        <label className="grid gap-2 text-sm font-semibold text-text-secondary">
          Texto
          <textarea
            aria-describedby={error ? "nova-nota-erro" : undefined}
            aria-invalid={error ? true : undefined}
            className="min-h-36 rounded-md border border-border bg-surface px-4 py-3 font-normal text-text"
            maxLength={5000}
            onChange={(event) => setContent(event.target.value)}
            value={content}
          />
        </label>
        {error ? (
          <p className="text-sm text-error" id="nova-nota-erro" role="alert">
            {error}
          </p>
        ) : null}
        <Notice>O aluno nunca vê estas anotações.</Notice>
        <Button disabled={create.isPending} type="submit">
          {create.isPending ? "Salvando…" : "Salvar anotação"}
        </Button>
      </form>
    </div>
  );
}

function NoteItem({
  note,
  onSave,
  onDelete,
}: {
  note: TrainerNote;
  onSave: (content: string) => Promise<unknown>;
  onDelete: () => void;
}) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(note.content);
  return (
    <li className="grid gap-2 border-b border-border py-4 last:border-0">
      <span className="text-sm font-semibold text-text-muted">
        {formatDate(note.createdAt)}
      </span>
      {editing ? (
        <>
          <label className="sr-only" htmlFor={`nota-${note.id}`}>
            Editar anotação de {formatDate(note.createdAt)}
          </label>
          <textarea
            className="min-h-24 rounded-md border border-border bg-surface px-4 py-3 text-text"
            id={`nota-${note.id}`}
            onChange={(event) => setText(event.target.value)}
            value={text}
          />
          <div className="flex gap-2">
            <Button
              onClick={() => void onSave(text.trim()).then(() => setEditing(false))}
              size="md"
            >
              Salvar
            </Button>
            <Button onClick={() => setEditing(false)} variant="ghost">
              Cancelar
            </Button>
          </div>
        </>
      ) : (
        <>
          <p className="whitespace-pre-line text-text">{note.content}</p>
          <div className="flex gap-4 text-sm font-semibold">
            <button
              className="text-primary underline underline-offset-2 hover:no-underline"
              onClick={() => setEditing(true)}
              type="button"
            >
              Editar
            </button>
            <button
              className="text-error hover:underline"
              onClick={onDelete}
              type="button"
            >
              Apagar
            </button>
          </div>
        </>
      )}
    </li>
  );
}
