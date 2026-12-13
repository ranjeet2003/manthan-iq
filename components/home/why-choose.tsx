import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { reasons } from "@/data/home";
import { siteConfig } from "@/data/site";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function WhyChoose() {
  return (
    <section className="section">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            eyebrow="Manthan IQ ही क्यों?"
            title="तैयारी जो दिशा भी दे और भरोसा भी"
            description="हमारा ध्यान दिखावे पर नहीं, बल्कि उस व्यवस्थित पढ़ाई पर है जो एक हिंदी माध्यम अभ्यर्थी को परीक्षा हॉल तक आत्मविश्वास के साथ पहुँचाती है।"
          />
          <figure className="mt-8 rounded-card border-l-4 border-saffron-500 bg-surface p-6 shadow-soft">
            <Quote className="size-6 text-saffron-500" aria-hidden="true" />
            <blockquote className="mt-3 font-display text-lg leading-[1.7] font-semibold text-navy-900">
              {siteConfig.mission}
            </blockquote>
            <figcaption className="mt-3 text-sm font-semibold text-muted">— Manthan IQ का उद्देश्य</figcaption>
          </figure>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-1.5 font-semibold text-navy-900 underline-offset-4 hover:underline"
          >
            हमारे बारे में जानें
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-panel border border-line bg-line sm:grid-cols-2">
          {reasons.map((reason, i) => (
            <Reveal as="li" key={reason.title} delay={(i % 2) * 0.06} className="bg-surface p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full border border-navy-100 bg-navy-50 text-navy-800">
                  <Icon name={reason.icon} className="size-5" />
                </span>
                <span className="font-display text-sm font-bold text-saffron-600">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-navy-900">{reason.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.8] text-muted">{reason.detail}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
