import { Link } from "react-router";
import { formatDate } from "@/lib/format-date";
import { useAccountDeletion } from "@/features/settings/api/account";

/** Faixa no topo do painel enquanto a exclusão da conta está agendada. */
export function DeletionBanner({ enabled }: { enabled: boolean }) {
  const deletion = useAccountDeletion(enabled);
  if (!enabled || !deletion.data) return null;
  return (
    <div className="bg-error-bg px-4 py-2 text-center text-sm text-error" role="status">
      {`Sua conta será excluída em ${formatDate(deletion.data.scheduledFor)}. `}
      <Link className="font-semibold underline underline-offset-2" to="/configuracoes">
        Desistir da exclusão
      </Link>
    </div>
  );
}
