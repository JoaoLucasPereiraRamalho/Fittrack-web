import { useState } from "react";
import { ApiError } from "@/api/errors";
import { Icon } from "@/components/ui/Icon";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import { useExerciseSearch } from "@/features/prescription/api/exercise-search";
import type { PickedExercise } from "@/features/prescription/builder/state";

/** Design: painel "Adicionar da biblioteca" do construtor. */
export function LibraryPicker({
  onPick,
  disabled,
}: {
  onPick: (exercise: PickedExercise) => void;
  disabled: boolean;
}) {
  const [search, setSearch] = useState("");
  const term = useDebouncedValue(search.trim(), 300);
  const results = useExerciseSearch(term);

  return (
    <section
      aria-labelledby="biblioteca-titulo"
      className="grid gap-3 rounded-lg border border-border bg-surface p-6 shadow-sm"
    >
      <h2 className="text-lg font-bold text-text" id="biblioteca-titulo">
        Adicionar da biblioteca
      </h2>
      <div className="relative">
        <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-text-muted">
          <Icon name="search" size={18} />
        </span>
        <input
          aria-label="Buscar exercício na biblioteca"
          className="min-h-12 w-full rounded-md border border-border bg-surface pr-4 pl-11 text-text placeholder:text-text-muted"
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Buscar exercício"
          type="search"
          value={search}
        />
      </div>
      {results.isPending ? (
        <p className="text-sm text-text-muted">Carregando…</p>
      ) : results.isError ? (
        <p className="text-sm text-error" role="alert">
          Não foi possível buscar.
          {results.error instanceof ApiError && results.error.requestId
            ? ` (código ${results.error.requestId})`
            : ""}
        </p>
      ) : results.data.length === 0 ? (
        <p className="text-sm text-text-muted">Nenhum exercício encontrado.</p>
      ) : (
        <ul className="grid">
          {results.data.map((exercise) => (
            <li
              className="flex items-center justify-between gap-3 border-b border-border py-3 last:border-0"
              key={exercise.id}
            >
              <span>
                <span className="block font-semibold text-text">{exercise.name}</span>
                <span className="text-sm text-text-muted">
                  {exercise.muscleGroup.label} · {exercise.equipment.label}
                </span>
              </span>
              <button
                aria-label={`Adicionar ${exercise.name}`}
                className="min-h-10 rounded-md border border-border px-3 text-sm font-semibold text-text hover:bg-soft disabled:opacity-50"
                disabled={disabled}
                onClick={() =>
                  onPick({
                    id: exercise.id,
                    name: exercise.name,
                    muscleGroup: exercise.muscleGroup.label,
                  })
                }
                type="button"
              >
                Adicionar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
