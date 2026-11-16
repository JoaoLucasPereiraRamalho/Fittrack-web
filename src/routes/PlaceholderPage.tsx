import { EmptyState } from "@/components/layout/EmptyState";
import { PageHeader } from "@/components/layout/PageHeader";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <>
      <PageHeader description={description} title={title} />
      <EmptyState
        description="Esta área será disponibilizada em uma próxima etapa do projeto."
        title="Em construção"
      />
    </>
  );
}
