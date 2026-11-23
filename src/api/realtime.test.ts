import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { realtime } from "@/api/realtime";
import { endSession, startSession } from "@/api/session";
import { FakeWebSocket } from "@/test/fake-websocket";
import { fakeAccessToken } from "@/test/tokens";

beforeEach(() => {
  vi.useFakeTimers();
  FakeWebSocket.instances = [];
  vi.stubGlobal("WebSocket", FakeWebSocket);
  startSession(fakeAccessToken(), "João");
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  endSession();
});

describe("cliente de tempo real", () => {
  it("autentica na primeira mensagem, entrega eventos e, ao cair, reconecta e avisa para refazer", () => {
    const received: unknown[] = [];
    const reconnected = vi.fn();
    const stopReconnect = realtime.onReconnect(reconnected);
    const unsubscribe = realtime.subscribe("message.created", (data) =>
      received.push(data),
    );

    const first = FakeWebSocket.latest();
    first.open();
    expect(JSON.parse(first.sent[0]!)).toMatchObject({ event: "auth" });
    first.emit("auth.ok", { userId: "u" });
    first.emit("message.created", { id: "m1" });
    expect(received).toEqual([{ id: "m1" }]);
    expect(realtime.getStatus()).toBe("online");

    first.close(1006);
    expect(realtime.getStatus()).toBe("reconnecting");
    expect(FakeWebSocket.instances).toHaveLength(1);
    vi.advanceTimersByTime(1_000);
    const second = FakeWebSocket.latest();
    expect(second).not.toBe(first);
    second.open();
    second.emit("auth.ok", { userId: "u" });
    expect(reconnected).toHaveBeenCalledTimes(1);

    unsubscribe();
    stopReconnect();
    expect(realtime.getStatus()).toBe("idle");
  });
});
