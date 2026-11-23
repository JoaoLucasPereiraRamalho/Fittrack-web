import { Link } from "react-router";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { formatLocalDate } from "@/lib/format-date";
import type { LegalDocument } from "@/features/settings/legal/documents";

/** Página pública de um documento legal (aberta pelo cadastro, pelo reaceite e pela Privacidade). */
export function LegalDocumentScreen({ document }: { document: LegalDocument }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <BrandLogo />
      <article aria-labelledby="documento-titulo" className="mt-8 grid gap-6">
        <header>
          <h1
            className="text-3xl font-bold tracking-tight text-text"
            id="documento-titulo"
          >
            {document.title}
          </h1>
          <p className="mt-2 text-text-muted">
            Versão de {formatLocalDate(document.version)}
          </p>
        </header>
        {document.sections.map((section) => (
          <section className="grid gap-2" key={section.heading}>
            <h2 className="text-lg font-bold text-text">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p className="text-text-secondary" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>
      <p className="mt-10">
        <Link
          className="font-semibold text-primary underline underline-offset-2"
          to="/"
        >
          Voltar ao FitTrack Pro
        </Link>
      </p>
    </div>
  );
}
