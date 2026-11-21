/** Data curta em pt-BR no fuso do navegador (só exibição). */
export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(
    new Date(iso),
  );
}
