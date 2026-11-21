import { Link } from "react-router";
import { useSession } from "@/api/session";
import { EmptyState } from "@/components/layout/EmptyState";
import { PageHeader } from "@/components/layout/PageHeader";

export default function DashboardPage() {
  const { user } = useSession();
  const firstName = user?.name?.trim().split(/\s+/)[0];

  return (
    <>
      <PageHeader
        description="Resumo da semana dos seus alunos."
        title={firstName ? `Olá, ${firstName}` : "Dashboard"}
      />
      <EmptyState
        description="Quando seus alunos começarem a treinar, os números da semana aparecem aqui."
        title="Seu painel ainda está vazio"
      >
        <Link
          className="mt-4 inline-flex min-h-11 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-contrast hover:bg-primary-hover"
          to="/alunos?convidar=1"
        >
          Convidar o primeiro aluno
        </Link>
      </EmptyState>
    </>
  );
}
