import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

vi.stubEnv("VITE_API_URL", "http://localhost:3000/v1");
vi.stubEnv("VITE_DEV_BYPASS_AUTH", "true");
// Vazio de propósito: teste nunca envia evento ao Sentry, mesmo com DSN no .env.
vi.stubEnv("VITE_SENTRY_DSN", "");
vi.stubEnv("VITE_SENTRY_ENVIRONMENT", "");

afterEach(cleanup);
