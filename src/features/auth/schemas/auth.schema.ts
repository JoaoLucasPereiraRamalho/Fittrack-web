import { z } from "zod";

// Limites óbvios para retorno rápido; a validação final é da API (422 por campo).
const email = z.email("Informe um e-mail válido.").max(254);

/** Mesma política da API: 8 a 128 caracteres, com letra e número. */
export const newPassword = z
  .string()
  .min(8, "Use pelo menos 8 caracteres.")
  .max(128, "Use no máximo 128 caracteres.")
  .regex(/\p{L}/u, "Inclua ao menos uma letra.")
  .regex(/\p{N}/u, "Inclua ao menos um número.");

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Informe a senha."),
});

// Número, categoria (G ou P) e UF: 123456-G/SP.
const CREF = /^\d{1,6}-[GP]\/[A-Z]{2}$/;

export const registerTrainerSchema = z
  .object({
    name: z.string().trim().min(1, "Informe seu nome.").max(120),
    cref: z.string().trim().toUpperCase().regex(CREF, "Use o formato 012345-G/SP."),
    email,
    password: newPassword,
    confirmPassword: z.string(),
    acceptedTerms: z.literal(true, "Aceite os termos para continuar."),
  })
  .refine((form) => form.password === form.confirmPassword, {
    message: "As senhas não são iguais.",
    path: ["confirmPassword"],
    // Confere mesmo se outro campo já falhou, para mostrar todos os erros de uma vez.
    when: () => true,
  });

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z
  .object({ password: newPassword, confirmPassword: z.string() })
  .refine((form) => form.password === form.confirmPassword, {
    message: "As senhas não são iguais.",
    path: ["confirmPassword"],
    // Confere mesmo se outro campo já falhou, para mostrar todos os erros de uma vez.
    when: () => true,
  });

export type LoginForm = z.infer<typeof loginSchema>;
export type RegisterTrainerForm = z.infer<typeof registerTrainerSchema>;
