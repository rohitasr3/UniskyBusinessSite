"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { WHY_UNISKY_CONTENT } from "@/data/company";
import { SectionShell } from "@/components/ui/SectionShell";
import { RevealText } from "@/components/ui/RevealText";
import { HairlineRule } from "@/components/ui/HairlineRule";
import { EASING } from "@/lib/motion";

export function WhyUniskySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeBlock = WHY_UNISKY_CONTENT.blocks[activeIndex];

  return (
    <SectionShell
      id="why-unisky"
      surface="dark"
      eyebrow={WHY_UNISKY_CONTENT.eyebrow}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-6">
          <RevealText
            as="h2"
            lines={WHY_UNISKY_CONTENT.headlineLines}
            className="type-h1 text-brand-white"
          />
        </div>
        <div className="lg:col-span-6">
          <p className="type-lead text-white/75 max-w-[48ch] lg:ml-auto">
            {WHY_UNISKY_CONTENT.subtitle}
          </p>
        </div>
      </div>

      <div className="mt-10 md:mt-14">
        <HairlineRule tone="dark" />
      </div>

      {/* Creative interactive split showcase */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left: Interactive 01-04 selector list */}
        <div className="lg:col-span-6 divide-y divide-white/12 border-t border-b border-white/12">
          {WHY_UNISKY_CONTENT.blocks.map((block, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={block.index}
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className="group w-full py-6 md:py-7 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer"
              >
                <div className="flex items-baseline gap-5 md:gap-7">
                  <span
                    className={`font-mono text-xs tracking-[0.18em] transition-colors ${
                      isActive ? "text-brand-gold" : "text-ink-muted-light"
                    }`}
                  >
                    {block.index}
                  </span>
                  <div>
                    <h3
                      className={`font-display text-2xl md:text-3xl font-medium tracking-tight transition-all duration-300 ${
                        isActive
                          ? "text-brand-white translate-x-1"
                          : "text-white/55 group-hover:text-white/85"
                      }`}
                    >
                      {block.title}
                    </h3>
                    <p
                      className={`mt-1 text-sm transition-colors ${
                        isActive ? "text-white/75" : "text-ink-muted-light/70"
                      }`}
                    >
                      {block.tagline}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                    isActive
                      ? "text-brand-gold translate-x-0.5 -translate-y-0.5 opacity-100"
                      : "text-white/25 opacity-0 group-hover:opacity-60"
                  }`}
                  strokeWidth={1.5}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Dynamic kinetic stage */}
        <div className="lg:col-span-6 bg-surface-dark-elevated border border-white/12 p-8 md:p-12 flex flex-col justify-between relative overflow-hidden min-h-[340px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 right-6 font-display text-[9rem] md:text-[12rem] font-bold leading-none text-white/[0.04] select-none"
          >
            {activeBlock.index}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeBlock.index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.42, ease: EASING.editorial }}
              className="relative z-10 flex flex-col justify-between h-full"
            >
              <div>
                <div className="inline-flex items-center gap-2.5 border border-brand-gold/40 bg-brand-gold/10 px-3 py-1">
                  <span className="h-1.5 w-1.5 bg-brand-gold" />
                  <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-brand-gold">
                    {activeBlock.principle}
                  </span>
                </div>

                <h4 className="mt-8 type-h2 text-brand-white">
                  {activeBlock.title}
                </h4>

                <p className="mt-5 text-base md:text-lg leading-[1.7] text-white/80 max-w-[46ch]">
                  {activeBlock.description}
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between font-mono text-xs text-ink-muted-light">
                <span>PILLAR {activeBlock.index} OF 04</span>
                <div className="flex items-center gap-1.5">
                  {WHY_UNISKY_CONTENT.blocks.map((b, i) => (
                    <span
                      key={b.index}
                      className={`h-1 transition-all duration-300 ${
                        i === activeIndex
                          ? "w-7 bg-brand-gold"
                          : "w-2 bg-white/20"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionShell>
  );
}
