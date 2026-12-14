"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { UniskyMark } from "@/components/ui/UniskyMark";
import { NavOverlay } from "@/components/layout/NavOverlay";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { HEADER_NAV } from "@/data/company";
import { EASING } from "@/lib/motion";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollTo, stop, start } = useSmoothScroll();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      stop();
    } else {
      start();
    }
  }, [menuOpen, stop, start]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      setMenuOpen(false);
      scrollTo(href.slice(1));
    } else {
      setMenuOpen(false);
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: EASING.editorial }}
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-brand-white/95 backdrop-blur-sm border-b border-black/10 shadow-[0_1px_0_rgba(0,0,0,0.04)]"
            : "bg-surface-light/90 border-b border-black/6"
        }`}
      >
        <div className="unisky-container h-20 md:h-24 flex items-center justify-between gap-6">
          <Link
            href="/#hero"
            onClick={(e) => handleLinkClick(e, "/#hero")}
            aria-label="UNISKY — Live Young Live Healthy Home"
            className="flex items-center focus-visible:outline-2 focus-visible:outline-brand-gold"
          >
            <UniskyMark size="header" />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {HEADER_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="group relative py-1.5 text-[13px] font-medium tracking-[0.04em] text-ink-dark/80 hover:text-brand-black transition-colors"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-brand-gold transition-transform duration-300 group-hover:scale-x-100"
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <Link
              href="/#download-app"
              onClick={(e) => handleLinkClick(e, "/#download-app")}
              className="hidden sm:inline-flex items-center gap-2 bg-brand-black px-5 py-2.5 text-xs font-medium tracking-[0.06em] uppercase text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Download App</span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="unisky-nav-overlay"
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center gap-2.5 border border-black/15 px-3.5 py-2 text-xs font-mono tracking-[0.12em] uppercase text-ink-dark hover:border-brand-gold transition-colors cursor-pointer"
            >
              <span>Menu</span>
              <span className="flex flex-col gap-1 w-4" aria-hidden="true">
                <span className="block h-[1.5px] w-full bg-ink-dark" />
                <span className="block h-[1.5px] w-3 ml-auto bg-brand-gold" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <NavOverlay
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onLinkClick={handleLinkClick}
      />
    </>
  );
}
