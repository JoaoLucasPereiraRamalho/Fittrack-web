import { useId, useState, type ReactNode } from "react";
import { ApiError } from "@/api/errors";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { Spinner } from "@/components/ui/Spinner";
import { useConsents, useGrantConsent } from "@/features/settings/api/consents";
import {
  LEGAL_DOCUMENTS,
  type LegalDocumentType,
} from "@/features/settings/legal/documents";

/**
 * Depois do login: se os termos ou a política mudaram de versão, nada do painel abre antes do
 * reaceite. Falha ao consultar não bloqueia (o aceite continua registrado no servidor) e a
 * consulta tenta de novo sozinha.
 */
export function ConsentGate({
  children,
  onLogout,
  enabled = true,
}: {
  children: ReactNode;
  onLogout: () => void;
  /** Desligado sem sessão real (modo de desenvolvimento sem API). */
  enabled?: boolean;
}) {
  const consents = useConsents({ enabled });

  if (!enabled) return children;
  if (consents.isPending) {
    return (
      <div className="grid min-h-screen place-items-center">
        <Spinner label="Carregando sua conta" />
      </div>
    );
  }
  const pending = (consents.data?.pending ?? []).filter(
    (type): type is LegalDocumentType => type in LEGAL_DOCUMENTS,
  );
  if (pending.length === 0) return children;
  return (
    <ReacceptScreen
      onLogout={onLogout}
      pending={pending}
      serverVersions={{
        TERMS_OF_USE: consents.data!.termsOfUseVersion,
        PRIVACY_POLICY: consents.data!.privacyPolicyVersion,
      }}
    />
  );
}

function ReacceptScreen({
  pending,
  serverVersions,
  onLogout,
}: {
  pending: LegalDocumentType[];
  serverVersions: Record<LegalDocumentType, string>;
  onLogout: () => void;
}) {
  const grant = useGrantConsent();
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState<"outdated" | "failed" | null>(null);
  const checkboxId = useId();
  const documents = pending.map((type) => LEGAL_DOCUMENTS[type]);
  // Este build tem um texto mais antigo que o vigente: aceitar seria registrar o que não foi lido.
  const outdatedBuild = documents.some(
    (doc) => doc.version !== serverVersions[doc.type],
  );

  async function accept() {
    setError(null);
    try {
      for (const doc of documents) {
        await grant.mutateAsync({ type: doc.type, version: doc.version });
      }
    } catch (failure) {
      setError(
        failure instanceof ApiError && failure.code === "CONSENT_VERSION_OUTDATED"
          ? "outdated"
          : "failed",
      );
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-surface-muted px-4 py-10">
      <main
        aria-labelledby="reaceite-titulo"
        className="w-full max-w-lg rounded-lg border border-border bg-surface p-6 shadow-sm sm:p-10"
      >
        <BrandLogo />
        <h1
          className="mt-6 text-2xl font-bold tracking-tight text-text"
          id="reaceite-titulo"
        >
          Atualizamos nossos documentos
        </h1>
        <p className="mt-2 text-text-secondary">
          Para continuar usando o FitTrack Pro, leia e aceite a versão nova:
        </p>
        <ul className="mt-4 grid gap-2">
          {documents.map((doc) => (
            <li key={doc.type}>
              <a
                className="font-semibold text-primary underline underline-offset-2"
                href={doc.path}
                rel="noreferrer noopener"
                target="_blank"
              >
                {doc.title} (abre em outra aba)
              </a>
            </li>
          ))}
        </ul>
        {outdatedBuild || error === "outdated" ? (
          <div className="mt-6 grid gap-3">
            <Notice role="alert" tone="error">
              Há uma versão ainda mais nova destes documentos. Recarregue a página para
              ler o texto atual.
            </Notice>
            <Button onClick={() => window.location.reload()}>
              Recarregar a página
            </Button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4">
            {error === "failed" ? (
              <Notice role="alert" tone="error">
                Não foi possível registrar o aceite. Verifique a conexão e tente de
                novo.
              </Notice>
            ) : null}
            <label className="flex items-start gap-3 text-text" htmlFor={checkboxId}>
              <input
                checked={checked}
                className="mt-1 size-5 accent-primary"
                id={checkboxId}
                onChange={(event) => setChecked(event.target.checked)}
                type="checkbox"
              />
              <span>Li e aceito as versões novas.</span>
            </label>
            <Button
              disabled={!checked || grant.isPending}
              onClick={() => void accept()}
              size="lg"
            >
              {grant.isPending ? "Registrando…" : "Aceitar e continuar"}
            </Button>
          </div>
        )}
        <p className="mt-6 text-center">
          <button
            className="font-semibold text-text-secondary underline underline-offset-2"
            onClick={onLogout}
            type="button"
          >
            Sair da conta
          </button>
        </p>
      </main>
    </div>
  );
}
