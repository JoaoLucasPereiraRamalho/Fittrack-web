import { Icon } from "@/components/ui/Icon";
import { Notice } from "@/components/ui/Notice";
import { formatDate } from "@/lib/format-date";
import type { StudentSummary } from "@/features/students/api/student-profile";

const kg = (value: number) =>
  `${value.toLocaleString("pt-BR", { maximumFractionDigits: 2 })} kg`;

/** Design: web-aluno_visao. Semana, sequência e sessões entram com execução e gamificação. */
export function OverviewTab({ summary }: { summary: StudentSummary }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <section
        aria-labelledby="treino-ativo"
        className="rounded-lg border border-border bg-surface p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-text" id="treino-ativo">
          Treino ativo
        </h2>
        <p className="mt-2 text-text-muted">
          Nenhuma ficha ativa ainda. A montagem de fichas chega na próxima etapa.
        </p>
      </section>
      <section
        aria-labelledby="atencao"
        className="grid gap-4 rounded-lg border border-border bg-surface p-6 shadow-sm"
      >
        <h2 className="text-lg font-bold text-text" id="atencao">
          Atenção
        </h2>
        {summary.anamnesisSummary.painAlerts.length > 0 ? (
          <ul className="grid gap-2">
            {summary.anamnesisSummary.painAlerts.map((alert) => (
              <li
                className="flex gap-3 rounded-md bg-warning-bg p-4 text-warning"
                key={alert}
              >
                <Icon name="close" size={18} />
                <span>
                  <strong>Dor informada:</strong> {alert}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-text-muted">
            {summary.anamnesisSummary.hasAnamnesis
              ? "Nenhuma dor informada na anamnese."
              : "O aluno ainda não preencheu a anamnese."}
          </p>
        )}
        <div className="flex justify-between border-t border-border pt-4">
          <span className="text-text-muted">Última medida</span>
          <span className="font-bold text-text">
            {summary.latestMeasurement
              ? `${kg(summary.latestMeasurement.weightKg)} · ${formatDate(summary.latestMeasurement.measuredAt)}`
              : "Sem medidas"}
          </span>
        </div>
      </section>
      <div className="lg:col-span-2">
        <Notice>
          Dados de saúde: cada leitura sua fica registrada para o aluno, conforme a
          LGPD.
        </Notice>
      </div>
    </div>
  );
}
