import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { endSession, startSession } from "@/api/session";
import { FeedbackButton } from "@/features/settings";
import { renderWithProviders } from "@/test/renderWithProviders";
import { fakeAccessToken, jsonResponse } from "@/test/tokens";

beforeEach(() => {
  startSession(fakeAccessToken(), "Marina Duarte");
});

afterEach(() => {
  endSession();
});

const page = () =>
  renderWithProviders([{ path: "/alunos", element: <FeedbackButton /> }], ["/alunos"]);

describe("enviar feedback", () => {
  it("manda categoria, texto e a tela atual; agradece e o foco volta ao botão", async () => {
    const user = userEvent.setup();
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        jsonResponse({ data: { id: "f1", createdAt: "2026-11-23T12:00:00Z" } }, 201),
      );
    page();

    const opener = screen.getByRole("button", { name: "Enviar feedback" });
    await user.click(opener);
    await user.click(screen.getByRole("radio", { name: "Sugestão" }));
    await user.type(
      screen.getByLabelText("O que aconteceu?"),
      "Filtro por objetivo na carteira.",
    );
    await user.click(screen.getByRole("button", { name: "Enviar" }));

    expect(await screen.findByText(/Recebemos seu feedback/)).toBeInTheDocument();
    expect(JSON.parse(String(fetch.mock.calls[0]?.[1]?.body))).toEqual({
      category: "SUGGESTION",
      message: "Filtro por objetivo na carteira.",
      screen: "/alunos",
    });
    await user.click(screen.getByRole("button", { name: "Concluir" }));
    expect(opener).toHaveFocus();
  });

  it("texto curto mostra o erro ao lado do campo", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      jsonResponse(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "x",
            details: [{ field: "message", message: "curto" }],
          },
        },
        422,
      ),
    );
    page();
    await user.click(screen.getByRole("button", { name: "Enviar feedback" }));
    await user.type(screen.getByLabelText("O que aconteceu?"), "oi");
    await user.click(screen.getByRole("button", { name: "Enviar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Conte um pouco mais");
    expect(screen.getByLabelText("O que aconteceu?")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });
});
