import type { MesocyclesUpdateBody } from "@/api/generated/fittrack";
import type { MesocycleView } from "@/features/prescription/api/mesocycles";

export type GroupType = "BISET" | "SUPERSET" | "CIRCUIT";

/** Item como o treinador edita: números como texto, para poder apagar o campo e redigitar. */
export interface ItemDraft {
  key: string;
  exerciseId: string;
  exerciseName: string;
  muscleGroup: string;
  sets: string;
  repsMin: string;
  repsMax: string;
  restSeconds: string;
  cadence: string;
  note: string;
  group: { key: string; type: GroupType } | null;
}

export interface SessionDraft {
  key: string;
  name: string;
  subtitle: string;
  items: ItemDraft[];
}

export interface BuilderState {
  name: string;
  focus: string;
  /** AAAA-MM-DD ou vazio. */
  startsOn: string;
  /** Duração em semanas (o fim é calculado). */
  weeks: string;
  sessions: SessionDraft[];
}

let counter = 0;
/** Chave estável na tela (as linhas são reordenadas; o índice não serve de chave). */
export const nextKey = () => `k${++counter}`;

export const MAX_SESSIONS = 7;
const LETTERS = "ABCDEFG";

export function newSession(index: number): SessionDraft {
  return {
    key: nextKey(),
    name: `Treino ${LETTERS[index] ?? index + 1}`,
    subtitle: "",
    items: [],
  };
}

const DAY_MS = 86_400_000;
const parseDay = (value: string) => Date.parse(`${value}T00:00:00Z`);
const formatDay = (time: number) => new Date(time).toISOString().slice(0, 10);

/** Fim da ficha: início + semanas × 7 − 1 dia (datas locais, sem fuso). */
export function endsOnFor(startsOn: string, weeks: string): string | null {
  const count = Number(weeks);
  if (!startsOn || !Number.isInteger(count) || count < 1) return null;
  return formatDay(parseDay(startsOn) + (count * 7 - 1) * DAY_MS);
}

export function weeksBetween(startsOn: string | null, endsOn: string | null): string {
  if (!startsOn || !endsOn) return "";
  return String(Math.ceil(((parseDay(endsOn) - parseDay(startsOn)) / DAY_MS + 1) / 7));
}

export function fromView(view: MesocycleView): BuilderState {
  return {
    name: view.name,
    focus: view.focus ?? "",
    startsOn: view.startsOn ?? "",
    weeks: weeksBetween(view.startsOn, view.endsOn),
    sessions: view.sessions.map((session) => ({
      key: nextKey(),
      name: session.name,
      subtitle: session.subtitle ?? "",
      items: session.items.map((item) => ({
        key: nextKey(),
        exerciseId: item.exerciseId,
        exerciseName: item.exercise?.name ?? "Exercício removido",
        muscleGroup: item.exercise?.muscleGroup.label ?? "",
        sets: String(item.sets),
        repsMin: String(item.repsMin),
        repsMax: String(item.repsMax),
        restSeconds: String(item.restSeconds),
        cadence: item.cadence ?? "",
        note: item.note ?? "",
        group: item.group,
      })),
    })),
  };
}

const int = (value: string) => (value.trim() === "" ? Number.NaN : Number(value));
const textOrNull = (value: string) => (value.trim() === "" ? null : value.trim());

/** Corpo do PUT: a ordem da lista vira `order` 1..n. */
export function toBody(state: BuilderState, version: number): MesocyclesUpdateBody {
  const startsOn = textOrNull(state.startsOn);
  return {
    version,
    name: state.name.trim(),
    focus: textOrNull(state.focus),
    startsOn,
    endsOn: startsOn ? endsOnFor(startsOn, state.weeks) : null,
    sessions: state.sessions.map((session, s) => ({
      name: session.name.trim(),
      subtitle: textOrNull(session.subtitle),
      order: s + 1,
      items: session.items.map((item, i) => ({
        exerciseId: item.exerciseId,
        order: i + 1,
        sets: int(item.sets),
        repsMin: int(item.repsMin),
        repsMax: int(item.repsMax),
        restSeconds: int(item.restSeconds),
        cadence: textOrNull(item.cadence)?.toUpperCase() ?? null,
        note: textOrNull(item.note),
        group: item.group,
      })),
    })),
  };
}

export type ItemField =
  "sets" | "repsMin" | "repsMax" | "restSeconds" | "cadence" | "note";

export interface PickedExercise {
  id: string;
  name: string;
  muscleGroup: string;
}

export const MAX_ITEMS_PER_SESSION = 30;

/** Parâmetros de partida ao adicionar (o treinador ajusta depois). */
export function newItem(exercise: PickedExercise): ItemDraft {
  return {
    key: nextKey(),
    exerciseId: exercise.id,
    exerciseName: exercise.name,
    muscleGroup: exercise.muscleGroup,
    sets: "3",
    repsMin: "10",
    repsMax: "12",
    restSeconds: "60",
    cadence: "",
    note: "",
    group: null,
  };
}

/**
 * Agrupa o item com o seguinte (bi-set, super-set, circuito) ou desfaz. O bloco ganha a chave
 * do primeiro item; agrupar com quem já está num bloco estende o bloco.
 */
