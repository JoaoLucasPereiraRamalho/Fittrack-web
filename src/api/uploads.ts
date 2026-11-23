import {
  filesComplete,
  filesRequestUpload,
  type FilesRequestUploadBodyPurpose,
} from "@/api/generated/fittrack";

/** Limite de qualquer arquivo na API (seção 9). */
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export class UploadError extends Error {
  constructor() {
    super("O envio do arquivo ao armazenamento falhou.");
    this.name = "UploadError";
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
        : reject(new UploadError());
    request.onerror = () => reject(new UploadError());
    request.onabort = () => reject(new DOMException("Envio cancelado.", "AbortError"));
    signal?.addEventListener("abort", () => request.abort(), { once: true });
    request.send(file);
  });
}

/**
 * Envio em duas etapas (API.md, seção 9): pede a URL assinada, envia com progresso e confirma.
 * Devolve o id do arquivo pronto para anexar; cancelar pelo `signal` rejeita com AbortError.
 */
export async function uploadFile(
  purpose: FilesRequestUploadBodyPurpose,
  file: File,
  onProgress: (percent: number) => void,
  signal?: AbortSignal,
): Promise<string> {
  const { data: target } = await filesRequestUpload({
    purpose,
    fileName: file.name,
    contentType: file.type,
    sizeBytes: file.size,
  });
  await putWithProgress(target.uploadUrl, target.headers, file, onProgress, signal);
  const { data: ready } = await filesComplete(target.fileId);
  return ready.id;
}
