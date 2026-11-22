import { useNavigate } from "react-router";
import { ApiError } from "@/api/errors";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Notice } from "@/components/ui/Notice";
import { useEndLink } from "@/features/students/api/student-profile";

export interface EndLinkNotice {
  endedLinkOf: string;
}

/** Confirmação de encerrar o acompanhamento, com as consequências antes da ação. */
export function EndLinkDialog({
  studentId,
  studentName,
  onClose,
}: {
  studentId: string;
  studentName: string;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const endLink = useEndLink(studentId);

  const confirm = () =>
    endLink.mutate(undefined, {
      onSuccess: () => {
        const state: EndLinkNotice = { endedLinkOf: studentName };
        void navigate("/alunos", { state });
      },
    });

  const failure =
    endLink.error instanceof ApiError && endLink.error.status === 404
      ? "Este vínculo já foi encerrado."
      : endLink.isError
        ? "Não foi possível encerrar agora. Tente de novo."
        : null;

  return (
    <Dialog onClose={onClose} title="Encerrar acompanhamento">
      <div className="grid gap-4">
        <p className="text-text">
          Encerrar o acompanhamento de <strong>{studentName}</strong>?
        </p>
        <ul className="grid list-disc gap-1 pl-5 text-sm text-text-secondary">
          <li>O aluno sai da sua carteira e fica em “Inativos” por alguns dias.</li>
          <li>Você deixa de ver a anamnese e as medidas dele.</li>
          <li>O histórico de treinos e suas anotações são mantidos.</li>
          <li>O aluno pode aceitar o convite de outro treinador depois.</li>
        </ul>
        {failure ? (
          <Notice role="alert" tone="error">
            {failure}
          </Notice>
        ) : null}
        <div className="flex justify-end gap-2">
          <Button onClick={onClose} variant="secondary">
            Cancelar
          </Button>
          <Button disabled={endLink.isPending} onClick={confirm} variant="danger">
            {endLink.isPending ? "Encerrando…" : "Encerrar acompanhamento"}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
