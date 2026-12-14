"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, ImageIcon, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_CONTENT,
  GALLERY_ITEMS,
} from "@/data/gallery";
import { SectionShell } from "@/components/ui/SectionShell";
import { RevealText } from "@/components/ui/RevealText";
import { assetUrl } from "@/lib/assets";
import { EASING } from "@/lib/motion";

export function ImageGallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const currentItem =
    lightboxIndex !== null ? filtered[lightboxIndex] ?? null : null;

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filtered.length
    );
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, goNext, goPrev]);

  const aspectMap = {
    portrait: "aspect-[3/4]",
    landscape: "aspect-[16/10]",
    square: "aspect-square",
  } as const;

  return (
    <SectionShell
      id="gallery"
      surface="white"
      eyebrow={GALLERY_CONTENT.eyebrow}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7">
          <RevealText
            as="h2"
            lines={[GALLERY_CONTENT.headline]}
            className="type-h1 text-ink-dark"
          />
        </div>
        <div className="lg:col-span-5">
          <p className="type-lead text-ink-muted-dark lg:ml-auto">
            {GALLERY_CONTENT.subtitle}
          </p>
        </div>
      </div>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Gallery categories"
        className="mt-10 flex flex-wrap gap-2 border-b border-black/10 pb-5"
      >
        {GALLERY_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
              className={`px-4 py-2 text-xs font-mono tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                isSelected
                  ? "bg-brand-black text-brand-white border border-brand-black"
                  : "bg-surface-light text-ink-dark border border-black/12 hover:border-brand-gold"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Responsive Masonry Grid */}
      <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {filtered.map((item, idx) => (
          <figure
            key={item.id}
            className="break-inside-avoid group border border-black/10 bg-surface-light overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View ${item.title} in lightbox`}
              className={`relative w-full ${aspectMap[item.aspect]} overflow-hidden block text-left cursor-pointer`}
            >
              {item.src ? (
                <Image
                  src={assetUrl(item.src)}
                  alt={item.alt}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="h-full w-full bg-surface-light flex flex-col items-center justify-center p-6 text-center">
                  <ImageIcon
                    className="h-6 w-6 text-ink-muted-dark mb-2.5"
                    strokeWidth={1.25}
                  />
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-ink-muted-dark">
                    Authentic Photo Slot · {item.category}
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-end justify-between p-4 opacity-0 group-hover:opacity-100">
                <span className="bg-brand-black/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] uppercase text-brand-white">
                  {item.category}
                </span>
                <span className="inline-flex h-8 w-8 items-center justify-center bg-brand-gold text-brand-black">
                  <Expand className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </button>

            <figcaption className="p-4 bg-brand-white border-t border-black/8">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-medium text-ink-dark">
                  {item.title}
                </span>
                <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-muted-dark">
                  {item.category}
                </span>
              </div>
              <p className="mt-1 text-xs text-ink-muted-dark">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {currentItem && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/92 text-brand-white flex flex-col justify-between p-4 md:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between border-b border-white/12 pb-4"
            >
              <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase">
                <span className="text-brand-gold">
                  0{lightboxIndex + 1} / 0{filtered.length}
                </span>
                <span className="text-white/75">{currentItem.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-white/80 hover:text-brand-gold cursor-pointer"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 my-6 flex items-center justify-center gap-4"
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-white hover:border-brand-gold hover:text-brand-gold transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, ease: EASING.editorial }}
                className="relative w-full max-w-4xl h-[62vh] bg-surface-dark border border-white/12 overflow-hidden flex items-center justify-center"
              >
                {currentItem.src ? (
                  <Image
                    src={assetUrl(currentItem.src)}
                    alt={currentItem.alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                  />
                ) : (
                  <div className="p-8 text-center">
                    <ImageIcon className="h-8 w-8 text-brand-gold mx-auto mb-3" />
                    <p className="font-display text-lg text-white">
                      {currentItem.title}
                    </p>
                    <p className="mt-2 text-sm text-ink-muted-light max-w-md">
                      {currentItem.caption}
                    </p>
                  </div>
                )}
              </motion.div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-white/20 text-white hover:border-brand-gold hover:text-brand-gold transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="border-t border-white/12 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
            >
              <h3 className="font-display text-lg font-medium text-brand-white">
                {currentItem.title}
              </h3>
              <p className="text-sm text-ink-muted-light">{currentItem.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
