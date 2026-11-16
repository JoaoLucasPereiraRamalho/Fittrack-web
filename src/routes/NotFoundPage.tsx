import { EmptyState } from "@/components/layout/EmptyState";
import { PageHeader } from "@/components/layout/PageHeader";

export default function NotFoundPage() {
  return (
    <>
      <PageHeader title="Página não encontrada" />
      <EmptyState
        description="Confira o endereço ou volte para a página inicial."
        title="Este endereço não existe"
      />
    </>
  );
}
