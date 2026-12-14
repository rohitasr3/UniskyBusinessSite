import type { Metadata } from "next";
import { LegalPageView } from "@/components/legal/LegalPageView";
import { LEGAL_PAGES } from "@/data/legal";

export const metadata: Metadata = {
  title: "Shipping Policy — UNISKY",
  description: "Shipping Policy for Unisky.",
};

export default function ShippingPolicyPage() {
  return <LegalPageView content={LEGAL_PAGES["shipping-policy"]} />;
}
