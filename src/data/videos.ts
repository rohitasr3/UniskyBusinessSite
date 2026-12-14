import type { VideoFilter } from "@/types/youtube";

/**
 * Video Gallery section configuration.
 * No video IDs are hardcoded here—all channel metadata, long-form videos,
 * and YouTube Shorts are fetched dynamically from the secure YouTube backend.
 */
export const VIDEO_FILTERS: VideoFilter[] = [
  "All Videos",
  "Long Videos",
  "Shorts",
];

export const VIDEO_GALLERY_CONTENT = {
  eyebrow: "04 — INSIDE UNISKY",
  headline: "Inside Unisky.",
  subtitle:
    "Latest updates, stories, long-form sessions, and YouTube Shorts directly from our official channel.",
  longInitialCount: 6,
  longLoadStep: 6,
  shortsInitialCount: 8,
  shortsLoadStep: 8,
} as const;
