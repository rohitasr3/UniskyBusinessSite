/**
 * Legal & Compliance page templates.
 *
 * IMPORTANT:
 * - No invented legal registrations, CIN/GST numbers, or unverified claims.
 * - Replace clearly marked placeholders with verified company legal records
 *   prior to public launch.
 */

export interface LegalSectionBlock {
  heading: string;
  paragraphs: string[];
}

export interface LegalPageContent {
  slug: string;
  eyebrow: string;
  title: string;
  lastUpdated: string;
  notice: string;
  sections: LegalSectionBlock[];
}

export const LEGAL_PAGES: Record<string, LegalPageContent> = {
  "privacy-policy": {
    slug: "privacy-policy",
    eyebrow: "LEGAL & COMPLIANCE — 01",
    title: "Privacy Policy",
    lastUpdated: "Template Placeholder — Insert Effective Date",
    notice:
      "This page provides a transparent structural template. Insert your verified legal entity name, registered office address, and applicable privacy jurisdiction details before publication.",
    sections: [
      {
        heading: "1. Information We Collect",
        paragraphs: [
          "When you submit an inquiry through our Contact section, we collect only the details you voluntarily provide (such as your name, email address, and inquiry message).",
          "[Insert verified details regarding technical logs, analytics, or cookie usage if enabled on your production deployment.]",
        ],
      },
      {
        heading: "2. How Information Is Used",
        paragraphs: [
          "Submitted contact details are used solely to respond to corporate, media, or general inquiries directed to Unisky.",
          "Unisky does not sell personal inquiry data to third parties.",
        ],
      },
      {
        heading: "3. Data Retention & Inquiries",
        paragraphs: [
          "[Insert your organization's verified data retention schedule, grievance officer contact, and deletion request procedure.]",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    eyebrow: "LEGAL & COMPLIANCE — 02",
    title: "Terms & Conditions",
    lastUpdated: "Template Placeholder — Insert Effective Date",
    notice:
      "Structural template only. Insert verified corporate entity name, governing law, and jurisdiction prior to launch.",
    sections: [
      {
        heading: "1. Purpose of This Website",
        paragraphs: [
          "This website serves strictly as the official corporate informational portal for Unisky. It does not operate as an e-commerce storefront or transactional marketplace.",
        ],
      },
      {
        heading: "2. Intellectual Property",
        paragraphs: [
          "The UNISKY name, eagle logo, visual assets, and editorial content displayed on this site remain the property of Unisky and may not be reproduced or modified without prior written permission.",
        ],
      },
      {
        heading: "3. Governing Law",
        paragraphs: [
          "[Insert verified governing law, legal entity registration details, and court jurisdiction here.]",
        ],
      },
    ],
  },
  disclaimer: {
    slug: "disclaimer",
    eyebrow: "LEGAL & COMPLIANCE — 03",
    title: "Disclaimer",
    lastUpdated: "Template Placeholder — Insert Effective Date",
    notice:
      "Structural template only. Review with qualified legal counsel and update with verified entity details.",
    sections: [
      {
        heading: "1. Informational Scope",
        paragraphs: [
          "All materials published on this corporate website are provided for general informational purposes regarding Unisky’s organizational identity, values, culture, and community updates.",
        ],
      },
      {
        heading: "2. No Financial or Commercial Promises",
        paragraphs: [
          "Nothing on this website constitutes financial advice, an earnings representation, or a commercial offer. Visitors should rely solely on official written communications from verified Unisky representatives.",
        ],
      },
      {
        heading: "3. External Links & Embedded Media",
        paragraphs: [
          "Video embeds or external references (such as YouTube players) are provided for convenience and remain governed by the respective platform’s terms and availability.",
        ],
      },
    ],
  },
  "refund-cancellation-policy": {
    slug: "refund-cancellation-policy",
    eyebrow: "LEGAL & COMPLIANCE — 04",
    title: "Refund & Cancellation Policy",
    lastUpdated: "Template Placeholder — Insert Effective Date",
    notice:
      "Structural template only. Update with verified organizational policy terms where applicable.",
    sections: [
      {
        heading: "1. Non-Transactional Website Scope",
        paragraphs: [
          "This corporate website does not process online product purchases, subscriptions, or payments.",
        ],
      },
      {
        heading: "2. Applicable Organizational Policy",
        paragraphs: [
          "[If Unisky conducts offline or separate administrative registrations, events, or engagements subject to refund or cancellation rules, insert the verified official policy terms, timelines, and support channel here.]",
        ],
      },
    ],
  },
  "shipping-policy": {
    slug: "shipping-policy",
    eyebrow: "LEGAL & COMPLIANCE — 05",
    title: "Shipping Policy",
    lastUpdated: "Template Placeholder — Insert Effective Date",
    notice:
      "Structural template only. Applicable only if physical corporate materials or dispatches are handled separately.",
    sections: [
      {
        heading: "1. Applicability",
        paragraphs: [
          "This website is strictly informational and does not offer e-commerce ordering or online checkout.",
        ],
      },
      {
        heading: "2. Verified Dispatch Terms (If Applicable)",
        paragraphs: [
          "[Insert verified dispatch timelines, logistics regions, and tracking procedures here if Unisky provides physical shipments through separate authorized channels; otherwise state Not Applicable.]",
        ],
      },
    ],
  },
  "contact-information": {
    slug: "contact-information",
    eyebrow: "LEGAL & COMPLIANCE — 06",
    title: "Contact Information",
    lastUpdated: "Template Placeholder — Insert Verified Details",
    notice:
      "Replace the demo contact placeholders below with Unisky’s verified official corporate contact records.",
    sections: [
      {
        heading: "Official Corporate Desk",
        paragraphs: [
          "Organization: UNISKY (Insert Verified Legal Entity Name)",
          "Official Email: contact@unisky-demo.example",
          "Telephone: +91 (000) 000-0000",
          "Office Address: Unisky Corporate Office, Business District (Demo Address)",
          "Operating Hours: Monday – Friday, 09:30 – 18:00",
        ],
      },
    ],
  },
};
