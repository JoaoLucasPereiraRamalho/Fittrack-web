import { StudentHistory } from "./StudentHistory";
import { StudentProgress } from "./StudentProgress";

/** Aba Evolução do perfil do aluno. */
export function StudentEvolution({ studentId }: { studentId: string }) {
  return (
    <div className="grid gap-8">
      <StudentProgress studentId={studentId} />
      <StudentHistory studentId={studentId} />
    </div>
  );
}
