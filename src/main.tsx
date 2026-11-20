import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { startErrorTracking } from "@/app/error-tracking";
import { AppProviders } from "@/app/providers";
import { appRouter } from "@/app/router";
import { rootErrorHandlers } from "@/lib/error-tracking";
import "@/styles/index.css";

// Antes da primeira renderização, para capturar também falhas na abertura.
startErrorTracking();

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Elemento raiz #root não encontrado.");
}

createRoot(rootElement, rootErrorHandlers()).render(
  <StrictMode>
    <AppProviders>
      <RouterProvider router={appRouter} />
    </AppProviders>
  </StrictMode>,
);
