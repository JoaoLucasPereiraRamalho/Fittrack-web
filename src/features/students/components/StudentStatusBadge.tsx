import type { StudentSummary } from "@/features/students/api/student-profile";

type Status = StudentSummary["status"];
type Reason = StudentSummary["statusReason"];

const LABEL: Record<Status, string> = {
  ACTIVE: "Ativo",
  ALERT: "Em alerta",
  INACTIVE: "Inativo",
};
const STYLE: Record<Status, string> = {
  ACTIVE: "bg-success-bg text-success",
  ALERT: "bg-warning-bg text-warning",
  INACTIVE: "bg-soft text-text-muted",
};
/** O motivo vem do servidor; aqui só o texto. */
const REASON: Record<NonNullable<Reason>, string> = {
  HIGH_RPE: "esforço muito alto recente",
  NO_WORKOUT_4_6_DAYS: "de 4 a 6 dias sem treinar",
  NO_WORKOUT_7_DAYS: "7 dias ou mais sem treinar",
  LINK_ENDED: "vínculo encerrado",
};

export function StudentStatusBadge({
  status,
  reason,
}: {
  status: Status;
  reason: Reason;
}) {
  const why = reason ? REASON[reason] : null;
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${STYLE[status]}`}
      title={why ?? undefined}
    >
      {LABEL[status]}
      {why ? <span className="sr-only">{`: ${why}`}</span> : null}
    </span>
  );
}
