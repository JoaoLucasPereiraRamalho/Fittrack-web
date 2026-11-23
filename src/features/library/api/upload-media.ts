import { MAX_UPLOAD_BYTES, uploadFile } from "@/api/uploads";

/** Os mesmos limites da API (seção 9): JPG, PNG ou MP4, até 10 MB. */
export const MEDIA_TYPES = ["image/jpeg", "image/png", "video/mp4"] as const;
export const MAX_MEDIA_BYTES = MAX_UPLOAD_BYTES;

export type MediaProblem = "type" | "size";

/** Checagem no cliente antes de pedir a URL; a API confere de novo pelo conteúdo. */
export function checkMedia(file: File): MediaProblem | null {
  if (!MEDIA_TYPES.some((type) => type === file.type)) return "type";
  if (file.size > MAX_MEDIA_BYTES) return "size";
  return null;
}

/** O envio ao armazenamento falhou (o mesmo erro de qualquer envio, em src/api/uploads). */
export { UploadError as MediaUploadError } from "@/api/uploads";

/** Pede a URL, envia com progresso e confirma; devolve o id do arquivo pronto para anexar. */
export function uploadExerciseMedia(
  file: File,
  onProgress: (percent: number) => void,
  signal?: AbortSignal,
): Promise<string> {
  return uploadFile("EXERCISE_MEDIA", file, onProgress, signal);
}
