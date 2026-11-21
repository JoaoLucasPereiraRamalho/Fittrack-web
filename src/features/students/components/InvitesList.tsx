import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { ApiError } from "@/api/errors";
import { formatShortDate } from "@/lib/format-date";
import { useInvites, type InviteStatus } from "@/features/students/api/invites";

const STATUS: Record<InviteStatus, { label: string; className: string }> = {
  PENDING: { label: "Pendente", className: "bg-primary-soft text-ink-2" },
  USED: { label: "Aceito", className: "bg-success-bg text-success" },
  EXPIRED: { label: "Expirado", className: "bg-warning-bg text-warning" },
  REVOKED: { label: "Revogado", className: "bg-soft text-text-muted" },
};

export function InvitesList() {
  const invites = useInvites();

  if (invites.isPending) return <LoadingState label="Carregando convites" />;
  if (invites.isError) {
    const traceId = invites.error instanceof ApiError ? invites.error.requestId : null;
    return (
      <ErrorState
        message="Não foi possível carregar seus convites."
        onRetry={() => void invites.refetch()}
        traceId={traceId}
      />
    );
  }

  const items = invites.data.pages.flatMap((page) => page.data);
  if (items.length === 0) {
    return (
      <EmptyState
        description="Convide um aluno pelo link ou por e-mail; os convites aparecem aqui."
        title="Nenhum convite ainda"
      />
    );
  }

  return (
    <section
      aria-labelledby="invites-title"
      className="rounded-lg border border-border bg-surface shadow-sm"
    >
      <h2 className="px-6 pt-5 text-base font-bold text-text" id="invites-title">
        Convites
      </h2>
      <table className="mt-3 w-full text-left text-sm">
        <thead className="text-xs font-semibold text-text-muted">
          <tr className="border-b border-border">
            <th className="px-6 py-3" scope="col">
              Aluno
            </th>
            <th className="px-6 py-3" scope="col">
              Código
            </th>
            <th className="px-6 py-3" scope="col">
              Validade
            </th>
            <th className="px-6 py-3" scope="col">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {items.map((invite) => (
            <tr className="border-b border-border last:border-0" key={invite.id}>
              <td className="px-6 py-4 text-text">
                {invite.invitedEmail ?? "Link compartilhado"}
              </td>
              <td className="px-6 py-4 font-mono text-text-secondary">{invite.code}</td>
              <td className="px-6 py-4 text-text-secondary">
                até {formatShortDate(invite.expiresAt)}
              </td>
              <td className="px-6 py-4">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${STATUS[invite.status].className}`}
                >
                  {STATUS[invite.status].label}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {invites.hasNextPage ? (
        <div className="flex justify-end p-4">
          <Button
            disabled={invites.isFetchingNextPage}
            onClick={() => void invites.fetchNextPage()}
            variant="secondary"
          >
            {invites.isFetchingNextPage ? "Carregando..." : "Carregar mais"}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
