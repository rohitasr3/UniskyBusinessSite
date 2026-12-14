import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { LEGAL_PAGES } from "@/data/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions — UNISKY",
  description: "Terms and Conditions for the Unisky corporate website.",
};

export default function TermsAndConditionsPage() {
  return <LegalPageView content={LEGAL_PAGES["terms-and-conditions"]} />;
}
