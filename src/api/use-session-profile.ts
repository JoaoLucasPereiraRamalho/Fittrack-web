import { useQuery } from "@tanstack/react-query";
import { profileGet } from "@/api/generated/fittrack";
import { setSessionName, useSession } from "@/api/session";

/**
 * O refresh por cookie devolve só o token: depois de recarregar a página o nome vem de GET /me.
 * Com o nome do login, não chama nada. Falha deixa a sessão sem nome; menu e saudação já tratam.
 */
export function useSessionProfile(): void {
  const { status, user } = useSession();
  const userId = user?.id ?? null;
  const missing = status === "authenticated" && userId !== null && user?.name == null;

  useQuery({
    queryKey: ["me", userId],
    enabled: missing,
    staleTime: Infinity,
    retry: false,
    queryFn: async () => {
      const { data } = await profileGet();
      if (userId) setSessionName(userId, data.name);
      return data;
    },
  });
}
