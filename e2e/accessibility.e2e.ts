import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { writeFile } from "node:fs/promises";
import { PASSWORD, trainerWithActiveStudent } from "./support/api.ts";

/**
 * Auditoria automática (axe, regras WCAG 2.1 A e AA) das telas principais do painel, nos temas
 * claro e escuro. Falha com qualquer violação séria ou crítica; as moderadas saem no relatório
 * anexado ao teste.
 */
test.describe.configure({ mode: "serial" });

const run = Date.now().toString(36);
const trainerEmail = `auditoria.${run}@exemplo.com`;
let studentId = "";
let draftId = "";

test.beforeAll(async ({ request }) => {
  ({ studentId, draftId } = await trainerWithActiveStudent(request, {
    trainerEmail,
    studentEmail: `aluno.auditoria.${run}@exemplo.com`,
    studentName: "Bruno Auditoria",
  }));
});

async function audit(page: Page, name: string) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  const file = test.info().outputPath(`axe-${name}.json`);
  await writeFile(file, JSON.stringify(results.violations, null, 2));
  await test
    .info()
    .attach(`axe-${name}`, { path: file, contentType: "application/json" });
  const blocking = results.violations
    .filter((v) => v.impact === "serious" || v.impact === "critical")
    .map(
      (v) =>
        `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
    );
  expect.soft(blocking, `violações em ${name}`).toEqual([]);
}

async function signIn(page: Page) {
  await page.goto("/login");
  await page.getByLabel("E-mail").fill(trainerEmail);
  await page.getByLabel("Senha", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page).not.toHaveURL(/\/login/);
}

for (const colorScheme of ["light", "dark"] as const) {
  test.describe(`tema ${colorScheme === "light" ? "claro" : "escuro"}`, () => {
    test.use({ colorScheme });

    test("login", async ({ page }) => {
      await page.goto("/login");
      await expect(page.getByRole("heading", { name: "Entrar" })).toBeVisible();
      await audit(page, `login-${colorScheme}`);
      await page.goto("/termos");
      await expect(page.getByRole("heading", { name: "Termos de uso" })).toBeVisible();
      await audit(page, `termos-${colorScheme}`);
    });

    test("telas do treinador", async ({ page }) => {
      await signIn(page);
      const screens: [string, string, () => Promise<void>][] = [
        [
          "alunos",
          "/alunos",
          () =>
            expect(page.getByRole("link", { name: "Bruno Auditoria" })).toBeVisible(),
        ],
        [
          "perfil",
          `/alunos/${studentId}`,
          () => expect(page.getByRole("tab", { name: "Visão geral" })).toBeVisible(),
        ],
        [
          "construtor",
          `/fichas/${draftId}`,
          () => expect(page.getByLabel("Buscar exercício na biblioteca")).toBeVisible(),
        ],
        [
          "evolucao",
          `/alunos/${studentId}?aba=evolucao`,
          () => expect(page.getByRole("figure")).toBeVisible(),
        ],
        [
          "configuracoes",
          "/configuracoes",
          () =>
            expect(page.getByRole("heading", { name: "Privacidade" })).toBeVisible(),
        ],
        [
          "chat",
          "/mensagens",
          () => expect(page.getByText("Bruno Auditoria").first()).toBeVisible(),
        ],
      ];
      for (const [name, path, ready] of screens) {
        await test.step(name, async () => {
          await page.goto(path);
          await ready();
          await audit(page, `${name}-${colorScheme}`);
        });
      }
    });
  });
}
