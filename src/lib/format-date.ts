/** Data curta em pt-BR no fuso do navegador (só exibição). */
export function formatShortDate(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short" }).format(
    new Date(iso),
  );
}

/** Instante como data pt-BR (10/11/2026), no fuso do navegador. */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR").format(new Date(iso));
}

/** Data local AAAA-MM-DD como 03/08/2026, sem passar por Date (não muda o dia pelo fuso). */
export function formatLocalDate(localDate: string): string {
  const [year, month, day] = localDate.split("-");
  return `${day}/${month}/${year}`;
}

/** "Hoje", "Ontem", "há 6 dias" ou a data, para o último acesso. `now` facilita o teste. */
export function formatRelativeDay(iso: string, now: Date = new Date()): string {
  const day = (date: Date) =>
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const days = Math.round((day(now) - day(new Date(iso))) / 86_400_000);
  if (days <= 0) return "Hoje";
  if (days === 1) return "Ontem";
  if (days < 30) return `há ${days} dias`;
  return formatDate(iso);
}
