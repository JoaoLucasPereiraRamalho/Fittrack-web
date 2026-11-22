import { useMemo, useReducer, useState } from "react";
import { Link } from "react-router";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import {
  useMesocycle,
  useSaveMesocycle,
  type MesocycleView,
} from "@/features/prescription/api/mesocycles";
import { fieldErrorsOf, saveMessage } from "@/features/prescription/builder/api-errors";
import {
  builderReducer,
  fromView,
  toBody,
  type BuilderState,
} from "@/features/prescription/builder/state";
import { validateBuilder } from "@/features/prescription/builder/validate";
import { LibraryPicker } from "./LibraryPicker";
import { MoveButtons } from "./MoveButtons";
import { SessionItems } from "./SessionItems";
import { SessionTabs } from "./SessionTabs";
import { ValidationPanel } from "./ValidationPanel";

const STATUS = {
  DRAFT: { label: "Rascunho", className: "bg-warning-bg text-warning" },
  ACTIVE: { label: "Ativa", className: "bg-success-bg text-success" },
  ARCHIVED: { label: "Arquivada", className: "bg-soft text-text-muted" },
} as const;

/** Design: web-construtor. Carrega a ficha e edita uma cópia local até salvar. */
export function BuilderScreen({ mesocycleId }: { mesocycleId: string }) {
  const mesocycle = useMesocycle(mesocycleId);

  if (mesocycle.isPending) return <LoadingState label="Carregando ficha" />;
  if (mesocycle.isError) {
    const notFound =
      mesocycle.error instanceof ApiError && mesocycle.error.status === 404;
    return notFound ? (
      <EmptyState
        description="A ficha não existe ou não é sua."
        title="Ficha não encontrada"
      />
    ) : (
      <ErrorState
        message="Não foi possível carregar a ficha."
        onRetry={() => void mesocycle.refetch()}
        traceId={mesocycle.error instanceof ApiError ? mesocycle.error.requestId : null}
      />
    );
  }
  return <Builder key={mesocycle.data.id} view={mesocycle.data} />;
}

