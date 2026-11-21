interface BrandLogoProps {
  /** Sobre fundo escuro (painel do login, menu lateral). */
  inverted?: boolean;
}

export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-3">
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-sm bg-primary text-primary-contrast"
      >
        <svg fill="none" height="22" viewBox="0 0 24 24" width="22">
          <path
            d="M3 17l6-6 4 4 7-7M15 8h5v5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.4"
          />
        </svg>
      </span>
      <span className={`text-xl font-bold ${inverted ? "text-on-ink" : "text-text"}`}>
        FitTrack{" "}
        <span className={inverted ? "text-primary-light" : "text-primary"}>Pro</span>
      </span>
    </span>
  );
}
