import type { Metadata } from "next";
import { refundPolicy } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/shared/legal-page";

export const metadata: Metadata = buildMetadata({
  title: refundPolicy.title,
  description: refundPolicy.summary,
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return <LegalPage doc={refundPolicy} path="/refund-policy" />;
}
