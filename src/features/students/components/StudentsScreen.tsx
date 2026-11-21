import { useSearchParams } from "react-router";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { InviteDialog } from "@/features/students/components/InviteDialog";
import { InvitesList } from "@/features/students/components/InvitesList";

/** "Meus alunos": por enquanto, os convites. A carteira entra no FT-15. */
export function StudentsScreen() {
  const [params, setParams] = useSearchParams();
  const inviting = params.get("convidar") === "1";

  function setInviting(open: boolean) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        if (open) next.set("convidar", "1");
        else next.delete("convidar");
        return next;
      },
      { replace: true },
    );
  }

  return (
    <>
      <PageHeader
        actions={
          <Button onClick={() => setInviting(true)}>
            <Icon name="plus" />
            Convidar aluno
          </Button>
        }
        description="Convide alunos e acompanhe os convites enviados."
        title="Meus alunos"
      />
      <InvitesList />
      {inviting ? <InviteDialog onClose={() => setInviting(false)} /> : null}
    </>
  );
}
