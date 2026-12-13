import Link from "next/link";
import { ArrowRight, ArrowUpRight, MessageCircleQuestion } from "lucide-react";
import { exams } from "@/data/exams";
import { courses } from "@/data/courses";
import { SectionHeading } from "@/components/shared/section-heading";
import { Icon } from "@/components/shared/icon";
import { themeColors } from "@/components/shared/thumbnail";
import { Reveal } from "@/components/shared/reveal";

export function ExamCategories() {
  const [featured, ...rest] = exams;
  const courseCount = (id: string) => courses.filter((c) => c.exam === id).length;

  return (
    <section id="exams" className="section scroll-mt-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="परीक्षा श्रेणियाँ"
          title="अपनी परीक्षा चुनें, तैयारी की सही राह पाएँ"
          description="उत्तर प्रदेश की प्रमुख प्रतियोगी परीक्षाओं के लिए अलग-अलग तैयार किए गए कोर्स, टेस्ट और अध्ययन सामग्री।"
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Featured: UPPCS */}
          <Reveal className="sm:col-span-2 lg:row-span-2">
            <Link
              href={`/courses?exam=${featured.id}`}
              className="group relative isolate flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-card bg-navy-900 p-7 text-white transition-shadow hover:shadow-float sm:p-8"
            >
              <svg
                aria-hidden="true"
                className="absolute -right-16 -bottom-24 -z-10 h-[380px] w-auto text-white/[0.07] transition-transform duration-700 group-hover:scale-105"
                viewBox="0 0 200 200"
                fill="none"
              >
                {[96, 78, 60, 42].map((r) => (
                  <path key={r} d={`M${100 - r} 200V100a${r} ${r} 0 0 1 ${r * 2} 0V200`} stroke="currentColor" strokeWidth="1.2" />
                ))}
              </svg>
              <div>
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-[12px] bg-white/10 text-saffron-400 ring-1 ring-white/15">
                    <Icon name={featured.icon} className="size-6" />
                  </span>
                  <span className="rounded-full bg-saffron-500 px-3 py-1 text-xs font-bold text-navy-950">
                    प्रमुख परीक्षा
                  </span>
                </div>
                <h3 className="mt-7 text-[2rem] leading-none font-extrabold tracking-tight">
                  {featured.shortName}
                </h3>
                <p className="mt-2 font-hindi text-base font-medium text-white/75">{featured.name}</p>
                <p className="mt-4 max-w-md text-[0.9375rem] leading-[1.8] text-white/65">{featured.description}</p>
              </div>
              <div className="mt-8">
                <ol className="flex flex-wrap items-center gap-2 text-sm">
                  {featured.stages.map((stage, i) => (
                    <li key={stage} className="flex items-center gap-2">
                      <span className="rounded-full border border-white/20 px-3 py-1 font-medium text-white/85">
                        {stage}
                      </span>
                      {i < featured.stages.length - 1 && <span className="text-white/30">→</span>}
                    </li>
                  ))}
                </ol>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-saffron-400">
                  {courseCount(featured.id)} कोर्स देखें
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>

          {rest.map((exam, i) => (
            <Reveal key={exam.id} delay={Math.min(i * 0.04, 0.2)}>
              <Link
                href={`/courses?exam=${exam.id}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface p-5 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-navy-200 hover:shadow-soft"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  style={{ backgroundColor: themeColors[exam.theme].bg }}
                />
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="grid size-11 place-items-center rounded-[11px]"
                    style={{
                      backgroundColor: `${themeColors[exam.theme].bg}12`,
                      color: themeColors[exam.theme].bg,
                    }}
                  >
                    <Icon name={exam.icon} className="size-[22px]" />
                  </span>
                  <ArrowUpRight
                    className="size-5 text-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy-900"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 text-lg leading-tight font-extrabold text-navy-900">{exam.shortName}</h3>
                <p className="mt-1 font-hindi text-[0.8125rem] font-medium text-saffron-700">{exam.name}</p>
                <p className="mt-2.5 line-clamp-3 text-sm leading-[1.75] text-muted">{exam.description}</p>
                <span className="mt-auto pt-4 text-sm font-semibold text-navy-900">
                  {courseCount(exam.id) > 0 ? `${courseCount(exam.id)} कोर्स उपलब्ध` : "कोर्स जल्द"}
                  <span className="text-saffron-600"> →</span>
                </span>
              </Link>
            </Reveal>
          ))}

          <Reveal delay={0.2}>
            <Link
              href="/contact"
              className="group flex h-full flex-col justify-between rounded-card border border-dashed border-saffron-400/70 bg-saffron-50 p-5 transition-colors hover:bg-saffron-100"
            >
              <span className="grid size-11 place-items-center rounded-[11px] bg-saffron-500 text-navy-950">
                <MessageCircleQuestion className="size-[22px]" aria-hidden="true" />
              </span>
              <div className="mt-6">
                <p className="text-lg font-bold text-navy-900">अपनी परीक्षा नहीं मिली?</p>
                <p className="mt-1.5 text-sm leading-[1.75] text-saffron-800">
                  हमें बताइए — हम सही कोर्स चुनने में आपकी मदद करेंगे।
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900">
                  मार्गदर्शन लें
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
