import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { LEGAL_PAGES } from "@/data/legal";

export const metadata: Metadata = {
  title: "Contact Information — UNISKY",
  description: "Official corporate contact information for Unisky.",
};

export default function ContactInformationPage() {
  return <LegalPageView content={LEGAL_PAGES["contact-information"]} />;
}
