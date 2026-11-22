import { useParams } from "react-router";
import { NewMesocycleScreen } from "@/features/prescription";

export default function NewMesocyclePage() {
  const { alunoId = "" } = useParams();
  return <NewMesocycleScreen studentId={alunoId} />;
}
