import { useId } from "react";
import { Button } from "@/components/ui/Button";

interface ErrorStateProps {
  message: string;
  traceId?: string | null;
  onRetry: () => void;
}

export function ErrorState({ message, traceId, onRetry }: ErrorStateProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-lg border border-error bg-surface p-6"
      role="alert"
    >
      <h2 className="font-medium text-error" id={titleId}>
        Não foi possível carregar
      </h2>
      <p className="mt-2">{message}</p>
      {traceId ? (
        <p className="mt-2 text-sm text-text-muted">
          Identificador do atendimento: <code>{traceId}</code>
        </p>
      ) : null}
      <Button className="mt-4" onClick={onRetry} variant="secondary">
        Tentar novamente
      </Button>
    </section>
  );
}
