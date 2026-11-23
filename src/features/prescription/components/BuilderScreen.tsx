import { useEffect, useEffectEvent, useMemo, useReducer, useState } from "react";
import { Link, useBlocker, useLocation, useNavigate } from "react-router";
import { ApiError } from "@/api/errors";
import { EmptyState } from "@/components/layout/EmptyState";
import { ErrorState } from "@/components/layout/ErrorState";
import { LoadingState } from "@/components/layout/LoadingState";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import {
  useMesocycle,
  useCloneMesocycle,
  useSaveMesocycle,
  type MesocycleView,
} from "@/features/prescription/api/mesocycles";
import { ApiError as SaveError } from "@/api/errors";
import { fieldErrorsOf, saveMessage } from "@/features/prescription/builder/api-errors";
import {
  builderReducer,
  fromView,
  toBody,
  type BuilderState,
} from "@/features/prescription/builder/state";
import { validateBuilder } from "@/features/prescription/builder/validate";
import { ActivateDialog } from "./ActivateDialog";
import { CloneDialog, type ClonedNotice } from "./CloneDialog";
import { SaveTemplateDialog } from "./SaveTemplateDialog";
import { VersionHistory } from "./VersionHistory";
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
  return (
    <Builder
      key={mesocycle.data.id}
      onReload={async () => (await mesocycle.refetch()).data ?? null}
      view={mesocycle.data}
    />
  );
}

/** Pausa na digitação antes de salvar sozinho. */
export const AUTOSAVE_DELAY_MS = 1500;

const timeOf = (date: Date) =>
  new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit" }).format(date);

