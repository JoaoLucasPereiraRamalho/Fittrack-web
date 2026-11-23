import { useParams } from "react-router";
import { StudentAchievementsTab } from "@/features/gamification";
import { StudentWorkoutsTab } from "@/features/prescription";
import { StudentEvolution } from "@/features/progress";
import { StudentProfileScreen } from "@/features/students";

export default function StudentDetailsPage() {
  const { alunoId = "" } = useParams();
  return (
    <StudentProfileScreen
      key={alunoId}
      studentId={alunoId}
      evolutionTab={<StudentEvolution studentId={alunoId} />}
      workoutsTab={<StudentWorkoutsTab studentId={alunoId} />}
      achievementsTab={<StudentAchievementsTab studentId={alunoId} />}
    />
  );
}
