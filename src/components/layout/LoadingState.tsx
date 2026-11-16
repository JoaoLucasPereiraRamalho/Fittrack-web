import { Spinner } from "@/components/ui/Spinner";

export function LoadingState({ label = "Carregando conteúdo" }: { label?: string }) {
  return (
    <div className="grid min-h-40 place-items-center rounded-lg border border-border bg-surface p-6">
      <Spinner label={label} />
    </div>
  );
}
