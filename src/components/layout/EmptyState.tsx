import { useId, type ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function EmptyState({ title, description, children }: EmptyStateProps) {
  const titleId = useId();

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-lg border border-border bg-surface p-10 text-center shadow-sm"
    >
      <h2 className="text-lg font-medium" id={titleId}>
        {title}
      </h2>
      <p className="mt-2 text-text-muted">{description}</p>
      {children}
    </section>
  );
}
