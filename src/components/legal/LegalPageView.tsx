import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { LegalPageContent } from "@/data/legal";
import { LEGAL_NAV } from "@/data/company";

export function LegalPageView({ content }: { content: LegalPageContent }) {
  return (
    <article className="bg-surface-light text-ink-dark min-h-[75vh] py-16 md:py-24">
      <div className="unisky-container max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-ink-muted-dark hover:text-ink-dark transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center gap-3 mb-5">
          <span className="inline-block h-[2px] w-7 bg-brand-gold" />
          <span className="type-eyebrow text-ink-muted-dark">
            {content.eyebrow}
          </span>
        </div>

        <h1 className="type-h1 text-ink-dark">{content.title}</h1>

        <p className="mt-4 font-mono text-xs text-ink-muted-dark">
          Status: {content.lastUpdated}
        </p>

        <div className="mt-8 border-l-2 border-brand-gold bg-brand-white p-5 border border-black/10 text-sm text-ink-muted-dark leading-relaxed">
          {content.notice}
        </div>

        <div className="mt-12 space-y-10 border-t border-black/10 pt-10">
          {content.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-xl md:text-2xl font-medium text-ink-dark">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base leading-[1.75] text-ink-muted-dark"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>

        <nav
          aria-label="Other legal pages"
          className="mt-16 pt-8 border-t border-black/10 flex flex-wrap gap-4"
        >
          {LEGAL_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-mono text-xs uppercase tracking-[0.1em] px-3.5 py-2 border transition-colors ${
                item.href === `/${content.slug}`
                  ? "bg-brand-black text-brand-white border-brand-black"
                  : "bg-brand-white text-ink-dark border-black/12 hover:border-brand-gold"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
