import { useId, useRef, useState, type FormEvent } from "react";
import { useLocation } from "react-router";
import { ApiError } from "@/api/errors";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Notice } from "@/components/ui/Notice";
import {
  useSendFeedback,
  type FeedbackCategory,
} from "@/features/settings/api/feedback";

const CATEGORIES: { value: FeedbackCategory; label: string }[] = [
  { value: "BUG", label: "Algo não funcionou" },
  { value: "SUGGESTION", label: "Sugestão" },
  { value: "QUESTION", label: "Dúvida" },
  { value: "OTHER", label: "Outro assunto" },
];

/** "Enviar feedback" na barra superior: categoria, texto e a tela em que a pessoa estava. */
export function FeedbackButton() {
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button buttonRef={opener} onClick={() => setOpen(true)} variant="secondary">
        Enviar feedback
      </Button>
      {open ? (
        <FeedbackDialog
          onClose={() => {
            setOpen(false);
            opener.current?.focus();
          }}
        />
      ) : null}
    </>
  );
}

function FeedbackDialog({ onClose }: { onClose: () => void }) {
  const send = useSendFeedback();
  const location = useLocation();
  const [category, setCategory] = useState<FeedbackCategory>("BUG");
  const [message, setMessage] = useState("");
  const messageId = useId();
  const errorId = useId();
  const tooShort = send.error instanceof ApiError && send.error.status === 422;

  function submit(event: FormEvent) {
    event.preventDefault();
    send.mutate({ category, message, screen: location.pathname });
  }

  return (
    <Dialog onClose={onClose} title="Enviar feedback">
      {send.isSuccess ? (
        <div className="grid gap-4">
          <Notice role="status" tone="success">
            Obrigado! Recebemos seu feedback e vamos olhar com cuidado.
          </Notice>
          <div className="flex justify-end">
            <Button onClick={onClose}>Concluir</Button>
          </div>
        </div>
      ) : (
        <form className="grid gap-4" onSubmit={submit}>
          <fieldset className="grid gap-2">
            <legend className="font-semibold text-text">Sobre o quê?</legend>
            {CATEGORIES.map((option) => (
              <label className="flex items-center gap-3 text-text" key={option.value}>
                <input
                  checked={category === option.value}
                  className="size-5 accent-primary"
                  name="category"
                  onChange={() => setCategory(option.value)}
                  type="radio"
                  value={option.value}
                />
                {option.label}
              </label>
            ))}
          </fieldset>
          <div className="grid gap-1">
            <label className="font-semibold text-text" htmlFor={messageId}>
              O que aconteceu?
            </label>
            <textarea
              aria-describedby={tooShort ? errorId : undefined}
              aria-invalid={tooShort || undefined}
              className="min-h-32 rounded-md border border-border bg-surface p-3 text-text"
              id={messageId}
              maxLength={2000}
              onChange={(event) => setMessage(event.target.value)}
              value={message}
            />
            {tooShort ? (
              <p className="text-sm text-error" id={errorId} role="alert">
                Conte um pouco mais (5 caracteres ou mais).
              </p>
            ) : null}
          </div>
          {send.isError && !tooShort ? (
            <Notice role="alert" tone="error">
              Não foi possível enviar agora. Tente de novo.
            </Notice>
          ) : null}
          <div className="flex justify-end gap-3">
            <Button onClick={onClose} variant="secondary">
              Cancelar
            </Button>
            <Button
              disabled={message.trim().length === 0 || send.isPending}
              type="submit"
            >
              {send.isPending ? "Enviando…" : "Enviar"}
            </Button>
          </div>
        </form>
      )}
    </Dialog>
  );
}
