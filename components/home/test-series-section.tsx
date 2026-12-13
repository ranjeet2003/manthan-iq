import Link from "next/link";
import { ArrowRight, ArrowUpRight, Timer } from "lucide-react";
import { testSeries, testSeriesTypes } from "@/data/test-series";
import { Icon } from "@/components/shared/icon";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";

const sampleOptions = ["42वाँ संशोधन", "44वाँ संशोधन", "73वाँ संशोधन", "86वाँ संशोधन"];
// Decorative OMR grid: index of the filled bubble per row
const omrRows = [2, 0, 3, 1, 2, 0, 1, 3];

export function TestSeriesSection() {
  const counts = Object.fromEntries(
    testSeriesTypes.map((t) => [t.id, testSeries.filter((s) => s.type === t.id).length]),
  );

  return (
    <section className="section relative isolate overflow-hidden bg-navy-900 text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <div>
          <SectionHeading
            tone="light"
            eyebrow="टेस्ट सीरीज़"
            title="परीक्षा से पहले, परीक्षा जैसा अभ्यास"
            description="वास्तविक पैटर्न पर आधारित टेस्ट, हर प्रश्न की विस्तृत व्याख्या और विषयवार प्रदर्शन विश्लेषण — ताकि परीक्षा के दिन कुछ भी नया न लगे।"
          />
          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {testSeriesTypes.map((type) => (
              <li key={type.id}>
                <Link
                  href={`/test-series?type=${type.id}`}
                  className="group flex items-center gap-4 py-4 transition-colors hover:bg-white/[0.03]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-[11px] bg-white/8 text-saffron-400 ring-1 ring-white/10">
                    <Icon name={type.icon} className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-semibold text-white">
                      {type.label}
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[0.6875rem] font-bold text-white/70">
                        {counts[type.id]} सीरीज़
                      </span>
                    </span>
                    <span className="mt-0.5 block text-sm text-white/55">{type.description}</span>
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-white/30 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-saffron-400"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="accent" size="lg">
              <Link href="/test-series">
                सभी टेस्ट सीरीज़ देखें
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline-light" size="lg">
              <Link href="/study-material?category=pyq">PYQ संग्रह देखें</Link>
            </Button>
          </div>
        </div>

        {/* Exam-sheet visual */}
        <div aria-hidden="true" className="relative mx-auto w-full max-w-[520px]">
          <div className="absolute -inset-3 rotate-[-3deg] rounded-panel bg-white/6 ring-1 ring-white/10" />
          <div className="relative overflow-hidden rounded-panel bg-[#fbfaf6] text-ink shadow-float">
            <div className="flex items-center justify-between border-b border-line bg-surface px-5 py-3.5">
              <div>
                <p className="text-sm font-bold text-navy-900">प्रीलिम्स मॉक टेस्ट 05</p>
                <p className="text-xs text-muted">सामान्य अध्ययन · प्रश्नपत्र-I</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1.5 text-xs font-bold text-white tabular">
                <Timer className="size-3.5 text-saffron-400" />
                01:24:16
              </span>
            </div>
            <div className="grid gap-5 p-5 sm:grid-cols-[1fr_auto]">
              <div>
                <p className="text-xs font-bold text-saffron-700">प्रश्न 27 / 150</p>
                <p className="mt-2 font-hindi text-[0.975rem] leading-[1.7] font-semibold text-navy-900">
                  पंचायती राज संस्थाओं को संवैधानिक दर्जा किस संविधान संशोधन द्वारा प्रदान किया गया?
                </p>
                <ul className="mt-3 grid gap-2">
                  {sampleOptions.map((opt, i) => (
                    <li
                      key={opt}
                      className={
                        i === 2
                          ? "flex items-center gap-2.5 rounded-btn border border-navy-900 bg-navy-50 px-3 py-2 text-sm font-semibold text-navy-900"
                          : "flex items-center gap-2.5 rounded-btn border border-line bg-surface px-3 py-2 text-sm text-ink"
                      }
                    >
                      <span
                        className={
                          i === 2
                            ? "size-4 rounded-full border-[5px] border-navy-900 bg-white"
                            : "size-4 rounded-full border-2 border-line-strong"
                        }
                      />
                      {opt}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="hidden rounded-btn border border-line bg-surface p-3 sm:block">
                <p className="mb-2 text-center text-[0.625rem] font-bold tracking-wider text-muted uppercase">OMR</p>
                <div className="grid gap-1.5">
                  {omrRows.map((filled, row) => (
                    <div key={row} className="flex items-center gap-1.5">
                      <span className="w-4 text-right text-[0.625rem] text-faint tabular">{row + 21}</span>
                      {[0, 1, 2, 3].map((c) => (
                        <span
                          key={c}
                          className={
                            c === filled
                              ? "size-3 rounded-full bg-navy-900"
                              : "size-3 rounded-full border border-line-strong"
                          }
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 divide-x divide-line border-t border-line bg-surface text-center">
              {["विस्तृत व्याख्या", "ऑल-UP रैंक", "विषयवार रिपोर्ट"].map((f) => (
                <p key={f} className="px-2 py-3 text-xs font-semibold text-navy-800">
                  {f}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
