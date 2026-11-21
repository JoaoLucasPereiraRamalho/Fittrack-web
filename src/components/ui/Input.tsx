import { useId, type InputHTMLAttributes, type ReactNode } from "react";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id?: string;
  label: string;
  error?: string;
  hint?: string;
  /** Botão ou ícone dentro do campo, à direita (ex.: mostrar senha). */
  trailing?: ReactNode;
};

export function Input({
  id,
  label,
  error,
  hint,
  trailing,
  className = "",
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const describedBy = [ariaDescribedBy, hint ? hintId : null, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold text-text-secondary" htmlFor={inputId}>
        {label}
      </label>
      <div className="relative">
        <input
          className={`min-h-12 w-full rounded-md border bg-surface px-4 text-text placeholder:text-text-muted ${error ? "border-error" : "border-border"} ${trailing ? "pr-12" : ""} ${className}`}
          id={inputId}
          aria-describedby={describedBy || undefined}
          aria-invalid={error ? true : undefined}
          {...props}
        />
        {trailing ? (
          <div className="absolute inset-y-0 right-1 flex items-center">{trailing}</div>
        ) : null}
      </div>
      {hint ? (
        <p className="text-xs text-text-muted" id={hintId}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="text-sm text-error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
