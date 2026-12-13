import type { Metadata } from "next";
import { termsAndConditions } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/legal-page";

export const metadata: Metadata = buildMetadata({
  title: termsAndConditions.title,
  description: termsAndConditions.summary,
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return <LegalPage doc={termsAndConditions} path="/terms-and-conditions" />;
}
