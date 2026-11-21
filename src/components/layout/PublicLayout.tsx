import { Outlet } from "react-router";

/** Telas públicas (login, cadastro, senha): cada página monta o próprio layout. */
export function PublicLayout() {
  return (
    <div className="min-h-screen bg-surface-muted">
      <a
        className="absolute left-4 top-4 z-50 -translate-y-20 rounded-md bg-surface px-4 py-2 text-text focus:translate-y-0"
        href="#main-content"
      >
        Pular para o conteúdo
      </a>
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  );
}
