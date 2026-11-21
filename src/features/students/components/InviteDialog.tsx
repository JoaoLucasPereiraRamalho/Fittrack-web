import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ApiError } from "@/api/errors";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Icon } from "@/components/ui/Icon";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import { useCreateInvite, type CreatedInvite } from "@/features/students/api/invites";

const emailSchema = z.union([
  z.literal(""),
  z.email("Informe um e-mail válido.").max(254),
]);

function errorMessage(error: unknown): string {
  if (error instanceof ApiError && error.code === "RATE_LIMITED") {
    return "Você criou muitos convites seguidos. Aguarde um pouco e tente de novo.";
  }
  if (error instanceof ApiError && error.status === 422) {
    return "Revise o e-mail informado.";
  }
  return "Não foi possível criar o convite. Tente de novo.";
}

/** Design: web-alunos_convidar. A API recebe só o e-mail (nome e mensagem ficam para depois). */
export function InviteDialog({ onClose }: { onClose: () => void }) {
  const createInvite = useCreateInvite();
  // Uma chave por intenção: novas tentativas do mesmo envio reaproveitam a mesma.
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [emailError, setEmailError] = useState<string | undefined>();
  const [message, setMessage] = useState<string | null>(null);
  const [created, setCreated] = useState<CreatedInvite | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const parsed = emailSchema.safeParse(
      String(new FormData(event.currentTarget).get("email") ?? "").trim(),
    );
    if (!parsed.success) {
      setEmailError(parsed.error.issues[0]?.message);
      return;
    }
    setEmailError(undefined);
    try {
      setCreated(
        await createInvite.mutateAsync({
          email: parsed.data || undefined,
          idempotencyKey,
        }),
      );
    } catch (error) {
      const field =
        error instanceof ApiError ? error.getFieldErrors().email?.[0] : undefined;
      setEmailError(field);
      setMessage(errorMessage(error));
    }
  }

  async function copyLink(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setMessage("Não foi possível copiar. Selecione o link e copie manualmente.");
    }
  }

  return (
    <Dialog onClose={onClose} title="Convidar aluno">
      {created ? (
        <div className="grid gap-5">
          <p className="text-text-secondary">
            {created.invitedEmail
              ? `Convite enviado para ${created.invitedEmail}.`
              : "Convite criado. Compartilhe o link ou o código com o aluno."}{" "}
            Ele vale por 7 dias e só pode ser usado uma vez.
          </p>
          <Input label="Link do convite" readOnly value={created.url} />
          <p className="text-text-secondary">
            Código para digitar no app:{" "}
            <strong className="font-mono text-text">{created.code}</strong>
          </p>
          <p aria-live="polite" className="text-sm text-success" role="status">
            {copied ? "Link copiado." : ""}
          </p>
          {message ? (
            <Notice role="alert" tone="error">
              {message}
            </Notice>
          ) : null}
          <div className="flex flex-wrap justify-end gap-3">
            <Button onClick={() => void copyLink(created.url)} variant="secondary">
              <Icon name="copy" />
              Copiar link
            </Button>
            <Button onClick={onClose}>Concluir</Button>
          </div>
        </div>
      ) : (
        <form className="grid gap-5" noValidate onSubmit={handleSubmit}>
          <p className="text-text-secondary">
            O convite vale por 7 dias e só pode ser usado uma vez. O aluno cria a conta
            pelo link e já fica vinculado a você.
          </p>
          {message ? (
            <Notice role="alert" tone="error">
              {message}
            </Notice>
          ) : null}
          <Input
            autoComplete="off"
            error={emailError}
            hint="Opcional: sem e-mail, você copia o link depois de criar."
            label="E-mail do aluno"
            name="email"
            type="email"
          />
          <Notice>
            Prefere compartilhar por WhatsApp? Copie o link depois de criar o convite.
          </Notice>
          <div className="flex flex-wrap justify-end gap-3">
            <Button onClick={onClose} variant="secondary">
              Cancelar
            </Button>
            <Button disabled={createInvite.isPending} type="submit">
              {createInvite.isPending ? "Criando..." : "Criar convite"}
            </Button>
          </div>
        </form>
      )}
    </Dialog>
  );
}
