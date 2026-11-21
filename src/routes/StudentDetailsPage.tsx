import { useParams } from "react-router";
import { StudentProfileScreen } from "@/features/students";

export default function StudentDetailsPage() {
  const { alunoId = "" } = useParams();
  return <StudentProfileScreen key={alunoId} studentId={alunoId} />;
}
