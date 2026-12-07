import { createBrowserRouter, type RouteObject } from "react-router";
import { ProtectedShell } from "@/app/ProtectedShell";
import { PublicLayout } from "@/components/layout/PublicLayout";
import { RouteErrorBoundary } from "@/components/layout/RouteErrorBoundary";

export const appRoutes: RouteObject[] = [
  {
    element: <PublicLayout />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        path: "/login",
        lazy: async () => ({ Component: (await import("@/routes/LoginPage")).default }),
      },
      {
        path: "/cadastro",
        lazy: async () => ({
          Component: (await import("@/routes/RegistrationPage")).default,
        }),
      },
      {
        path: "/esqueci-senha",
        lazy: async () => ({
          Component: (await import("@/routes/ForgotPasswordPage")).default,
        }),
      },
      {
        path: "/redefinir-senha",
        lazy: async () => ({
          Component: (await import("@/routes/ResetPasswordPage")).default,
        }),
      },
      {
        path: "/termos",
        lazy: async () => ({ Component: (await import("@/routes/TermsPage")).default }),
      },
      {
        path: "/privacidade",
        lazy: async () => ({
          Component: (await import("@/routes/PrivacyPolicyPage")).default,
        }),
      },
      {
        path: "*",
        lazy: async () => ({
          Component: (await import("@/routes/NotFoundPage")).default,
        }),
      },
    ],
  },
  {
    element: <ProtectedShell />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        path: "/",
        lazy: async () => ({
          Component: (await import("@/routes/DashboardPage")).default,
        }),
      },
      {
        path: "/alunos",
        lazy: async () => ({
          Component: (await import("@/routes/StudentsPage")).default,
        }),
      },
      {
        path: "/alunos/:alunoId",
        lazy: async () => ({
          Component: (await import("@/routes/StudentDetailsPage")).default,
        }),
      },
      {
        path: "/alunos/:alunoId/fichas/nova",
        lazy: async () => ({
          Component: (await import("@/routes/NewMesocyclePage")).default,
        }),
      },
      {
        path: "/fichas/:fichaId",
        lazy: async () => ({
          Component: (await import("@/routes/MesocycleBuilderPage")).default,
        }),
      },
      {
        path: "/biblioteca",
        lazy: async () => ({
          Component: (await import("@/routes/LibraryPage")).default,
        }),
      },
      {
        path: "/biblioteca/novo",
        lazy: async () => ({
          Component: (await import("@/routes/NewExercisePage")).default,
        }),
      },
      {
        path: "/treinos",
        lazy: async () => ({
          Component: (await import("@/routes/WorkoutsPage")).default,
        }),
      },
      {
        path: "/videos",
        lazy: async () => ({
          Component: (await import("@/routes/VideosPage")).default,
        }),
      },
      {
        path: "/mensagens",
        lazy: async () => ({
          Component: (await import("@/routes/MessagesPage")).default,
        }),
      },
      {
        path: "/configuracoes",
        lazy: async () => ({
          Component: (await import("@/routes/SettingsPage")).default,
        }),
      },
    ],
  },
];

export const appRouter = createBrowserRouter(appRoutes);
