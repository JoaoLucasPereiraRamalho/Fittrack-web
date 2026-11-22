import { useState } from "react";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Notice } from "@/components/ui/Notice";
import {
  useDeleteTemplate,
  useTemplate,
  useTemplates,
  type TemplateSummary,
} from "@/features/prescription/api/templates";
import { saveMessage } from "@/features/prescription/builder/api-errors";
import { UseTemplateDialog } from "./UseTemplateDialog";

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

export function describeTemplate(template: TemplateSummary): string {
  return [
    plural(template.sessionCount, "sessão", "sessões"),
    plural(template.itemCount, "exercício", "exercícios"),
    template.weeks ? plural(template.weeks, "semana", "semanas") : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

/** Templates do treinador: ver a estrutura, usar para um aluno ou excluir. */
export function TemplatesScreen() {
  const templates = useTemplates();
  const [using, setUsing] = useState<TemplateSummary | null>(null);
  const [deleting, setDeleting] = useState<TemplateSummary | null>(null);

  return (
    <>
      <PageHeader
        description="Modelos salvos a partir das suas fichas. Use um para começar a ficha de um aluno."
        title="Templates"
      />
      {templates.isPending ? (
        <LoadingState label="Carregando templates" />
      ) : templates.isError ? (
        <ErrorState
          message="Não foi possível carregar seus templates."
          onRetry={() => void templates.refetch()}
          traceId={
            templates.error instanceof ApiError ? templates.error.requestId : null
          }
        />
      ) : templates.data.length === 0 ? (
        <EmptyState
          description='No construtor, use "Salvar como template" numa ficha pronta.'
          title="Nenhum template ainda"
        />
      ) : (
        <ul aria-label="Templates" className="grid gap-4 lg:grid-cols-2">
          {templates.data.map((template) => (
            <TemplateCard
              key={template.id}
              onDelete={() => setDeleting(template)}
              onUse={() => setUsing(template)}
              template={template}
            />
          ))}
        </ul>
      )}
      {using ? (
        <UseTemplateDialog onClose={() => setUsing(null)} template={using} />
      ) : null}
      {deleting ? (
        <DeleteTemplateDialog onClose={() => setDeleting(null)} template={deleting} />
      ) : null}
    </>
  );
}

function TemplateCard({
  template,
  onUse,
  onDelete,
}: {
  template: TemplateSummary;
  onUse: () => void;
  onDelete: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <li className="grid gap-3 rounded-lg border border-border bg-surface p-6 shadow-sm">
      <div>
        <h2 className="text-lg font-bold text-text">{template.name}</h2>
        {template.focus ? (
          <p className="text-sm text-text-secondary">{template.focus}</p>
        ) : null}
        <p className="text-sm text-text-muted">{describeTemplate(template)}</p>
      </div>
      {template.description ? (
        <p className="text-sm text-text">{template.description}</p>
      ) : null}
      {open ? <TemplateSessions id={template.id} /> : null}
      <div className="flex flex-wrap gap-2">
        <Button onClick={onUse}>Usar template</Button>
        <Button
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          variant="secondary"
        >
          {open ? "Ocultar sessões" : "Ver sessões"}
        </Button>
        <Button onClick={onDelete} variant="danger">
          Excluir
        </Button>
      </div>
    </li>
  );
}

function TemplateSessions({ id }: { id: string }) {
  const template = useTemplate(id);
  if (template.isPending) return <LoadingState label="Carregando sessões" />;
  if (template.isError) {
    return (
      <ErrorState
        message="Não foi possível carregar as sessões."
        onRetry={() => void template.refetch()}
        traceId={template.error instanceof ApiError ? template.error.requestId : null}
      />
    );
  }
  return (
    <div className="grid gap-3">
      {template.data.sessions.map((session) => (
        <section aria-label={session.name} className="grid gap-1" key={session.order}>
          <h3 className="text-sm font-bold text-text">
            {session.name}
            {session.subtitle ? ` · ${session.subtitle}` : ""}
          </h3>
          <ol className="grid gap-1 text-sm text-text-secondary">
            {session.items.map((item) => (
              <li key={item.order}>
                {`${item.exercise?.name ?? "Exercício removido"} — ${item.sets} × ${item.repsMin === item.repsMax ? item.repsMin : `${item.repsMin}–${item.repsMax}`}`}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function DeleteTemplateDialog({
  template,
  onClose,
}: {
  template: TemplateSummary;
  onClose: () => void;
}) {
  const remove = useDeleteTemplate();
  return (
    <Dialog onClose={onClose} title="Excluir template">
      <div className="grid gap-4">
        <p className="text-sm text-text">
          {`Excluir ${template.name}? As fichas já criadas com ele não mudam.`}
        </p>
        {remove.isError ? (
          <Notice role="alert" tone="error">
            {saveMessage(remove.error)}
          </Notice>
        ) : null}
        <div className="flex justify-end gap-2">
          <Button onClick={onClose} variant="secondary">
            Cancelar
          </Button>
          <Button
            disabled={remove.isPending}
            onClick={() => remove.mutate(template.id, { onSuccess: onClose })}
            variant="danger"
          >
            {remove.isPending ? "Excluindo…" : "Excluir"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
