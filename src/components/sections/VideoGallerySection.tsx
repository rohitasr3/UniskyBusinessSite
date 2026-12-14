"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, Film } from "lucide-react";
import {
  VIDEO_CATEGORIES,
  VIDEO_GALLERY_CONTENT,
  VIDEO_ITEMS,
  type VideoItem,
} from "@/data/videos";
import { SectionShell } from "@/components/ui/SectionShell";
import { RevealText } from "@/components/ui/RevealText";
import { HairlineRule } from "@/components/ui/HairlineRule";
import { assetUrl } from "@/lib/assets";
import { EASING } from "@/lib/motion";

export function VideoGallerySection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState<number>(
    VIDEO_GALLERY_CONTENT.initialVisibleCount
  );
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const filtered =
    activeCategory === "All"
      ? VIDEO_ITEMS
      : VIDEO_ITEMS.filter((v) => v.category === activeCategory);

  const visibleVideos = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setVisibleCount(VIDEO_GALLERY_CONTENT.initialVisibleCount);
  };

  return (
    <SectionShell
      id="videos"
      surface="light"
      eyebrow={VIDEO_GALLERY_CONTENT.eyebrow}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-6">
          <RevealText
            as="h2"
            lines={[VIDEO_GALLERY_CONTENT.headline]}
            className="type-h1 text-ink-dark"
          />
        </div>
        <div className="lg:col-span-6">
          <p className="type-lead text-ink-muted-dark max-w-[46ch] lg:ml-auto">
            {VIDEO_GALLERY_CONTENT.subtitle}
          </p>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Video categories"
        className="mt-10 flex flex-wrap gap-2 border-b border-black/10 pb-5"
      >
        {VIDEO_CATEGORIES.map((category) => {
          const isSelected = activeCategory === category;
          return (
            <button
              key={category}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => handleCategoryChange(category)}
              className={`px-4 py-2 text-xs font-mono tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                isSelected
                  ? "bg-brand-black text-brand-white border border-brand-black"
                  : "bg-brand-white text-ink-dark border border-black/12 hover:border-brand-gold"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Video Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {visibleVideos.map((video) => {
          const thumbSrc =
            video.thumbnailUrl ||
            (video.youtubeId
              ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
              : "");

          return (
            <article
              key={video.id}
              className="group bg-brand-white border border-black/10 flex flex-col justify-between transition-colors hover:border-black/30"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  aria-label={`Play ${video.title}`}
                  className="relative aspect-video w-full overflow-hidden bg-surface-dark text-left cursor-pointer block"
                >
                  {thumbSrc ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={assetUrl(thumbSrc)}
                      alt={video.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-surface-dark">
                      <Film
                        className="h-6 w-6 text-brand-gold/80 mb-2"
                        strokeWidth={1.5}
                      />
                      <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-white/60">
                        YouTube Video Placeholder
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center bg-brand-gold text-brand-black transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </span>
                  </div>

                  <span className="absolute bottom-3 right-3 bg-brand-black/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-brand-white">
                    {video.duration}
                  </span>
                </button>

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.12em] uppercase">
                    <span className="text-ink-dark font-medium flex items-center gap-2">
                      <span className="h-1.5 w-1.5 bg-brand-gold" />
                      {video.category}
                    </span>
                    <span className="text-ink-muted-dark">{video.uploadDate}</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-medium leading-snug text-ink-dark">
                    <button
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="text-left hover:text-brand-black cursor-pointer"
                    >
                      {video.title}
                    </button>
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted-dark">
                    {video.summary}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Load More */}
      {hasMore && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((prev) => prev + VIDEO_GALLERY_CONTENT.loadMoreStep)
            }
            className="border border-black/25 bg-brand-white px-8 py-3.5 text-xs font-mono tracking-[0.16em] uppercase text-ink-dark hover:bg-brand-black hover:text-brand-white hover:border-brand-black transition-colors cursor-pointer"
          >
            Load More Videos ({filtered.length - visibleVideos.length} remaining)
          </button>
        </div>
      )}

      {/* Video Popup Player Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveVideo(null)}
            className="fixed inset-0 z-50 bg-black/85 p-4 md:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EASING.editorial }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-surface-dark border border-white/15 text-brand-white overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 bg-brand-gold" />
                  <span className="font-mono text-xs tracking-[0.14em] uppercase text-white/80">
                    {activeVideo.category}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-white/75 hover:text-brand-gold cursor-pointer"
                >
                  <span>Close</span>
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="aspect-video w-full bg-brand-black">
                {activeVideo.youtubeId ? (
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="inline-flex h-14 w-14 items-center justify-center border border-brand-gold/40 text-brand-gold mb-4">
                      <Film className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <h4 className="font-display text-xl font-medium text-brand-white">
                      YouTube Embed Ready
                    </h4>
                    <p className="mt-2 max-w-md text-sm text-ink-muted-light leading-relaxed">
                      This slot is awaiting an official Unisky YouTube video ID.
                      Add the 11-character{" "}
                      <code className="text-brand-gold font-mono">youtubeId</code>{" "}
                      inside{" "}
                      <code className="text-white/80 font-mono">
                        src/data/videos.ts
                      </code>{" "}
                      to enable live playback here.
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6">
                <HairlineRule tone="dark" />
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-medium text-brand-white">
                    {activeVideo.title}
                  </h3>
                  <span className="font-mono text-xs text-ink-muted-light">
                    {activeVideo.uploadDate}
                  </span>
                </div>
                <p className="mt-2 text-sm text-white/70">{activeVideo.summary}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
