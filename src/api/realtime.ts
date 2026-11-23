import { useEffect, useRef, useSyncExternalStore } from "react";
import { appEnv } from "@/app/env";
import { getAccessToken, refreshAccessToken, subscribeSession } from "@/api/session";

/** Eventos do servidor (API.md, seção 9). O WebSocket só avisa: a verdade continua no REST. */
export type RealtimeEvent =
  | "message.created"
  | "message.read"
  | "notification.created"
  | "gamification.updated"
  | "mesocycle.assigned";

export type RealtimeStatus = "idle" | "connecting" | "online" | "reconnecting";

type Listener = (data: unknown) => void;

/** Fechamentos com código da API: token recusado (renova e reconecta) e limite de mensagens. */
const CLOSE_UNAUTHENTICATED = 4401;
const RETRY_MIN_MS = 1_000;
const RETRY_MAX_MS = 30_000;

const socketUrl = () =>
  `${appEnv.apiUrl.replace(/^http/, "ws").replace(/\/+$/, "")}/ws`;

/**
 * Uma conexão por aba, aberta enquanto alguém ouve. O token vai na primeira mensagem (nunca na
 * URL). Caiu: tenta de novo com espera crescente; ao voltar, avisa quem pediu para refazer as
 * listas visíveis, que é como se recupera o que chegou enquanto estava fora.
 */
class RealtimeClient {
  private socket: WebSocket | null = null;
  private readonly listeners = new Map<RealtimeEvent, Set<Listener>>();
  private readonly reconnectListeners = new Set<() => void>();
  private readonly statusListeners = new Set<() => void>();
  private status: RealtimeStatus = "idle";
  private retryMs = RETRY_MIN_MS;
  private retryTimer: ReturnType<typeof setTimeout> | null = null;
  private wasOnline = false;
  private stopSessionWatch: (() => void) | null = null;

  subscribe(event: RealtimeEvent, listener: Listener): () => void {
    const set = this.listeners.get(event) ?? new Set<Listener>();
    set.add(listener);
    this.listeners.set(event, set);
    this.ensureOpen();
    return () => {
      set.delete(listener);
      if (this.listenerCount() === 0) this.stop();
    };
  }

  onReconnect(listener: () => void): () => void {
    this.reconnectListeners.add(listener);
    return () => this.reconnectListeners.delete(listener);
  }

  getStatus = (): RealtimeStatus => this.status;

  subscribeStatus = (listener: () => void): (() => void) => {
    this.statusListeners.add(listener);
    return () => this.statusListeners.delete(listener);
  };

  private listenerCount(): number {
    let count = 0;
    for (const set of this.listeners.values()) count += set.size;
    return count;
  }

  private setStatus(next: RealtimeStatus) {
    this.status = next;
    for (const listener of this.statusListeners) listener();
  }

  private ensureOpen() {
    if (this.socket || this.retryTimer) return;
    const token = getAccessToken();
    if (!token) {
      // Sem sessão ainda (ex.: renovando ao recarregar a página): abre quando ela chegar.
      this.stopSessionWatch ??= subscribeSession(() => {
        if (getAccessToken()) {
          this.stopSessionWatch?.();
          this.stopSessionWatch = null;
          this.ensureOpen();
        }
      });
      return;
    }
    this.setStatus(this.wasOnline ? "reconnecting" : "connecting");
    const socket = new WebSocket(socketUrl());
    this.socket = socket;
    socket.addEventListener("open", () => {
      socket.send(JSON.stringify({ event: "auth", data: { accessToken: token } }));
    });
    socket.addEventListener("message", (message: MessageEvent<string>) => {
      this.handleFrame(message.data);
    });
    socket.addEventListener("close", (event: CloseEvent) => {
      if (this.socket !== socket) return;
      this.socket = null;
      if (this.listenerCount() === 0) {
        this.setStatus("idle");
        return;
      }
      this.setStatus("reconnecting");
      if (event.code === CLOSE_UNAUTHENTICATED) {
        void refreshAccessToken().then((renewed) => {
          if (renewed) this.scheduleRetry(0);
        });
        return;
      }
      this.scheduleRetry(this.retryMs);
      this.retryMs = Math.min(this.retryMs * 2, RETRY_MAX_MS);
    });
  }

  private handleFrame(raw: string) {
    let frame: { event?: string; data?: unknown };
    try {
      frame = JSON.parse(raw) as { event?: string; data?: unknown };
    } catch {
      return;
    }
    if (frame.event === "auth.ok") {
      const recovered = this.wasOnline;
      this.wasOnline = true;
      this.retryMs = RETRY_MIN_MS;
      this.setStatus("online");
      if (recovered) for (const listener of this.reconnectListeners) listener();
      return;
    }
    const set = this.listeners.get(frame.event as RealtimeEvent);
    for (const listener of set ?? []) listener(frame.data);
  }

  private scheduleRetry(delayMs: number) {
    if (this.retryTimer) return;
    this.retryTimer = setTimeout(() => {
      this.retryTimer = null;
      if (this.listenerCount() > 0) this.ensureOpen();
    }, delayMs);
  }

  private stop() {
    if (this.retryTimer) clearTimeout(this.retryTimer);
    this.retryTimer = null;
    this.stopSessionWatch?.();
    this.stopSessionWatch = null;
    const socket = this.socket;
    this.socket = null;
    this.wasOnline = false;
    socket?.close();
    this.setStatus("idle");
  }
}

export const realtime = new RealtimeClient();

/** Ouve um evento enquanto o componente está na tela. */
export function useRealtimeEvent(
  event: RealtimeEvent,
  handler: (data: unknown) => void,
) {
  const latest = useRef(handler);
  useEffect(() => {
    latest.current = handler;
  });
  useEffect(() => realtime.subscribe(event, (data) => latest.current(data)), [event]);
}

/** Chamado quando a conexão volta depois de cair (refazer o que está visível). */
export function useRealtimeReconnect(handler: () => void) {
  const latest = useRef(handler);
  useEffect(() => {
    latest.current = handler;
  });
  useEffect(() => realtime.onReconnect(() => latest.current()), []);
}

export function useRealtimeStatus(): RealtimeStatus {
  return useSyncExternalStore(
    realtime.subscribeStatus,
    realtime.getStatus,
    realtime.getStatus,
  );
}
