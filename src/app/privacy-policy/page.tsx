import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { LEGAL_PAGES } from "@/data/legal";

export const metadata: Metadata = {
  title: "Privacy Policy — UNISKY",
  description: "Privacy Policy for the Unisky corporate website.",
};

export default function PrivacyPolicyPage() {
  return <LegalPageView content={LEGAL_PAGES["privacy-policy"]} />;
}
