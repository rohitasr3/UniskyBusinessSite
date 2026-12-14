"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ABOUT_CONTENT } from "@/data/company";
import { SectionShell } from "@/components/ui/SectionShell";
import { RevealText } from "@/components/ui/RevealText";
import { HairlineRule } from "@/components/ui/HairlineRule";
import { ParallaxFrame } from "@/components/ui/ParallaxFrame";
import { assetUrl } from "@/lib/assets";
import { EASING } from "@/lib/motion";

export function AboutSection() {
  const [activeKey, setActiveKey] = useState<string>(ABOUT_CONTENT.blocks[0].key);
  const activeBlock =
    ABOUT_CONTENT.blocks.find((b) => b.key === activeKey) ??
    ABOUT_CONTENT.blocks[0];

  return (
    <SectionShell id="about" surface="white" eyebrow={ABOUT_CONTENT.eyebrow}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end">
        <div className="lg:col-span-7">
          <RevealText
            as="h2"
            lines={ABOUT_CONTENT.headlineLines}
            className="type-h1 text-ink-dark"
          />
        </div>
        <div className="lg:col-span-5">
          <p className="type-lead text-ink-muted-dark">{ABOUT_CONTENT.intro}</p>
        </div>
      </div>

      <div className="mt-10 md:mt-14">
        <HairlineRule tone="light" />
      </div>

      {/* Interactive editorial narrative + architectural photography */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-7">
          {/* Interactive tab index */}
          <div
            role="tablist"
            aria-label="About Unisky sections"
            className="flex flex-wrap gap-2 border-b border-black/10 pb-6"
          >
            {ABOUT_CONTENT.blocks.map((block) => {
              const selected = block.key === activeKey;
              return (
                <button
                  key={block.key}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveKey(block.key)}
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 text-xs font-mono tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                    selected
                      ? "bg-brand-black text-brand-white"
                      : "bg-surface-light text-ink-dark hover:bg-brand-gold/25"
                  }`}
                >
                  <span
                    className={selected ? "text-brand-gold" : "text-ink-muted-dark"}
                  >
                    {block.index}
                  </span>
                  <span>{block.title}</span>
                </button>
              );
            })}
          </div>

          {/* Active narrative spotlight */}
          <div className="mt-8 min-h-[210px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeBlock.key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: EASING.editorial }}
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-ink-muted-dark">
                  <span className="h-1.5 w-1.5 bg-brand-gold" />
                  {activeBlock.highlight}
                </span>
                <h3 className="mt-4 type-h2 text-ink-dark">
                  {activeBlock.headline}
                </h3>
                <p className="mt-5 text-base md:text-lg leading-[1.7] text-ink-muted-dark max-w-[58ch]">
                  {activeBlock.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* All 4 organizational pillars overview grid */}
          <div className="mt-12 pt-10 border-t border-black/10 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {ABOUT_CONTENT.blocks.map((block) => {
              const isSelected = block.key === activeKey;
              return (
                <button
                  key={block.key}
                  type="button"
                  onClick={() => setActiveKey(block.key)}
                  className={`text-left border-l-2 pl-4 transition-colors cursor-pointer ${
                    isSelected
                      ? "border-brand-gold"
                      : "border-black/12 hover:border-black/40"
                  }`}
                >
                  <span className="font-mono text-[11px] tracking-[0.16em] text-ink-muted-dark">
                    {block.index} — {block.title.toUpperCase()}
                  </span>
                  <p className="mt-1.5 font-display text-base font-medium text-ink-dark">
                    {block.headline}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure>
            <ParallaxFrame
              aspectClass="aspect-[4/5]"
              className="bg-surface-light border border-black/10"
              speed={8}
            >
              <Image
                src={assetUrl(ABOUT_CONTENT.image.src)}
                alt={ABOUT_CONTENT.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </ParallaxFrame>
            <figcaption className="mt-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.08em] text-ink-muted-dark">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 bg-brand-gold shrink-0"
              />
              <span>{ABOUT_CONTENT.image.caption}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </SectionShell>
  );
}
