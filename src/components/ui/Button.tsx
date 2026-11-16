import type { ButtonHTMLAttributes, Ref } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  buttonRef?: Ref<HTMLButtonElement>;
  variant?: "primary" | "secondary" | "ghost";
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-primary text-primary-contrast hover:opacity-90",
  secondary: "border border-border bg-surface text-text hover:bg-surface-muted",
  ghost: "text-text hover:bg-surface-muted",
};

export function Button({
  className = "",
  variant = "primary",
  type = "button",
  buttonRef,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex min-h-10 items-center justify-center rounded-md px-4 py-2 font-medium transition-opacity disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      ref={buttonRef}
      type={type}
      {...props}
    />
  );
}
