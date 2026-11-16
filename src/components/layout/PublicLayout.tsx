import { Outlet } from "react-router";

export function PublicLayout() {
  return (
    <div className="min-h-screen">
      <a
        className="absolute left-4 top-4 z-50 -translate-y-20 rounded-md bg-surface px-4 py-2 text-text focus:translate-y-0"
        href="#main-content"
      >
        Pular para o conteúdo
      </a>
      <main
        className="mx-auto w-full max-w-md p-4 sm:p-8"
        id="main-content"
        tabIndex={-1}
      >
        <Outlet />
      </main>
    </div>
  );
}
