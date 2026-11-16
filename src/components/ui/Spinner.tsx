export function Spinner({ label = "Carregando" }: { label?: string }) {
  return (
    <span aria-label={label} className="inline-flex items-center gap-2" role="status">
      <span
        aria-hidden="true"
        className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
