"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Expand,
  FileText,
  X,
} from "lucide-react";
import {
  LEGAL_DOCUMENTS,
  LEGAL_DOCUMENTS_PAGE,
  type LegalDocumentItem,
} from "@/data/legals";
import { LEGAL_NAV } from "@/data/company";
import { RevealText } from "@/components/ui/RevealText";
import { HairlineRule } from "@/components/ui/HairlineRule";
import { UniskyMark } from "@/components/ui/UniskyMark";
import { assetUrl } from "@/lib/assets";
import { EASING } from "@/lib/motion";

export function LegalDocumentsView() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const currentDoc: LegalDocumentItem | null =
    selectedIdx !== null ? LEGAL_DOCUMENTS[selectedIdx] ?? null : null;

  const goNext = useCallback(() => {
    setSelectedIdx((prev) =>
      prev === null ? null : (prev + 1) % LEGAL_DOCUMENTS.length
    );
  }, []);

  const goPrev = useCallback(() => {
    setSelectedIdx((prev) =>
      prev === null
        ? null
        : (prev - 1 + LEGAL_DOCUMENTS.length) % LEGAL_DOCUMENTS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx, goNext, goPrev]);

  return (
    <section className="bg-surface-light text-ink-dark min-h-[85vh] py-16 md:py-24">
      <div className="unisky-container">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-ink-muted-dark hover:text-ink-dark transition-colors mb-10"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-5">
              <span className="inline-block h-[2px] w-7 bg-brand-gold" />
              <span className="type-eyebrow text-ink-muted-dark">
                {LEGAL_DOCUMENTS_PAGE.eyebrow}
              </span>
            </div>
            <RevealText
              as="h1"
              lines={LEGAL_DOCUMENTS_PAGE.headlineLines}
              className="type-h1 text-ink-dark"
              immediate
            />
          </div>
          <div className="lg:col-span-5">
            <p className="type-lead text-ink-muted-dark">
              {LEGAL_DOCUMENTS_PAGE.subtitle}
            </p>
          </div>
        </div>

        <div className="mt-10">
          <HairlineRule tone="light" immediate />
        </div>

        <div className="mt-8 border-l-2 border-brand-gold bg-brand-white border border-black/10 p-5 text-sm text-ink-muted-dark leading-relaxed">
          {LEGAL_DOCUMENTS_PAGE.placeholderNote}
        </div>

        {/* A4 Document Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {LEGAL_DOCUMENTS.map((doc, idx) => (
            <article
              key={doc.id}
              className="group bg-brand-white border border-black/12 p-6 md:p-8 flex flex-col justify-between transition-colors hover:border-black/30"
            >
              <div>
                {/* Header Metadata */}
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-black/10">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-brand-gold font-medium">
                      {doc.index}
                    </span>
                    <span className="font-mono text-xs tracking-[0.14em] uppercase text-ink-dark">
                      {doc.shortLabel}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase px-2.5 py-1 bg-surface-light border border-black/10 text-ink-muted-dark">
                    A4 Format · 210 × 297 mm
                  </span>
                </div>

                {/* A4 Aspect Ratio Sheet */}
                <button
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  aria-label={`Inspect ${doc.title} in full A4 preview`}
                  className="mt-6 relative w-full aspect-[210/297] bg-surface-light border border-black/15 overflow-hidden block text-left cursor-pointer shadow-[0_8px_28px_rgba(0,0,0,0.05)]"
                >
                  {doc.imageSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={assetUrl(doc.imageSrc)}
                      alt={`${doc.title} (A4 Document)`}
                      loading="lazy"
                      className="h-full w-full object-contain bg-brand-white p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="h-full w-full p-6 sm:p-10 flex flex-col justify-between bg-brand-white">
                      {/* Clean A4 architectural document sheet placeholder */}
                      <div className="flex items-start justify-between border-b border-black/10 pb-5">
                        <UniskyMark size="compact" />
                        <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-muted-dark">
                          DOC {doc.index}
                        </span>
                      </div>

                      <div className="my-auto py-8 text-center flex flex-col items-center">
                        <div className="h-14 w-14 flex items-center justify-center border border-black/15 bg-surface-light text-ink-dark mb-5">
                          <FileText
                            className="h-6 w-6 text-ink-dark"
                            strokeWidth={1.35}
                          />
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-gold bg-brand-black px-3 py-1">
                          {doc.shortLabel}
                        </span>
                        <h2 className="mt-4 font-display text-xl sm:text-2xl font-semibold text-ink-dark max-w-xs">
                          {doc.title}
                        </h2>
                        <p className="mt-2 text-xs text-ink-muted-dark max-w-xs leading-relaxed">
                          Verified A4 scan slot. Place document image inside{" "}
                          <code className="font-mono text-ink-dark">
                            public/legals/
                          </code>{" "}
                          and update{" "}
                          <code className="font-mono text-ink-dark">
                            src/data/legals.ts
                          </code>
                          .
                        </p>
                      </div>

                      <div className="border-t border-black/10 pt-4 flex items-center justify-between font-mono text-[10px] text-ink-muted-dark">
                        <span>{doc.authority}</span>
                        <span>{doc.issueDate}</span>
                      </div>
                    </div>
                  )}

                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-brand-black/90 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-brand-white opacity-90 group-hover:bg-brand-gold group-hover:text-brand-black transition-colors">
                    <Expand className="h-3.5 w-3.5" />
                    <span>View A4</span>
                  </span>
                </button>
              </div>

              {/* Footer details inside card */}
              <div className="mt-6 pt-5 border-t border-black/10 space-y-2">
                <h3 className="font-display text-xl font-medium text-ink-dark">
                  {doc.title}
                </h3>
                <p className="text-sm text-ink-muted-dark leading-relaxed">
                  {doc.description}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted-dark">
                  <span>Authority: {doc.authority}</span>
                  <span>Ref: {doc.referenceNumber}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Cross-navigation to Policy Pages */}
        <nav
          aria-label="Legal and compliance pages"
          className="mt-16 pt-8 border-t border-black/10 flex flex-wrap gap-3"
        >
          {LEGAL_NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`font-mono text-xs uppercase tracking-[0.1em] px-4 py-2 border transition-colors ${
                item.href === "/legals"
                  ? "bg-brand-black text-brand-white border-brand-black"
                  : "bg-brand-white text-ink-dark border-black/12 hover:border-brand-gold"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Fullscreen A4 Document Lightbox */}
      <AnimatePresence>
        {currentDoc && selectedIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={currentDoc.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIdx(null)}
            className="fixed inset-0 z-50 bg-black/90 text-brand-white flex flex-col justify-between p-4 md:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between border-b border-white/12 pb-4"
            >
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase">
                <span className="text-brand-gold">
                  {currentDoc.index} / 0{LEGAL_DOCUMENTS.length}
                </span>
                <span>{currentDoc.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIdx(null)}
                aria-label="Close document preview"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-white/80 hover:text-brand-gold cursor-pointer"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 my-5 flex items-center justify-center gap-4 min-h-0"
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous document"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-white hover:border-brand-gold hover:text-brand-gold transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={currentDoc.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: EASING.editorial }}
                className="h-[74vh] max-w-full aspect-[210/297] bg-brand-white text-ink-dark border border-white/20 overflow-hidden flex items-center justify-center shadow-2xl"
              >
                {currentDoc.imageSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={assetUrl(currentDoc.imageSrc)}
                    alt={`${currentDoc.title} full A4 preview`}
                    className="h-full w-full object-contain p-3"
                  />
                ) : (
                  <div className="h-full w-full p-8 sm:p-12 flex flex-col justify-between">
                    <div className="flex items-center justify-between border-b border-black/10 pb-5">
                      <UniskyMark size="compact" />
                      <span className="font-mono text-xs text-ink-muted-dark">
                        A4 · 210×297mm
                      </span>
                    </div>

                    <div className="my-auto text-center flex flex-col items-center">
                      <FileText
                        className="h-10 w-10 text-ink-dark mb-4"
                        strokeWidth={1.25}
                      />
                      <span className="font-mono text-xs tracking-[0.16em] uppercase bg-brand-gold text-brand-black px-3 py-1">
                        {currentDoc.shortLabel}
                      </span>
                      <h3 className="mt-5 font-display text-2xl font-semibold text-ink-dark">
                        {currentDoc.title}
                      </h3>
                      <p className="mt-3 text-sm text-ink-muted-dark max-w-sm leading-relaxed">
                        Awaiting verified document image. Upload the A4 scan to{" "}
                        <code className="font-mono text-ink-dark">
                          public/legals/
                        </code>{" "}
                        and set{" "}
                        <code className="font-mono text-ink-dark">imageSrc</code>{" "}
                        in{" "}
                        <code className="font-mono text-ink-dark">
                          src/data/legals.ts
                        </code>
                        .
                      </p>
                    </div>

                    <div className="border-t border-black/10 pt-4 flex items-center justify-between font-mono text-xs text-ink-muted-dark">
                      <span>{currentDoc.authority}</span>
                      <span>{currentDoc.referenceNumber}</span>
                    </div>
                  </div>
                )}
              </motion.div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next document"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-white hover:border-brand-gold hover:text-brand-gold transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="border-t border-white/12 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono text-ink-muted-light"
            >
              <span>Authority: {currentDoc.authority}</span>
              <span>Reference: {currentDoc.referenceNumber}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
