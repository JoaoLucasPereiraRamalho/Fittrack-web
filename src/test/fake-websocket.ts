/** WebSocket falso para os testes: guarda o que foi enviado e deixa o teste empurrar eventos. */
export class FakeWebSocket {
  static instances: FakeWebSocket[] = [];
  readonly sent: string[] = [];
  readyState = 0;
  private readonly handlers = new Map<string, ((event: unknown) => void)[]>();

  readonly url: string;

  constructor(url: string) {
    this.url = url;
    FakeWebSocket.instances.push(this);
  }

  addEventListener(type: string, handler: (event: unknown) => void) {
    this.handlers.set(type, [...(this.handlers.get(type) ?? []), handler]);
  }

  send(data: string) {
    this.sent.push(data);
  }

  close(code = 1000) {
    this.readyState = 3;
    this.dispatch("close", { code });
  }

  /** O servidor aceitou a conexão. */
  open() {
    this.readyState = 1;
    this.dispatch("open", {});
  }

  /** Um quadro { event, data } vindo do servidor. */
  emit(event: string, data: unknown) {
    this.dispatch("message", { data: JSON.stringify({ event, data }) });
  }

  private dispatch(type: string, event: unknown) {
    for (const handler of this.handlers.get(type) ?? []) handler(event);
  }

  static latest(): FakeWebSocket {
    const socket = FakeWebSocket.instances.at(-1);
    if (!socket) throw new Error("nenhum WebSocket aberto");
    return socket;
  }
}
