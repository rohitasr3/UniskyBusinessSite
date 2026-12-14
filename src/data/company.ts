/**
 * Single source of truth for Unisky corporate navigation, brand identity,
 * editorial copy, app configuration, and contact details.
 *
 * Guidelines enforced:
 * - No descriptions of wellness, health benefits, supplements, or products.
 * - No fabricated statistics, awards, registrations, or unverified company facts.
 * - Configurable links/contact fields marked clearly for easy replacement.
 */

export interface NavItem {
  label: string;
  href: string;
}

export const HEADER_NAV: NavItem[] = [
  { label: "Home", href: "/#hero" },
  { label: "About Us", href: "/#about" },
  { label: "Why Unisky", href: "/#why-unisky" },
  { label: "Videos", href: "/#videos" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Contact", href: "/#contact" },
];

export const BRAND_IDENTITY = {
  name: "UNISKY",
  tagline: "Live Young Live Healthy",
  /** Exact unmodified supplied logo asset */
  logoSrc: "/brand/unisky-logo-original.png",
  /** Eagle-only silhouette extracted from supplied logo for WebGL fallback */
  eagleFallbackSrc: "/brand/unisky-eagle-light.png",
  /** Official Unisky YouTube Channel URL (editable anytime in /admin) */
  defaultYoutubeChannelUrl: "https://www.youtube.com/@uniskybusiness.official",
} as const;

export const HERO_CONTENT = {
  eyebrow: "UNISKY CORPORATE",
  headlineLines: ["Live Young.", "Live Healthy.", "Lead With Purpose."],
  subtitle:
    "A vision built around growth, opportunities, collaboration and a better future.",
  primaryCta: {
    label: "Explore Our Vision",
    href: "#about",
  },
  secondaryCta: {
    label: "Why Unisky",
    href: "#why-unisky",
  },
} as const;

export interface AboutBlock {
  key: string;
  index: string;
  title: string;
  headline: string;
  body: string;
  highlight: string;
}

export const ABOUT_CONTENT = {
  eyebrow: "02 — ABOUT UNISKY",
  headlineLines: ["A Vision Built", "for the Future."],
  intro:
    "Unisky is a people-centered corporate organization structured around principled leadership, continuous learning, and collaborative opportunity.",
  blocks: [
    {
      key: "company",
      index: "01",
      title: "About the Company",
      headline: "An organization anchored in clarity and discipline.",
      body: "Unisky operates with a clear corporate philosophy: sustainable organizations are built through strong values, transparent communication, and consistent execution. Every part of our structure is designed to support long-term institutional trust and purposeful collaboration.",
      highlight: "Corporate Philosophy & Governance",
    },
    {
      key: "story",
      index: "02",
      title: "Our Story",
      headline: "Shaped by ambition, unity, and shared direction.",
      body: "Unisky was founded on the conviction that capable people thrive when given clear systems, supportive mentorship, and an ethical framework. From our earliest gatherings to our growing corporate community, our story centers on steady progress and mutual respect.",
      highlight: "Purposeful Origins",
    },
    {
      key: "vision",
      index: "03",
      title: "Our Vision",
      headline: "Elevated perspective for enduring impact.",
      body: "To build a respected corporate ecosystem recognized for integrity, forward-thinking leadership, and meaningful opportunities that empower individuals to grow alongside a unified community.",
      highlight: "Long-Term Horizon",
    },
    {
      key: "mission",
      index: "04",
      title: "Our Mission",
      headline: "Turning shared principles into everyday practice.",
      body: "To foster an environment defined by continuous development, collaborative culture, and disciplined standards—equipping our community with the mindset and clarity needed to lead with purpose.",
      highlight: "Daily Execution",
    },
  ] satisfies AboutBlock[],
  image: {
    src: "/images/about-architecture.jpg",
    alt: "Minimalist corporate architectural interior in natural daylight",
    caption: "Focused spaces built for deliberate strategy and dialogue.",
  },
} as const;

export interface WhyUniskyBlock {
  index: string;
  title: string;
  tagline: string;
  description: string;
  principle: string;
}

export const WHY_UNISKY_CONTENT = {
  eyebrow: "03 — WHY UNISKY",
  headlineLines: ["Why Unisky?"],
  subtitle:
    "Four foundational pillars that define how our community learns, collaborates, and moves forward together.",
  blocks: [
    {
      index: "01",
      title: "Growth Mindset",
      tagline: "Continuous forward momentum.",
      description:
        "We encourage intellectual curiosity, adaptability, and personal accountability—creating a culture where challenges are approached as opportunities to refine capability and perspective.",
      principle: "Clarity & Resilience",
    },
    {
      index: "02",
      title: "Learning & Development",
      tagline: "Structured capability building.",
      description:
        "Through regular workshops, mentorship dialogue, and organized training sessions, members develop practical leadership, communication, and organizational skills.",
      principle: "Guided Mentorship",
    },
    {
      index: "03",
      title: "Community & Collaboration",
      tagline: "Strength through shared purpose.",
      description:
        "Progress is never isolated. Unisky connects motivated individuals around common values, fostering constructive teamwork, open exchange, and mutual encouragement.",
      principle: "Collective Unity",
    },
    {
      index: "04",
      title: "Entrepreneurial Opportunities",
      tagline: "Initiative backed by structure.",
      description:
        "We support proactive, enterprising thinking within an ethical and transparent corporate framework—empowering driven individuals to build meaningful momentum.",
      principle: "Principled Enterprise",
    },
  ] satisfies WhyUniskyBlock[],
} as const;

export const APP_SECTION_CONTENT = {
  eyebrow: "06 — MOBILE EXPERIENCE",
  headlineLines: ["Your Unisky Experience.", "Just a Tap Away."],
  supportingText:
    "Stay connected and access your Unisky experience through our mobile application.",
  highlights: [
    "Daily corporate updates & announcements",
    "Organized training & learning resources",
    "Direct access to community moments",
  ],
  /**
   * Configurable application download URLs.
   * Leave empty (`""`) until official store links are ready; never invent URLs.
   * Set `iosAvailable: true` and provide `iosUrl` when the iOS app is released.
   */
  downloads: {
    androidAvailable: true,
    androidUrl: "",
    iosAvailable: false,
    iosUrl: "",
  },
} as const;

export const CONTACT_CONTENT = {
  eyebrow: "07 — CONTACT",
  headlineLines: ["Let's Start a", "Conversation."],
  subtitle:
    "Reach out to the Unisky corporate desk for official inquiries, communications, or community information.",
  /** Configurable contact details — replace placeholders with verified records */
  details: {
    email: "contact@unisky-demo.example",
    phone: "+91 (000) 000-0000",
    address: "Unisky Corporate Office, Business District (Demo Address)",
    hours: "Monday – Friday, 09:30 – 18:00",
  },
  socialLinks: [
    { label: "LinkedIn", href: "" },
    { label: "YouTube", href: "" },
    { label: "Instagram", href: "" },
  ],
} as const;

export const LEGAL_NAV: NavItem[] = [
  { label: "Legal Documents ", href: "/legals" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Refund & Cancellation Policy", href: "/refund-cancellation-policy" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Contact Information", href: "/contact-information" },
];

