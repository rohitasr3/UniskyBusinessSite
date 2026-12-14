/**
 * Reusable Video Gallery data structure for Section 04 ("Inside Unisky.").
 *
 * IMPORTANT:
 * - Add real YouTube video IDs (`youtubeId`) and verified metadata below when available.
 * - While `youtubeId` is empty, cards render clearly marked placeholder slots
 *   with an informative preview inside the popup player instead of fabricated content.
 */

export const VIDEO_CATEGORIES = [
  "All",
  "Daily Updates",
  "Events",
  "Company Activities",
  "Training & Development",
  "Announcements",
] as const;

export type VideoCategory = Exclude<(typeof VIDEO_CATEGORIES)[number], "All">;

export interface VideoItem {
  id: string;
  title: string;
  category: VideoCategory;
  uploadDate: string;
  duration: string;
  /** Standard 11-character YouTube video ID (e.g. "dQw4w9WgXcQ"), empty when awaiting real video */
  youtubeId: string;
  /** Optional custom thumbnail URL; falls back to YouTube thumbnail or clean editorial placeholder */
  thumbnailUrl?: string;
  summary: string;
}

export const VIDEO_GALLERY_CONTENT = {
  eyebrow: "04 — DAILY UPDATES",
  headline: "Inside Unisky.",
  subtitle: "Updates, moments, activities and stories from our community.",
  initialVisibleCount: 6,
  loadMoreStep: 3,
} as const;

export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: "vid-daily-01",
    title: "Daily Updates — Community Briefing Slot 01",
    category: "Daily Updates",
    uploadDate: "Awaiting Upload Date",
    duration: "— : —",
    youtubeId: "",
    summary:
      "Placeholder slot ready for your official Unisky daily update YouTube link.",
  },
  {
    id: "vid-events-01",
    title: "Events — Unisky Gathering Highlight Slot 02",
    category: "Events",
    uploadDate: "Awaiting Upload Date",
    duration: "— : —",
    youtubeId: "",
    summary:
      "Placeholder slot ready for recorded Unisky corporate event coverage.",
  },
  {
    id: "vid-activities-01",
    title: "Company Activities — Team Session Slot 03",
    category: "Company Activities",
    uploadDate: "Awaiting Upload Date",
    duration: "— : —",
    youtubeId: "",
    summary:
      "Placeholder slot ready for internal activities and collaborative milestones.",
  },
  {
    id: "vid-training-01",
    title: "Training & Development — Leadership Workshop Slot 04",
    category: "Training & Development",
    uploadDate: "Awaiting Upload Date",
    duration: "— : —",
    youtubeId: "",
    summary:
      "Placeholder slot ready for training, skill-building, and mentorship recordings.",
  },
  {
    id: "vid-announcements-01",
    title: "Announcements — Official Corporate Notice Slot 05",
    category: "Announcements",
    uploadDate: "Awaiting Upload Date",
    duration: "— : —",
    youtubeId: "",
    summary:
      "Placeholder slot ready for verified Unisky corporate announcements.",
  },
  {
    id: "vid-daily-02",
    title: "Daily Updates — Leadership Perspective Slot 06",
    category: "Daily Updates",
    uploadDate: "Awaiting Upload Date",
    duration: "— : —",
    youtubeId: "",
    summary:
      "Placeholder slot ready for your next daily corporate perspective video.",
  },
  {
    id: "vid-training-02",
    title: "Training & Development — Collaboration Framework Slot 07",
    category: "Training & Development",
    uploadDate: "Awaiting Upload Date",
    duration: "— : —",
    youtubeId: "",
    summary:
      "Additional video slot revealed via Load More — connect any YouTube ID in src/data/videos.ts.",
  },
  {
    id: "vid-events-02",
    title: "Events — Annual Summit Recap Slot 08",
    category: "Events",
    uploadDate: "Awaiting Upload Date",
    duration: "— : —",
    youtubeId: "",
    summary:
      "Additional video slot revealed via Load More — connect any YouTube ID in src/data/videos.ts.",
  },
  {
    id: "vid-activities-02",
    title: "Company Activities — Community Spotlight Slot 09",
    category: "Company Activities",
    uploadDate: "Awaiting Upload Date",
    duration: "— : —",
    youtubeId: "",
    summary:
      "Additional video slot revealed via Load More — connect any YouTube ID in src/data/videos.ts.",
  },
];
