import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { StudentStatusBadge } from "./StudentStatusBadge";
import { formatDate, formatRelativeDay } from "@/lib/format-date";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import {
  useStudents,
  type StudentFilters,
} from "@/features/students/api/student-profile";

const STATUS_FILTERS = [
  { value: null, label: "Todos" },
  { value: "ACTIVE", label: "Ativos" },
  { value: "ALERT", label: "Em alerta" },
  { value: "INACTIVE", label: "Inativos" },
] as const;

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return `${parts[0]?.[0] ?? ""}${parts.length > 1 ? (parts.at(-1)?.[0] ?? "") : ""}`.toUpperCase();
}

/**
 * Design: web-alunos. Busca com atraso de digitação, filtro de status, ordenação e "carregar mais"
 * por cursor; filtros na URL (?busca=, ?status=, ?ordem=). Ficha e semana entram com a
 * prescrição e a execução.
 */
export function StudentsTable() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("busca") ?? "");
  const term = useDebouncedValue(search.trim(), 300);
  const rawStatus = params.get("status");
  const status: StudentFilters["status"] =
    rawStatus === "ACTIVE" || rawStatus === "ALERT" || rawStatus === "INACTIVE"
      ? rawStatus
      : null;
  const SORTS = {
    acesso: "lastAccessAt",
    treino: "lastWorkoutAt",
    status: "status",
  } as const;
  const rawSort = params.get("ordem");
  const sort: StudentFilters["sort"] =
    rawSort === "acesso" || rawSort === "treino" || rawSort === "status"
      ? SORTS[rawSort]
      : "name";
  const students = useStudents({ search: term, status, sort });

  const setParam = (key: string, value: string | null) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true },
    );

  const items = students.data?.pages.flatMap((page) => page.data) ?? [];
  const filtering = Boolean(term || status);

  return (
    <section aria-labelledby="carteira-titulo" className="mb-8 grid gap-4">
      <h2 className="sr-only" id="carteira-titulo">
        Carteira de alunos
      </h2>
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-64 flex-1 lg:max-w-sm">
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-text-muted">
            <Icon name="search" size={18} />
          </span>
          <input
            aria-label="Buscar por nome"
            className="min-h-12 w-full rounded-md border border-border bg-surface pr-4 pl-11 text-text placeholder:text-text-muted"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por nome"
            type="search"
            value={search}
          />
        </div>
        <div aria-label="Status" className="flex gap-2" role="group">
          {STATUS_FILTERS.map((filter) => (
            <button
              aria-pressed={status === filter.value}
              className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${status === filter.value ? "border-ink bg-ink text-on-ink" : "border-border bg-surface text-text hover:border-primary"}`}
              key={filter.label}
              onClick={() => setParam("status", filter.value)}
              type="button"
            >
              {filter.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-text-muted lg:ml-auto">
          Ordenar por
          <select
            className="min-h-12 rounded-md border border-border bg-surface px-4 text-text"
            onChange={(event) =>
              setParam(
                "ordem",
                event.target.value === "nome" ? null : event.target.value,
              )
            }
            value={
              (Object.entries(SORTS).find(([, value]) => value === sort)?.[0] as
                keyof typeof SORTS | undefined) ?? "nome"
            }
          >
            <option value="nome">Nome</option>
            <option value="status">Alertas primeiro</option>
            <option value="treino">Último treino</option>
            <option value="acesso">Último acesso</option>
          </select>
        </label>
      </div>

      {students.isPending ? (
        <LoadingState label="Carregando alunos" />
      ) : students.isError ? (
        <ErrorState
          message="Não foi possível carregar seus alunos."
          onRetry={() => void students.refetch()}
          traceId={students.error instanceof ApiError ? students.error.requestId : null}
        />
      ) : items.length === 0 ? (
        <EmptyState
          description={
            filtering
              ? "Nenhum aluno combina com a busca e o filtro."
              : "Convide alunos pelo link ou por e-mail; quem aceitar aparece aqui."
          }
          title={filtering ? "Nenhum aluno encontrado" : "Nenhum aluno ainda"}
        />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-border bg-surface shadow-sm">
          <table className="w-full text-left text-sm">
            <caption className="sr-only">Alunos com vínculo ativo</caption>
            <thead className="text-xs font-semibold text-text-muted">
              <tr className="border-b border-border">
                <th className="px-6 py-3" scope="col">
                  Aluno
                </th>
                <th className="px-6 py-3" scope="col">
                  Objetivo
                </th>
                <th className="px-6 py-3" scope="col">
                  Último treino
                </th>
                <th className="px-6 py-3" scope="col">
                  Último acesso
                </th>
                <th className="px-6 py-3" scope="col">
                  Status
                </th>
                <th className="px-6 py-3" scope="col">
                  <span className="sr-only">Abrir</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((student) => (
                <tr
                  className={`border-b border-border last:border-0 ${student.linkStatus === "ACTIVE" ? "cursor-pointer hover:bg-soft" : ""}`}
                  key={student.id}
                  onClick={
                    student.linkStatus === "ACTIVE"
                      ? () => void navigate(`/alunos/${student.id}`)
                      : undefined
                  }
                >
                  <td className="px-6 py-4">
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 place-items-center rounded-full bg-primary-soft font-bold text-primary"
                      >
                        {initials(student.name)}
                      </span>
                      {student.linkStatus === "ACTIVE" ? (
                        <Link
                          className="font-bold text-text hover:underline"
                          onClick={(event) => event.stopPropagation()}
                          to={`/alunos/${student.id}`}
                        >
                          {student.name}
                        </Link>
                      ) : (
                        <span className="font-bold text-text-secondary">
                          {student.name}
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-text">{student.goal ?? "—"}</td>
                  <td className="px-6 py-4 text-text">
                    {student.lastWorkoutAt
                      ? formatRelativeDay(student.lastWorkoutAt)
                      : "Nunca treinou"}
                  </td>
                  <td className="px-6 py-4 text-text">
                    {student.linkEndedAt
                      ? `Vínculo encerrado em ${formatDate(student.linkEndedAt)}`
                      : student.lastAccessAt
                        ? formatRelativeDay(student.lastAccessAt)
                        : "Nunca entrou"}
                  </td>
                  <td className="px-6 py-4">
                    {student.linkStatus === "ENDED" ? (
                      <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-text-muted">
                        Encerrado
                      </span>
                    ) : (
                      <StudentStatusBadge
                        reason={student.statusReason}
                        status={student.status}
                      />
                    )}
                  </td>
                  <td
                    aria-hidden="true"
                    className="px-6 py-4 text-right text-text-muted"
                  >
                    {student.linkStatus === "ACTIVE" ? "›" : ""}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {students.hasNextPage ? (
        <div className="flex justify-end">
          <Button
            disabled={students.isFetchingNextPage}
            onClick={() => void students.fetchNextPage()}
            variant="secondary"
          >
            {students.isFetchingNextPage ? "Carregando…" : "Carregar mais"}
          </Button>
        </div>
      ) : null}
    </section>
  );
}
