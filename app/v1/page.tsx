import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { V1CurrentAffairs } from "@/components/v1/current-affairs";
import { V1Hero } from "@/components/v1/hero";
import { V1Library } from "@/components/v1/library";
import {
  V1Closing,
  V1Courses,
  V1Exams,
  V1Faq,
  V1Steps,
  V1Testimonials,
  V1Tests,
  V1Videos,
  V1Why,
} from "@/components/v1/sections";

// Alternative homepage design: kept out of search results so it doesn't
// compete with "/".
export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — UPPCS, RO/ARO, PET, TGT/PGT की हिंदी माध्यम तैयारी` },
  description: siteConfig.description,
  robots: { index: false, follow: true },
};

export default function V1Page() {
  return (
    <>
      <V1Hero />
      <V1Exams />
      <V1Courses />
      <V1Why />
      <V1CurrentAffairs />
      <V1Library />
      <V1Tests />
      <V1Steps />
      <V1Testimonials />
      <V1Videos />
      <V1Faq />
      <V1Closing />
    </>
  );
}
