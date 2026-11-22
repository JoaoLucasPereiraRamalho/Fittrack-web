import { ApiError } from "@/api/errors";

/** Erros por campo do 422, no formato da API (`sessions[0].items[1].sets`). */
export function fieldErrorsOf(error: unknown): Record<string, string> {
  if (!(error instanceof ApiError)) return {};
  return Object.fromEntries(
    Object.entries(error.getFieldErrors()).map(([field, messages]) => [
      field,
      messages[0] ?? "",
    ]),
  );
}

export function saveMessage(error: unknown): string {
  if (!(error instanceof ApiError)) return "Não foi possível salvar. Tente de novo.";
  switch (error.code) {
    case "VALIDATION_ERROR":
      return "Revise os campos destacados.";
    case "VERSION_CONFLICT":
      return "A ficha foi alterada em outra aba. Recarregue para ver a versão mais nova.";
    case "MESOCYCLE_NOT_EDITABLE":
      return "Esta ficha não é mais um rascunho e não pode ser editada.";
    case "NETWORK_ERROR":
      return "Sem conexão. As alterações continuam na tela; tente salvar de novo.";
    default:
      return error.status >= 500
        ? `Algo deu errado do nosso lado.${error.requestId ? ` (código ${error.requestId})` : ""}`
        : "Não foi possível salvar. Tente de novo.";
  }
}
