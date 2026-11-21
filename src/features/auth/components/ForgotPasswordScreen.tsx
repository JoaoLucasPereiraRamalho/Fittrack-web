import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Notice } from "@/components/ui/Notice";
import { useForgotPassword } from "@/features/auth/api/use-auth";
import { AuthCard } from "@/features/auth/components/AuthCard";
import { FormMessage } from "@/features/auth/components/FormMessage";
import {
  formErrorMessage,
  zodFieldErrors,
  type FormErrors,
} from "@/features/auth/form-errors";
import { forgotPasswordSchema } from "@/features/auth/schemas/auth.schema";

/** Design: web-recuperar. A resposta é a mesma exista ou não a conta. */
export function ForgotPasswordScreen() {
  const forgot = useForgotPassword();
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    const parsed = forgotPasswordSchema.safeParse({
      email: new FormData(event.currentTarget).get("email"),
    });
    if (!parsed.success) {
      setErrors(zodFieldErrors(parsed.error));
      return;
    }
    setErrors({});
    try {
      await forgot.mutateAsync(parsed.data.email);
      setSent(true);
    } catch (error) {
      setMessage(formErrorMessage(error));
    }
  }

  return (
    <AuthCard
      description="Informe seu e-mail. Se houver uma conta, enviaremos um link válido por tempo limitado."
      title="Recuperar senha"
    >
      <form className="grid gap-5" noValidate onSubmit={handleSubmit}>
        <FormMessage message={message} />
        {sent ? (
          <Notice role="status" tone="success">
            Se houver uma conta com este e-mail, o link chega em alguns minutos. Ele
            vale por 1 hora.
          </Notice>
        ) : null}
        <Input
          autoComplete="email"
          error={errors.email}
          label="E-mail"
          name="email"
          type="email"
        />
        <Button disabled={forgot.isPending} size="lg" type="submit">
          {forgot.isPending ? "Enviando..." : "Enviar link"}
        </Button>
        <Notice>
          Por segurança, a mensagem é a mesma exista ou não uma conta com este e-mail.
        </Notice>
      </form>
      <p className="mt-6 text-center">
        <Link className="font-semibold text-primary" to="/login">
          Voltar para entrar
        </Link>
      </p>
    </AuthCard>
  );
}
