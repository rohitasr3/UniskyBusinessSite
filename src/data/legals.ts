/**
 * Configurable Legal Documents data structure for `/legals`.
 *
 * IMPORTANT:
 * - Do NOT invent GSTIN, PAN, CIN/ROC, or Trademark registration numbers.
 * - Drop verified A4 scanned images (JPG/PNG/WebP) into `public/legals/`
 *   and populate `imageSrc` and `referenceNumber` below.
 */

export interface LegalDocumentItem {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  authority: string;
  description: string;
  /** Path under `public/legals/` (e.g. "/legals/gst-certificate.jpg"); keep empty until verified scan is added */
  imageSrc: string;
  /** Verified registration/reference string; keep empty until verified document is provided */
  referenceNumber: string;
  issueDate: string;
}

export const LEGAL_DOCUMENTS_PAGE = {
  eyebrow: "LEGAL & COMPLIANCE — DOCUMENTS",
  headlineLines: ["Legal & Statutory", "Documents."],
  subtitle:
    "Official A4 corporate registrations and statutory filings for Unisky. Verified document scans can be configured directly for public inspection.",
  placeholderNote:
    "No fabricated registration numbers or mock certificates are displayed. Add verified A4 scans inside public/legals/ and update src/data/legals.ts.",
} as const;

export const LEGAL_DOCUMENTS: LegalDocumentItem[] = [
  {
    id: "gst",
    index: "01",
    title: "GST Registration Certificate",
    shortLabel: "GST",
    authority: "Goods and Services Tax",
    description:
      "A4 statutory Goods and Services Tax registration record for verified business compliance.",
    imageSrc: "",
    referenceNumber: "Pending Verified GSTIN",
    issueDate: "Awaiting Upload",
  },
  {
    id: "pancard",
    index: "02",
    title: "Company PAN Card",
    shortLabel: "PAN Card",
    authority: "Income Tax Department",
    description:
      "A4 Permanent Account Number document verifying the organization's statutory tax identity.",
    imageSrc: "",
    referenceNumber: "Pending Verified PAN",
    issueDate: "Awaiting Upload",
  },
  {
    id: "roc",
    index: "03",
    title: "ROC Incorporation Certificate",
    shortLabel: "ROC",
    authority: "Registrar of Companies",
    description:
      "A4 Certificate of Incorporation issued upon formal corporate registration with the Registrar of Companies.",
    imageSrc: "",
    referenceNumber: "Pending Verified CIN / ROC",
    issueDate: "Awaiting Upload",
  },
  {
    id: "trademark",
    index: "04",
    title: "Unisky Trademark Certificate",
    shortLabel: "Trade Mark — UNISKY",
    authority: "Trade Marks Registry",
    description:
      "A4 trademark filing and registration record protecting the UNISKY name and emblem.",
    imageSrc: "",
    referenceNumber: "Pending Verified Application / Reg. No.",
    issueDate: "Awaiting Upload",
  },
];
