"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_IDENTITY, HEADER_NAV, LEGAL_NAV } from "@/data/company";
import { UniskyMark } from "@/components/ui/UniskyMark";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";

export function SiteFooter() {
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();

  const handleAnchor = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      scrollTo(href.slice(1));
    }
  };

  return (
    <footer className="w-full bg-brand-white text-ink-dark border-t border-black/12">
      <div className="unisky-container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Brand Column with Exact Supplied Logo */}
          <div className="md:col-span-5 space-y-5">
            <Link
              href="/#hero"
              onClick={(e) => handleAnchor(e, "/#hero")}
              aria-label="UNISKY Home"
            >
              <UniskyMark size="footer" />
            </Link>
            <p className="text-sm leading-relaxed text-ink-muted-dark max-w-sm">
              {BRAND_IDENTITY.tagline} — A corporate identity built around
              growth, opportunities, collaboration, and a better future.
            </p>
          </div>

          {/* Site Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-muted-dark mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {HEADER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleAnchor(e, item.href)}
                    className="text-sm text-ink-dark/80 hover:text-brand-black hover:underline underline-offset-4 decoration-brand-gold decoration-2 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance Navigation */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] tracking-[0.16em] uppercase text-ink-muted-dark mb-4">
              Legal &amp; Compliance
            </h3>
            <ul className="space-y-2.5">
              {LEGAL_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-ink-dark/80 hover:text-brand-black hover:underline underline-offset-4 decoration-brand-gold decoration-2 transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-[11px] text-ink-muted-dark">
          <span>
            © {new Date().getFullYear()} {BRAND_IDENTITY.name}. All rights
            reserved.
          </span>
          <div className="flex items-center gap-5">
            <Link
              href="/admin"
              className="hover:text-ink-dark transition-colors underline underline-offset-4 decoration-black/20"
            >
              Admin
            </Link>
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-brand-gold" />
              {BRAND_IDENTITY.tagline}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
