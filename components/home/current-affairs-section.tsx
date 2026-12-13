import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { articles, getCategoryLabel, quizOfTheDay } from "@/data/current-affairs";
import { formatDateHi } from "@/lib/utils";
import { QuizCard } from "@/components/current-affairs/quiz-card";
import { Button } from "@/components/ui/button";

/**
 * Newspaper-inspired current affairs block: masthead, lead story,
 * analysis column, quiz and a ruled strip of category teasers.
 */
export function CurrentAffairsSection() {
  const lead = articles.find((a) => a.featured) ?? articles[0];
  const analysis = articles.filter((a) => a.category === "analysis" && a.slug !== lead.slug).slice(0, 3);
  const pick = (category: (typeof articles)[number]["category"]) =>
    articles.find((a) => a.category === category && a.slug !== lead.slug);
  const strip = [pick("daily"), pick("editorial"), pick("monthly"), pick("up-special")].filter(
    (a): a is (typeof articles)[number] => Boolean(a),
  );
  const latestDate = articles[0]?.date;

  const sections = [
    { label: "डेली करंट अफ़ेयर्स", href: "/current-affairs?category=daily" },
    { label: "समाचार विश्लेषण", href: "/current-affairs?category=analysis" },
    { label: "संपादकीय विश्लेषण", href: "/current-affairs?category=editorial" },
    { label: "मासिक संकलन", href: "/current-affairs?category=monthly" },
    { label: "डेली क्विज़", href: "#quiz-of-the-day" },
  ];

  return (
    <section className="section border-y border-line bg-surface" aria-labelledby="ca-heading">
      <div className="container-page">
        {/* Masthead */}
        <div className="rule-double pt-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold text-saffron-700">
                करंट अफ़ेयर्स · विश्लेषण · अभ्यास
              </p>
              <h2
                id="ca-heading"
                className="mt-2 font-display text-[2.1rem] leading-tight font-bold text-navy-900 sm:text-[2.6rem]"
              >
                मंथन दैनिक
              </h2>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted md:text-right">
              {latestDate && (
                <p>
                  <span className="block text-xs">नवीनतम अंक</span>
                  <span className="font-semibold text-navy-900">{formatDateHi(latestDate)}</span>
                </p>
              )}
              <Button asChild variant="outline" size="sm">
                <Link href="/current-affairs">
                  पोर्टल देखें
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
          <nav aria-label="करंट अफ़ेयर्स अनुभाग" className="mt-5 border-y border-navy-900/80 py-2.5">
            <ul className="no-scrollbar flex gap-6 overflow-x-auto text-sm font-semibold whitespace-nowrap text-navy-800">
              {sections.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className="transition-colors hover:text-saffron-700">
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Lead + analysis + quiz */}
        <div className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-0">
          <article className="lg:col-span-6 lg:pr-10">
            <p className="text-xs font-bold text-saffron-700">
              {getCategoryLabel(lead.category)} · {lead.syllabusTag}
            </p>
            <h3 className="mt-3 font-display text-[1.65rem] leading-[1.4] font-bold text-navy-900 sm:text-[2rem]">
              <Link href={`/current-affairs/${lead.slug}`} className="hover:text-navy-700">
                {lead.title}
              </Link>
            </h3>
            <p className="mt-4 font-hindi text-[1.0625rem] leading-[1.9] text-[#3a4552]">{lead.excerpt}</p>
            <ul className="mt-5 grid gap-2.5 border-l-2 border-saffron-400 pl-4">
              {lead.keyPoints.slice(0, 3).map((point) => (
                <li key={point} className="text-[0.9375rem] leading-[1.75] text-muted">
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex items-center gap-4 text-sm">
              <Link
                href={`/current-affairs/${lead.slug}`}
                className="inline-flex items-center gap-1.5 font-semibold text-navy-900 underline decoration-saffron-400 decoration-2 underline-offset-4 hover:decoration-navy-900"
              >
                पूरा विश्लेषण पढ़ें
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <span className="text-faint">
                {formatDateHi(lead.date)} · {lead.readMinutes} मिनट
              </span>
            </div>
          </article>

          <div className="lg:col-span-3 lg:border-l lg:border-line lg:px-8">
            <p className="border-b border-line pb-3 text-sm font-bold text-navy-900">समाचार विश्लेषण</p>
            <ul className="divide-y divide-line">
              {analysis.map((a) => (
                <li key={a.slug} className="py-4">
                  <Link href={`/current-affairs/${a.slug}`} className="group block">
                    <p className="font-display text-[1.0625rem] leading-[1.55] font-bold text-navy-900 group-hover:text-navy-700">
                      {a.title}
                    </p>
                    <p className="mt-1.5 text-xs text-faint">
                      {formatDateHi(a.date)} · {a.readMinutes} मिनट
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div id="quiz-of-the-day" className="scroll-mt-28 lg:col-span-3 lg:border-l lg:border-line lg:pl-8">
            <QuizCard question={quizOfTheDay} title="डेली क्विज़ · आज का प्रश्न" />
          </div>
        </div>

        {/* Ruled strip */}
        <ul className="grid border-t-2 border-navy-900 sm:grid-cols-2 lg:grid-cols-4">
          {strip.map((a) => (
            <li
              key={a.slug}
              className="border-b border-line py-5 sm:odd:pr-5 sm:even:border-l sm:even:pl-5 lg:border-b-0 lg:border-l lg:px-5 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <Link href={`/current-affairs/${a.slug}`} className="group block">
                <p className="flex items-center justify-between text-xs font-bold text-saffron-700">
                  {getCategoryLabel(a.category)}
                  <ArrowUpRight
                    className="size-4 text-faint transition-colors group-hover:text-navy-900"
                    aria-hidden="true"
                  />
                </p>
                <p className="mt-2 line-clamp-3 font-display text-base leading-[1.6] font-bold text-navy-900 group-hover:text-navy-700">
                  {a.title}
                </p>
                <p className="mt-2 text-xs text-faint">{formatDateHi(a.date)}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
