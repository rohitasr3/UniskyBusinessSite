import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { LEGAL_PAGES } from "@/data/legal";

export const metadata: Metadata = {
  title: "Disclaimer — UNISKY",
  description: "Corporate Disclaimer for Unisky.",
};

export default function DisclaimerPage() {
  return <LegalPageView content={LEGAL_PAGES["disclaimer"]} />;
}
