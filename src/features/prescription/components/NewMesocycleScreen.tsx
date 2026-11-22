import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import { useCreateMesocycle } from "@/features/prescription/api/mesocycles";
import { useTemplates } from "@/features/prescription/api/templates";
import { fieldErrorsOf, saveMessage } from "@/features/prescription/builder/api-errors";
import { describeTemplate } from "./TemplatesScreen";
import { useStartFromTemplate } from "./use-template-start";

/** Começa uma ficha para o aluno: do zero (só o nome) ou a partir de um template. */
export function NewMesocycleScreen({ studentId }: { studentId: string }) {
  const navigate = useNavigate();
  const create = useCreateMesocycle();
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (name.trim() === "") {
      setError("Dê um nome à ficha.");
      return;
    }
    setError(null);
    try {
      const created = await create.mutateAsync({
        idempotencyKey,
        body: {
          studentId,
          name: name.trim(),
          sessions: [{ name: "Treino A", order: 1, items: [] }],
        },
      });
      void navigate(`/fichas/${created.id}`, { replace: true });
    } catch (failure) {
      setError(fieldErrorsOf(failure).name ?? null);
      setMessage(saveMessage(failure));
    }
  }

  return (
    <div className="grid max-w-xl gap-8">
      <form className="grid gap-6" noValidate onSubmit={(event) => void submit(event)}>
        <PageHeader
          description="Dê um nome; sessões e exercícios vêm no construtor."
          title="Nova ficha"
        />
        {message ? (
          <Notice role="alert" tone="error">
            {message}
          </Notice>
        ) : null}
        <Input
          error={error ?? undefined}
          label="Nome da ficha"
          onChange={(event) => setName(event.target.value)}
          placeholder="Ex.: Hipertrofia ABC"
          value={name}
        />
        <div>
          <Button disabled={create.isPending} type="submit">
            {create.isPending ? "Criando…" : "Criar e abrir o construtor"}
          </Button>
        </div>
      </form>
      <TemplatePicker studentId={studentId} />
    </div>
  );
}

/** "Usar template": um clique cria o rascunho para este aluno e abre o construtor. */
function TemplatePicker({ studentId }: { studentId: string }) {
  const templates = useTemplates();
  const { start, instantiate } = useStartFromTemplate();
  if (!templates.data || templates.data.length === 0) return null;
  return (
    <section aria-labelledby="usar-template" className="grid gap-3">
      <h2 className="text-lg font-bold text-text" id="usar-template">
        Ou comece de um template
      </h2>
      {instantiate.isError ? (
        <Notice role="alert" tone="error">
          {saveMessage(instantiate.error)}
        </Notice>
      ) : null}
      <ul className="grid gap-2">
        {templates.data.map((template) => (
          <li
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-surface p-4"
            key={template.id}
          >
            <span>
              <span className="block font-bold text-text">{template.name}</span>
              <span className="text-sm text-text-muted">
                {describeTemplate(template)}
              </span>
            </span>
            <Button
              aria-label={`Usar template ${template.name}`}
              disabled={instantiate.isPending}
              onClick={() => start(template, studentId)}
              variant="secondary"
            >
              Usar template
            </Button>
          </li>
        ))}
      </ul>
    </section>
  );
}
