import type { ReactNode } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";

interface AuthCardProps {
  title: string;
  description?: string;
  children: ReactNode;
  wide?: boolean;
}

/** Cartão central das telas de cadastro e senha (design: web-cadastro, web-recuperar). */
export function AuthCard({
  title,
  description,
  children,
  wide = false,
}: AuthCardProps) {
  return (
    <div className="grid min-h-screen place-items-center px-4 py-10">
      <section
        aria-labelledby="auth-title"
        className={`w-full rounded-lg border border-border bg-surface p-6 shadow-sm sm:p-10 ${wide ? "max-w-2xl" : "max-w-lg"}`}
      >
        <BrandLogo />
        <h1
          className="mt-6 text-3xl font-bold tracking-tight text-text"
          id="auth-title"
        >
          {title}
        </h1>
        {description ? <p className="mt-2 text-text-muted">{description}</p> : null}
        <div className="mt-6">{children}</div>
      </section>
    </div>
  );
}
