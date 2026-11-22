import { useId, useState } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/Button";
import { Dialog } from "@/components/ui/Dialog";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import type { MesocycleView } from "@/features/prescription/api/mesocycles";
import { useCreateTemplate } from "@/features/prescription/api/templates";
import { fieldErrorsOf, saveMessage } from "@/features/prescription/builder/api-errors";

const DESCRIPTION_MAX = 500;

/** Guarda a estrutura da ficha (a versão salva) como modelo, sem nada do aluno. */
export function SaveTemplateDialog({
  mesocycle,
  onClose,
}: {
  mesocycle: MesocycleView;
  onClose: () => void;
}) {
  const create = useCreateTemplate();
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [name, setName] = useState(mesocycle.name);
  const [description, setDescription] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const descriptionId = useId();
  const fieldErrors = create.isError ? fieldErrorsOf(create.error) : {};

  const confirm = () => {
    if (name.trim() === "") {
      setNameError("Dê um nome ao template.");
      return;
    }
    setNameError(null);
    create.mutate({
      idempotencyKey,
      body: {
        name: name.trim(),
        description: description.trim() || null,
        fromMesocycleId: mesocycle.id,
      },
    });
  };

  return (
    <Dialog onClose={onClose} title="Salvar como template">
      {create.isSuccess ? (
        <div className="grid gap-4">
          <Notice role="status" tone="success">
            {`Template ${create.data.name} salvo. Use-o ao criar a ficha de outro aluno.`}
          </Notice>
          <div className="flex justify-end gap-2">
            <Link
              className="self-center text-sm text-primary hover:underline"
              to="/treinos"
            >
              Ver templates
            </Link>
            <Button onClick={onClose}>Fechar</Button>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          <p className="text-sm text-text-secondary">
            Vão as sessões, os exercícios e os parâmetros da última versão salva. Datas
            e dados do aluno ficam de fora.
          </p>
          <Input
            error={nameError ?? fieldErrors.name}
            label="Nome do template"
            onChange={(event) => setName(event.target.value)}
            value={name}
          />
          <div className="grid gap-2">
            <label
              className="text-sm font-semibold text-text-secondary"
              htmlFor={descriptionId}
            >
              Descrição (opcional)
            </label>
            <textarea
              className="min-h-24 rounded-md border border-border bg-surface px-4 py-3 text-text"
              id={descriptionId}
              maxLength={DESCRIPTION_MAX}
              onChange={(event) => setDescription(event.target.value)}
              value={description}
            />
          </div>
          {create.isError && !fieldErrors.name ? (
            <Notice role="alert" tone="error">
              {saveMessage(create.error)}
            </Notice>
          ) : null}
          <div className="flex justify-end gap-2">
            <Button onClick={onClose} variant="secondary">
              Cancelar
            </Button>
            <Button disabled={create.isPending} onClick={confirm}>
              {create.isPending ? "Salvando…" : "Salvar template"}
            </Button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
