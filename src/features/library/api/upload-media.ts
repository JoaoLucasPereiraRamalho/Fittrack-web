import { filesComplete, filesRequestUpload } from "@/api/generated/fittrack";

/** Os mesmos limites da API (seção 9): JPG, PNG ou MP4, até 10 MB. */
export const MEDIA_TYPES = ["image/jpeg", "image/png", "video/mp4"] as const;
export const MAX_MEDIA_BYTES = 10 * 1024 * 1024;

export type MediaProblem = "type" | "size";

/** Checagem no cliente antes de pedir a URL; a API confere de novo pelo conteúdo. */
export function checkMedia(file: File): MediaProblem | null {
  if (!MEDIA_TYPES.some((type) => type === file.type)) return "type";
  if (file.size > MAX_MEDIA_BYTES) return "size";
  return null;
}

export class MediaUploadError extends Error {
  constructor() {
    super("O envio da mídia ao armazenamento falhou.");
    this.name = "MediaUploadError";
  }
}

/**
 * PUT direto no armazenamento. XMLHttpRequest e não fetch porque só ele informa o progresso do
 * envio. Os bytes não passam pela API; a URL assinada já autoriza o envio.
 */
function putWithProgress(
  url: string,
  headers: Record<string, string>,
  file: File,
  onProgress: (percent: number) => void,
  signal?: AbortSignal,
): Promise<void> {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("PUT", url);
    for (const [name, value] of Object.entries(headers))
      request.setRequestHeader(name, value);
    request.upload.onprogress = (event: ProgressEvent) => {
      if (event.lengthComputable)
        onProgress(Math.round((event.loaded / event.total) * 100));
    };
    request.onload = () =>
      request.status >= 200 && request.status < 300
        ? resolve()
        : reject(new MediaUploadError());
    request.onerror = () => reject(new MediaUploadError());
    request.onabort = () => reject(new DOMException("Envio cancelado.", "AbortError"));
    signal?.addEventListener("abort", () => request.abort(), { once: true });
    request.send(file);
  });
}

/** Pede a URL, envia com progresso e confirma; devolve o id do arquivo pronto para anexar. */
export async function uploadExerciseMedia(
  file: File,
  onProgress: (percent: number) => void,
  signal?: AbortSignal,
): Promise<string> {
  const { data: target } = await filesRequestUpload({
    purpose: "EXERCISE_MEDIA",
    fileName: file.name,
    contentType: file.type,
    sizeBytes: file.size,
  });
  await putWithProgress(target.uploadUrl, target.headers, file, onProgress, signal);
  const { data: ready } = await filesComplete(target.fileId);
  return ready.id;
}
