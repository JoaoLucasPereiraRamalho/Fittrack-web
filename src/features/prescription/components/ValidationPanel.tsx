import type { BuilderIssue } from "@/features/prescription/builder/validate";

/** Design: painel "Validação" do construtor. */
export function ValidationPanel({ issues }: { issues: BuilderIssue[] }) {
  return (
    <section
      aria-labelledby="validacao-titulo"
      className="grid gap-3 rounded-lg border border-border bg-surface p-6 shadow-sm"
    >
      <h2 className="text-lg font-bold text-text" id="validacao-titulo">
        Validação
      </h2>
      {issues.length === 0 ? (
        <p className="flex items-center gap-2 text-sm text-text">
          <span className="rounded-full bg-success-bg px-3 py-1 text-xs font-semibold text-success">
            OK
          </span>
          Pronta para ativar.
        </p>
      ) : (
        <ul className="grid gap-2">
          {issues.map((issue) => (
            <li
              className="flex items-start gap-2 text-sm text-text"
              key={`${issue.field}-${issue.message}`}
            >
              <span
                className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${issue.activationOnly ? "bg-warning-bg text-warning" : "bg-error-bg text-error"}`}
              >
                {issue.activationOnly ? "Falta" : "Erro"}
              </span>
              {issue.message}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
