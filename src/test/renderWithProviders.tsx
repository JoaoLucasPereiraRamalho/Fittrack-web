import { createMemoryRouter, type InitialEntry, type RouteObject } from "react-router";
import { RouterProvider } from "react-router/dom";
import { render } from "@testing-library/react";
import { AppProviders } from "@/app/providers";

export function renderWithProviders(
  routes: RouteObject[],
  initialEntries: InitialEntry[] = ["/"],
) {
  const router = createMemoryRouter(routes, { initialEntries });

  return {
    router,
    ...render(
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>,
    ),
  };
}
