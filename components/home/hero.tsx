import Link from "next/link";
import { ArrowRight, BookOpenText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroVisual } from "./hero-visual";

const quickExams = [
  { label: "UPPCS", href: "/courses?exam=uppcs" },
  { label: "RO/ARO", href: "/courses?exam=ro-aro" },
  { label: "UPSSSC PET", href: "/courses?exam=upsssc-pet" },
  { label: "Super TET", href: "/courses?exam=super-tet" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-ruled absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_70%_at_30%_40%,black,transparent)]"
      />
      <div className="container-page grid items-center gap-12 pt-10 pb-24 sm:pt-14 lg:grid-cols-[1.08fr_1fr] lg:gap-10 lg:pt-16 lg:pb-32">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-saffron-200 bg-saffron-50 py-1.5 pr-3.5 pl-2 text-sm font-semibold text-saffron-800">
            <span className="grid size-6 place-items-center rounded-full bg-saffron-500 text-navy-950">
              <Sparkles className="size-3.5" aria-hidden="true" />
            </span>
            आपकी सफलता, हमारा संकल्प
          </p>

          <h1 className="mt-6 font-display text-[2.2rem] leading-[1.32] font-bold tracking-[-0.015em] text-navy-900 sm:text-[2.9rem] lg:text-[3.25rem]">
            सही मार्गदर्शन, सशक्त तैयारी और{" "}
            <span className="relative inline-block whitespace-nowrap">
              सफलता की नई दिशा
              <svg
                aria-hidden="true"
                className="absolute -bottom-1.5 left-0 h-3 w-full text-saffron-500"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M2 9.5C60 3.5 170 1.5 298 6"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-[1.0625rem] leading-[1.85] text-muted sm:text-lg">
            Manthan IQ उत्तर प्रदेश की प्रतियोगी परीक्षाओं के लिए हिंदी माध्यम में संरचित कोर्स, टेस्ट
            सीरीज़ और रोज़ाना करंट अफ़ेयर्स उपलब्ध कराता है — ताकि गाँव से शहर तक हर विद्यार्थी को
            अनुभवी शिक्षकों का भरोसेमंद मार्गदर्शन मिले।
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/courses">
                कोर्स एक्सप्लोर करें
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/study-material">
                <BookOpenText aria-hidden="true" />
                फ़्री संसाधन देखें
              </Link>
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2.5 text-sm">
            <span className="font-semibold text-muted">लोकप्रिय परीक्षाएँ:</span>
            {quickExams.map((exam) => (
              <Link
                key={exam.href}
                href={exam.href}
                className="rounded-full border border-line-strong bg-surface px-3 py-1 font-semibold text-navy-800 transition-colors hover:border-navy-900 hover:text-navy-900"
              >
                {exam.label}
              </Link>
            ))}
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
