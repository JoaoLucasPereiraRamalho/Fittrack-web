import type { ReactNode } from "react";
import type {
  GroupType,
  ItemDraft,
  ItemField,
} from "@/features/prescription/builder/state";

const GROUP_LABEL: Record<GroupType, string> = {
  BISET: "Bi-set",
  SUPERSET: "Super-set",
  CIRCUIT: "Circuito",
};

interface ItemRowProps {
  item: ItemDraft;
  /** `sessions[0].items[1]`, para casar com os erros da API. */
  path: string;
  isLast: boolean;
  editable: boolean;
  errorOf: (field: string) => string | undefined;
  onChange: (field: ItemField, value: string) => void;
  onRemove: () => void;
  onGroup: (type: GroupType | null) => void;
  /** Alça de arrastar e botões de mover (Parte 4). */
  handle?: ReactNode;
  moveControls?: ReactNode;
}

/** Uma linha do design: exercício, séries, repetições, descanso, cadência e observação. */
export function ItemRow({
  item,
  path,
  isLast,
  editable,
  errorOf,
  onChange,
  onRemove,
  onGroup,
  handle,
  moveControls,
}: ItemRowProps) {
  const field = (
    name: ItemField,
    label: string,
    options: {
      width: string;
      inputMode?: "numeric" | "text";
      placeholder?: string;
      maxLength?: number;
    },
  ) => {
    const id = `${item.key}-${name}`;
    const error = errorOf(`${path}.${name}`);
    return (
      <div className={`grid gap-1 ${options.width}`}>
        <label className="text-xs font-semibold text-text-muted" htmlFor={id}>
          {label}
        </label>
        <input
          aria-describedby={error ? `${id}-erro` : undefined}
          aria-invalid={error ? true : undefined}
          className={`min-h-11 w-full rounded-md border bg-surface px-3 text-center text-text ${error ? "border-error" : "border-border"}`}
          disabled={!editable}
          id={id}
          inputMode={options.inputMode ?? "numeric"}
          maxLength={options.maxLength}
          onChange={(event) => onChange(name, event.target.value)}
          placeholder={options.placeholder}
          value={item[name]}
        />
        {error ? (
          <p className="text-xs text-error" id={`${id}-erro`} role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <div
      className={`grid gap-3 rounded-lg border bg-surface p-4 shadow-sm ${item.group ? "border-primary-light" : "border-border"}`}
    >
      <div className="flex flex-wrap items-start gap-3">
        {handle}
        <div className="min-w-40 flex-1">
          <p className="font-bold text-text">{item.exerciseName}</p>
          <p className="text-sm text-text-muted">
            {item.muscleGroup}
            {item.group ? ` · ${GROUP_LABEL[item.group.type]}` : ""}
          </p>
          {errorOf(`${path}.exerciseId`) ? (
            <p className="text-xs text-error" role="alert">
              {errorOf(`${path}.exerciseId`)}
            </p>
          ) : null}
        </div>
        {field("sets", "Séries", { width: "w-16" })}
        {field("repsMin", "Rep. mín.", { width: "w-20" })}
        {field("repsMax", "Rep. máx.", { width: "w-20" })}
        {field("restSeconds", "Descanso (s)", { width: "w-24" })}
        {field("cadence", "Cadência", {
          width: "w-24",
          inputMode: "text",
          placeholder: "3010",
          maxLength: 4,
        })}
        {moveControls}
      </div>
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-60 flex-1">
          {field("note", "Observação", {
            width: "w-full",
            inputMode: "text",
            maxLength: 300,
          })}
        </div>
        {!isLast || item.group ? (
          <label className="grid gap-1 text-xs font-semibold text-text-muted">
            Agrupar com o próximo
            <select
              className="min-h-11 rounded-md border border-border bg-surface px-3 text-sm text-text"
              disabled={!editable || (isLast && !item.group)}
              onChange={(event) =>
                onGroup(
                  event.target.value === "" ? null : (event.target.value as GroupType),
                )
              }
              value={item.group?.type ?? ""}
            >
              <option value="">Não agrupar</option>
              <option value="BISET">Bi-set</option>
              <option value="SUPERSET">Super-set</option>
              <option value="CIRCUIT">Circuito</option>
            </select>
          </label>
        ) : null}
        {editable ? (
          <button
            aria-label={`Remover ${item.exerciseName}`}
            className="min-h-11 rounded-md px-3 text-sm font-semibold text-error hover:bg-error-bg"
            onClick={onRemove}
            type="button"
          >
            Remover
          </button>
        ) : null}
      </div>
    </div>
  );
}
