import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { ReactNode } from "react";

export interface SortableEntry {
  id: string;
  label: string;
}

interface SortableListProps {
  entries: SortableEntry[];
  disabled: boolean;
  onMove: (from: number, to: number) => void;
  /** Rótulo da lista para os anúncios ("Treino A"). */
  listLabel: string;
  children: (entry: SortableEntry, index: number, handle: ReactNode) => ReactNode;
}

const position = (entries: SortableEntry[], id: string | number) =>
  entries.findIndex((entry) => entry.id === id) + 1;

/**
 * Lista ordenável com mouse, toque e teclado (dnd-kit): na alça, Espaço pega o item, as setas
 * movem e Espaço solta; Esc cancela. Os anúncios vão em português para o leitor de tela.
 */
export function SortableList({
  entries,
  disabled,
  onMove,
  listLabel,
  children,
}: SortableListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );
  const labelOf = (id: string | number) =>
    entries.find((entry) => entry.id === id)?.label ?? "Exercício";
  const total = entries.length;
  const announcements: Announcements = {
    onDragStart: ({ active }) =>
      `${labelOf(active.id)} pego, posição ${position(entries, active.id)} de ${total} em ${listLabel}.`,
    onDragOver: ({ active, over }) =>
      over
        ? `${labelOf(active.id)} na posição ${position(entries, over.id)} de ${total}.`
        : undefined,
    onDragEnd: ({ active, over }) =>
      over
        ? `${labelOf(active.id)} solto na posição ${position(entries, over.id)} de ${total}.`
        : `${labelOf(active.id)} solto.`,
    onDragCancel: ({ active }) =>
      `Movimento cancelado. ${labelOf(active.id)} voltou ao lugar.`,
  };

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    onMove(position(entries, active.id) - 1, position(entries, over.id) - 1);
  };

  return (
    <DndContext
      accessibility={{
        announcements,
        // Fora da lista: a região de anúncios e a instrução não podem ser filhas do <ol>.
        container: document.body,
        screenReaderInstructions: {
          draggable:
            "Para mover, aperte Espaço, use as setas para cima e para baixo e aperte Espaço de novo para soltar. Esc cancela.",
        },
      }}
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
      sensors={sensors}
    >
      <SortableContext
        disabled={disabled}
        items={entries.map((entry) => entry.id)}
        strategy={verticalListSortingStrategy}
      >
        {entries.map((entry, index) => (
          <SortableRow disabled={disabled} entry={entry} key={entry.id}>
            {(handle) => children(entry, index, handle)}
          </SortableRow>
        ))}
      </SortableContext>
    </DndContext>
  );
}

function SortableRow({
  entry,
  disabled,
  children,
}: {
  entry: SortableEntry;
  disabled: boolean;
  children: (handle: ReactNode) => ReactNode;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: entry.id, disabled });
  const handle = disabled ? null : (
    <button
      {...attributes}
      {...listeners}
      aria-label={`Arrastar ${entry.label}`}
      className="grid h-11 w-8 cursor-grab touch-none place-items-center rounded-md text-text-muted hover:bg-soft active:cursor-grabbing"
      ref={setActivatorNodeRef}
      type="button"
    >
      <span aria-hidden="true">⋮⋮</span>
    </button>
  );
  return (
    <li
      className={isDragging ? "relative z-10 opacity-80" : undefined}
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
    >
      {children(handle)}
    </li>
  );
}
