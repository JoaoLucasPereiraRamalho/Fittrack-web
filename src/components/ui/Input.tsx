import { useId, type InputHTMLAttributes } from "react";

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id?: string;
  label: string;
  error?: string;
};

export function Input({
  id,
  label,
  error,
  className = "",
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const describedBy = [ariaDescribedBy, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="grid gap-2">
      <label className="font-medium" htmlFor={inputId}>
        {label}
      </label>
      <input
        className={`min-h-10 rounded-md border border-border bg-surface px-3 text-text placeholder:text-text-muted ${className}`}
        id={inputId}
        aria-describedby={describedBy || undefined}
        aria-invalid={error ? true : undefined}
        {...props}
      />
      {error ? (
        <p className="text-sm text-error" id={errorId} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
