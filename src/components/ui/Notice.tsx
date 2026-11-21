import type { ReactNode } from "react";

interface NoticeProps {
  children: ReactNode;
  tone?: "info" | "success" | "error";
  /** `alert` para erro que acabou de acontecer; `status` para confirmação. */
  role?: "alert" | "status";
}

const tones = {
  info: "bg-primary-soft text-ink-2",
  success: "bg-success-bg text-success",
  error: "bg-error-bg text-error",
};

/** Caixa de aviso do design system (fundo suave, ícone de informação). */
export function Notice({ children, tone = "info", role }: NoticeProps) {
  return (
    <div className={`flex gap-3 rounded-md p-4 text-sm ${tones[tone]}`} role={role}>
      <svg
        aria-hidden="true"
        className="mt-0.5 shrink-0"
        fill="none"
        height="18"
        viewBox="0 0 24 24"
        width="18"
      >
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M12 11v5M12 8h.01"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
      </svg>
      <div>{children}</div>
    </div>
  );
}
