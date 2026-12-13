import Link from "next/link";
import { ArrowRight, Headphones } from "lucide-react";
import { faqs } from "@/data/faqs";
import { FaqList } from "@/components/shared/faq-list";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

export function FaqSection() {
  return (
    <section id="faq" className="section scroll-mt-20">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="अक्सर पूछे जाने वाले प्रश्न"
            title="आपके प्रश्न, हमारे उत्तर"
            description="नामांकन, कक्षाओं, टेस्ट सीरीज़ और अध्ययन सामग्री से जुड़े सामान्य प्रश्न।"
          />
          <div className="mt-8 rounded-card border border-line bg-surface p-6">
            <span className="grid size-11 place-items-center rounded-full bg-saffron-50 text-saffron-700">
              <Headphones className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-4 text-lg font-bold text-navy-900">आपका प्रश्न यहाँ नहीं है?</p>
            <p className="mt-1.5 text-sm leading-[1.8] text-muted">
              संपर्क फ़ॉर्म में अपना प्रश्न लिखें या Telegram चैनल से जुड़ें — हमारी टीम आपकी सहायता करेगी।
            </p>
            <Button asChild className="mt-5" variant="primary">
              <Link href="/contact">
                हमसे संपर्क करें
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
        <FaqList faqs={faqs} withSchema />
      </div>
    </section>
  );
}
