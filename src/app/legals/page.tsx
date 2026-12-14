import type { Metadata } from "next";
import { LegalDocumentsView } from "@/components/legal/LegalDocumentsView";

export const metadata: Metadata = {
  title: "Legal Documents — UNISKY",
  description:
    "Official A4 statutory and legal documents of Unisky including GST, PAN Card, ROC Incorporation, and Trademark records.",
};

export default function LegalsPage() {
  return <LegalDocumentsView />;
}
