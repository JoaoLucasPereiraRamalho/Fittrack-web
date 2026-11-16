import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Spinner } from "@/components/ui/Spinner";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";

describe("componentes de interface", () => {
  it("permite acionar o botão pelo teclado", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Salvar</Button>);

    await user.tab();
    await user.keyboard("{Enter}");

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("associa o rótulo e o erro ao campo", () => {
    render(<Input error="Informe um e-mail válido" label="E-mail" />);

    const input = screen.getByRole("textbox", { name: "E-mail" });
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Informe um e-mail válido");
    expect(screen.getByRole("alert")).toHaveTextContent("Informe um e-mail válido");
  });

  it("expõe o carregamento com uma mensagem acessível", () => {
    render(<Spinner label="Carregando alunos" />);

    expect(
      screen.getByRole("status", { name: "Carregando alunos" }),
    ).toBeInTheDocument();
  });

  it("mantém o conteúdo auxiliar disponível para tecnologia assistiva", () => {
    render(<VisuallyHidden>Texto para leitor de tela</VisuallyHidden>);

    expect(screen.getByText("Texto para leitor de tela")).toHaveClass("sr-only");
  });
});
