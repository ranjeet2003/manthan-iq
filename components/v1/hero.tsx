import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";
import { announcements, platformHighlights } from "@/data/site";
import { ChurnScene, WaveEdge } from "./art";
import { btn } from "./ui";

const popularExams = [
  { label: "UPPCS", href: "/courses?exam=uppcs" },
  { label: "RO/ARO", href: "/courses?exam=ro-aro" },
  { label: "UPSSSC PET", href: "/courses?exam=upsssc-pet" },
  { label: "Super TET", href: "/courses?exam=super-tet" },
];

export function V1Hero() {
  const news = announcements[0];
  return (
    <>
      {/* Pulled up so the sky runs behind the floating header */}
      <section className="relative isolate -mt-[72px] overflow-hidden bg-linear-to-b from-peach-50 to-peach-200">
        <div className="absolute inset-0 -z-10">
          <ChurnScene />
        </div>
        <div className="container-page pt-24 pb-[398px] sm:pt-28 sm:pb-[500px] lg:flex lg:min-h-[min(100svh,1000px)] lg:items-center lg:pt-28 lg:pb-[260px]">
          <div className="lg:w-[46%]">
            <Link
              href={news.href}
              className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-[0.9375rem] leading-[1.35] font-semibold text-sea-900 transition-colors hover:bg-sea-50"
            >
              <span className="optical shrink-0 rounded-full bg-sea-700 px-3 leading-[1.6] text-white">{news.label}</span>
              <span className="pt-0.5">{news.text}</span>
            </Link>
            <h1 className="mt-5 text-[2.5rem] leading-[1.14] font-extrabold text-balance text-sea-900 sm:text-[3.75rem] lg:text-[clamp(3rem,4.5vw,5.25rem)]">
              सही मार्गदर्शन, सशक्त तैयारी और सफलता की नई दिशा
            </h1>
            <p className="mt-4 max-w-[36em] text-base leading-[1.6] text-sea-950/80 sm:mt-5 sm:text-xl">
              Manthan IQ उत्तर प्रदेश की प्रतियोगी परीक्षाओं के लिए हिंदी माध्यम में संरचित कोर्स, टेस्ट सीरीज़ और
              रोज़ाना करंट अफ़ेयर्स उपलब्ध कराता है — ताकि गाँव से शहर तक हर विद्यार्थी को अनुभवी शिक्षकों का
              भरोसेमंद मार्गदर्शन मिले।
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5 max-sm:[&>a]:px-4 max-sm:[&>a]:text-[0.9375rem] sm:mt-7 sm:gap-3">
              <Link href="/courses" className={btn.coral}>
                कोर्स एक्सप्लोर करें
                <ArrowRight aria-hidden="true" />
              </Link>
              <Link href="/study-material" className={btn.light}>
                <BookOpenText aria-hidden="true" />
                फ़्री संसाधन देखें
              </Link>
            </div>
            <p className="mt-6 hidden flex-wrap items-center gap-x-4 gap-y-1 text-base text-sea-900 sm:flex">
              लोकप्रिय परीक्षाएँ:
              {popularExams.map((e) => (
                <Link
                  key={e.href}
                  href={e.href}
                  className="inline-flex min-h-11 items-center font-bold underline decoration-coral-400 decoration-2 underline-offset-[6px] hover:decoration-sea-900"
                >
                  {e.label}
                </Link>
              ))}
            </p>
          </div>
        </div>
      </section>

      {/* The deepest wave of the hero runs on into this band */}
      <section aria-label="प्लेटफ़ॉर्म की विशेषताएँ" className="relative -mt-0.5 bg-sea-900 text-white">
        <ul className="container-page grid grid-cols-2 gap-x-6 gap-y-9 pt-8 pb-10 lg:grid-cols-4 lg:pt-6">
          {platformHighlights.map((h) => (
            <li key={h.label}>
              <p className="text-[1.75rem] leading-[1.15] font-extrabold sm:text-[2.5rem]">{h.value}</p>
              <p className="mt-2 text-lg leading-[1.35] font-bold text-sea-200">{h.label}</p>
              <p className="mt-1 text-[0.9375rem] leading-[1.5] text-sea-100">{h.detail}</p>
            </li>
          ))}
        </ul>
        <WaveEdge className="text-white" />
      </section>
    </>
  );
}
