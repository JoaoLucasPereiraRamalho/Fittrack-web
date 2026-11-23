import { defineConfig, devices } from "@playwright/test";

/**
 * Fluxos críticos do painel contra a API de verdade (com migrações e seed aplicados). A API
 * sobe à parte (ver README, seção "Testes de ponta a ponta"); aqui só sobe o build do painel
 * apontando para ela.
 */
const apiUrl = process.env.E2E_API_URL ?? "http://localhost:3000/v1";
const port = 4173;

export default defineConfig({
  testDir: "e2e",
  testMatch: "**/*.e2e.ts",
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${port}`,
    locale: "pt-BR",
    timezoneId: "America/Sao_Paulo",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `pnpm build && pnpm preview --port ${port} --strictPort`,
    url: `http://localhost:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: { VITE_API_URL: apiUrl, VITE_DEV_BYPASS_AUTH: "false" },
  },
});
