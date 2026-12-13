import type { Metadata } from "next";
import { Suspense } from "react";
import { BarChart3, FileCheck2, Trophy } from "lucide-react";
import { testSeries } from "@/data/test-series";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { TestSeriesExplorer } from "@/components/test-series/test-series-explorer";

export const metadata: Metadata = buildMetadata({
  title: "टेस्ट सीरीज़ — प्रीलिम्स, मेन्स, विषयवार व PYQ",
  description:
    "UPPCS, RO/ARO, UPSSSC PET, Super TET और TGT/PGT के लिए परीक्षा-पैटर्न आधारित टेस्ट सीरीज़ — विस्तृत व्याख्या, रैंक और प्रदर्शन विश्लेषण के साथ।",
  path: "/test-series",
});

const benefits = [
  { icon: FileCheck2, title: "विस्तृत व्याख्या", detail: "हर प्रश्न के सही उत्तर के साथ अवधारणा का स्पष्टीकरण।" },
  { icon: BarChart3, title: "प्रदर्शन विश्लेषण", detail: "विषयवार ताकत-कमज़ोरी और समय-प्रबंधन की रिपोर्ट।" },
  { icon: Trophy, title: "ऑल-UP रैंक", detail: "प्रतिस्पर्धा में अपनी वास्तविक स्थिति जानें।" },
];

export default function TestSeriesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "टेस्ट सीरीज़" }]}
        eyebrow="टेस्ट सीरीज़"
        title="परीक्षा जैसे माहौल में अभ्यास, परीक्षा से पहले"
        description="प्रारंभिक व मुख्य परीक्षा, विषयवार और पिछले वर्षों के प्रश्नों पर आधारित टेस्ट — हिंदी माध्यम में, नवीनतम पैटर्न के अनुरूप।"
      >
        <ul className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
          {benefits.map(({ icon: BIcon, title, detail }) => (
            <li key={title} className="flex gap-3.5 bg-surface p-4">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-saffron-50 text-saffron-700">
                <BIcon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-semibold text-navy-900">{title}</span>
                <span className="mt-0.5 block text-sm text-muted">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="container-page py-12 md:py-16" aria-label="टेस्ट सीरीज़ सूची">
        <Suspense fallback={<TestSeriesExplorer series={testSeries} />}>
          <TestSeriesExplorer series={testSeries} syncUrl />
        </Suspense>
        <p className="mt-8 text-xs text-faint">
          नोट: टेस्ट की संख्या, तिथियाँ और शुल्क नमूना हैं। प्रश्नों की संख्या व समय आधिकारिक अधिसूचना के
          अनुसार अद्यतन किए जाएँगे।
        </p>
      </section>

      <CtaBand
        title="सही टेस्ट सीरीज़ चुनने में मदद चाहिए?"
        description="अपनी परीक्षा और तैयारी का चरण बताइए — हम आपको उपयुक्त टेस्ट सीरीज़ सुझाएँगे।"
      />
    </>
  );
}
