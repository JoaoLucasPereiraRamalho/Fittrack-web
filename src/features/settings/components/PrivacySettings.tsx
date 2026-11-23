import { Link } from "react-router";
import { ApiError } from "@/api/errors";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Notice } from "@/components/ui/Notice";
import { formatDate, formatLocalDate } from "@/lib/format-date";
import {
  useConsents,
  useGrantConsent,
  useRevokeConsent,
  type ConsentType,
} from "@/features/settings/api/consents";
import { LEGAL_DOCUMENTS, PRIVACY_POLICY } from "@/features/settings/legal/documents";

const LABELS: Record<ConsentType, string> = {
  TERMS_OF_USE: "Termos de uso",
  PRIVACY_POLICY: "Política de privacidade",
  HEALTH_DATA: "Dados de saúde",
  COMMUNICATION: "Novidades e pesquisas por e-mail",
};

/** Seção Privacidade das configurações: documentos aceitos, comunicação e histórico. */
export function PrivacySettings() {
  const consents = useConsents();
  const grant = useGrantConsent();
  const revoke = useRevokeConsent();

  if (consents.isPending) return <LoadingState label="Carregando consentimentos" />;
  if (consents.isError) {
    return (
      <ErrorState
        message="Não foi possível carregar seus consentimentos."
        onRetry={() => void consents.refetch()}
        traceId={consents.error instanceof ApiError ? consents.error.requestId : null}
      />
    );
  }
  const { data } = consents;
  const communication = data.consents.find((c) => c.type === "COMMUNICATION");
  const busy = grant.isPending || revoke.isPending;

  return (
    <section aria-labelledby="privacidade-titulo" className="grid gap-6">
      <h2 className="text-xl font-bold text-text" id="privacidade-titulo">
        Privacidade
      </h2>

      <div className="grid gap-3 rounded-lg border border-border bg-surface p-6 shadow-sm">
        <h3 className="font-bold text-text">Documentos aceitos</h3>
        <ul className="grid gap-2">
          {data.consents
            .filter((c) => c.type === "TERMS_OF_USE" || c.type === "PRIVACY_POLICY")
            .map((consent) => {
              const doc =
                LEGAL_DOCUMENTS[consent.type as "TERMS_OF_USE" | "PRIVACY_POLICY"];
              return (
                <li
                  className="flex flex-wrap items-baseline gap-x-3"
                  key={consent.type}
                >
                  <Link
                    className="font-semibold text-primary underline underline-offset-2"
                    to={doc.path}
                  >
                    {doc.title}
                  </Link>
                  <span className="text-sm text-text-muted">
                    {consent.version && consent.grantedAt
                      ? `versão de ${formatLocalDate(consent.version)}, aceita em ${formatDate(consent.grantedAt)}`
                      : "não aceito"}
                  </span>
                </li>
              );
            })}
        </ul>
      </div>

      <div className="grid gap-3 rounded-lg border border-border bg-surface p-6 shadow-sm">
        <h3 className="font-bold text-text">Comunicação</h3>
        <label className="flex items-start gap-3 text-text">
          <input
            checked={communication?.granted ?? false}
            className="mt-1 size-5 accent-primary"
            disabled={busy}
            onChange={(event) =>
              event.target.checked
                ? grant.mutate({
                    type: "COMMUNICATION",
                    version: PRIVACY_POLICY.version,
                  })
                : revoke.mutate("COMMUNICATION")
            }
            type="checkbox"
          />
          <span>
            Receber novidades e pesquisas por e-mail
            <span className="block text-sm text-text-muted">
              E-mails da conta (senha, exportação, exclusão) chegam sempre.
            </span>
          </span>
        </label>
        <p aria-live="polite" className="text-sm" role="status">
          {grant.isError || revoke.isError ? (
            <span className="text-error">Não foi possível salvar. Tente de novo.</span>
          ) : null}
        </p>
      </div>

      <div className="grid gap-3 rounded-lg border border-border bg-surface p-6 shadow-sm">
        <h3 className="font-bold text-text">Histórico de consentimentos</h3>
        {data.history.length === 0 ? (
          <Notice>Nenhum consentimento registrado.</Notice>
        ) : (
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Histórico de consentimentos</caption>
            <thead className="text-text-muted">
              <tr>
                <th className="py-2 font-semibold" scope="col">
                  Consentimento
                </th>
                <th className="py-2 font-semibold" scope="col">
                  Versão
                </th>
                <th className="py-2 font-semibold" scope="col">
                  Dado em
                </th>
                <th className="py-2 font-semibold" scope="col">
                  Retirado em
                </th>
              </tr>
            </thead>
            <tbody className="text-text">
              {data.history.map((row) => (
                <tr
                  className="border-t border-border"
                  key={`${row.type}-${row.grantedAt}`}
                >
                  <td className="py-2">{LABELS[row.type]}</td>
                  <td className="py-2">{formatLocalDate(row.version)}</td>
                  <td className="py-2">{formatDate(row.grantedAt)}</td>
                  <td className="py-2">
                    {row.revokedAt ? formatDate(row.revokedAt) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
