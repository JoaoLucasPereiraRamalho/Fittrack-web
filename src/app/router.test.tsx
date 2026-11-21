import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { appRoutes } from "@/app/router";
import { RequireAuth } from "@/components/layout/RequireAuth";
import { Sidebar } from "@/components/layout/Sidebar";
import { renderWithProviders } from "@/test/renderWithProviders";

describe("rotas da aplicação", () => {
  it("mostra a página não encontrada para endereços inexistentes", async () => {
    renderWithProviders(appRoutes, ["/endereco-inexistente"]);

    expect(
      await screen.findByRole("heading", { name: "Página não encontrada" }),
    ).toBeInTheDocument();
  });

  it("redireciona para login quando o bypass de desenvolvimento está desativado", async () => {
    renderWithProviders(
      [
        { path: "/login", element: <h1>Entrar</h1> },
        {
          path: "/alunos",
          element: (
            <RequireAuth bypassAuth={false}>
              <h1>Área protegida</h1>
            </RequireAuth>
          ),
        },
      ],
      ["/alunos"],
    );

    expect(await screen.findByRole("heading", { name: "Entrar" })).toBeInTheDocument();
  });

  it("marca a rota atual na navegação", async () => {
    renderWithProviders(
      [
        {
          path: "/alunos",
          element: <Sidebar isOpen={false} onNavigate={() => undefined} />,
        },
      ],
      ["/alunos"],
    );

    expect(await screen.findByRole("link", { name: "Meus alunos" })).toHaveAttribute(
      "aria-current",
      "page",
    );
  });

  it("monta a página inicial dentro do layout autenticado", async () => {
    renderWithProviders(appRoutes, ["/"]);

    expect(
      await screen.findByRole("heading", { name: "Dashboard" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("navigation", { name: "Navegação principal" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Pular para o conteúdo" })).toHaveAttribute(
      "href",
      "#main-content",
    );
  });

  it("abre a navegação no teclado, foca o primeiro link e fecha com Escape", async () => {
    const user = userEvent.setup();
    renderWithProviders(appRoutes, ["/"]);

    const menuButton = await screen.findByRole("button", { name: "Menu" });
    await user.click(menuButton);

    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Dashboard" })).toHaveFocus();

    await user.keyboard("{Escape}");

    expect(menuButton).toHaveFocus();
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });
});
