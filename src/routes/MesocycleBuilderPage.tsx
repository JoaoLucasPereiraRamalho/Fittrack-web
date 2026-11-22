import { useParams } from "react-router";
import { BuilderScreen } from "@/features/prescription";

export default function MesocycleBuilderPage() {
  const { fichaId = "" } = useParams();
  return <BuilderScreen key={fichaId} mesocycleId={fichaId} />;
}
