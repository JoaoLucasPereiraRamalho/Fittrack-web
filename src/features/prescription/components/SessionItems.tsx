import { EmptyState } from "@/components/layout/EmptyState";
import type {
  BuilderAction,
  SessionDraft,
} from "@/features/prescription/builder/state";
import { ItemRow } from "./ItemRow";

interface SessionItemsProps {
  session: SessionDraft;
  sessionIndex: number;
  editable: boolean;
  errorOf: (field: string) => string | undefined;
  dispatch: (action: BuilderAction) => void;
}

/** Os exercícios da sessão, na ordem em que o aluno executa. */
export function SessionItems({
  session,
  sessionIndex,
  editable,
  errorOf,
  dispatch,
}: SessionItemsProps) {
  if (session.items.length === 0) {
    return (
      <EmptyState
        description="Busque na biblioteca ao lado e adicione os exercícios desta sessão."
        title="Sessão sem exercícios"
      />
    );
  }
  return (
    <ol aria-label={`Exercícios de ${session.name}`} className="grid gap-3">
      {session.items.map((item, index) => (
        <li key={item.key}>
          <ItemRow
            editable={editable}
            errorOf={errorOf}
            isLast={index === session.items.length - 1}
            item={item}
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
        </li>
      ))}
    </ol>
  );
}
