import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { PasswordInput } from "@/components/ui/PasswordInput";
import { useResetPassword } from "@/features/auth/api/use-auth";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { FormMessage } from "@/features/auth/components/FormMessage";
import {
  apiFieldErrors,
  formErrorMessage,
  zodFieldErrors,
  type FormErrors,
} from "@/features/auth/form-errors";
import { resetPasswordSchema } from "@/features/auth/schemas/auth.schema";

/** Aberta pelo link do e-mail (/redefinir-senha?token=...). */
export function ResetPasswordScreen() {
  const [params] = useSearchParams();
  const token = params.get("token");
  const navigate = useNavigate();
  const reset = useResetPassword();
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState<string | null>(null);

  if (!token) {
    return (
      <AuthCard title="Redefinir senha">
        <Notice role="alert" tone="error">
          Link incompleto. Abra o link do e-mail de novo ou peça outro.
        </Notice>
        <p className="mt-6 text-center">
          <Link className="font-semibold text-primary" to="/esqueci-senha">
            Pedir novo link
          </Link>
        </p>
      </AuthCard>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const form = new FormData(event.currentTarget);
    const parsed = resetPasswordSchema.safeParse({
      password: form.get("password"),
      confirmPassword: form.get("confirmPassword"),
    });
    if (!parsed.success) {
      setErrors(zodFieldErrors(parsed.error));
      return;
    }
    setErrors({});
    try {
      await reset.mutateAsync({ token: token ?? "", password: parsed.data.password });
      navigate("/login", {
        replace: true,
        state: { notice: "Senha redefinida. Entre com a nova senha." },
      });
    } catch (error) {
      setErrors(apiFieldErrors(error));
      setMessage(formErrorMessage(error));
    }
  }

  return (
    <AuthCard
      description="Ao redefinir, todas as sessões abertas são encerradas."
      title="Redefinir senha"
    >
      <form className="grid gap-5" noValidate onSubmit={handleSubmit}>
        <FormMessage message={message} />
        <PasswordInput
          autoComplete="new-password"
          error={errors.password}
          hint="8 ou mais caracteres, com letra e número."
          label="Nova senha"
          name="password"
        />
        <PasswordInput
          autoComplete="new-password"
          error={errors.confirmPassword}
          label="Confirmar nova senha"
          name="confirmPassword"
        />
        <Button disabled={reset.isPending} size="lg" type="submit">
          {reset.isPending ? "Salvando..." : "Redefinir senha"}
        </Button>
      </form>
    </AuthCard>
  );
}
