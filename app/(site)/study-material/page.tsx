import type { Metadata } from "next";
import { Suspense } from "react";
import { studyResources } from "@/data/study-material";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/shared/page-hero";
import { CtaBand } from "@/components/shared/cta-band";
import { DemoNote } from "@/components/shared/misc";
import { ResourceExplorer } from "@/components/study-material/resource-explorer";

export const metadata: Metadata = buildMetadata({
  title: "अध्ययन सामग्री — NCERT नोट्स, PYQ, सिलेबस, माइंड मैप्स",
  description:
    "UPPCS, RO/ARO, PET, Super TET और अन्य परीक्षाओं के लिए हिंदी माध्यम अध्ययन सामग्री — NCERT सार, पिछले वर्षों के प्रश्न, सिलेबस, टॉपिक-वाइज़ नोट्स, माइंड मैप्स और मासिक PDF।",
  path: "/study-material",
});

export default function StudyMaterialPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "अध्ययन सामग्री" }]}
        eyebrow="संसाधन पुस्तकालय"
        title="व्यवस्थित अध्ययन सामग्री, एक ही जगह"
        description="NCERT सार से लेकर पिछले वर्षों के प्रश्न, सिलेबस, संक्षिप्त नोट्स और माइंड मैप्स तक — परीक्षा के अनुसार छाँटें और अपनी ज़रूरत की सामग्री खोजें।"
      />
      <section className="container-page py-12 md:py-16" aria-label="अध्ययन सामग्री सूची">
        <DemoNote className="mb-8">
          यह सामग्री सूची नमूना है — PDF फ़ाइलें अभी अपलोड नहीं हुई हैं, इसलिए डाउनलोड बटन निष्क्रिय हैं। नई
          सामग्री की सूचना के लिए हमारे Telegram चैनल से जुड़ें।
        </DemoNote>
        <Suspense fallback={<ResourceExplorer resources={studyResources} />}>
          <ResourceExplorer resources={studyResources} syncUrl />
        </Suspense>
      </section>
      <CtaBand
        title="नोट्स के साथ मार्गदर्शन भी चाहिए?"
        description="संरचित कोर्स में कक्षाएँ, नोट्स और टेस्ट — तीनों एक साथ मिलते हैं।"
      />
    </>
  );
}
