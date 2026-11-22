import { useState } from "react";
import { useNavigate } from "react-router";
import {
  useInstantiateTemplate,
  type TemplateSummary,
} from "@/features/prescription/api/templates";
import type { ClonedNotice } from "./CloneDialog";

/**
 * Cria o rascunho do template para o aluno e abre o construtor, com o aviso do que ficou de
 * fora. A chave de idempotência é uma por escolha (aluno + template).
 */
export function useStartFromTemplate() {
  const navigate = useNavigate();
  const instantiate = useInstantiateTemplate();
  const [keys] = useState(() => new Map<string, string>());

  const start = (template: TemplateSummary, studentId: string) => {
    const intent = `${template.id}:${studentId}`;
    const idempotencyKey = keys.get(intent) ?? crypto.randomUUID();
    keys.set(intent, idempotencyKey);
    instantiate.mutate(
      { templateId: template.id, studentId, idempotencyKey },
      {
        onSuccess: (created) => {
          const state: ClonedNotice = {
            clonedFrom: `template ${template.name}`,
            removed: created.removedItems.map(
              (item) => `${item.exerciseName ?? "Exercício"} (${item.sessionName})`,
            ),
          };
          void navigate(`/fichas/${created.id}`, { state });
        },
      },
    );
  };

  return { start, instantiate };
}
