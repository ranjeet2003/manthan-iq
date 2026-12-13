import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articleCategories, articles, getCategoryLabel, quizOfTheDay } from "@/data/current-affairs";
import { formatDateHi } from "@/lib/utils";
import { Title, btn } from "./ui";
import { V1Quiz } from "./v1-quiz";

const lead = articles.find((a) => a.featured) ?? articles[0];
const more = articles
  .filter((a) => a.slug !== lead.slug)
  .sort((a, b) => b.date.localeCompare(a.date))
  .slice(0, 6);

export function V1CurrentAffairs() {
  return (
    <section className="bg-peach-50 py-20 lg:py-28">
      <div className="container-page">
        <Title
          title="मंथन दैनिक"
          description="करंट अफ़ेयर्स, विश्लेषण और अभ्यास, परीक्षा की दृष्टि से।"
          action={
            <Link href="/current-affairs" className={btn.outline}>
              पोर्टल देखें
              <ArrowRight aria-hidden="true" />
            </Link>
          }
        />
        <ul className="mt-7 flex flex-wrap gap-2">
          {articleCategories.map((c) => (
            <li key={c.id}>
              <Link
                href={`/current-affairs?category=${c.id}`}
                className="optical inline-flex min-h-11 items-center rounded-full bg-white px-5 text-base leading-none font-bold text-sea-900 transition-colors hover:bg-sea-700 hover:text-white"
              >
                {c.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-7 grid gap-5 lg:grid-cols-[7fr_5fr]">
          <article className="flex flex-col rounded-[28px] bg-sea-700 p-6 text-white sm:p-10">
            <p className="text-base leading-[1.5] font-semibold text-sea-200">
              {getCategoryLabel(lead.category)} · {lead.syllabusTag}
            </p>
            <h3 className="mt-3 text-[1.75rem] leading-[1.3] font-extrabold text-balance sm:text-[2.375rem]">{lead.title}</h3>
            <p className="mt-4 text-lg leading-[1.65] text-sea-100">{lead.excerpt}</p>
            <ul className="mt-6 grid gap-3">
              {lead.keyPoints.slice(0, 3).map((p) => (
                <li key={p} className="flex gap-3 text-base leading-[1.6]">
                  <span aria-hidden="true" className="mt-[0.5em] size-2.5 shrink-0 rounded-full bg-gold" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
              <Link href={`/current-affairs/${lead.slug}`} className={btn.light}>
                पूरा विश्लेषण पढ़ें
                <ArrowRight aria-hidden="true" />
              </Link>
              <span className="text-base text-sea-100">
                {formatDateHi(lead.date)} · {lead.readMinutes} मिनट
              </span>
            </div>
          </article>

          <div id="quiz-of-the-day" className="scroll-mt-28 rounded-[28px] bg-white p-6 sm:p-10">
            <h3 className="mb-3 text-base leading-[1.5] font-bold text-coral-600">डेली क्विज़ · आज का प्रश्न</h3>
            <V1Quiz question={quizOfTheDay} />
          </div>
        </div>

        <ul className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {more.map((a) => {
            const [day, month] = formatDateHi(a.date, false).split(" ");
            return (
              <li key={a.slug}>
                <Link
                  href={`/current-affairs/${a.slug}`}
                  className="group flex h-full gap-5 rounded-3xl bg-white p-5 transition-colors hover:bg-sea-50"
                >
                  <time
                    dateTime={a.date}
                    className="flex size-[4.5rem] shrink-0 flex-col items-center justify-center rounded-2xl bg-peach-100 text-sea-900"
                  >
                    <span className="text-[1.75rem] leading-none font-extrabold">{day}</span>
                    <span className="mt-1 text-sm leading-none font-semibold">{month}</span>
                  </time>
                  <span className="min-w-0">
                    <span className="block text-[0.9375rem] leading-[1.4] font-semibold text-sea-600">
                      {getCategoryLabel(a.category)}
                    </span>
                    <span className="mt-1 block text-lg leading-[1.4] font-bold text-sea-900 decoration-coral-400 decoration-2 underline-offset-4 group-hover:underline">
                      {a.title}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
