import { useSyncExternalStore } from "react";
import { appEnv } from "@/app/env";
import type { AuthRefresh200 } from "@/api/generated/fittrack";
import { readAccessTokenClaims } from "@/lib/jwt";

export type SessionStatus = "unknown" | "anonymous" | "authenticated";

/** Quem está logado. O nome vem do login ou, depois de recarregar, de GET /me (useSessionProfile). */
export interface SessionUser {
  id: string;
  role: "TRAINER" | "STUDENT";
  name: string | null;
}

export interface SessionState {
  status: SessionStatus;
  user: SessionUser | null;
}

// Access token só em memória (regra 5): some ao recarregar e volta pelo refresh em cookie.
let accessToken: string | null = null;
let state: SessionState = { status: "unknown", user: null };
const listeners = new Set<() => void>();

function emit(next: SessionState) {
  state = next;
  for (const listener of listeners) listener();
}

export function getAccessToken(): string | null {
  return accessToken;
}

export function getSessionState(): SessionState {
  return state;
}

export function subscribeSession(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useSession(): SessionState {
  return useSyncExternalStore(subscribeSession, getSessionState, getSessionState);
}

/** Guarda o token recebido no login ou no refresh e marca a sessão como ativa. */
export function startSession(token: string, name?: string | null): void {
  const claims = readAccessTokenClaims(token);
  if (!claims) {
    endSession();
    return;
  }
  accessToken = token;
  const keepName = state.user?.id === claims.sub ? state.user.name : null;
  emit({
    status: "authenticated",
    user: { id: claims.sub, role: claims.role, name: name ?? keepName },
  });
}

/** Completa o nome quando ele chega depois do token, se a sessão ainda for do mesmo usuário. */
export function setSessionName(userId: string, name: string): void {
  if (state.status !== "authenticated" || state.user?.id !== userId) return;
  emit({ ...state, user: { ...state.user, name } });
}

export function endSession(): void {
  accessToken = null;
  emit({ status: "anonymous", user: null });
}

let refreshing: Promise<string | null> | null = null;

/**
 * Renova o access token com o refresh do cookie HttpOnly (a página não o vê). Uma renovação
 * por vez: chamadas simultâneas esperam a mesma. Falha encerra a sessão.
 */
export function refreshAccessToken(): Promise<string | null> {
  refreshing ??= requestRefresh().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

async function requestRefresh(): Promise<string | null> {
  try {
    const response = await fetch(`${appEnv.apiUrl}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "X-Client": "web",
        // Cabeçalho anti-CSRF exigido pela API no refresh por cookie.
        "X-CSRF-Protection": "1",
        "X-Request-Id": crypto.randomUUID(),
      },
    });
    if (!response.ok) {
      endSession();
      return null;
    }
    const payload: unknown = await response.json();
    const token = readToken(payload);
    if (!token) {
      endSession();
      return null;
    }
    startSession(token);
    return token;
  } catch {
    // Sem rede não há como saber se a sessão ainda vale; a página trata como deslogada.
    endSession();
    return null;
  }
}

// Conferido em tempo de execução porque o refresh não passa pelo cliente gerado: ele é chamado
// de dentro da própria instância HTTP quando um 401 pede renovação.
function readToken(payload: unknown): AuthRefresh200["data"]["accessToken"] | null {
  if (typeof payload !== "object" || payload === null || !("data" in payload))
    return null;
  const data = payload.data;
  if (typeof data !== "object" || data === null || !("accessToken" in data))
    return null;
  return typeof data.accessToken === "string" ? data.accessToken : null;
}
