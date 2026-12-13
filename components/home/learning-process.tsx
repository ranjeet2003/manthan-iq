import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { steps } from "@/data/home";
import { toDevanagariDigits } from "@/lib/utils";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

export function LearningProcess() {
  return (
    <section className="section border-y border-line bg-surface">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="सीखने की प्रक्रिया"
          title="तीन सरल कदम, एक स्पष्ट लक्ष्य"
          description="पहली कक्षा से परीक्षा हॉल तक — Manthan IQ के साथ आपकी तैयारी का सफ़र।"
        />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <span
            aria-hidden="true"
            className="absolute top-9 right-[16%] left-[16%] hidden border-t-2 border-dashed border-saffron-200 md:block"
          />
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.1} className="relative flex flex-col items-center text-center">
              <span className="relative grid size-[72px] place-items-center rounded-full border border-saffron-200 bg-saffron-50 font-display text-[2rem] font-bold text-saffron-700">
                {toDevanagariDigits(i + 1)}
                <span className="sr-only">चरण {i + 1}</span>
              </span>
              <h3 className="mt-6 text-xl font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2.5 max-w-xs text-[0.9375rem] leading-[1.8] text-muted">{step.detail}</p>
              <Link
                href={step.link.href}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 underline-offset-4 hover:underline"
              >
                {step.link.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
