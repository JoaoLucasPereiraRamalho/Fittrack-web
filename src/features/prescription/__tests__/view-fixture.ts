import type { MesocycleView } from "@/features/prescription/api/mesocycles";

export const MESOCYCLE_ID = "0193e600-0000-7000-8000-000000000001";
export const STUDENT_ID = "0193c400-0000-7000-8000-000000000001";

export const exerciseCard = (id: string, name: string) => ({
  id,
  name,
  thumbnailUrl: null,
  muscleGroup: { key: "CHEST", label: "Peito" },
  equipment: { key: "BARBELL", label: "Barra" },
});

export function view(overrides: Partial<MesocycleView> = {}): MesocycleView {
  return {
    id: MESOCYCLE_ID,
    status: "DRAFT",
    version: 3,
    ownerId: "0193b000-0000-7000-8000-000000000001",
    studentId: STUDENT_ID,
    clonedFromId: null,
    name: "Hipertrofia ABC",
    focus: "Hipertrofia",
    startsOn: "2026-11-23",
    endsOn: "2027-01-17",
    createdAt: "2026-11-21T12:00:00Z",
    updatedAt: "2026-11-21T12:00:00Z",
    activatedAt: null,
    archivedAt: null,
    sessions: [
      {
        prescribedSessionId: "s1",
        name: "Treino A",
        subtitle: "Peito e tríceps",
        order: 1,
        estimatedMinutes: 10,
        items: [
          {
            prescribedItemId: "i1",
            order: 1,
            exerciseId: "e1",
            exercise: exerciseCard("e1", "Supino reto"),
            sets: 4,
            repsMin: 8,
            repsMax: 10,
            restSeconds: 90,
            cadence: "2010",
            note: null,
            group: null,
          },
        ],
      },
    ],
    ...overrides,
  };
}
