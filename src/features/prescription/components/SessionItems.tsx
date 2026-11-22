import { useState } from "react";
import { EmptyState } from "@/components/layout/EmptyState";
import type {
  BuilderAction,
  SessionDraft,
} from "@/features/prescription/builder/state";
import { ItemRow } from "./ItemRow";
import { MoveButtons } from "./MoveButtons";
import { SortableList } from "./SortableItems";

interface SessionItemsProps {
  session: SessionDraft;
  sessionIndex: number;
  editable: boolean;
  errorOf: (field: string) => string | undefined;
  dispatch: (action: BuilderAction) => void;
}

/** Os exercícios da sessão, na ordem em que o aluno executa; arrastar ou mover com botões. */
export function SessionItems({
  session,
  sessionIndex,
  editable,
  errorOf,
  dispatch,
}: SessionItemsProps) {
  const [announcement, setAnnouncement] = useState("");

  if (session.items.length === 0) {
    return (
      <EmptyState
        description="Busque na biblioteca ao lado e adicione os exercícios desta sessão."
        title="Sessão sem exercícios"
      />
    );
  }

  const moveWithButtons = (from: number, to: number) => {
    const item = session.items[from];
    dispatch({ type: "moveItem", sessionKey: session.key, from, to });
    if (item) {
      setAnnouncement(
        `${item.exerciseName} movido para a posição ${to + 1} de ${session.items.length}.`,
      );
    }
  };

  return (
    <>
      <ol aria-label={`Exercícios de ${session.name}`} className="grid gap-3">
        <SortableList
          disabled={!editable}
          entries={session.items.map((item) => ({
            id: item.key,
            label: item.exerciseName,
          }))}
          listLabel={session.name}
          onMove={(from, to) =>
            dispatch({ type: "moveItem", sessionKey: session.key, from, to })
          }
        >
          {(_entry, index, handle) => {
            const item = session.items[index]!;
            return (
              <ItemRow
                editable={editable}
                errorOf={errorOf}
                handle={handle}
                isLast={index === session.items.length - 1}
                item={item}
                moveControls={
                  editable ? (
                    <MoveButtons
                      count={session.items.length}
                      index={index}
                      label={item.exerciseName}
                      onMove={moveWithButtons}
                    />
                  ) : null
                }
                onChange={(field, value) =>
                  dispatch({
                    type: "updateItem",
                    sessionKey: session.key,
                    itemKey: item.key,
                    field,
                    value,
                  })
                }
                onGroup={(groupType) =>
                  dispatch({
                    type: "groupWithNext",
                    sessionKey: session.key,
                    itemKey: item.key,
                    groupType,
                  })
                }
                onRemove={() =>
                  dispatch({
                    type: "removeItem",
                    sessionKey: session.key,
                    itemKey: item.key,
                  })
                }
                path={`sessions[${sessionIndex}].items[${index}]`}
              />
            );
          }}
        </SortableList>
      </ol>
      <p aria-live="polite" className="sr-only" role="status">
        {announcement}
      </p>
    </>
  );
}
