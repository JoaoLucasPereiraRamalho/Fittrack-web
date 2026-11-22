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

export type BuilderAction =
  | { type: "load"; state: BuilderState }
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
