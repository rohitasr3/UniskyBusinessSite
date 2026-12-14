"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/company";
import { RevealText } from "@/components/ui/RevealText";
import { HairlineRule } from "@/components/ui/HairlineRule";
import { useSmoothScroll } from "@/components/layout/SmoothScrollProvider";
import { EASING } from "@/lib/motion";

const HeroEagleCanvas = dynamic(
  () =>
    import("@/components/three/HeroEagleCanvas").then(
      (mod) => mod.HeroEagleCanvas
    ),
  { ssr: false }
);

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();

  return (
    <section
      id="hero"
      aria-label="Unisky Corporate Hero"
      className="relative min-h-[calc(100svh-5rem)] w-full bg-surface-light text-ink-dark overflow-hidden flex flex-col justify-between border-b border-black/10"
    >
      {/* Subtle architectural background grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,17,17,0.04) 1px, transparent 1px)",
          backgroundSize: "calc(100% / 6) 100%",
        }}
      />

      {/* Interactive 3D Eagle derived from supplied logo + subtle #FDC403 particles */}
      <HeroEagleCanvas />

      {/* Subtle left readability wash on light canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-surface-light/92 via-surface-light/55 to-transparent lg:via-surface-light/35"
      />

      <div className="unisky-container relative z-20 pt-14 md:pt-20 pb-12 md:pb-16 flex-1 flex flex-col justify-end">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASING.editorial }}
            className="mb-6 flex items-center gap-3"
          >
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-8 bg-brand-gold"
            />
            <span className="type-eyebrow text-ink-muted-dark">
              {HERO_CONTENT.eyebrow}
            </span>
          </motion.div>

          <RevealText
            as="h1"
            lines={HERO_CONTENT.headlineLines}
            className="type-hero text-brand-black"
            immediate
            delay={0.08}
          />
        </div>

        <div className="mt-10 md:mt-14">
          <HairlineRule tone="light" immediate />
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3, ease: EASING.editorial }}
            className="md:col-span-6 type-lead text-ink-dark/80 max-w-xl"
          >
            {HERO_CONTENT.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4, ease: EASING.editorial }}
            className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-4 sm:gap-6"
          >
            <a
              href={HERO_CONTENT.primaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(HERO_CONTENT.primaryCta.href);
              }}
              className="group inline-flex items-center gap-3 bg-brand-black px-6 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors"
            >
              <span>{HERO_CONTENT.primaryCta.label}</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
            </a>

            <a
              href={HERO_CONTENT.secondaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(HERO_CONTENT.secondaryCta.href);
              }}
              className="group inline-flex items-center gap-2 border border-black/20 bg-brand-white/80 px-5 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-ink-dark hover:border-brand-gold transition-colors"
            >
              <span>{HERO_CONTENT.secondaryCta.label}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
