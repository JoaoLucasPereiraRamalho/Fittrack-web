import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { StudentOnWebError, useLogin } from "@/features/auth/api/use-auth";
import { FormMessage } from "@/features/auth/components/FormMessage";
import {
  apiFieldErrors,
  formErrorMessage,
  zodFieldErrors,
  type FormErrors,
} from "@/features/auth/form-errors";
import { loginSchema } from "@/features/auth/schemas/auth.schema";

interface LocationState {
  from?: { pathname?: string };
  notice?: string;
}

/** Design: web-login (painel escuro à esquerda, formulário à direita). */
export function LoginScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state ?? {}) as LocationState;
  const login = useLogin();
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const form = new FormData(event.currentTarget);
    const parsed = loginSchema.safeParse({
      email: form.get("email"),
      password: form.get("password"),
    });
    if (!parsed.success) {
      setErrors(zodFieldErrors(parsed.error));
      return;
    }
    setErrors({});
    try {
      await login.mutateAsync(parsed.data);
      navigate(state.from?.pathname ?? "/", { replace: true });
    } catch (error) {
      setErrors(apiFieldErrors(error));
      setMessage(
        error instanceof StudentOnWebError ? error.message : formErrorMessage(error),
      );
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-ink p-12 text-ink-text lg:flex">
        <BrandLogo inverted />
        <div>
          <p className="text-5xl font-bold leading-tight tracking-tight text-on-ink">
            Acompanhe cada aluno, sem perder um treino.
          </p>
          <p className="mt-4 max-w-md text-lg">
            Monte fichas, veja a evolução e fale com seus alunos em um só lugar.
          </p>
        </div>
        <p className="text-sm">
          Seus dados e os dados de saúde dos alunos são protegidos conforme a LGPD.
        </p>
      </aside>

      <section
        aria-labelledby="login-title"
        className="flex items-center justify-center bg-surface px-4 py-10"
      >
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <BrandLogo />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-text" id="login-title">
            Entrar
          </h1>
          <p className="mt-2 text-text-muted">
            Use o e-mail da sua conta de treinador.
          </p>

          <form className="mt-8 grid gap-5" noValidate onSubmit={handleSubmit}>
            {state.notice ? (
              <Notice role="status" tone="success">
                {state.notice}
              </Notice>
            ) : null}
            <FormMessage message={message} />
            <Input
              autoComplete="email"
              error={errors.email}
              label="E-mail"
              name="email"
              type="email"
            />
            <PasswordInput
              autoComplete="current-password"
              error={errors.password}
              label="Senha"
              name="password"
            />
            <div className="flex justify-end">
              <Link className="text-sm font-semibold text-primary" to="/esqueci-senha">
                Esqueci a senha
              </Link>
            </div>
            <Button disabled={login.isPending} size="lg" type="submit">
              {login.isPending ? "Entrando..." : "Entrar"}
            </Button>
          </form>
          <p className="mt-6 text-center text-text-muted">
            Ainda não tem conta?{" "}
            <Link className="font-semibold text-primary" to="/cadastro">
              Criar conta de treinador
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
