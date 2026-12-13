import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { absoluteUrl, buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/shared/json-ld";
import { CtaBand } from "@/components/shared/cta-band";
import { Hero } from "@/components/home/hero";
import { Highlights } from "@/components/home/highlights";
import { ExamCategories } from "@/components/home/exam-categories";
import { FeaturedCourses } from "@/components/home/featured-courses";
import { WhyChoose } from "@/components/home/why-choose";
import { CurrentAffairsSection } from "@/components/home/current-affairs-section";
import { TestSeriesSection } from "@/components/home/test-series-section";
import { FreeResources } from "@/components/home/free-resources";
import { LearningProcess } from "@/components/home/learning-process";
import { Testimonials } from "@/components/home/testimonials";
import { VideoLearning } from "@/components/home/video-learning";
import { FaqSection } from "@/components/home/faq-section";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "UPPCS, RO/ARO, PET, TGT/PGT की हिंदी माध्यम तैयारी",
    description: siteConfig.description,
    path: "/",
  }),
  // Home uses the full brand title without the template suffix.
  title: { absolute: "Manthan IQ — UPPCS, RO/ARO, PET, TGT/PGT और Super TET की हिंदी माध्यम तैयारी" },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            name: siteConfig.name,
            alternateName: siteConfig.nameHi,
            url: absoluteUrl("/"),
            logo: absoluteUrl("/logo.svg"),
            description: siteConfig.description,
            sameAs: [siteConfig.social.youtube, siteConfig.social.telegram, siteConfig.social.facebook],
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: siteConfig.name,
            url: absoluteUrl("/"),
            inLanguage: "hi-IN",
            potentialAction: {
              "@type": "SearchAction",
              target: `${absoluteUrl("/courses")}?q={search_term_string}`,
              "query-input": "required name=search_term_string",
            },
          },
        ]}
      />
      <Hero />
      <Highlights />
      <ExamCategories />
      <FeaturedCourses />
      <WhyChoose />
      <VideoLearning />
      <CurrentAffairsSection />
      <TestSeriesSection />
      <FreeResources />
      <LearningProcess />
      <Testimonials />
      <FaqSection />
      <CtaBand />
    </>
  );
}
