import { useState, type ComponentProps } from "react";
import { Input } from "@/components/ui/Input";

type PasswordInputProps = Omit<ComponentProps<typeof Input>, "type" | "trailing">;

/** Campo de senha com botão para mostrar e ocultar o que foi digitado. */
export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      trailing={
        <button
          aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
          aria-pressed={visible}
          className="grid size-10 place-items-center rounded-md text-text-muted hover:text-text"
          onClick={() => setVisible((current) => !current)}
          type="button"
        >
          <svg
            aria-hidden="true"
            fill="none"
            height="20"
            viewBox="0 0 24 24"
            width="20"
          >
            <path
              d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
            {visible ? (
              <path
                d="M4 4l16 16"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            ) : null}
          </svg>
        </button>
      }
      type={visible ? "text" : "password"}
    />
  );
}
