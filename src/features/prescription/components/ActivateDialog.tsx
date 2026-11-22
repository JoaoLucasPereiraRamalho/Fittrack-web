import { useNavigate } from "react-router";
import { ApiError } from "@/api/errors";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Notice } from "@/components/ui/Notice";
import { formatLocalDate } from "@/lib/format-date";
import {
  useActivateMesocycle,
  useStudentMesocycles,
  type MesocycleView,
} from "@/features/prescription/api/mesocycles";
import { fieldErrorsOf } from "@/features/prescription/builder/api-errors";

export interface ActivatedNotice {
  activatedMesocycle: string;
}

/**
 * Confirmação de ativar: diz qual ficha será arquivada e quando começa. A API valida de novo;
 * problemas de validação voltam como lista no próprio diálogo.
 */
export function ActivateDialog({
  mesocycle,
  onClose,
}: {
  mesocycle: MesocycleView;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const activate = useActivateMesocycle(mesocycle.id);
  const history = useStudentMesocycles(mesocycle.studentId);
  const current = history.data?.find(
    (item) => item.status === "ACTIVE" && item.id !== mesocycle.id,
  );
  const problems = Object.values(fieldErrorsOf(activate.error));

  const confirm = () =>
    activate.mutate(undefined, {
      onSuccess: () => {
        const state: ActivatedNotice = { activatedMesocycle: mesocycle.name };
        void navigate(`/alunos/${mesocycle.studentId}?aba=treinos`, { state });
      },
    });

  return (
    <Dialog onClose={onClose} title="Ativar treino">
      <div className="grid gap-4">
        <p className="text-text">
          O aluno passa a ver <strong>{mesocycle.name}</strong> no app e recebe um aviso
          de novo treino.
        </p>
        <ul className="grid list-disc gap-1 pl-5 text-sm text-text-secondary">
          <li>
            Início:{" "}
            {mesocycle.startsOn
              ? formatLocalDate(mesocycle.startsOn)
              : "hoje, no fuso do aluno"}
            .
          </li>
          <li>
            {history.isPending
              ? "Verificando o treino atual do aluno…"
              : current
                ? `O treino atual (${current.name}) será arquivado; o histórico dele continua.`
                : "O aluno não tem treino ativo agora."}
          </li>
        </ul>
        {activate.isError ? (
          <Notice role="alert" tone="error">
            {problems.length > 0
              ? `Ainda não dá para ativar: ${problems.join(" ")}`
              : activate.error instanceof ApiError &&
                  activate.error.code === "MESOCYCLE_INVALID_TRANSITION"
                ? "Esta ficha já foi arquivada e não pode ser ativada de novo."
                : "Não foi possível ativar agora. Tente de novo."}
          </Notice>
        ) : null}
        <div className="flex justify-end gap-2">
          <Button onClick={onClose} variant="secondary">
            Cancelar
          </Button>
          <Button disabled={activate.isPending} onClick={confirm}>
            {activate.isPending ? "Ativando…" : "Ativar treino"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
