import { screen } from "@testing-library/react";
import { data } from "react-router";
import { describe, expect, it, vi } from "vitest";
import { RouteErrorBoundary } from "@/components/layout/RouteErrorBoundary";
import { reportError } from "@/lib/error-tracking";
import { renderWithProviders } from "@/test/renderWithProviders";

vi.mock("@/lib/error-tracking", () => ({ reportError: vi.fn() }));

function BrokenPage(): never {
  throw Object.assign(new Error("quebrou"), { requestId: "req-777" });
}

describe("RouteErrorBoundary", () => {
  it("mostra o erro com o identificador e reporta a falha inesperada", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    renderWithProviders(
      [{ path: "/", element: <BrokenPage />, errorElement: <RouteErrorBoundary /> }],
      ["/"],
    );

    expect(await screen.findByRole("alert")).toHaveTextContent("req-777");
    expect(
      screen.getByRole("button", { name: "Tentar novamente" }),
    ).toBeInTheDocument();
    expect(reportError).toHaveBeenCalledWith(expect.any(Error), {
      requestId: "req-777",
    });
  });

  it("não reporta resposta de rota, como o 404 de um loader", async () => {
    renderWithProviders(
      [
        {
          path: "/",
          loader: () => {
            throw data("não encontrado", { status: 404 });
          },
          element: <p>nunca aparece</p>,
          errorElement: <RouteErrorBoundary />,
        },
      ],
      ["/"],
    );

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(reportError).not.toHaveBeenCalled();
  });
});
