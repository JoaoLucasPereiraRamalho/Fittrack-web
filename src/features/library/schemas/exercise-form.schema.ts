import { z } from "zod";

const VIDEO_HOSTS = ["youtube.com", "youtu.be", "vimeo.com", "player.vimeo.com"];

/** Mesmas regras de POST /exercises, para avisar antes de enviar; a API decide no fim. */
export const exerciseFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Dê um nome com pelo menos 2 letras.")
    .max(120, "Use no máximo 120 caracteres."),
  muscleGroupKey: z.string().min(1, "Escolha o grupamento."),
  equipmentKey: z.string().min(1, "Escolha o equipamento."),
  instructions: z
    .array(z.string().max(500, "Cada passo pode ter até 500 caracteres."))
    .max(20, "Use no máximo 20 passos."),
  videoUrl: z
    .string()
    .trim()
    .refine(
      (value) => {
        if (value === "") return true;
        try {
          const url = new URL(value);
          const host = url.hostname.replace(/^(www|m)\./, "");
          return url.protocol === "https:" && VIDEO_HOSTS.includes(host);
        } catch {
          return false;
        }
      },
      { message: "Use um link https do YouTube ou do Vimeo." },
    ),
});

export type ExerciseFormValues = z.infer<typeof exerciseFormSchema>;
