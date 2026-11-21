import { Link, useSearchParams } from "react-router";
import { useState } from "react";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ApiError } from "@/api/errors";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import {
  useEquipment,
  useExercises,
  useMuscleGroups,
} from "@/features/library/api/exercises";
import { ExerciseCard } from "./ExerciseCard";
import { ExerciseDetailPanel } from "./ExerciseDetailPanel";

/**
 * Design: web-biblioteca. Filtros e exercício aberto ficam na URL (?grupo=, ?equipamento=,
 * ?exercicio=), para o link e o voltar do navegador manterem a tela.
 */
export function LibraryScreen() {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("busca") ?? "");
  const debouncedSearch = useDebouncedValue(search.trim(), 300);
  const muscleGroup = params.get("grupo");
  const equipment = params.get("equipamento");
  const selectedId = params.get("exercicio");

  const muscleGroups = useMuscleGroups();
  const equipmentList = useEquipment();
  const exercises = useExercises({ search: debouncedSearch, muscleGroup, equipment });

  const setParam = (key: string, value: string | null) =>
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: key !== "exercicio" },
    );

  const items = exercises.data?.pages.flatMap((page) => page.data) ?? [];
  const filtering = Boolean(debouncedSearch || muscleGroup || equipment);

  return (
    <>
      <PageHeader
        actions={
          <Link
            className="inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 font-semibold text-primary-contrast hover:bg-primary-hover"
            to="/biblioteca/novo"
          >
            <Icon name="plus" />
            Novo exercício
          </Link>
        }
        description="Exercícios base e os seus personalizados."
        title="Biblioteca de exercícios"
      />
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-64 flex-1 lg:max-w-sm">
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-text-muted">
            <Icon name="search" size={18} />
          </span>
          <input
            aria-label="Buscar exercício"
            className="min-h-12 w-full rounded-md border border-border bg-surface pr-4 pl-11 text-text placeholder:text-text-muted"
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar exercício"
            type="search"
            value={search}
          />
        </div>
        <div aria-label="Grupamento" className="flex flex-wrap gap-2" role="group">
          <FilterChip
            active={muscleGroup === null}
            label="Todos"
            onClick={() => setParam("grupo", null)}
          />
          {(muscleGroups.data ?? []).map((group) => (
            <FilterChip
              active={muscleGroup === group.key}
              key={group.key}
              label={group.label}
              onClick={() => setParam("grupo", group.key)}
            />
          ))}
        </div>
        <label className="sr-only" htmlFor="library-equipment">
          Equipamento
        </label>
        <select
          className="min-h-12 rounded-md border border-border bg-surface px-4 text-text lg:ml-auto"
          id="library-equipment"
          onChange={(event) => setParam("equipamento", event.target.value || null)}
          value={equipment ?? ""}
        >
          <option value="">Todo equipamento</option>
          {(equipmentList.data ?? []).map((item) => (
            <option key={item.key} value={item.key}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <section aria-label="Exercícios">
          {exercises.isPending ? (
            <LoadingState label="Carregando exercícios" />
          ) : exercises.isError ? (
            <ErrorState
              message="Não foi possível carregar a biblioteca."
              onRetry={() => void exercises.refetch()}
              traceId={
                exercises.error instanceof ApiError ? exercises.error.requestId : null
              }
            />
          ) : items.length === 0 ? (
            <EmptyState
              description={
                filtering
                  ? "Nenhum exercício combina com a busca e os filtros. Tente outros termos."
                  : "A biblioteca ainda não tem exercícios."
              }
              title="Nenhum exercício encontrado"
            />
          ) : (
            <>
              <ul className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                {items.map((exercise) => (
                  <li className="grid" key={exercise.id}>
                    <ExerciseCard
                      exercise={exercise}
                      onSelect={() => setParam("exercicio", exercise.id)}
                      selected={exercise.id === selectedId}
                    />
                  </li>
                ))}
              </ul>
              {exercises.hasNextPage ? (
                <div className="mt-6 flex justify-center">
                  <Button
                    disabled={exercises.isFetchingNextPage}
                    onClick={() => void exercises.fetchNextPage()}
                    variant="secondary"
                  >
                    {exercises.isFetchingNextPage ? "Carregando…" : "Carregar mais"}
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </section>
        {selectedId ? (
          <aside aria-label="Detalhe do exercício" className="xl:sticky xl:top-6">
            <ExerciseDetailPanel
              exerciseId={selectedId}
              onSelect={(id) => setParam("exercicio", id)}
            />
          </aside>
        ) : null}
      </div>
    </>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      aria-pressed={active}
      className={`min-h-10 rounded-full border px-4 text-sm font-semibold ${active ? "border-ink bg-ink text-on-ink" : "border-border bg-surface text-text hover:border-primary"}`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}
