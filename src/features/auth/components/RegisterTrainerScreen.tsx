import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { useRegisterTrainer } from "@/features/auth/api/use-auth";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { FormMessage } from "@/features/auth/components/FormMessage";
import {
  apiFieldErrors,
  formErrorMessage,
  zodFieldErrors,
  type FormErrors,
} from "@/features/auth/form-errors";
import { registerTrainerSchema } from "@/features/auth/schemas/auth.schema";

/** Design: web-cadastro. */
export function RegisterTrainerScreen() {
  const navigate = useNavigate();
  const register = useRegisterTrainer();
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const form = new FormData(event.currentTarget);
    const parsed = registerTrainerSchema.safeParse({
      name: form.get("name"),
      cref: form.get("cref"),
      email: form.get("email"),
      password: form.get("password"),
      confirmPassword: form.get("confirmPassword"),
      acceptedTerms: form.get("acceptedTerms") === "on",
    });
    if (!parsed.success) {
      setErrors(zodFieldErrors(parsed.error));
      return;
    }
    setErrors({});
    const { name, cref, email, password } = parsed.data;
    try {
      await register.mutateAsync({ name, cref, email, password });
      navigate("/login", {
        state: {
          notice:
            "Conta criada. Enviamos um link para confirmar seu e-mail; você já pode entrar.",
        },
      });
    } catch (error) {
      setErrors(apiFieldErrors(error));
      setMessage(formErrorMessage(error));
    }
  }

  return (
    <AuthCard
      description="Leva menos de dois minutos."
      title="Criar conta de treinador"
      wide
    >
      <form className="grid gap-5" noValidate onSubmit={handleSubmit}>
        <FormMessage message={message} />
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            autoComplete="name"
            error={errors.name}
            label="Nome completo"
            name="name"
          />
          <Input
            error={errors.cref}
            hint="Registro profissional"
            label="CREF"
            name="cref"
          />
        </div>
        <Input
          autoComplete="email"
          error={errors.email}
          label="E-mail"
          name="email"
          type="email"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <PasswordInput
            autoComplete="new-password"
            error={errors.password}
            hint="8 ou mais caracteres, com letra e número."
            label="Senha"
            name="password"
          />
          <PasswordInput
            autoComplete="new-password"
            error={errors.confirmPassword}
            label="Confirmar senha"
            name="confirmPassword"
          />
        </div>
        <div className="grid gap-1">
          <label className="flex items-start gap-3 text-text-secondary">
            <input
              aria-describedby={errors.acceptedTerms ? "terms-error" : undefined}
              aria-invalid={errors.acceptedTerms ? true : undefined}
              className="mt-1 size-5 accent-primary"
              name="acceptedTerms"
              type="checkbox"
            />
            <span>
              Li e aceito os{" "}
              <a
                className="font-semibold text-primary underline underline-offset-2"
                href="/termos"
                rel="noreferrer noopener"
                target="_blank"
              >
                Termos de uso
              </a>{" "}
              e a{" "}
              <a
                className="font-semibold text-primary underline underline-offset-2"
                href="/privacidade"
                rel="noreferrer noopener"
                target="_blank"
              >
                Política de privacidade
              </a>
              .
            </span>
          </label>
          {errors.acceptedTerms ? (
            <p className="text-sm text-error" id="terms-error" role="alert">
              {errors.acceptedTerms}
            </p>
          ) : null}
        </div>
        <Button disabled={register.isPending} size="lg" type="submit">
          {register.isPending ? "Criando conta..." : "Criar conta"}
        </Button>
      </form>
      <p className="mt-6 text-center text-text-muted">
        Já tem conta?{" "}
        <Link className="font-semibold text-primary" to="/login">
          Entrar
        </Link>
      </p>
    </AuthCard>
  );
}
