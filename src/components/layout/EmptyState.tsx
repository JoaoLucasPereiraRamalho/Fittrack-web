import { useId } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-lg border border-border bg-surface p-8 text-center shadow-sm"
    >
      <h2 className="text-lg font-medium" id={titleId}>
        {title}
      </h2>
      <p className="mt-2 text-text-muted">{description}</p>
    </section>
  );
}
