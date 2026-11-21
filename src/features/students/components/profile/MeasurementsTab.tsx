import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/format-date";
import { useStudentMeasurements } from "@/features/students/api/student-profile";

const number = (value: number | null, unit: string) =>
  value === null
    ? "—"
    : `${value.toLocaleString("pt-BR", { maximumFractionDigits: 2 })} ${unit}`;

export function MeasurementsTab({ studentId }: { studentId: string }) {
  const measurements = useStudentMeasurements(studentId);
  if (measurements.isPending) return <LoadingState label="Carregando medidas" />;
  if (measurements.isError) {
    return (
      <ErrorState
        message="Não foi possível carregar as medidas."
        onRetry={() => void measurements.refetch()}
        traceId={
          measurements.error instanceof ApiError ? measurements.error.requestId : null
        }
      />
    );
  }
  const items = measurements.data.pages.flatMap((page) => page.data);
  if (items.length === 0) {
    return (
      <EmptyState
        description="As medidas que o aluno registrar no app aparecem aqui."
        title="Nenhuma medida ainda"
      />
    );
  }
  return (
    <section className="rounded-lg border border-border bg-surface shadow-sm">
      <table className="w-full text-left text-sm">
        <caption className="sr-only">Medidas do aluno, mais recentes primeiro</caption>
        <thead className="text-xs font-semibold text-text-muted">
          <tr className="border-b border-border">
            {["Data", "Peso", "% gordura", "Cintura", "Braço", "Coxa"].map((label) => (
              <th className="px-6 py-3" key={label} scope="col">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr className="border-b border-border last:border-0" key={item.id}>
              <td className="px-6 py-4 text-text">{formatDate(item.measuredAt)}</td>
              <td className="px-6 py-4 font-semibold text-text">
                {number(item.weightKg, "kg")}
              </td>
              <td className="px-6 py-4 text-text-secondary">
                {number(item.bodyFatPercent, "%")}
              </td>
              <td className="px-6 py-4 text-text-secondary">
                {number(item.waistCm, "cm")}
              </td>
              <td className="px-6 py-4 text-text-secondary">
                {number(item.armCm, "cm")}
              </td>
              <td className="px-6 py-4 text-text-secondary">
                {number(item.thighCm, "cm")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {measurements.hasNextPage ? (
        <div className="flex justify-center p-4">
          <Button
            disabled={measurements.isFetchingNextPage}
            onClick={() => void measurements.fetchNextPage()}
            variant="secondary"
          >
            Carregar mais
          </Button>
        </div>
      ) : null}
    </section>
  );
}
