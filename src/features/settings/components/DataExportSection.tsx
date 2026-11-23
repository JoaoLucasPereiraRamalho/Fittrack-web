import { useState, type FormEvent } from "react";
import { ApiError } from "@/api/errors";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { formatDate } from "@/lib/format-date";
import { useDataExport, useRequestDataExport } from "@/features/settings/api/account";
import {
  passwordError,
  retryAfterHours,
} from "@/features/settings/components/password-error";

/** Exportar os próprios dados (LGPD): pede com a senha e baixa o arquivo quando fica pronto. */
export function DataExportSection() {
  const current = useDataExport();
  const request = useRequestDataExport();
  const [password, setPassword] = useState("");

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!password) return;
    request.mutate(password, { onSuccess: () => setPassword("") });
  }

  const hours = retryAfterHours(request.error);
  const data = current.data;

  return (
    <div className="grid gap-4 rounded-lg border border-border bg-surface p-6 shadow-sm">
      <div>
        <h3 className="font-bold text-text">Exportar meus dados</h3>
        <p className="mt-1 text-sm text-text-secondary">
          Um arquivo JSON com sua conta, consentimentos, alunos vinculados, templates,
          exercícios e mensagens que você escreveu. Uma exportação por dia.
        </p>
      </div>
      {current.isPending ? (
        <LoadingState label="Carregando exportação" />
      ) : current.isError ? (
        <ErrorState
          message="Não foi possível carregar a exportação."
          onRetry={() => void current.refetch()}
          traceId={current.error instanceof ApiError ? current.error.requestId : null}
        />
      ) : data?.status === "PENDING" ? (
        <Notice role="status">
          Preparando o arquivo. Avisamos por e-mail quando ficar pronto.
        </Notice>
      ) : data?.status === "READY" && data.downloadUrl ? (
        <Notice role="status" tone="success">
          Arquivo pronto
          {data.expiresAt ? `, disponível até ${formatDate(data.expiresAt)}` : ""}.{" "}
          <a
            className="font-semibold underline underline-offset-2"
            download
            href={data.downloadUrl}
          >
            Baixar meus dados
          </a>
        </Notice>
      ) : null}
      {data?.status !== "PENDING" ? (
        <form
          className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end"
          onSubmit={submit}
        >
          <PasswordInput
            autoComplete="current-password"
            error={passwordError(request.error)}
            label="Senha atual"
            name="exportPassword"
            onChange={(event) => setPassword(event.target.value)}
            value={password}
          />
          <Button disabled={!password || request.isPending} type="submit">
            {request.isPending ? "Pedindo…" : "Pedir exportação"}
          </Button>
        </form>
      ) : null}
      {hours !== null ? (
        <Notice role="alert" tone="error">
          {`Você já pediu uma exportação recentemente. Tente de novo em ${hours} h.`}
        </Notice>
      ) : request.isError && !passwordError(request.error) ? (
        <Notice role="alert" tone="error">
          Não foi possível pedir a exportação. Tente de novo.
        </Notice>
      ) : null}
    </div>
  );
}