function groupWithNext(
  items: ItemDraft[],
  index: number,
  type: GroupType | null,
): ItemDraft[] {
  const current = items[index];
  const next = items[index + 1];
  if (!current) return items;
  if (type === null) {
    const key = current.group?.key;
    return items.map((item, i) =>
      key && item.group?.key === key && i >= index ? { ...item, group: null } : item,
    );
  }
  if (!next) return items;
  const key = current.group?.key ?? `g-${current.key}`;
  const members = new Set([current.key, next.key]);
  if (current.group)
    items.forEach((item) => item.group?.key === key && members.add(item.key));
  if (next.group)
    items.forEach(
      (item) => item.group?.key === next.group?.key && members.add(item.key),
    );
  return items.map((item) =>
    members.has(item.key) ? { ...item, group: { key, type } } : item,
  );
}

/** Bloco com um item só deixa de ser bloco (a API recusa bi-set de um exercício). */
function dropLonelyGroups(items: ItemDraft[]): ItemDraft[] {
  return items.map((item) =>
    item.group &&
    items.filter((other) => other.group?.key === item.group?.key).length < 2
      ? { ...item, group: null }
      : item,
  );
}

export type BuilderAction =
  | { type: "load"; state: BuilderState }
  | { type: "addItem"; sessionKey: string; exercise: PickedExercise }
  | {
      type: "updateItem";
      sessionKey: string;
      itemKey: string;
      field: ItemField;
      value: string;
    }
  | { type: "removeItem"; sessionKey: string; itemKey: string }
  | {
      type: "groupWithNext";
      sessionKey: string;
      itemKey: string;
      groupType: GroupType | null;
    }
  | { type: "moveItem"; sessionKey: string; from: number; to: number }
  | { type: "moveSession"; from: number; to: number }
  | { type: "set"; field: "name" | "focus" | "startsOn" | "weeks"; value: string }
  | { type: "addSession" }
  | { type: "removeSession"; sessionKey: string }
  | {
      type: "updateSession";
      sessionKey: string;
      field: "name" | "subtitle";
      value: string;
    };

export function builderReducer(
  state: BuilderState,
  action: BuilderAction,
): BuilderState {
  switch (action.type) {
    case "load":
      return action.state;
    case "set":
      return { ...state, [action.field]: action.value };
    case "addSession":
      return state.sessions.length >= MAX_SESSIONS
        ? state
        : {
            ...state,
            sessions: [...state.sessions, newSession(state.sessions.length)],
          };
    case "removeSession":
      return {
        ...state,
        sessions: state.sessions.filter((session) => session.key !== action.sessionKey),
      };
    case "addItem":
      return mapSession(state, action.sessionKey, (session) =>
        session.items.length >= MAX_ITEMS_PER_SESSION
          ? session
          : { ...session, items: [...session.items, newItem(action.exercise)] },
      );
    case "updateItem":
      return mapSession(state, action.sessionKey, (session) => ({
        ...session,
        items: session.items.map((item) =>
          item.key === action.itemKey
            ? { ...item, [action.field]: action.value }
            : item,
        ),
      }));
    case "removeItem":
      return mapSession(state, action.sessionKey, (session) => ({
        ...session,
        items: dropLonelyGroups(
          session.items.filter((item) => item.key !== action.itemKey),
        ),
      }));
    case "groupWithNext":
      return mapSession(state, action.sessionKey, (session) => {
        const index = session.items.findIndex((item) => item.key === action.itemKey);
        return {
          ...session,
          items: dropLonelyGroups(
            groupWithNext(session.items, index, action.groupType),
          ),
        };
      });
    case "moveItem":
      return mapSession(state, action.sessionKey, (session) => ({
        ...session,
        items: dropLonelyGroups(
          splitBrokenGroups(move(session.items, action.from, action.to)),
        ),
      }));
    case "moveSession":
      return { ...state, sessions: move(state.sessions, action.from, action.to) };
    case "updateSession":
      return {
        ...state,
        sessions: state.sessions.map((session) =>
          session.key === action.sessionKey
            ? { ...session, [action.field]: action.value }
            : session,
        ),
      };
  }
}

function mapSession(
  state: BuilderState,
  sessionKey: string,
  update: (session: SessionDraft) => SessionDraft,
): BuilderState {
  return {
    ...state,
    sessions: state.sessions.map((session) =>
      session.key === sessionKey ? update(session) : session,
    ),
  };
}

/** Move um elemento de `from` para `to` (índices fora da lista não mudam nada). */
export function move<T>(list: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length)
    return list;
  const next = [...list];
  const [moved] = next.splice(from, 1);
  if (moved !== undefined) next.splice(to, 0, moved);
  return next;
}

/** Bloco que ficou separado por um item de fora deixa de ser bloco (a API exige itens juntos). */
function splitBrokenGroups(items: ItemDraft[]): ItemDraft[] {
  const broken = new Set<string>();
  const lastIndex = new Map<string, number>();
  items.forEach((item, index) => {
    const key = item.group?.key;
    if (!key) return;
    const last = lastIndex.get(key);
    if (last !== undefined && last !== index - 1) broken.add(key);
    lastIndex.set(key, index);
  });
  return items.map((item) =>
    item.group && broken.has(item.group.key) ? { ...item, group: null } : item,
  );
}
