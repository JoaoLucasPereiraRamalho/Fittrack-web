import { Link } from "react-router";
import { formatDate } from "@/lib/format-date";
import { useMesocycleVersions } from "@/features/prescription/api/mesocycles";

const STATUS = { DRAFT: "Rascunho", ACTIVE: "Ativa", ARCHIVED: "Arquivada" } as const;

/** Versões da ficha para o mesmo aluno, da primeira à mais nova. */
export function VersionHistory({ mesocycleId }: { mesocycleId: string }) {
  const versions = useMesocycleVersions(mesocycleId);
  if (!versions.data || versions.data.length < 2) return null;
  return (
    <section
      aria-labelledby="versoes-titulo"
      className="grid gap-3 rounded-lg border border-border bg-surface p-6 shadow-sm"
    >
      <h2 className="text-lg font-bold text-text" id="versoes-titulo">
        Histórico de versões
      </h2>
      <ol className="grid gap-2">
        {versions.data.map((version) => (
          <li
            className="flex items-center justify-between gap-2 text-sm"
            key={version.id}
          >
            {version.isCurrent ? (
              <span aria-current="page" className="font-bold text-text">
                v{version.versionNumber} · {version.name}
              </span>
            ) : (
              <Link
                className="text-primary underline underline-offset-2 hover:no-underline"
                to={`/fichas/${version.id}`}
              >
                v{version.versionNumber} · {version.name}
              </Link>
            )}
            <span className="text-text-muted">
              {STATUS[version.status]} · {formatDate(version.createdAt)}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
