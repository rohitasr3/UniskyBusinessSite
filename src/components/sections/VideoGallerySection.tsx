"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  ExternalLink,
  Film,
  Play,
  RefreshCw,
  Settings,
  Smartphone,
  X,
} from "lucide-react";
import { BRAND_IDENTITY } from "@/data/company";
import { VIDEO_FILTERS, VIDEO_GALLERY_CONTENT } from "@/data/videos";
import {
  fetchYouTubeFeed,
  getYouTubeBackendUrl,
  SIX_HOURS_MS,
} from "@/lib/youtube";
import type {
  VideoFilter,
  YouTubeFeedResponse,
  YouTubeVideoItem,
} from "@/types/youtube";
import { SectionShell } from "@/components/ui/SectionShell";
import { RevealText } from "@/components/ui/RevealText";
import { HairlineRule } from "@/components/ui/HairlineRule";
import { EASING } from "@/lib/motion";

function formatPublishedDate(iso: string): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function VideoGallerySection() {
  const [activeFilter, setActiveFilter] = useState<VideoFilter>("All Videos");
  const [longVisibleCount, setLongVisibleCount] = useState<number>(
    VIDEO_GALLERY_CONTENT.longInitialCount
  );
  const [shortsVisibleCount, setShortsVisibleCount] = useState<number>(
    VIDEO_GALLERY_CONTENT.shortsInitialCount
  );
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoItem | null>(null);
  const [feed, setFeed] = useState<YouTubeFeedResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [backendConfigured, setBackendConfigured] = useState<boolean>(false);

  const loadFeed = useCallback(async () => {
    const backendUrl = getYouTubeBackendUrl();
    setBackendConfigured(Boolean(backendUrl));
    if (!backendUrl) {
      setLoading(false);
      setFeed(null);
      return;
    }

    try {
      setError("");
      const data = await fetchYouTubeFeed(backendUrl);
      setFeed(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load YouTube videos."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeed();
    const timer = window.setInterval(loadFeed, SIX_HOURS_MS);
    return () => window.clearInterval(timer);
  }, [loadFeed]);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  const longVideos = feed?.longVideos ?? [];
  const shorts = feed?.shorts ?? [];
  const visibleLongVideos = longVideos.slice(0, longVisibleCount);
  const visibleShorts = shorts.slice(0, shortsVisibleCount);

  const showLongSection =
    activeFilter === "All Videos" || activeFilter === "Long Videos";
  const showShortsSection =
    activeFilter === "All Videos" || activeFilter === "Shorts";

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

      {/* Connected YouTube Channel Profile Header */}
      {feed?.configured && feed.channel && (
        <div className="mt-10 bg-brand-white border border-black/12 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            {feed.channel.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={feed.channel.avatarUrl}
                alt={feed.channel.name}
                className="h-14 w-14 rounded-full object-cover border border-black/15 shrink-0"
              />
            ) : (
              <div className="h-14 w-14 rounded-full bg-brand-black text-brand-gold flex items-center justify-center font-display font-bold shrink-0">
                U
              </div>
            )}

            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-display text-lg md:text-xl font-semibold text-ink-dark">
                  {feed.channel.name}
                </h3>
                {feed.channel.handle && (
                  <span className="font-mono text-xs text-ink-muted-dark">
                    {feed.channel.handle}
                  </span>
                )}
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-ink-muted-dark">
                <span className="inline-flex items-center gap-1.5">
                  <RefreshCw className="h-3 w-3 text-brand-gold" />
                  Auto-sync every 6 hours
                </span>
                {feed.lastSyncedAt && (
                  <span>
                    Updated {formatPublishedDate(feed.lastSyncedAt)}
                  </span>
                )}
              </div>
            </div>
          </div>

          <a
            href={feed.channel.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-black/20 bg-surface-light px-4 py-2.5 text-xs font-mono tracking-[0.12em] uppercase text-ink-dark hover:bg-brand-black hover:text-brand-white transition-colors self-start sm:self-center"
          >
            <span>Visit Channel</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}

      {/* Filter Bar: All Videos, Long Videos, Shorts */}
      <div
        role="tablist"
        aria-label="YouTube video format filters"
        className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 pb-5"
      >
        <div className="flex flex-wrap gap-2">
          {VIDEO_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            const countLabel =
              filter === "All Videos"
                ? longVideos.length + shorts.length
                : filter === "Long Videos"
                  ? longVideos.length
                  : shorts.length;

            return (
              <button
                key={filter}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-mono tracking-[0.1em] uppercase transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-brand-black text-brand-white border border-brand-black"
                    : "bg-brand-white text-ink-dark border border-black/12 hover:border-brand-gold"
                }`}
              >
                <span>{filter}</span>
                {feed?.configured && (
                  <span
                    className={
                      isSelected ? "text-brand-gold" : "text-ink-muted-dark"
                    }
                  >
                    ({countLabel})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <Link
          href="/admin"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] uppercase text-ink-muted-dark hover:text-ink-dark transition-colors"
        >
          <Settings className="h-3.5 w-3.5" />
          <span>Channel Settings</span>
        </Link>
      </div>

      {/* Loading / Unconfigured / Error States */}
      {loading && (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2].map((skeleton) => (
            <div
              key={skeleton}
              className="border border-black/10 bg-brand-white p-4 animate-pulse"
            >
              <div className="aspect-video w-full bg-black/8" />
              <div className="mt-4 h-4 w-3/4 bg-black/8" />
              <div className="mt-2 h-3 w-1/3 bg-black/8" />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="mt-10 border border-black/15 bg-brand-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="font-display text-lg font-medium text-ink-dark">
              Unable to reach the YouTube sync backend
            </p>
            <p className="mt-1 text-sm text-ink-muted-dark">{error}</p>
          </div>
          <button
            type="button"
            onClick={loadFeed}
            className="inline-flex items-center gap-2 bg-brand-black px-5 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors cursor-pointer self-start"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {!loading && !error && (!backendConfigured || !feed?.configured) && (
        <div className="mt-10 border border-black/12 bg-brand-white p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] uppercase text-ink-muted-dark">
              <span className="h-2 w-2 bg-brand-gold" />
              Automatic YouTube Sync Ready
            </span>
            <h3 className="font-display text-2xl font-semibold text-ink-dark">
              Connect Your YouTube Backend to Stream Live Videos &amp; Shorts
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted-dark max-w-2xl">
              No video IDs are hardcoded. Once your Cloudflare Worker backend is
              deployed with your private YouTube Data API v3 key, open the Admin
              Dashboard and sync{" "}
              <a
                href={BRAND_IDENTITY.defaultYoutubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-brand-gold underline-offset-4 text-ink-dark font-medium"
              >
                {BRAND_IDENTITY.defaultYoutubeChannelUrl}
              </a>{" "}
              — videos and Shorts will populate automatically and refresh every 6
              hours.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 bg-brand-black px-6 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-brand-white hover:bg-brand-gold hover:text-brand-black transition-colors"
            >
              <Settings className="h-4 w-4" />
              <span>Open Admin Settings</span>
            </Link>
            <a
              href={BRAND_IDENTITY.defaultYoutubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-black/20 px-5 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-ink-dark hover:border-brand-gold transition-colors"
            >
              <span>YouTube Channel</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* 1. LONG-FORM VIDEO GALLERY */}
      {!loading && !error && feed?.configured && showLongSection && (
        <div className="mt-12">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <Film className="h-4 w-4 text-brand-gold" strokeWidth={1.75} />
              <h3 className="font-display text-xl md:text-2xl font-semibold text-ink-dark">
                Long-Form Videos
              </h3>
            </div>
            <span className="font-mono text-xs text-ink-muted-dark">
              {longVideos.length} videos
            </span>
          </div>

          {longVideos.length === 0 ? (
            <p className="border border-black/10 bg-brand-white p-6 text-sm text-ink-muted-dark">
              No long-form videos found on this channel yet.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {visibleLongVideos.map((video) => (
                  <article
                    key={video.id}
                    className="group bg-brand-white border border-black/10 flex flex-col justify-between transition-colors hover:border-black/35"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        aria-label={`Play ${video.title}`}
                        className="relative aspect-video w-full overflow-hidden bg-surface-dark text-left cursor-pointer block"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={video.thumbnailUrl}
                          alt={video.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                          <span className="inline-flex h-12 w-12 items-center justify-center bg-brand-gold text-brand-black transition-transform duration-300 group-hover:scale-110">
                            <Play className="h-5 w-5 fill-current ml-0.5" />
                          </span>
                        </div>

                        <span className="absolute bottom-3 right-3 bg-brand-black/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-brand-white inline-flex items-center gap-1">
                          <Clock className="h-3 w-3 text-brand-gold" />
                          {video.durationFormatted}
                        </span>
                      </button>

                      <div className="p-5 md:p-6">
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.1em] uppercase text-ink-muted-dark">
                          <span className="inline-flex items-center gap-2 text-ink-dark font-medium">
                            <span className="h-1.5 w-1.5 bg-brand-gold" />
                            Video
                          </span>
                          <span>{formatPublishedDate(video.publishedAt)}</span>
                        </div>

                        <h4 className="mt-3 font-display text-lg font-medium leading-snug text-ink-dark line-clamp-2">
                          <button
                            type="button"
                            onClick={() => setActiveVideo(video)}
                            className="text-left hover:text-brand-black cursor-pointer"
                          >
                            {video.title}
                          </button>
                        </h4>
                      </div>
                    </div>

                    <div className="px-5 md:px-6 pb-5 pt-3 border-t border-black/8 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setActiveVideo(video)}
                        className="font-mono text-[11px] tracking-[0.12em] uppercase text-ink-dark hover:text-brand-gold transition-colors cursor-pointer"
                      >
                        Play Video →
                      </button>
                      <a
                        href={video.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${video.title} on YouTube`}
                        className="text-ink-muted-dark hover:text-ink-dark transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              {longVisibleCount < longVideos.length && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setLongVisibleCount(
                        (prev) => prev + VIDEO_GALLERY_CONTENT.longLoadStep
                      )
                    }
                    className="border border-black/25 bg-brand-white px-8 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-ink-dark hover:bg-brand-black hover:text-brand-white hover:border-brand-black transition-colors cursor-pointer"
                  >
                    Load More Videos ({longVideos.length - visibleLongVideos.length}{" "}
                    remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* 2. DEDICATED VERTICAL YOUTUBE SHORTS GALLERY */}
      {!loading && !error && feed?.configured && showShortsSection && (
        <div className={showLongSection ? "mt-16 pt-14 border-t border-black/12" : "mt-12"}>
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <Smartphone
                className="h-4 w-4 text-brand-gold"
                strokeWidth={1.75}
              />
              <h3 className="font-display text-xl md:text-2xl font-semibold text-ink-dark">
                YouTube Shorts
              </h3>
            </div>
            <span className="font-mono text-xs text-ink-muted-dark">
              {shorts.length} shorts
            </span>
          </div>

          {shorts.length === 0 ? (
            <p className="border border-black/10 bg-brand-white p-6 text-sm text-ink-muted-dark">
              No YouTube Shorts detected on this channel yet.
            </p>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                {visibleShorts.map((short) => (
                  <article
                    key={short.id}
                    className="group bg-brand-white border border-black/10 flex flex-col justify-between transition-colors hover:border-black/35"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveVideo(short)}
                      aria-label={`Play Short ${short.title}`}
                      className="relative aspect-[9/16] w-full overflow-hidden bg-surface-dark text-left cursor-pointer block"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={short.thumbnailUrl}
                        alt={short.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                      <span className="absolute top-3 left-3 bg-brand-gold px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.14em] uppercase text-brand-black">
                        Short
                      </span>

                      <span className="absolute top-3 right-3 bg-brand-black/80 px-2 py-0.5 font-mono text-[10px] text-brand-white">
                        {short.durationFormatted}
                      </span>

                      <div className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100">
                        <span className="inline-flex h-11 w-11 items-center justify-center bg-brand-gold text-brand-black transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-4 w-4 fill-current ml-0.5" />
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3">
                        <p className="font-display text-sm font-medium leading-snug text-brand-white line-clamp-2">
                          {short.title}
                        </p>
                        <span className="mt-1 block font-mono text-[10px] text-white/70">
                          {formatPublishedDate(short.publishedAt)}
                        </span>
                      </div>
                    </button>
                  </article>
                ))}
              </div>

              {shortsVisibleCount < shorts.length && (
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setShortsVisibleCount(
                        (prev) => prev + VIDEO_GALLERY_CONTENT.shortsLoadStep
                      )
                    }
                    className="border border-black/25 bg-brand-white px-8 py-3.5 text-xs font-mono tracking-[0.14em] uppercase text-ink-dark hover:bg-brand-black hover:text-brand-white hover:border-brand-black transition-colors cursor-pointer"
                  >
                    Load More Shorts ({shorts.length - visibleShorts.length}{" "}
                    remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* Embedded YouTube Player Modal (adapts 16:9 vs 9:16) */}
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
            className="fixed inset-0 z-50 bg-black/88 p-4 md:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EASING.editorial }}
              onClick={(e) => e.stopPropagation()}
              className={`w-full ${
                activeVideo.type === "short" ? "max-w-sm" : "max-w-4xl"
              } bg-surface-dark border border-white/15 text-brand-white overflow-hidden`}
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 bg-brand-gold" />
                  <span className="font-mono text-xs tracking-[0.14em] uppercase text-white/80">
                    {activeVideo.type === "short" ? "YouTube Short" : "Video"} ·{" "}
                    {activeVideo.durationFormatted}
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

              <div
                className={`w-full bg-brand-black ${
                  activeVideo.type === "short"
                    ? "aspect-[9/16] max-h-[70vh] mx-auto"
                    : "aspect-video"
                }`}
              >
                <iframe
                  className="h-full w-full"
                  src={activeVideo.embedUrl}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="p-5">
                <HairlineRule tone="dark" />
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg font-medium text-brand-white">
                      {activeVideo.title}
                    </h3>
                    <span className="font-mono text-xs text-ink-muted-light">
                      Published {formatPublishedDate(activeVideo.publishedAt)}
                    </span>
                  </div>

                  <a
                    href={activeVideo.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/20 px-4 py-2 text-xs font-mono uppercase tracking-[0.12em] text-brand-white hover:border-brand-gold hover:text-brand-gold transition-colors"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionShell>
  );
}
