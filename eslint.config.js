import js from "@eslint/js";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

const knownGlobals = Object.fromEntries(
  [
    "AbortController",
    "Blob",
    "console",
    "document",
    "Element",
    "fetch",
    "File",
    "Headers",
    "HTMLElement",
    "MutationObserver",
    "navigator",
    "Node",
    "process",
    "Request",
    "Response",
    "URL",
    "URLSearchParams",
    "window",
    "XMLHttpRequest",
    "ProgressEvent",
  ].map((name) => [name, "readonly"]),
);

export default tseslint.config(
  {
    ignores: [
      "dist/**",
      "coverage/**",
      "node_modules/**",
      "src/api/generated/**",
      "playwright-report/**",
      "test-results/**",
    ],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["**/*.{js,ts,tsx}"],
    languageOptions: {
      globals: knownGlobals,
    },
  },
  {
    files: ["**/*.{ts,tsx}"],
    plugins: {
      "jsx-a11y": jsxA11y,
      "react-hooks": reactHooks,
    },
    rules: {
      ...jsxA11y.configs.recommended.rules,
      ...reactHooks.configs.flat.recommended.rules,
    },
  },
);
