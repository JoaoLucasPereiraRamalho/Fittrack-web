import { useState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import {
  useCloneMesocycle,
  useCloneTargets,
  type MesocycleView,
} from "@/features/prescription/api/mesocycles";
import { saveMessage } from "@/features/prescription/builder/api-errors";

export interface ClonedNotice {
  clonedFrom: string;
  removed: string[];
}

/** Clonar para o mesmo aluno ou outro: a cópia vira um rascunho novo e abre no construtor. */
export function CloneDialog({
  mesocycle,
  onClose,
}: {
  mesocycle: MesocycleView;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const clone = useCloneMesocycle(mesocycle.id);
  const students = useCloneTargets();
  const [studentId, setStudentId] = useState(mesocycle.studentId);
  const [name, setName] = useState(`${mesocycle.name} (cópia)`);

  const confirm = () =>
    clone.mutate(
      { studentId, name: name.trim() || undefined },
      {
        onSuccess: (created) => {
          const state: ClonedNotice = {
            clonedFrom: mesocycle.name,
            removed: created.removedItems.map(
              (item) => `${item.exerciseName ?? "Exercício"} (${item.sessionName})`,
            ),
          };
          void navigate(`/fichas/${created.id}`, { state });
        },
      },
    );

  return (
    <Dialog onClose={onClose} title="Clonar ficha">
      <div className="grid gap-4">
        <p className="text-sm text-text-secondary">
          A cópia nasce como rascunho, com a mesma estrutura. A ficha original não muda.
        </p>
        <label className="grid gap-2 text-sm font-semibold text-text-secondary">
          Aluno de destino
          <select
            className="min-h-12 rounded-md border border-border bg-surface px-4 font-normal text-text"
            onChange={(event) => setStudentId(event.target.value)}
            value={studentId}
          >
            {(students.data ?? [])
              .filter((student) => student.linkStatus === "ACTIVE")
              .map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name}
                  {student.id === mesocycle.studentId ? " (mesmo aluno)" : ""}
                </option>
              ))}
            {students.data?.some(
              (student) => student.id === mesocycle.studentId,
            ) ? null : (
              <option value={mesocycle.studentId}>Mesmo aluno</option>
            )}
          </select>
        </label>
        <Input
          label="Nome da cópia"
          onChange={(event) => setName(event.target.value)}
          value={name}
        />
        {clone.isError ? (
          <Notice role="alert" tone="error">
            {saveMessage(clone.error)}
          </Notice>
        ) : null}
        <div className="flex justify-end gap-2">
          <Button onClick={onClose} variant="secondary">
            Cancelar
          </Button>
          <Button disabled={clone.isPending} onClick={confirm}>
            {clone.isPending ? "Clonando…" : "Clonar"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
