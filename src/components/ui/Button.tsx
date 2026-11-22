import type { ButtonHTMLAttributes, Ref } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  buttonRef?: Ref<HTMLButtonElement>;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "md" | "lg";
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-primary text-primary-contrast hover:bg-primary-hover",
  secondary: "border border-border bg-surface text-text hover:bg-soft",
  ghost: "text-text hover:bg-soft",
  // Ação destrutiva (encerrar, excluir): legível nos dois temas, sem depender de texto branco.
  danger: "border border-error bg-error-bg text-error hover:bg-surface",
};

const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
  md: "min-h-11 rounded-md px-4 text-sm",
  lg: "min-h-12 rounded-lg px-6 text-base",
};

export function Button({
  className = "",
  variant = "primary",
  size = "md",
  type = "button",
  buttonRef,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
      ref={buttonRef}
      type={type}
      {...props}
    />
  );
}
