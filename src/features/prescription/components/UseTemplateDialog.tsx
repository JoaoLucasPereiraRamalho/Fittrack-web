import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Notice } from "@/components/ui/Notice";
import { useCloneTargets } from "@/features/prescription/api/mesocycles";
import type { TemplateSummary } from "@/features/prescription/api/templates";
import { saveMessage } from "@/features/prescription/builder/api-errors";
import { useStartFromTemplate } from "./use-template-start";

/** Da tela de templates: escolher o aluno e abrir o rascunho no construtor. */
export function UseTemplateDialog({
  template,
  onClose,
}: {
  template: TemplateSummary;
  onClose: () => void;
}) {
  const students = useCloneTargets();
  const active = (students.data ?? []).filter((s) => s.linkStatus === "ACTIVE");
  const [chosen, setChosen] = useState<string | null>(null);
  const studentId = chosen ?? active[0]?.id ?? "";
  const { start, instantiate } = useStartFromTemplate();

  return (
    <Dialog onClose={onClose} title={`Usar ${template.name}`}>
      <div className="grid gap-4">
        <p className="text-sm text-text-secondary">
          Cria um rascunho para o aluno; mudar a ficha depois não muda o template.
        </p>
        {students.isPending ? (
          <p className="text-sm text-text-muted">Carregando alunos…</p>
        ) : active.length === 0 ? (
          <Notice>Você ainda não tem alunos com vínculo ativo.</Notice>
        ) : (
          <label className="grid gap-2 text-sm font-semibold text-text-secondary">
            Aluno
            <select
              className="min-h-12 rounded-md border border-border bg-surface px-4 font-normal text-text"
              onChange={(event) => setChosen(event.target.value)}
              value={studentId}
            >
              {active.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {instantiate.isError ? (
          <Notice role="alert" tone="error">
            {saveMessage(instantiate.error)}
          </Notice>
        ) : null}
        <div className="flex justify-end gap-2">
          <Button onClick={onClose} variant="secondary">
            Cancelar
          </Button>
          <Button
            disabled={!studentId || instantiate.isPending}
            onClick={() => start(template, studentId)}
          >
            {instantiate.isPending ? "Criando…" : "Criar ficha"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