function Builder({ view }: { view: MesocycleView }) {
  const [state, dispatch] = useReducer(builderReducer, view, fromView);
  const [activeKey, setActiveKey] = useState<string | null>(
    state.sessions[0]?.key ?? null,
  );
  const save = useSaveMesocycle(view.id);
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState<string | null>(null);
  const [sessionAnnouncement, setSessionAnnouncement] = useState("");
  const issues = useMemo(() => validateBuilder(state), [state]);
  const editable = view.status === "DRAFT";
  // Sessão removida ou nenhuma escolhida: a primeira fica ativa.
  const found = state.sessions.findIndex((session) => session.key === activeKey);
  const activeIndex = found === -1 ? 0 : found;
  const activeSession = state.sessions[activeIndex] ?? null;

  const errorOf = (field: string) =>
    serverErrors[field] ??
    issues.find((issue) => issue.field === field && !issue.activationOnly)?.message;

  async function saveDraft(current: BuilderState) {
    setMessage(null);
    if (validateBuilder(current).some((issue) => !issue.activationOnly)) {
      setMessage("Corrija os campos destacados antes de salvar.");
      return;
    }
    try {
      await save.mutateAsync(toBody(current, view.version));
      setServerErrors({});
    } catch (error) {
      setServerErrors(fieldErrorsOf(error));
      setMessage(saveMessage(error));
    }
  }

  return (
    <div className="grid gap-6">
      <header className="grid gap-4">
        <nav aria-label="Trilha" className="text-sm">
          <Link
            className="text-primary hover:underline"
            to={`/alunos/${view.studentId}?aba=treinos`}
          >
            Voltar ao aluno
          </Link>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-text">
            {state.name || "Nova ficha"}
          </h1>
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS[view.status].className}`}
          >
            {STATUS[view.status].label}
          </span>
        </div>
        {!editable ? (
          <Notice>
            Esta ficha não é mais um rascunho: aqui ela é somente leitura.
          </Notice>
        ) : null}
        {message ? (
          <Notice role="alert" tone="error">
            {message}
          </Notice>
        ) : null}
        <fieldset className="grid gap-4 sm:grid-cols-4" disabled={!editable}>
          <legend className="sr-only">Dados da ficha</legend>
          <div className="sm:col-span-2">
            <Input
              error={errorOf("name")}
              label="Nome da ficha"
              onChange={(event) =>
                dispatch({ type: "set", field: "name", value: event.target.value })
              }
              value={state.name}
            />
          </div>
          <Input
            error={errorOf("focus")}
            label="Objetivo"
            onChange={(event) =>
              dispatch({ type: "set", field: "focus", value: event.target.value })
            }
            value={state.focus}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              error={errorOf("startsOn")}
              label="Início"
              onChange={(event) =>
                dispatch({ type: "set", field: "startsOn", value: event.target.value })
              }
              type="date"
              value={state.startsOn}
            />
            <Input
              error={errorOf("endsOn")}
              inputMode="numeric"
              label="Semanas"
              onChange={(event) =>
                dispatch({ type: "set", field: "weeks", value: event.target.value })
              }
              value={state.weeks}
            />
          </div>
        </fieldset>
      </header>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <section aria-label="Sessões" className="grid gap-4">
          <SessionTabs
            activeKey={activeSession?.key ?? null}
            onAdd={() => {
              dispatch({ type: "addSession" });
            }}
            onSelect={setActiveKey}
            sessions={state.sessions}
          />
          {activeSession ? (
            <div
              aria-labelledby={`sessao-aba-${activeSession.key}`}
              className="grid gap-4 rounded-lg border border-border bg-surface p-6 shadow-sm"
              id={`sessao-painel-${activeSession.key}`}
              role="tabpanel"
            >
              <fieldset
                className="grid gap-4 sm:grid-cols-[1fr_2fr_auto] sm:items-end"
                disabled={!editable}
              >
                <legend className="sr-only">Dados da sessão</legend>
                <Input
                  error={errorOf(`sessions[${activeIndex}].name`)}
                  label="Nome da sessão"
                  onChange={(event) =>
                    dispatch({
                      type: "updateSession",
                      sessionKey: activeSession.key,
                      field: "name",
                      value: event.target.value,
                    })
                  }
                  value={activeSession.name}
                />
                <Input
                  label="Subtítulo"
                  onChange={(event) =>
                    dispatch({
                      type: "updateSession",
                      sessionKey: activeSession.key,
                      field: "subtitle",
                      value: event.target.value,
                    })
                  }
                  placeholder="Ex.: Peito e tríceps"
                  value={activeSession.subtitle}
                />
                <div className="flex gap-2">
                  <MoveButtons
                    count={state.sessions.length}
                    direction="horizontal"
                    index={activeIndex}
                    label={activeSession.name || "a sessão"}
                    onMove={(from, to) => {
                      dispatch({ type: "moveSession", from, to });
                      setSessionAnnouncement(
                        `${activeSession.name || "Sessão"} movida para a posição ${to + 1} de ${state.sessions.length}.`,
                      );
                    }}
                  />
                  <Button
                    onClick={() =>
                      dispatch({ type: "removeSession", sessionKey: activeSession.key })
                    }
                    variant="danger"
                  >
                    Remover sessão
                  </Button>
                </div>
              </fieldset>
              <SessionItems
                dispatch={dispatch}
                editable={editable}
                errorOf={errorOf}
                session={activeSession}
                sessionIndex={activeIndex}
              />
            </div>
          ) : (
            <EmptyState
              description="Adicione a primeira sessão da ficha."
              title="Nenhuma sessão"
            />
          )}
          <p aria-live="polite" className="sr-only" role="status">
            {sessionAnnouncement}
          </p>
        </section>
        <aside className="grid gap-4">
          {editable && activeSession ? (
            <LibraryPicker
              disabled={!editable}
              onPick={(exercise) =>
                dispatch({ type: "addItem", sessionKey: activeSession.key, exercise })
              }
            />
          ) : null}
          <ValidationPanel issues={issues} />
          {editable ? (
            <Button disabled={save.isPending} onClick={() => void saveDraft(state)}>
              {save.isPending ? "Salvando…" : "Salvar rascunho"}
            </Button>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
