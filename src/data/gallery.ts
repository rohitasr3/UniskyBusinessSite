/**
 * Reusable Image Gallery data structure for Section 05 ("Moments That Bring Us Together.").
 *
 * IMPORTANT:
 * - Add authentic Unisky event, celebration, and office photographs to `public/images/`
 *   and reference them here.
 * - Slots without authentic photography yet render clean editorial placeholders
 *   rather than fabricated AI-generated company events.
 */

export const GALLERY_CATEGORIES = [
  "All",
  "Events",
  "Team Activities",
  "Office",
  "Meetings",
  "Celebrations",
] as const;

export type GalleryCategory = Exclude<
  (typeof GALLERY_CATEGORIES)[number],
  "All"
>;

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  /** Path under public/images/; leave empty for editorial placeholder slot */
  src: string;
  alt: string;
  aspect: "portrait" | "landscape" | "square";
}

export const GALLERY_CONTENT = {
  eyebrow: "05 — IMAGE GALLERY",
  headline: "Moments That Bring Us Together.",
  subtitle:
    "A curated editorial archive of our spaces, meetings, team activities, and shared milestones.",
} as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-office-01",
    title: "Architectural Workspace",
    category: "Office",
    caption: "Morning light across the primary corporate strategy room.",
    src: "/images/about-architecture.jpg",
    alt: "Minimalist architectural workspace with dark stone and warm timber table",
    aspect: "portrait",
  },
  {
    id: "gal-meetings-01",
    title: "Collaborative Strategy Dialogue",
    category: "Meetings",
    caption: "Open discussion and shared planning around the oak studio table.",
    src: "/images/community-collaboration.jpg",
    alt: "Four colleagues conversing naturally around a sunlit conference table",
    aspect: "landscape",
  },
  {
    id: "gal-office-02",
    title: "Evening Atrium",
    category: "Office",
    caption: "Calm architectural lines in the evening corporate corridor.",
    src: "/images/culture-workspace.jpg",
    alt: "Minimalist dark corporate atrium with warm architectural accent lighting",
    aspect: "portrait",
  },
  {
    id: "gal-events-01",
    title: "Events — Authentic Photo Slot",
    category: "Events",
    caption:
      "Placeholder frame ready for verified Unisky corporate event photography.",
    src: "",
    alt: "Placeholder frame for Unisky corporate event photography",
    aspect: "square",
  },
  {
    id: "gal-team-01",
    title: "Team Activities — Authentic Photo Slot",
    category: "Team Activities",
    caption:
      "Placeholder frame ready for verified team workshop and activity photos.",
    src: "",
    alt: "Placeholder frame for Unisky team activity photography",
    aspect: "landscape",
  },
  {
    id: "gal-celebrations-01",
    title: "Celebrations — Authentic Photo Slot",
    category: "Celebrations",
    caption:
      "Placeholder frame ready for verified Unisky milestone and celebration photos.",
    src: "",
    alt: "Placeholder frame for Unisky celebration photography",
    aspect: "portrait",
  },
];
