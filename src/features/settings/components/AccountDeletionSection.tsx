import { useRef, useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { endSession } from "@/api/session";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Notice } from "@/components/ui/Notice";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { formatDate } from "@/lib/format-date";
import {
  useAccountDeletion,
  useCancelDeletion,
  useScheduleDeletion,
} from "@/features/settings/api/account";
import { passwordError } from "@/features/settings/components/password-error";

/**
 * Excluir a conta: o servidor encerra as sessões na hora e apaga depois do prazo de
 * arrependimento. Com a exclusão agendada, mostra a data e o botão de desistir.
 */
export function AccountDeletionSection() {
  const deletion = useAccountDeletion();
  const cancel = useCancelDeletion();
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const scheduled = deletion.data;

  return (
    <div className="grid gap-4 rounded-lg border border-border bg-surface p-6 shadow-sm">
      <div>
        <h3 className="font-bold text-text">Excluir minha conta</h3>
        <p className="mt-1 text-sm text-text-secondary">
          Seus alunos perdem o vínculo com você, e seus dados pessoais são apagados
          depois de 7 dias. Até lá, você pode desistir entrando de novo.
        </p>
      </div>
      {scheduled ? (
        <>
          <Notice role="status" tone="error">
            {`Exclusão agendada para ${formatDate(scheduled.scheduledFor)}.`}
          </Notice>
          <div>
            <Button
              disabled={cancel.isPending}
              onClick={() => cancel.mutate()}
              variant="secondary"
            >
              {cancel.isPending ? "Cancelando…" : "Desistir da exclusão"}
            </Button>
          </div>
        </>
      ) : (
        <div>
          <Button buttonRef={opener} onClick={() => setOpen(true)} variant="danger">
            Excluir minha conta
          </Button>
        </div>
      )}
      {open ? (
        <DeleteAccountDialog
          onClose={() => {
            setOpen(false);
            opener.current?.focus();
          }}
        />
      ) : null}
    </div>
  );
}

function DeleteAccountDialog({ onClose }: { onClose: () => void }) {
  const schedule = useScheduleDeletion();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmed, setConfirmed] = useState(false);

  function submit(event: FormEvent) {
    event.preventDefault();
    schedule.mutate(password, {
      onSuccess: (result) => {
        // As sessões já foram encerradas no servidor; aqui só sai da página.
        endSession();
        void navigate("/login", {
          replace: true,
          state: {
            notice: result
              ? `Sua conta será excluída em ${formatDate(result.scheduledFor)}. Para desistir, entre e cancele em Configurações.`
              : "Pedido de exclusão registrado.",
          },
        });
      },
    });
  }

  return (
    <Dialog onClose={onClose} title="Excluir minha conta">
      <form className="grid gap-4" onSubmit={submit}>
        <p className="text-text-secondary">
          Você sai de todos os aparelhos agora. Em 7 dias, apagamos seus dados pessoais;
          fichas e treinos dos alunos continuam com eles, sem o seu nome.
        </p>
        <PasswordInput
          autoComplete="current-password"
          error={passwordError(schedule.error)}
          label="Senha atual"
          name="deletePassword"
          onChange={(event) => setPassword(event.target.value)}
          value={password}
        />
        <label className="flex items-start gap-3 text-text">
          <input
            checked={confirmed}
            className="mt-1 size-5 accent-primary"
            onChange={(event) => setConfirmed(event.target.checked)}
            type="checkbox"
          />
          <span>Entendo que a exclusão não pode ser desfeita depois do prazo.</span>
        </label>
        {schedule.isError && !passwordError(schedule.error) ? (
          <Notice role="alert" tone="error">
            Não foi possível pedir a exclusão. Tente de novo.
          </Notice>
        ) : null}
        <div className="flex flex-wrap justify-end gap-3">
          <Button onClick={onClose} variant="secondary">
            Cancelar
          </Button>
          <Button
            disabled={!password || !confirmed || schedule.isPending}
            type="submit"
            variant="danger"
          >
            {schedule.isPending ? "Excluindo…" : "Excluir conta"}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
