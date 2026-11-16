import { describe, expect, it } from "vitest";
import { ApiError } from "@/api/errors";

describe("ApiError", () => {
  it("preserva os metadados do envelope de erro e os campos de validação", () => {
    const error = ApiError.fromResponse(
      422,
      {
        error: {
          code: "VALIDATION_FAILED",
          message: "Verifique os campos.",
          details: {
            email: ["E-mail inválido"],
            name: "Campo obrigatório",
          },
          traceId: "trace-123",
        },
      },
      "request-456",
    );

    expect(error).toMatchObject({
      status: 422,
      code: "VALIDATION_FAILED",
      message: "Verifique os campos.",
      traceId: "trace-123",
      requestId: "request-456",
    });
    expect(error.getFieldErrors()).toEqual({
      email: ["E-mail inválido"],
      name: ["Campo obrigatório"],
    });
  });

  it("não transforma detalhes de outros status em erros de campo", () => {
    const error = ApiError.fromResponse(403, {
      error: {
        code: "FORBIDDEN",
        message: "Acesso negado.",
        details: { role: "inválido" },
      },
    });

    expect(error.getFieldErrors()).toEqual({});
  });

  it("apresenta uma mensagem explícita quando o servidor retorna um formato inválido", () => {
    const error = ApiError.fromResponse(500, null);

    expect(error.message).toBe("Não foi possível concluir a solicitação.");
    expect(error.code).toBe("UNKNOWN_API_ERROR");
  });
});
