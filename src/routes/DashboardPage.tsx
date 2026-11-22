import { useSession } from "@/api/session";
import { PageHeader } from "@/components/layout/PageHeader";
import { DashboardScreen } from "@/features/progress";

export default function DashboardPage() {
  const { user } = useSession();
  const firstName = user?.name?.trim().split(/\s+/)[0];

  return (
    <DashboardScreen
      greeting={
        <PageHeader
          description="Resumo da semana dos seus alunos."
          title={firstName ? `Olá, ${firstName}` : "Dashboard"}
        />
      }
    />
  );
}
