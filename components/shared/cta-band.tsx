import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaBand({
  title = "अपनी परीक्षा चुनें, आज से तैयारी शुरू करें",
  description = "सही कोर्स चुनने में दुविधा है? कोर्स देखें या हमारी टीम से मार्गदर्शन लें — निर्णय आपका, साथ हमारा।",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="pb-10 md:pb-12">
      <div className="container-page">
        <div className="relative isolate overflow-hidden rounded-panel bg-navy-900 px-6 py-10 sm:px-12 sm:py-11">
          <svg
            aria-hidden="true"
            className="absolute -top-10 -right-10 -z-10 h-[360px] w-auto text-white/[0.06]"
            viewBox="0 0 200 200"
            fill="none"
          >
            {[96, 78, 60, 42].map((r) => (
              <path key={r} d={`M${100 - r} 200V100a${r} ${r} 0 0 1 ${r * 2} 0V200`} stroke="currentColor" strokeWidth="1.2" />
            ))}
          </svg>
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -left-16 -z-10 size-64 rounded-full bg-saffron-500/15 blur-3xl"
          />
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-[1.7rem] leading-[1.4] font-bold text-white sm:text-[2.1rem]">{title}</h2>
              <p className="mt-3 text-base leading-[1.8] text-white/70 sm:text-[1.0625rem]">{description}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg">
                <Link href="/courses">
                  कोर्स एक्सप्लोर करें
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline-light" size="lg">
                <Link href="/contact">
                  <MessageCircle aria-hidden="true" />
                  मार्गदर्शन लें
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
