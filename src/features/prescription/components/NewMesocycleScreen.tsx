import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import { useCreateMesocycle } from "@/features/prescription/api/mesocycles";
import { fieldErrorsOf, saveMessage } from "@/features/prescription/builder/api-errors";

/** Começa uma ficha para o aluno: só o nome; o resto se monta no construtor. */
export function NewMesocycleScreen({ studentId }: { studentId: string }) {
  const navigate = useNavigate();
  const create = useCreateMesocycle();
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (name.trim() === "") {
      setError("Dê um nome à ficha.");
      return;
    }
    setError(null);
    try {
      const created = await create.mutateAsync({
        idempotencyKey,
        body: {
          studentId,
          name: name.trim(),
          sessions: [{ name: "Treino A", order: 1, items: [] }],
        },
      });
      void navigate(`/fichas/${created.id}`, { replace: true });
    } catch (failure) {
      setError(fieldErrorsOf(failure).name ?? null);
      setMessage(saveMessage(failure));
    }
  }

  return (
    <form
      className="grid max-w-xl gap-6"
      noValidate
      onSubmit={(event) => void submit(event)}
    >
      <PageHeader
        description="Dê um nome; sessões e exercícios vêm no construtor."
        title="Nova ficha"
      />
      {message ? (
        <Notice role="alert" tone="error">
          {message}
        </Notice>
      ) : null}
      <Input
        error={error ?? undefined}
        label="Nome da ficha"
        onChange={(event) => setName(event.target.value)}
        placeholder="Ex.: Hipertrofia ABC"
        value={name}
      />
      <div>
        <Button disabled={create.isPending} type="submit">
          {create.isPending ? "Criando…" : "Criar e abrir o construtor"}
        </Button>
      </div>
    </form>
  );
}
