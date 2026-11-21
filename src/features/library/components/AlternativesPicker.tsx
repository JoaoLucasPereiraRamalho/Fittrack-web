import { useId, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useDebouncedValue } from "@/lib/use-debounced-value";
import { useExercises, type Exercise } from "@/features/library/api/exercises";

interface AlternativesPickerProps {
  selected: Exercise[];
  onChange: (next: Exercise[]) => void;
}

const MAX_ALTERNATIVES = 10;

/** Busca na biblioteca e monta a lista ordenada de alternativas (até 10). */
export function AlternativesPicker({ selected, onChange }: AlternativesPickerProps) {
  const id = useId();
  const [search, setSearch] = useState("");
  const term = useDebouncedValue(search.trim(), 300);
  const results = useExercises(
    { search: term, muscleGroup: null, equipment: null },
    { enabled: term.length > 0 },
  );
  const options = (results.data?.pages.flatMap((page) => page.data) ?? [])
    .filter((exercise) => !selected.some((item) => item.id === exercise.id))
    .slice(0, 6);
  const full = selected.length >= MAX_ALTERNATIVES;

  return (
    <fieldset className="grid gap-3">
      <legend className="text-sm font-semibold text-text-secondary">
        Alternativas
      </legend>
      {selected.length > 0 ? (
        <ol className="flex flex-wrap gap-2">
          {selected.map((exercise) => (
            <li
              className="flex items-center gap-2 rounded-full border border-border bg-surface py-1 pr-2 pl-4 text-sm font-semibold text-text"
              key={exercise.id}
            >
              {exercise.name}
              <button
                aria-label={`Remover ${exercise.name}`}
                className="grid h-7 w-7 place-items-center rounded-full text-text-muted hover:bg-soft"
                onClick={() =>
                  onChange(selected.filter((item) => item.id !== exercise.id))
                }
                type="button"
              >
                <Icon name="close" size={14} />
              </button>
            </li>
          ))}
        </ol>
      ) : null}
      <label className="sr-only" htmlFor={id}>
        Buscar alternativa
      </label>
      <input
        className="min-h-12 w-full rounded-md border border-border bg-surface px-4 text-text placeholder:text-text-muted"
        disabled={full}
        id={id}
        onChange={(event) => setSearch(event.target.value)}
        placeholder={
          full ? "Limite de 10 alternativas" : "Buscar exercício para adicionar"
        }
        type="search"
        value={search}
      />
      {term && !full ? (
        <ul aria-label="Resultados" className="grid gap-1">
          {options.length === 0 && !results.isPending ? (
            <li className="text-sm text-text-muted">Nenhum exercício encontrado.</li>
          ) : null}
          {options.map((exercise) => (
            <li key={exercise.id}>
              <button
                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-text hover:bg-soft"
                onClick={() => {
                  onChange([...selected, exercise]);
                  setSearch("");
                }}
                type="button"
              >
                <span>
                  {exercise.name}
                  <span className="ml-2 text-sm text-text-muted">
                    {exercise.muscleGroup.label} · {exercise.equipment.label}
                  </span>
                </span>
                <Icon name="plus" size={16} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </fieldset>
  );
}
