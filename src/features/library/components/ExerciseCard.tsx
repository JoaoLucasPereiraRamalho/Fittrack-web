import { Icon } from "@/components/ui/Icon";
import type { Exercise } from "@/features/library/api/exercises";
import { ScopeBadge } from "./ScopeBadge";

interface ExerciseCardProps {
  exercise: Exercise;
  selected: boolean;
  onSelect: () => void;
}

export function ExerciseCard({ exercise, selected, onSelect }: ExerciseCardProps) {
  return (
    <button
      aria-pressed={selected}
      className={`grid gap-3 rounded-lg border bg-surface p-3 text-left shadow-sm transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-focus ${selected ? "border-primary ring-2 ring-primary-soft" : "border-border"}`}
      onClick={onSelect}
      type="button"
    >
      <div className="grid aspect-video place-items-center overflow-hidden rounded-md bg-soft text-primary">
        {exercise.thumbnailUrl ? (
          <img
            alt=""
            className="h-full w-full object-cover"
            src={exercise.thumbnailUrl}
          />
        ) : (
          <Icon name="video" size={32} />
        )}
      </div>
      <span className="font-bold text-text">{exercise.name}</span>
      <span className="flex items-center justify-between gap-2 text-sm text-text-muted">
        <span>
          {exercise.muscleGroup.label} · {exercise.equipment.label}
        </span>
        <ScopeBadge scope={exercise.scope} />
      </span>
    </button>
  );
}
