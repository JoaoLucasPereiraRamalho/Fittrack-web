import type { BuilderState } from "./state";
import { MAX_SESSIONS } from "./state";

export interface BuilderIssue {
  /** Mesmo formato de campo da API (`sessions[0].items[1].sets`), para casar com o 422. */
  field: string;
  message: string;
  /** Só impede ativar (rascunho salva mesmo assim). */
  activationOnly?: boolean;
}

/**
 * Espelho das regras da API para avisar enquanto o treinador digita. A palavra final é sempre
 * da API (422); aqui só se evita mandar o que certamente volta com erro.
 */
export function validateBuilder(state: BuilderState): BuilderIssue[] {
  const issues: BuilderIssue[] = [];
  const add = (field: string, message: string, activationOnly = false) =>
    issues.push({ field, message, activationOnly });

  if (state.name.trim() === "") add("name", "Dê um nome à ficha.");
  if (state.name.trim().length > 120) add("name", "Nome com até 120 caracteres.");
  const weeks = Number(state.weeks);
  if (
    state.weeks.trim() !== "" &&
    (!Number.isInteger(weeks) || weeks < 1 || weeks > 52)
  ) {
    add("endsOn", "A ficha dura de 1 a 52 semanas.");
  }
  if (state.sessions.length > MAX_SESSIONS)
    add("sessions", `No máximo ${MAX_SESSIONS} sessões.`);
  if (state.sessions.length === 0)
    add("sessions", "Adicione ao menos uma sessão.", true);

  state.sessions.forEach((session, s) => {
    const path = `sessions[${s}]`;
    if (session.name.trim() === "") add(`${path}.name`, "Dê um nome à sessão.");
    if (session.items.length === 0) {
      add(`${path}.items`, `${session.name || "Sessão"} sem exercícios.`, true);
    }
    session.items.forEach((item, i) => {
      const at = `${path}.items[${i}]`;
      const sets = Number(item.sets);
      const repsMin = Number(item.repsMin);
      const repsMax = Number(item.repsMax);
      const rest = Number(item.restSeconds);
      if (!Number.isInteger(sets) || sets < 1 || sets > 20)
        add(`${at}.sets`, "Use de 1 a 20 séries.");
      if (!Number.isInteger(repsMin) || repsMin < 1 || repsMin > 100) {
        add(`${at}.repsMin`, "Use de 1 a 100 repetições.");
      }
      if (!Number.isInteger(repsMax) || repsMax < 1 || repsMax > 100) {
        add(`${at}.repsMax`, "Use de 1 a 100 repetições.");
      } else if (Number.isInteger(repsMin) && repsMin > repsMax) {
        add(`${at}.repsMax`, "O máximo não pode ser menor que o mínimo.");
      }
      if (!Number.isInteger(rest) || rest < 0 || rest > 600) {
        add(`${at}.restSeconds`, "Descanso de 0 a 600 segundos.");
      }
      if (item.cadence.trim() !== "" && !/^[0-9X]{4}$/i.test(item.cadence.trim())) {
        add(`${at}.cadence`, "4 dígitos de 0 a 9 ou X (ex.: 3010).");
      }
      if (item.note.length > 300)
        add(`${at}.note`, "Observação com até 300 caracteres.");
    });
  });
  return issues;
}
