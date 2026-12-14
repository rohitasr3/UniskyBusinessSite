import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { LEGAL_PAGES } from "@/data/legal";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy — UNISKY",
  description: "Refund and Cancellation Policy for Unisky.",
};

export default function RefundCancellationPolicyPage() {
  return <LegalPageView content={LEGAL_PAGES["refund-cancellation-policy"]} />;
}
