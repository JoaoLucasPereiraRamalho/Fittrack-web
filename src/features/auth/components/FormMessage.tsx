import { Notice } from "@/components/ui/Notice";

/** Erro geral do formulário, anunciado assim que aparece. */
export function FormMessage({ message }: { message: string | null }) {
  if (!message) return null;
  return (
    <Notice role="alert" tone="error">
      {message}
    </Notice>
  );
}
