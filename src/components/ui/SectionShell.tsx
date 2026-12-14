import type { ReactNode } from "react";

export type SectionSurface = "black" | "dark" | "light" | "white";

interface SectionShellProps {
  id: string;
  surface: SectionSurface;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  black: "bg-brand-black text-brand-white",
  dark: "bg-surface-dark text-brand-white",
  light: "bg-surface-light text-ink-dark",
  white: "bg-brand-white text-ink-dark",
};

const EYEBROW_CLASSES: Record<SectionSurface, string> = {
  black: "text-ink-muted-light",
  dark: "text-ink-muted-light",
  light: "text-ink-muted-dark",
  white: "text-ink-muted-dark",
};

export function SectionShell({
  id,
  surface,
  eyebrow,
  children,
  className = "",
  noPadding = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      data-surface={surface}
      className={`relative w-full ${SURFACE_CLASSES[surface]} ${
        noPadding ? "" : "unisky-section"
      } ${className}`}
    >
      <div className="unisky-container">
        {eyebrow && (
          <div className="mb-8 md:mb-12 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-block h-[1px] w-6 bg-brand-gold"
            />
            <span className={`type-eyebrow ${EYEBROW_CLASSES[surface]}`}>
              {eyebrow}
            </span>
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
