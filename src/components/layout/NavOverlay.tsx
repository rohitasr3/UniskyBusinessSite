"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Download, X } from "lucide-react";
import { HEADER_NAV, LEGAL_NAV } from "@/data/company";
import { UniskyMark } from "@/components/ui/UniskyMark";
import { EASING } from "@/lib/motion";

interface NavOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}

export function NavOverlay({ isOpen, onClose, onLinkClick }: NavOverlayProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="unisky-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.55, ease: EASING.structural }}
          className="fixed inset-0 z-50 bg-brand-white text-ink-dark flex flex-col justify-between overflow-y-auto"
        >
          <div className="unisky-container h-20 flex items-center justify-between border-b border-black/10 shrink-0">
            <UniskyMark size="compact" />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center gap-2 border border-black/15 px-3.5 py-2 text-xs font-mono tracking-[0.14em] uppercase text-ink-dark hover:border-brand-gold transition-colors cursor-pointer"
            >
              <span>Close</span>
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>

          <nav
            aria-label="Mobile directory"
            className="unisky-container py-8 flex-1 flex flex-col justify-center"
          >
            <ul className="divide-y divide-black/10 border-t border-b border-black/10">
              {HEADER_NAV.map((item, idx) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + idx * 0.04,
                    ease: EASING.editorial,
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={(e) => onLinkClick(e, item.href)}
                    className="group flex items-center justify-between py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-brand-gold">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-2xl font-semibold tracking-tight text-ink-dark group-hover:text-brand-gold transition-colors">
                        {item.label}
                      </span>
                    </span>
                    <span className="font-mono text-xs text-ink-muted-dark group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8">
              <Link
                href="/#download-app"
                onClick={(e) => onLinkClick(e, "/#download-app")}
                className="w-full inline-flex items-center justify-center gap-2.5 bg-brand-black px-6 py-4 text-xs font-mono tracking-[0.14em] uppercase text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} />
                <span>Download App</span>
              </Link>
            </div>
          </nav>

          <div className="unisky-container py-5 border-t border-black/10 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-mono text-ink-muted-dark">
            {LEGAL_NAV.slice(0, 3).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="hover:text-ink-dark transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