function Builder({
  view,
  onReload,
}: {
  view: MesocycleView;
  onReload: () => Promise<MesocycleView | null>;
}) {
  const [state, dispatch] = useReducer(builderReducer, view, fromView);
  // O que está no servidor: comparar com o estado diz se há alteração não salva.
  const [savedState, setSavedState] = useState(state);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [conflict, setConflict] = useState(false);
  const [activating, setActivating] = useState(false);
  const [cloning, setCloning] = useState(false);
  const [savingTemplate, setSavingTemplate] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const cloned = location.state as Partial<ClonedNotice> | null;
  const newVersion = useCloneMesocycle(view.id);

  /** Ficha ativa não muda (RN05): editar é criar a próxima versão em rascunho. */
  const startNewVersion = () =>
    newVersion.mutate(
      {},
      {
        onSuccess: (created) => {
          const state: ClonedNotice = {
            clonedFrom: view.name,
            removed: created.removedItems.map(
              (item) => `${item.exerciseName ?? "Exercício"} (${item.sessionName})`,
            ),
          };
          void navigate(`/fichas/${created.id}`, { state });
        },
      },
    );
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

  const dirty = state !== savedState;
  const blocking = issues.some((issue) => !issue.activationOnly);

  async function saveDraft(current: BuilderState, manual = false) {
    if (manual) setMessage(null);
    if (validateBuilder(current).some((issue) => !issue.activationOnly)) {
      if (manual) setMessage("Corrija os campos destacados antes de salvar.");
      return;
    }
    if (save.isPending) return;
    try {
      await save.mutateAsync(toBody(current, view.version));
      setSavedState(current);
      setSavedAt(new Date());
      setServerErrors({});
      setMessage(null);
    } catch (error) {
      if (error instanceof SaveError && error.code === "VERSION_CONFLICT")
        setConflict(true);
      setServerErrors(fieldErrorsOf(error));
      setMessage(saveMessage(error));
    }
  }

  // Salvamento automático: depois de uma pausa sem mudanças, se a ficha é válida para rascunho.
  // Se um salvamento estava em andamento, esta regra roda de novo quando ele termina.
  const autosave = useEffectEvent(() => void saveDraft(state));
  useEffect(() => {
    if (!editable || conflict || !dirty || blocking || save.isPending) return;
    const timer = setTimeout(autosave, AUTOSAVE_DELAY_MS);
    return () => clearTimeout(timer);
  }, [state, editable, conflict, dirty, blocking, save.isPending]);

  // Fechar ou recarregar a aba com alteração pendente pede confirmação do navegador.
  useEffect(() => {
    if (!dirty && !save.isPending) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty, save.isPending]);

  // Sair pelo menu do app com alteração pendente também pede confirmação.
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) =>
      (dirty || save.isPending) && currentLocation.pathname !== nextLocation.pathname,
  );

  async function reload() {
    const fresh = await onReload();
    if (!fresh) return;
    const next = fromView(fresh);
    dispatch({ type: "load", state: next });
    setSavedState(next);
    setConflict(false);
    setServerErrors({});
    setMessage(null);
  }

  const saveStatus = !editable
    ? null
    : save.isPending
      ? { text: "Salvando…", className: "bg-soft text-text-secondary" }
      : conflict
        ? { text: "Não salvo: conflito", className: "bg-error-bg text-error" }
        : dirty
          ? blocking
            ? {
                text: "Alterações não salvas (corrija os campos)",
                className: "bg-warning-bg text-warning",
              }
            : { text: "Alterações não salvas", className: "bg-warning-bg text-warning" }
          : savedAt
            ? {
                text: `Salvo automaticamente às ${timeOf(savedAt)}`,
                className: "bg-success-bg text-success",
              }
            : { text: "Tudo salvo", className: "bg-success-bg text-success" };

  return (
    <div className="grid gap-6">
      <header className="grid gap-4">
        <nav aria-label="Trilha" className="text-sm">
          <Link
            className="text-primary underline underline-offset-2 hover:no-underline"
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
        {saveStatus ? (
          <p aria-live="polite" className="flex" role="status">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${saveStatus.className}`}
            >
              {saveStatus.text}
            </span>
          </p>
        ) : null}
        {blocker.state === "blocked" ? (
          <div
            className="grid gap-3 rounded-md border border-warning bg-warning-bg p-4"
            role="alertdialog"
            aria-label="Alterações não salvas"
          >
            <p className="text-sm text-warning">
              Há alterações que ainda não foram salvas. Sair agora descarta essas
              alterações.
            </p>
            <div className="flex gap-2">
              <Button onClick={() => blocker.reset()} variant="secondary">
                Continuar editando
              </Button>
              <Button onClick={() => blocker.proceed()} variant="danger">
                Sair sem salvar
              </Button>
            </div>
          </div>
        ) : null}
        {conflict ? (
          <div className="grid gap-3 rounded-md bg-error-bg p-4" role="alert">
            <p className="text-sm text-error">
              Esta ficha foi alterada em outra aba ou por outra pessoa. Para não
              sobrescrever, o salvamento automático parou. Recarregue para ver a versão
              mais nova (as alterações desta tela serão descartadas).
            </p>
            <div>
              <Button onClick={() => void reload()} variant="secondary">
                Recarregar a ficha
              </Button>
            </div>
          </div>
        ) : null}
        {cloned?.clonedFrom && editable ? (
          <Notice role="status" tone="success">
            {`Rascunho criado a partir de ${cloned.clonedFrom}.`}
            {cloned.removed && cloned.removed.length > 0
              ? ` Ficaram de fora porque não estão mais disponíveis: ${cloned.removed.join(", ")}.`
              : ""}
          </Notice>
        ) : null}
        {!editable ? (
          <Notice>
            {view.status === "ACTIVE"
              ? "Esta ficha está ativa e não muda: o que o aluno já treinou continua ligado a ela. Para alterar, crie uma nova versão; ao ativá-la, esta será arquivada."
              : "Esta ficha está arquivada: aqui ela é somente leitura."}
          </Notice>
        ) : null}
        <div className="flex flex-wrap gap-2">
          {view.status === "ACTIVE" ? (
            <Button disabled={newVersion.isPending} onClick={startNewVersion}>
              {newVersion.isPending ? "Criando versão…" : "Editar (nova versão)"}
            </Button>
          ) : null}
          <Button onClick={() => setCloning(true)} variant="secondary">
            Clonar
          </Button>
          <Button onClick={() => setSavingTemplate(true)} variant="secondary">
            Salvar como template
          </Button>
        </div>
        {message && !conflict ? (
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
          <VersionHistory mesocycleId={view.id} />
          {editable ? (
            <Button
              disabled={save.isPending || conflict}
              onClick={() => void saveDraft(state, true)}
              variant="secondary"
            >
              Salvar agora
            </Button>
          ) : null}
          {editable ? (
            <>
              <Button
                disabled={issues.length > 0 || dirty || save.isPending || conflict}
                onClick={() => setActivating(true)}
                size="lg"
              >
                Ativar treino
              </Button>
              <p className="text-center text-sm text-text-muted">
                {issues.length > 0
                  ? "Resolva os itens da validação para ativar."
                  : dirty || save.isPending
                    ? "Espere o salvamento para ativar."
                    : "O treino atual do aluno será arquivado ao ativar."}
              </p>
            </>
          ) : null}
        </aside>
      </div>
      {activating ? (
        <ActivateDialog mesocycle={view} onClose={() => setActivating(false)} />
      ) : null}
      {savingTemplate ? (
        <SaveTemplateDialog mesocycle={view} onClose={() => setSavingTemplate(false)} />
      ) : null}
      {cloning ? (
        <CloneDialog mesocycle={view} onClose={() => setCloning(false)} />
      ) : null}
    </div>
  );
}
