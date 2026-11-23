import { expect, test, type Page } from "@playwright/test";
import {
  login,
  PASSWORD,
  pushFinishedWorkout,
  registerStudentByInvite,
} from "./support/api.ts";

/**
 * Jornada do treinador num banco limpo (só o seed): cria a conta, convida um aluno, prescreve e
 * ativa uma ficha e vê a evolução depois que o aluno treina. Os passos dependem um do outro,
 * por isso rodam em série e compartilham o estado abaixo.
 */
test.describe.configure({ mode: "serial" });

const run = Date.now().toString(36);
const trainer = { name: "Carla Treinadora", email: `carla.${run}@exemplo.com` };
const student = { name: `Bruno Aluno ${run}`, email: `bruno.${run}@exemplo.com` };
const workoutName = "Hipertrofia ABC";
const exerciseName = "Supino reto com barra";
let studentId = "";

async function signIn(page: Page) {
  await page.goto("/login");
  await page.getByLabel("E-mail").fill(trainer.email);
  await page.getByLabel("Senha", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page).not.toHaveURL(/\/login/);
}

test("treinador cria a conta e entra no painel", async ({ page }) => {
  await page.goto("/cadastro");
  await page.getByLabel("Nome completo").fill(trainer.name);
  await page.getByLabel("CREF").fill("123456-G/SP");
  await page.getByLabel("E-mail").fill(trainer.email);
  await page.getByLabel("Senha", { exact: true }).fill(PASSWORD);
  await page.getByLabel("Confirmar senha").fill(PASSWORD);
  await page.getByLabel(/Li e aceito os Termos de uso/).check();
  await page.getByRole("button", { name: "Criar conta" }).click();

  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByText(/Conta criada\./)).toBeVisible();

  await page.getByLabel("E-mail").fill(trainer.email);
  await page.getByLabel("Senha", { exact: true }).fill(PASSWORD);
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page).not.toHaveURL(/\/login/);
  await expect(page.getByRole("link", { name: "Meus alunos" })).toBeVisible();
});

test("convida um aluno, que entra pelo link e aparece na carteira", async ({
  page,
  request,
}) => {
  await signIn(page);
  await page.goto("/alunos");
  await page.getByRole("button", { name: "Convidar aluno" }).click();
  const dialog = page.getByRole("dialog", { name: "Convidar aluno" });
  await dialog.getByRole("button", { name: "Criar convite" }).click();
  const link = dialog.getByLabel("Link do convite");
  await expect(link).toHaveValue(/\/convite\//);
  const inviteUrl = await link.inputValue();
  await dialog.getByRole("button", { name: "Concluir" }).click();

  await registerStudentByInvite(request, { ...student, inviteUrl });

  await page.reload();
  const row = page.getByRole("link", { name: student.name });
  await expect(row).toBeVisible();
  await row.click();
  await expect(page).toHaveURL(/\/alunos\/[0-9a-f-]{36}/);
  studentId = new URL(page.url()).pathname.split("/")[2]!;
});

test("monta uma ficha no construtor e ativa para o aluno", async ({ page }) => {
  test.skip(!studentId, "depende do convite");
  await signIn(page);
  await page.goto(`/alunos/${studentId}/fichas/nova`);
  await page.getByLabel("Nome da ficha").fill(workoutName);
  await page.getByRole("button", { name: "Criar e abrir o construtor" }).click();
  await expect(page).toHaveURL(/\/fichas\/[0-9a-f-]{36}/);

  const sessions = page.getByRole("tablist", { name: "Sessões da ficha" });
  if ((await sessions.getByRole("tab").count()) === 0) {
    await page.getByRole("button", { name: "Sessão", exact: true }).click();
  }
  await expect(sessions.getByRole("tab").first()).toBeVisible();

  await page.getByLabel("Buscar exercício na biblioteca").fill(exerciseName);
  await page.getByRole("button", { name: `Adicionar ${exerciseName}` }).click();
  await expect(
    page.getByRole("button", { name: `Remover ${exerciseName}` }),
  ).toBeVisible();
  await expect(page.getByText(/Salvo automaticamente às/)).toBeVisible();

  await page.getByRole("button", { name: "Ativar treino" }).click();
  const dialog = page.getByRole("dialog", { name: "Ativar treino" });
  await dialog.getByRole("button", { name: "Ativar treino" }).click();

  await expect(page).toHaveURL(new RegExp(`/alunos/${studentId}\\?aba=treinos`));
  await expect(page.getByText(`${workoutName} está ativo.`)).toBeVisible();
});

test("vê a evolução do aluno depois do primeiro treino", async ({ page, request }) => {
  test.skip(!studentId, "depende do convite");
  await pushFinishedWorkout(request, await login(request, student.email));

  await signIn(page);
  await page.goto(`/alunos/${studentId}?aba=evolucao`);
  const evolution = page.getByRole("region", { name: "Evolução" });
  await expect(evolution).toBeVisible();
  await expect(
    evolution.getByRole("figure", { name: "Volume por semana (carga × repetições)" }),
  ).toBeVisible();

  await evolution.getByText("Ver dados em tabela").click();
  const table = evolution.getByRole("table", {
    name: "Volume por semana (carga × repetições)",
  });
  await expect(table.getByRole("row").nth(1)).toBeVisible();
  await expect(evolution.getByText(/treinos concluídos neste mês/)).toBeVisible();
});
