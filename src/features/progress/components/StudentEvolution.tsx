import { StudentHistory } from "./StudentHistory";

/** Aba Evolução do perfil do aluno. */
export function StudentEvolution({ studentId }: { studentId: string }) {
  return (
    <div className="grid gap-8">
      <StudentHistory studentId={studentId} />
    </div>
  );
}
